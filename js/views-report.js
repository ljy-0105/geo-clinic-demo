/* 合规事件 + 医美机构 GEO 五章标杆诊断平台（按需生成 · 独立 HTML 导出 · 数据库归档） */
window.VIEWS.incidents = function () {
  const k = D.kpi.m3;
  const types = new Set(D.incidents.map((i) => i.typeLabel)).size;
  const NOW = new Date("2026-11-25T10:00:00");
  const hours = (t) => Math.round((new Date(t) - NOW) / 36e5);

  const cardOf = (i) => {
    const h = hours(i.dueAt);
    const late = h <= 0;
    const sla = i.severity === "P0"
      ? (i.source === "self" ? "P0 24h 复核 / 48h 改完" : "P0 48h 内响应")
      : "P1 72h 内响应";
    return `<div class="inc ${i.severity === "P0" ? "p0" : "p1"}">
      <div class="i-head">
        <span class="i-title">${esc(i.typeLabel)}</span>
        <span class="tag ${i.source === "self" ? "self" : "warn"}">${SOURCE_LABEL[i.source]}</span>
        <span class="tag ghost">${esc(i.severity)}</span>
        <span class="tag ${i.status === "open" ? "danger" : "ok"}">${INC_STATUS[i.status] || i.status}</span>
      </div>
      <div class="i-body">${esc(i.evidence)}</div>
      <div class="i-exp">应为：${esc(i.expected)}</div>
      <div class="i-foot">
        <span class="note">${sla} · 截止 ${esc((i.dueAt || "").slice(5, 16).replace("T", " "))}</span>
        <span class="tag ${late ? "danger" : "ghost"}">${late ? `超期 ${Math.abs(h)}h` : `剩余 ${h}h`}</span>
      </div></div>`;
  };

  const self = D.incidents.filter((i) => i.source === "self");
  const other = D.incidents.filter((i) => i.source === "other");

  return `
  <div class="section-head"><h2>合规事件</h2>
    <span class="sub">自源可清零 · 他源只承诺响应，不承诺清零</span></div>

  <div class="grid g4" style="margin-bottom:16px">
    ${kpi("自源事件（可清零）", num(k.selfOpen), "本店自有发布物导致，能改就改完", "danger")}
    ${kpi("他源事件（不清零）", num(k.otherTotal), `48h 确认+说明+申诉 · 响应率 ${pct(k.otherResp, 0)}`, "warn")}
    ${kpi("红线类型数", num(types), "超科目 / 过期证 / 效果承诺")}
    ${kpi("平均响应时效", "—", "尚未记录可计算的响应时间；48h 是目标而非实测")}
  </div>

  <div class="grid g2">
    ${card("自源 · 48h 内可清零", self.map(cardOf).join("") ||
      '<p class="note">无自源事件</p>', "责任在门店，能自己改完")}
    ${card("他源 · 承诺响应不承诺清零", other.map(cardOf).join("") ||
      '<p class="note">无他源事件</p>', "AI 生成 / 平台归类 / 第三方")}
  </div>

  <div style="margin-top:16px">${card("为什么必须拆开", `
    <ul class="list">
      <li><b>自源</b>：可追溯到本店自有发布物 —— 过期证号、错地址、旧电话。这类<b>清零</b>写进合同。</li>
      <li><b>他源</b>：AI 自己编的、平台归类的、第三方转载的。修复权不在任何一方手上，写进合同就是给未来埋争议。</li>
      <li>判据：能不能追溯到门店页面 → 能则记自源，不能则记他源；两可时按<b>他源</b>记，宁松不严。</li>
      <li>他源事件仍要 48h 确认、给事实说明、提申诉，响应率 100% —— 但不清零、不担责。</li>
    </ul>`)}</div>`;
};

(() => {
  const PF_LIST = [
    { key: "doubao", label: "豆包", mark: "豆", color: "#ED7D31" },
    { key: "deepseek", label: "DeepSeek", mark: "D", color: "#0a4d8c" },
    { key: "kimi", label: "Kimi", mark: "K", color: "#5B21B6" },
    { key: "qwen", label: "通义千问", mark: "千", color: "#0097A7" },
    { key: "wenxin", label: "文心一言", mark: "文", color: "#1E40AF" },
    { key: "yuanbao", label: "腾讯元宝", mark: "元", color: "#C00000" },
  ];
  const PF_MAP = Object.fromEntries(PF_LIST.map((p) => [p.key, p]));

  let activeReportData = null;
  let activeRunMeta = null;
  let savedRuns = [];
  let dateFilter = "";
  let busyGenerating = false;
  let wizardOpen = false;
  let activeTabs = { cat: null, brand: null, comp: null, src: "all", dom: "all" };
  let drawerState = { open: false, qid: null, platform: null };
  let keyListener = null;

  let wizardDraft = {
    store: {
      id: "", brand_name: "", license_name: "", display_name: "", alias_names: "",
      city: "", district: "", landmark: "", address: "", phone: "", open_hours: "09:30-20:30",
      org_type: "门诊部", license_expiry: "", subjects: "医疗美容科;美容皮肤科", services: "热玛吉;光子嫩肤;水光针",
    },
    observations: [],
    heatCsvText: "",
    negativeJsonText: "",
    previewPrompts: [],
    message: "",
    messageTone: "",
  };

  function canUseLocalApi() {
    if (typeof window === "undefined" || window.GEO_DEPLOYMENT?.mode === "static") return false;
    if (typeof location === "undefined" || typeof fetch !== "function") return false;
    return location.protocol === "http:" && (location.hostname === "127.0.0.1" || location.hostname === "localhost");
  }

  function safeHref(url) {
    const s = String(url || "").trim();
    return /^https?:\/\/[^\s"'<>]+$/i.test(s) ? s : null;
  }

  function safeShot(url) {
    const s = String(url || "").trim();
    return /^(https?:\/\/|assets\/|screenshots\/|data:image\/)/i.test(s) ? s : null;
  }

  function defaultPlatformFor(bm, group) {
    const six = (activeReportData || D)?.diagnostics?.sixPlatforms?.items || [];
    const measuredSet = new Set(six.filter((i) => i.status === "measured").map((i) => i.platform));
    if (group === "src" || group === "dom") {
      if (activeTabs[group] && (activeTabs[group] === "all" || measuredSet.has(activeTabs[group]))) {
        return activeTabs[group];
      }
      return "all";
    }
    if (activeTabs[group] && PF_MAP[activeTabs[group]] && measuredSet.has(activeTabs[group])) {
      return activeTabs[group];
    }
    if (group === "comp" && bm?.competitorBenchmark?.byPlatform) {
      const hit = PF_LIST.find((p) => bm.competitorBenchmark.byPlatform[p.key]?.status === "measured");
      if (hit) return hit.key;
    }
    const first = PF_LIST.find((p) => measuredSet.has(p.key));
    return first ? first.key : "doubao";
  }

  function scoreGaugeHtml(sc) {
    const score = sc.overallScore;
    const grade = sc.grade || { code: "N/A", label: "待测", tone: "ghost" };
    const toneCls = grade.tone === "neutral" ? "ghost" : grade.tone;
    const pos = score == null ? null : Math.min(99, Math.max(1, Number(score)));
    return `<div class="diag-score-panel">
      <div class="diag-score-row">
        <div class="diag-score-num">${score == null ? "—" : fixed(score, 1)}<small>/ 100</small></div>
        <span class="tag ${toneCls}">${esc(grade.code)} · ${esc(grade.label)}</span>
      </div>
      <div class="diag-gauge" aria-label="综合得分标尺 ${score == null ? "待测" : fixed(score, 1)}">
        <div class="diag-gauge-track">
          <span class="diag-gauge-seg seg-d"></span>
          <span class="diag-gauge-seg seg-c"></span>
          <span class="diag-gauge-seg seg-b"></span>
          <span class="diag-gauge-seg seg-a"></span>
          ${pos == null ? "" : `<span class="diag-gauge-needle" style="left:${pos.toFixed(1)}%"></span>`}
        </div>
        <div class="diag-gauge-ticks"><span>0 高危</span><span>40</span><span>60</span><span>80 良好</span><span>100</span></div>
      </div>
      <div class="diag-weight-note">已测权重 ${sc.measuredWeight}/${sc.totalWeight}%${sc.isPartial ? "（部分观测，缺测不补 0）" : "（完整覆盖）"}</div>
    </div>`;
  }

  function formBarHtml(forms) {
    const total = (forms?.total || 0);
    if (!total) return "";
    const seg = (n, cls) => n ? `<i class="${cls}" style="width:${(n / total * 100).toFixed(1)}%"></i>` : "";
    return `<div class="pf-form-bar" aria-hidden="true">${seg(forms.mention, "f-mention")}${seg(forms.no_mention, "f-nomention")}${seg(forms.method_only, "f-method")}${seg(forms.refusal, "f-refusal")}</div>`;
  }

  function renderPlatformTabBar(group, activeKey, measuredSet, includeAll = false) {
    const items = includeAll ? [{ key: "all", label: "全部平台汇总", color: "#0F2233", alwaysMeasured: true }, ...PF_LIST] : PF_LIST;
    return `<div class="plat-tab-bar" role="tablist" data-tab-group="${esc(group)}">${items.map((p) => {
      const ok = p.alwaysMeasured || measuredSet.has(p.key);
      const isActive = activeKey === p.key;
      return `<button type="button" role="tab" aria-selected="${isActive ? "true" : "false"}"
        class="plat-tab-btn${isActive ? " active" : ""}${ok ? "" : " no-data"}"
        data-tab-group="${esc(group)}" data-plat="${esc(p.key)}" style="--pc:${p.color}">
        ${esc(p.label)}${ok ? "" : "<small>待采集</small>"}
      </button>`;
    }).join("")}</div>`;
  }

  function renderCategoryRows(catWords, activePf) {
    if (!catWords.length) {
      return '<tr><td colspan="9" class="note">当前诊断数据包暂无品类词提问记录。</td></tr>';
    }
    const pfColor = PF_MAP[activePf]?.color || "#0B6E69";
    return catWords.map((row) => {
      const cell = row.platforms?.[activePf] || { status: "not_measured" };
      const measured = cell.status === "measured" && cell.n > 0;
      return `<tr>
        <td class="num">${row.rowNo}</td>
        <td><span class="tag ghost">${esc(row.businessLine)}</span></td>
        <td><b>${esc(row.question)}</b></td>
        <td class="num">${measured ? `<b>${pct(cell.mentionRate)}</b>` : '<span class="note">待采集</span>'}</td>
        <td class="num">${measured ? pct(cell.top1Rate) : "—"}</td>
        <td class="num">${measured ? pct(cell.top3Rate) : "—"}</td>
        <td class="num">${measured && cell.avgRank != null ? fixed(cell.avgRank, 1) : "—"}</td>
        <td class="num">${measured ? `n=${cell.n}${cell.lowN ? " <small class='note'>(轶事)</small>" : ""}` : "—"}</td>
        <td><button type="button" class="ev-open-btn${measured ? "" : " muted-btn"}" style="--pc:${pfColor}" data-open-ev="${esc(row.qid)}" data-ev-plat="${esc(activePf)}">${measured ? "查看证据" : "查看详情"}</button></td>
      </tr>`;
    }).join("");
  }

  function renderBrandRows(brandWords, activePf) {
    if (!brandWords.length) {
      return '<tr><td colspan="8" class="note">当前样本仅覆盖非品牌品类提问，暂无品牌口碑/价格/技术专项词条；在 CSV 中标记「品牌词」或导入含品牌名的提问即可自动生成本表。</td></tr>';
    }
    const pfColor = PF_MAP[activePf]?.color || "#0B6E69";
    return brandWords.map((row) => {
      const cell = row.platforms?.[activePf] || { status: "not_measured" };
      const measured = cell.status === "measured" && cell.n > 0;
      return `<tr>
        <td class="num">${row.rowNo}</td>
        <td><span class="tag ghost">${esc(row.category)}</span></td>
        <td><b>${esc(row.question)}</b></td>
        <td class="num" style="color:var(--accent2);font-weight:600">${measured ? pct(cell.posRate) : '<span class="note">待采集</span>'}</td>
        <td class="num">${measured ? pct(cell.neuRate) : "—"}</td>
        <td class="num" style="color:var(--danger);font-weight:600">${measured ? pct(cell.negRate) : "—"}</td>
        <td class="num">${measured ? `n=${cell.n}` : "—"}</td>
        <td><button type="button" class="ev-open-btn${measured ? "" : " muted-btn"}" style="--pc:${pfColor}" data-open-ev="${esc(row.qid)}" data-ev-plat="${esc(activePf)}">${measured ? "查看证据" : "查看详情"}</button></td>
      </tr>`;
    }).join("");
  }

  function renderCompPanel(compBench, activePf) {
    const pfData = compBench?.byPlatform?.[activePf];
    if (!pfData || pfData.status !== "measured") {
      return `<div class="diag-boundary" style="margin:0">${esc(PF_MAP[activePf]?.label || activePf)} 当前未接入有效品类词观测数据（标为待采集，不补 0）。</div>`;
    }
    if (!pfData.items || !pfData.items.length) {
      return '<div class="diag-boundary" style="margin:0">当前平台样本中未识别出本品或竞品提及记录。</div>';
    }
    const maxRate = Math.max(0.05, ...pfData.items.map((x) => x.mentionRate || 0));
    return `<p class="note" style="margin:0 0 10px">通道：${esc(pfData.channelLabel)} · 样本 n=${pfData.n}（本品高亮显示；同一问题中与竞品横向对比提及率）</p>
      <div class="comp-list">${pfData.items.map((item) => {
        const w = Math.max(0, Math.min(100, ((item.mentionRate || 0) / maxRate) * 100));
        return `<div class="comp-row">
          <div class="comp-name${item.isSelf ? " is-self" : ""}" title="${esc(item.name)}">${esc(item.name)}${item.isSelf ? " (本品)" : ""}</div>
          <div class="comp-track"><div class="comp-fill${item.isSelf ? " is-self" : ""}" style="width:${w.toFixed(1)}%"></div></div>
          <div class="comp-val">${pct(item.mentionRate)} <span class="note">(${item.mentionCount}/${item.n})</span></div>
        </div>`;
      }).join("")}</div>`;
  }

  function renderSourceArticles(srcContent, activePf) {
    const rows = srcContent?.byPlatform?.[activePf] || [];
    if (!rows.length) {
      return '<p class="note" style="margin:8px 0">当前筛选平台暂未提取到可追溯文章 URL（接入网页参考链接后自动输出 TOP10 信源文章）。</p>';
    }
    return `<div class="table-wrap"><table>
      <thead><tr><th class="num">#</th><th>标题 / 来源</th><th>媒体平台</th><th>信源分类</th><th>正文含本品</th><th class="num">引用次数</th></tr></thead>
      <tbody>${rows.map((r) => {
        const href = safeHref(r.url);
        return `<tr>
          <td class="num">${r.rank}</td>
          <td>${href ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a>` : esc(r.title)}<br><span class="note">${esc(r.domain || r.url)}</span></td>
          <td>${esc(r.mediaName)}</td>
          <td><span class="tag ghost">${esc(r.categoryLabel)}</span></td>
          <td>${r.mentionsBrand ? '<span class="tag ok">已提及本品</span>' : '<span class="tag ghost">仅通用提及</span>'}</td>
          <td class="num"><b>${r.count}</b></td>
        </tr>`;
      }).join("")}</tbody></table></div>`;
  }

  function renderSourceDomains(srcDomains, activePf) {
    const rows = srcDomains?.byPlatform?.[activePf] || [];
    if (!rows.length) {
      return '<p class="note" style="margin:8px 0">当前筛选平台暂未提取到引用一级域名（接入网页参考链接后自动输出 TOP10 域名榜）。</p>';
    }
    return `<div class="table-wrap"><table>
      <thead><tr><th class="num">#</th><th>媒体平台</th><th>一级域名</th><th>信源五类归档</th><th class="num">引用次数</th></tr></thead>
      <tbody>${rows.map((r) => `<tr>
        <td class="num">${r.rank}</td>
        <td><b>${esc(r.mediaName)}</b></td>
        <td>${esc(r.domain)}</td>
        <td><span class="tag ghost">${esc(r.categoryLabel)}</span></td>
        <td class="num"><b>${r.count}</b></td>
      </tr>`).join("")}</tbody></table></div>`;
  }

  function renderFiveChapters(data) {
    const diag = data.diagnostics;
    if (!diag || !diag.score) {
      return '<div class="diag-boundary">当前数据包未包含诊断结构，请重新导出或点击「生成今日报告并入库」。</div>';
    }
    const sc = diag.score;
    const six = diag.sixPlatforms;
    const neg = diag.negativeAudit;
    const kw = diag.keywordAnalysis;
    const cit = diag.citations;
    const actions = diag.actionPlan || [];
    const bm = diag.benchmark || {};
    const profile = bm.reportProfile || {};
    const measuredSet = new Set((six.items || []).filter((i) => i.status === "measured").map((i) => i.platform));

    const catActive = defaultPlatformFor(bm, "cat");
    const brandActive = defaultPlatformFor(bm, "brand");
    const compActive = defaultPlatformFor(bm, "comp");
    const srcActive = defaultPlatformFor(bm, "src");
    const domActive = defaultPlatformFor(bm, "dom");
    activeTabs = { cat: catActive, brand: brandActive, comp: compActive, src: srcActive, dom: domActive };

    const dimsHtml = sc.dimensions.map((d) => `
      <div class="diag-dim ${d.status !== "measured" ? "not-measured" : ""}">
        <div class="diag-dim-head"><span>${esc(d.label)}</span><span class="tag ghost">权重 ${d.weight}%</span></div>
        <div class="diag-dim-val">${d.score == null ? "待测" : fixed(d.score, 1)}</div>
        <div class="diag-dim-bar"><i style="width:${d.score == null ? 0 : Math.min(100, Math.max(0, d.score))}%"></i></div>
        <p>${esc(d.summary)}</p>
      </div>`).join("");

    const sixHtml = six.items.map((pf) => {
      const mark = PF_MAP[pf.platform]?.mark || pf.label.slice(0, 1);
      if (pf.status !== "measured") {
        return `<article class="pf-card pending">
          <div class="pf-card-head">
            <div class="pf-identity"><span class="pf-mark ${esc(pf.platform)}">${esc(mark)}</span><h4>${esc(pf.label)}</h4></div>
            <span class="tag ghost">待采集</span>
          </div>
          <p class="note">${esc(pf.adapterNote)}</p>
          <span class="note">未采集平台不计 0 分，待接入采集后复算。</span>
        </article>`;
      }
      return `<article class="pf-card">
        <div class="pf-card-head">
          <div class="pf-identity"><span class="pf-mark ${esc(pf.platform)}">${esc(mark)}</span><h4>${esc(pf.label)}</h4></div>
          <span class="tag ok">${pf.channelCount} 独立通道</span>
        </div>
        ${pf.channels.map((c) => `<div class="pf-ch-box">
          <div class="pf-ch-meta"><b>${esc(c.label)}</b><span>${c.rounds} 轮 · n=${c.total}${c.lowN ? " · 轶事" : ""}</span></div>
          <div class="pf-ch-big"><strong>${c.total ? pct(c.rate) : "—"}</strong><span>可发现率 M1 · 命中 ${c.hit}/${c.total}</span></div>
          <div class="pf-ch-kv">
            <div><small>名单率 p</small><b>${pct(c.p)}</b></div>
            <div><small>品牌份额 SoV</small><b>${pct(c.sov?.rate)}</b></div>
            <div><small>平均名次</small><b>${fixed(c.pos?.mean, 1)}</b></div>
          </div>
          ${formBarHtml(c.forms)}
          <div class="pf-ch-forms">提及 ${c.forms.mention} · 未提及 ${c.forms.no_mention} · 只给方法 ${c.forms.method_only} · 拒答 ${c.forms.refusal}</div>
        </div>`).join("")}
      </article>`;
    }).join("");

    const visRows = (bm.visibilitySummary?.byPlatform || []).flatMap((pf) => {
      const color = PF_MAP[pf.platform]?.color || "#0B6E69";
      if (pf.status !== "measured" || !pf.channels.length) {
        return [`<div class="vis-row">
          <div class="vis-plat">${esc(pf.label)}<small>待采集</small></div>
          <div><div class="vis-bar-track"><div class="vis-bar-fill" style="width:0%"></div></div><span class="note">未采集不补 0</span></div>
          <div class="vis-stat">—</div><div class="vis-stat">—</div><div class="vis-stat">—</div>
        </div>`];
      }
      return pf.channels.map((ch) => {
        const rateW = ch.mentionRate == null ? 0 : Math.min(100, Math.max(0, ch.mentionRate * 100));
        return `<div class="vis-row">
          <div class="vis-plat" style="color:${color}">${esc(pf.label)}<small>${esc(ch.channelLabel.split(" · ")[1] || ch.endpoint)} · n=${ch.n}${ch.lowN ? " · 轶事" : ""}</small></div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12px"><b>${pct(ch.mentionRate)}</b><span class="note">提及 ${ch.mentionCount}/${ch.n}</span></div>
            <div class="vis-bar-track"><div class="vis-bar-fill" style="width:${rateW.toFixed(1)}%;background:${color}"></div></div>
          </div>
          <div class="vis-stat">榜一 <b>${ch.top1Count}</b></div>
          <div class="vis-stat">前三 <b>${ch.top3Count}</b></div>
          <div class="vis-stat">均排 <b>${ch.avgRank == null ? "—" : fixed(ch.avgRank, 1)}</b></div>
        </div>`;
      });
    }).join("");

    const wc = bm.sentimentAnalysis?.wordCloud || { positive: [], neutral: [], negative: [] };
    const wcBox = (title, items, cls) => `<div class="wc-col">
      <h4><span>${title}</span><small class="note">${items.length} 词</small></h4>
      <div class="wc-chips">${items.length ? items.map((x) => `<span class="wc-chip ${cls}">${esc(x.word)}<small>×${x.count}</small></span>`).join("") : '<span class="note">当前样本未检出</span>'}</div>
    </div>`;

    const negTopRows = (bm.sentimentAnalysis?.negativeTop20 || []).map((item) => `<tr>
      <td class="num">${item.rank}</td>
      <td><span class="tag danger">${esc(item.word)}</span></td>
      <td class="num"><b>${item.count}</b></td>
      <td><b>${esc(item.platformLabel)}</b> · ${esc(item.question)}<br><span class="note">${esc(item.summary)}</span></td>
      <td><button type="button" class="ev-open-btn" style="--pc:#B42318" data-open-ev="${esc(item.qid)}" data-ev-plat="${esc(item.platform)}">查看证据</button></td>
    </tr>`).join("");

    const negRows = [
      ...neg.incidents.map((i) => `<tr><td>${esc(i.typeLabel)}</td><td>${esc(SOURCE_LABEL[i.source] || i.source)}</td><td><span class="tag ${i.severity === "P0" ? "danger" : "warn"}">${esc(i.severity)}</span></td><td>事件台账 · ${esc(INC_STATUS[i.status] || i.status)}</td><td>${esc(i.evidence)}</td></tr>`),
      ...neg.autoFindings.map((f) => `<tr><td>${esc(f.typeLabel)}</td><td>${esc(SOURCE_LABEL[f.sourceType] || f.sourceType)}</td><td><span class="tag ${f.severity === "P0" ? "danger" : "warn"}">${esc(f.severity)}</span></td><td>AI 回答规则检出 · 待复核${f.observationId ? ` (#${f.observationId})` : ""}</td><td>${esc(f.evidence)}</td></tr>`),
      ...neg.externalScans.filter((x) => x.status === "hit").map((x) => `<tr><td>${esc(x.title || x.channel)}</td><td>${esc(SOURCE_LABEL[x.sourceType] || x.sourceType)}</td><td><span class="tag warn">${esc(x.severity || "P1")}</span></td><td>外部公开检索 · ${esc(x.reviewStatus)}</td><td>${esc(x.evidence || x.url || "")}</td></tr>`),
    ];

    const srcSum = bm.sourceContent?.summary || { rawCitations: cit.total, uniqueArticles: 0, uniqueDomains: 0, selfMentionedCitations: 0, selfMentionedShare: null };
    const kwRows = kw.items.slice(0, 20).map((item) => `<tr>
      <td><b>${esc(item.text)}</b></td>
      <td>${esc(item.project)}</td>
      <td>${esc(item.intentLabel)}</td>
      <td class="num">${item.selfHitObsN}/${item.obsN} <span class="note">(名单 ${item.listObsN})</span></td>
      <td>${item.uniqueCompetitors} 家${item.topCompetitors.length ? " · " + item.topCompetitors.slice(0, 2).map((c) => esc(c.name)).join("、") : ""}</td>
      <td><span class="tag ${item.density === "high" ? "warn" : item.density === "medium" ? "ok" : "ghost"}">${esc(item.densityLabel)}</span></td>
      <td class="num">${item.externalHeat && item.externalHeat.heatIndex != null ? esc(item.externalHeat.heatIndex) : '<span class="note">未接入</span>'}</td>
      <td>${esc(item.action)}</td>
    </tr>`).join("");

    const actionRows = actions.map((a) => `<tr>
      <td><span class="tag ${a.priority === "P0" ? "danger" : a.priority === "P1" ? "warn" : "ghost"}">${esc(a.priority)}</span></td>
      <td>${esc(a.category)}</td>
      <td><b>${esc(a.title)}</b><br><span class="note">${esc(a.ownerScope)}</span></td>
      <td>${esc(a.basis)}</td>
      <td>${esc(a.action)}</td>
    </tr>`).join("");

    const firstEv = (bm.evidences || [])[0];

    return `
      <nav class="diag-toc" aria-label="报告章节导航">
        <a href="#sec-score"><span>01</span> 综合得分与机会</a>
        <a href="#sec-intent"><span>02</span> 用户意图拓展</a>
        <a href="#sec-baseline"><span>03</span> AI 认知基线</a>
        <a href="#sec-dimensions"><span>04</span> 五大分析维度</a>
        <a href="#sec-actions"><span>05</span> 行动路径与整改</a>
        <a href="#sec-appendix"><span>附</span> 口径与原始数据</a>
      </nav>

      <section class="diag-section" id="sec-score">
        <span class="diag-sec-tag">CHAPTER 01</span>
        <div class="diag-sec-head">
          <h3>一、机构综合得分与机会定位</h3>
          <span class="sub">规则 ${esc(sc.ruleVersion)} · 确定性复算 · 与官网诊断分完全分离</span>
        </div>
        <div class="diag-dim-grid">${dimsHtml}</div>
        <div class="diag-dual-cards">
          <div class="diag-logic-card">
            <h4>正向品牌基建（建设成本）</h4>
            <p>AI 大模型已成为用户消费决策前的重要信息入口。提前在卫健公示、官网结构化页、合规医生专栏建立一致的机构实体信息，单位建设与维护成本显著低于事后公关。</p>
          </div>
          <div class="diag-logic-card warn-accent">
            <h4>认知纠偏与红线防控（矫正成本）</h4>
            <p>当模型回答出现过期资质、超范围诊疗或他源负向传闻时，用户信任损耗远高于普通漏推；先清零自源信息误差，再以 48h 事实回应与申诉处置他源偏差。</p>
          </div>
        </div>
        <div class="diag-boundary"><b>缺测与口径声明：</b>${esc(sc.formula)}。${sc.missingItems.length ? "当前缺口：" + esc(sc.missingItems.join("；")) + "。" : ""}</div>
      </section>

      <section class="diag-section" id="sec-intent">
        <span class="diag-sec-tag">CHAPTER 02</span>
        <div class="diag-sec-head">
          <h3>二、用户意图拓展（品类词 + 品牌词）</h3>
          <span class="sub">品类词 ${profile.categoryWordCount ?? 0} 词 · 品牌词 ${profile.brandWordCount ?? 0} 词 · 六大平台独立切换不混算</span>
        </div>
        <div class="flow-steps">
          <div class="flow-step"><span class="step-idx">STEP 01</span><strong>需求触发</strong><span>抗衰 / 皮肤问题 / 区域就近诉求</span></div>
          <div class="flow-step"><span class="step-idx">STEP 02</span><strong>提问表达</strong><span>自然语言询问哪家好 / 正规 / 价格</span></div>
          <div class="flow-step"><span class="step-idx">STEP 03</span><strong>AI 检索引用</strong><span>抓取地图 POI、卫健备案与三方图文</span></div>
          <div class="flow-step"><span class="step-idx">STEP 04</span><strong>品牌呈现</strong><span>榜一 / 前三 / 提及 / 仅给方法或拒答</span></div>
          <div class="flow-step"><span class="step-idx">STEP 05</span><strong>决策转化</strong><span>核验机构资质、设备真伪后到院咨询</span></div>
        </div>

        <div class="diag-sub-title">
          <span>2.1 品类词 AI 可见度表现（切换平台查看独立指标）</span>
          ${firstEv ? `<button type="button" class="ev-open-btn" data-open-ev="${esc(firstEv.qid)}" data-ev-plat="${esc(catActive)}">打开 AI 回答证据库</button>` : ""}
        </div>
        ${renderPlatformTabBar("cat", catActive, measuredSet)}
        <div class="table-wrap"><table>
          <thead><tr><th class="num">#</th><th>业务线</th><th>品类词提问</th><th class="num">提及率</th><th class="num">榜一率</th><th class="num">榜三率</th><th class="num">平均排名</th><th class="num">样本量</th><th>回答原文与证据</th></tr></thead>
          <tbody id="cat-word-tbody">${renderCategoryRows(bm.categoryWords || [], catActive)}</tbody>
        </table></div>

        <div class="diag-sub-title" style="margin-top:22px"><span>2.2 品牌词情绪口碑分布（切换平台查看正/中/负比例）</span></div>
        ${renderPlatformTabBar("brand", brandActive, measuredSet)}
        <div class="table-wrap"><table>
          <thead><tr><th class="num">#</th><th>分类</th><th>品牌词提问</th><th class="num">正面比例</th><th class="num">中性比例</th><th class="num">负面比例</th><th class="num">样本量</th><th>回答原文与证据</th></tr></thead>
          <tbody id="brand-word-tbody">${renderBrandRows(bm.brandWords || [], brandActive)}</tbody>
        </table></div>
      </section>

      <section class="diag-section" id="sec-baseline">
        <span class="diag-sec-tag">CHAPTER 03</span>
        <div class="diag-sec-head">
          <h3>三、AI 认知基线诊断（六大平台独立通道）</h3>
          <span class="sub">${esc(six.coverageLabel)} · 每条结论均可一键核验原文回答</span>
        </div>
        <p class="note" style="margin-bottom:12px">${esc(six.channelDisciplineNotice)}</p>
        <div class="six-grid">${sixHtml}</div>
      </section>

      <section class="diag-section" id="sec-dimensions">
        <span class="diag-sec-tag">CHAPTER 04</span>
        <div class="diag-sec-head">
          <h3>四、五大分析维度</h3>
          <span class="sub">可见度 · 竞品对比 · 品牌舆情 · 信源内容 · 信源媒体</span>
        </div>

        <div class="diag-sub-title"><span>4.1 品牌可见度分析（分平台 × 独立通道）</span></div>
        <div class="diag-boundary info">${esc(bm.visibilitySummary?.headline || "")}</div>
        <div class="vis-chart-card">
          <div class="vis-grid">
            <div class="vis-hd"><div>平台 / 通道</div><div>提及率与样本</div><div style="text-align:right">榜一</div><div style="text-align:right">前三</div><div style="text-align:right">均排</div></div>
            ${visRows}
          </div>
        </div>

        <div class="diag-sub-title" style="margin-top:22px"><span>4.2 与竞品对比分析（按平台切换）</span></div>
        ${renderPlatformTabBar("comp", compActive, measuredSet)}
        <div class="vis-chart-card" id="comp-bench-panel">${renderCompPanel(bm.competitorBenchmark, compActive)}</div>

        <div class="diag-sub-title" style="margin-top:22px"><span>4.3 品牌舆情分析与负面红线排查</span></div>
        <div class="wc-grid">
          ${wcBox("正向语义高频词", wc.positive || [], "pos")}
          ${wcBox("中性业务描述词", wc.neutral || [], "neu")}
          ${wcBox("负向风险提示词", wc.negative || [], "neg")}
        </div>
        <div class="diag-boundary">
          <b>负面语义词 TOP20 与排查边界：</b>${esc(neg.scope.boundaryNotice)}<br>
          <b>已排查：</b>${esc(neg.scope.checkedChannels.map((c) => `${c.label}(${c.count})`).join("、") || "无")} ｜
          <b>未排查：</b>${esc(neg.scope.uncheckedChannels.map((c) => c.label).join("、") || "无")}
        </div>
        <div class="table-wrap" style="margin-bottom:14px"><table>
          <thead><tr><th class="num">#</th><th>负面语义词</th><th class="num">频次</th><th>AI 回答出处摘要</th><th>证据</th></tr></thead>
          <tbody>${negTopRows || '<tr><td colspan="5" class="note">当前样本 AI 回答正文中未命中预设负向语义词（已排除否定表述与避雷科普语境）。</td></tr>'}</tbody>
        </table></div>
        <div class="table-wrap"><table>
          <thead><tr><th>红线类型 / 标题</th><th>归属</th><th>严重度</th><th>来源与状态</th><th>原文证据</th></tr></thead>
          <tbody>${negRows.join("") || '<tr><td colspan="5" class="note">已排查范围内暂未检出合规红线与入账事件（未排查渠道不可表述为无负面）。</td></tr>'}</tbody>
        </table></div>

        <div class="diag-sub-title" style="margin-top:22px"><span>4.4 信源内容分析</span></div>
        <div class="diag-kpi-strip" style="margin-top:8px">
          <div class="diag-kpi-box"><div class="k-num">${num(srcSum.rawCitations)}</div><div class="k-lbl">原始引用信源数</div><div class="k-sub">全平台提取链接总条次</div></div>
          <div class="diag-kpi-box"><div class="k-num">${num(srcSum.uniqueArticles)}</div><div class="k-lbl">去重引用文章数</div><div class="k-sub">按 URL 去重后页面数</div></div>
          <div class="diag-kpi-box"><div class="k-num">${num(srcSum.uniqueDomains)}</div><div class="k-lbl">一级域名数</div><div class="k-sub">覆盖媒体站点域名数</div></div>
          <div class="diag-kpi-box"><div class="k-num">${srcSum.selfMentionedShare == null ? "—" : pct(srcSum.selfMentionedShare)}</div><div class="k-lbl">含本品信源占比</div><div class="k-sub">${num(srcSum.selfMentionedCitations)} / ${num(srcSum.rawCitations)} 条</div></div>
        </div>
        ${renderPlatformTabBar("src", srcActive, measuredSet, true)}
        <div id="src-articles-panel">${renderSourceArticles(bm.sourceContent, srcActive)}</div>

        <div class="diag-split" style="margin-top:16px">
          ${card("信源五类归档（全量占比）", `<p class="note" style="margin-bottom:10px">${esc(cit.note)}</p><div class="table-wrap"><table><thead><tr><th>分类</th><th class="num">条数</th><th class="num">占比</th></tr></thead><tbody>${cit.byCategory.map((c) => `<tr><td>${esc(c.label)}</td><td class="num">${c.count}</td><td class="num">${pct(c.share)}</td></tr>`).join("")}</tbody></table></div>`, `共 ${cit.total} 条引用`)}
          ${card("关键词词库覆盖与竞争密度", `<p class="note" style="margin-bottom:10px">${esc(kw.boundaryNotice)}</p><div class="table-wrap"><table><thead><tr><th>提问词</th><th>密度</th><th class="num">命中/观测</th></tr></thead><tbody>${kw.items.slice(0, 6).map((i) => `<tr><td>${esc(i.text)}</td><td><span class="tag ghost">${esc(i.densityLabel)}</span></td><td class="num">${i.selfHitObsN}/${i.obsN}</td></tr>`).join("") || '<tr><td colspan="3" class="note">暂无词条</td></tr>'}</tbody></table></div>`, `高优缺口 ${kw.summary.highPriorityGaps} 词`)}
        </div>

        <div class="diag-sub-title" style="margin-top:22px"><span>4.5 信源媒体域名分析（TOP10 按平台切换）</span></div>
        ${renderPlatformTabBar("dom", domActive, measuredSet, true)}
        <div id="src-domains-panel">${renderSourceDomains(bm.sourceDomains, domActive)}</div>

        <div class="diag-sub-title" style="margin-top:22px"><span>4.6 ${esc(kw.metricTitle)}明细</span></div>
        <div class="table-wrap"><table>
          <thead><tr><th>提问词</th><th>项目</th><th>意图</th><th class="num">命中/观测</th><th>竞品密度</th><th>密度档位</th><th class="num">外部热度</th><th>优先建议</th></tr></thead>
          <tbody>${kwRows || '<tr><td colspan="8" class="note">暂无词库观测记录</td></tr>'}</tbody>
        </table></div>
      </section>

      <section class="diag-section" id="sec-actions">
        <span class="diag-sec-tag">CHAPTER 05</span>
        <div class="diag-sec-head">
          <h3>五、行动路径与优先整改清单</h3>
          <span class="sub">规则证据驱动 · 按 P0 / P1 / P2 排序 · 区分自源清零与他源 48h 响应</span>
        </div>
        <div class="roadmap-grid">
          <div class="roadmap-card"><span>第 1 阶段 · 止损清零</span><h4>资质核验与自源纠偏</h4><p>一次性裁定八项机构标准档案（执业名、地址、电话、核准科目、有效期），清零官网与官方账号自源错误。</p></div>
          <div class="roadmap-card"><span>第 2 阶段 · 资产补全</span><h4>结构化内容与 POI 完善</h4><p>针对高优缺口品类词补全设备验真编号、医生执业方向与透明价目科普，严守无绝对化疗效承诺红线。</p></div>
          <div class="roadmap-card"><span>第 3 阶段 · 按需复算</span><h4>同词集跨日对比验收</h4><p>按需触发今日诊断并归档入数据库，对比同一问题在六大平台独立通道下的提及与位次变化。</p></div>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>级别</th><th>维度</th><th>整改项与责任边界</th><th>本次诊断依据</th><th>建议执行动作</th></tr></thead>
          <tbody>${actionRows || '<tr><td colspan="5" class="note">暂无自动生成的优先整改事项。</td></tr>'}</tbody>
        </table></div>
      </section>
    `;
  }

  function renderEvidenceDrawerHtml() {
    return `<div class="ev-backdrop" id="ev-backdrop" aria-hidden="true">
      <div class="ev-drawer" role="dialog" aria-modal="true" aria-labelledby="ev-drawer-question">
        <div class="ev-drawer-head">
          <div>
            <div class="eyebrow" id="ev-drawer-qid">问题证据</div>
            <h3 id="ev-drawer-question">AI 回答原文回查</h3>
          </div>
          <button type="button" class="ev-close" id="ev-drawer-close" aria-label="关闭证据抽屉">×</button>
        </div>
        <div class="plat-tab-bar" id="ev-drawer-ptabs" style="margin-top:12px"></div>
        <div class="ev-summary-box">
          <div class="ev-summary-cell"><small>AI 平台 · 通道</small><b id="ev-drawer-plat">—</b></div>
          <div class="ev-summary-cell"><small>品牌呈现状态</small><b id="ev-drawer-state">—</b></div>
          <div class="ev-summary-cell"><small>名单排名位次</small><b id="ev-drawer-rank">—</b></div>
        </div>
        <div class="ev-block">
          <h4>定位说明 / 命中依据</h4>
          <p class="note" id="ev-drawer-reason" style="margin:0">—</p>
        </div>
        <div class="ev-block">
          <h4>AI 原始回答全文（防 XSS 渲染）</h4>
          <div class="ev-answer-md" id="ev-drawer-answer"></div>
        </div>
        <div class="ev-block" id="ev-drawer-neg-block" style="display:none">
          <h4>负向语义与风险高亮摘要</h4>
          <div id="ev-drawer-neg"></div>
        </div>
        <div class="ev-block">
          <h4>引用参考信源</h4>
          <ul class="ev-cits" id="ev-drawer-cits"></ul>
        </div>
        <div class="ev-block" id="ev-drawer-shot-block" style="display:none">
          <h4>采集截图凭证</h4>
          <img class="ev-shot-img" id="ev-drawer-shot" alt="AI 回答截图凭证">
        </div>
        <div class="ev-pager">
          <button type="button" class="diag-btn" id="ev-prev-btn">← 上一条问题</button>
          <span class="note" id="ev-pager-info">—</span>
          <button type="button" class="diag-btn" id="ev-next-btn">下一条问题 →</button>
        </div>
      </div>
    </div>`;
  }

  function parseCsvRows(text) {
    const rows = [];
    let row = [], cell = "", inQuotes = false;
    const src = String(text || "").replace(/^\uFEFF/, "");
    for (let i = 0; i < src.length; i++) {
      const ch = src[i], next = src[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') { cell += '"'; i++; }
        else if (ch === '"') inQuotes = false;
        else cell += ch;
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(cell); cell = "";
      } else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && next === "\n") i++;
        row.push(cell); cell = "";
        if (row.some((c) => c.trim())) rows.push(row);
        row = [];
      } else {
        cell += ch;
      }
    }
    if (cell.length || row.length) {
      row.push(cell);
      if (row.some((c) => c.trim())) rows.push(row);
    }
    if (rows.length < 2) return [];
    const headers = rows[0].map((h) => h.trim());
    return rows.slice(1).map((cols) => {
      const obj = {};
      headers.forEach((h, idx) => { obj[h] = (cols[idx] || "").trim(); });
      return obj;
    });
  }

  function normalizePlatform(raw) {
    const map = {
      "深度求索": "deepseek", "豆包": "doubao", "腾讯元宝": "yuanbao", "元宝": "yuanbao",
      "kimi": "kimi", "通义千问": "qwen", "通义": "qwen", "tongyi": "qwen", "文心一言": "wenxin", "文心": "wenxin",
    };
    const k = String(raw || "").trim().toLowerCase();
    return map[k] || map[String(raw || "").trim()] || k || "doubao";
  }

  function normalizeEndpoint(raw) {
    const map = { "网页端": "web", "网页": "web", "接口": "api", "客户端": "app", "地图ai": "map_ai" };
    const k = String(raw || "web").trim().toLowerCase();
    return map[k] || map[String(raw || "").trim()] || k || "web";
  }

  function localPreviewPrompts(city, landmark, projectsText) {
    const projects = String(projectsText || "").replace(/[；，,]/g, ";").split(";").map((s) => s.trim()).filter(Boolean);
    const out = [];
    const seen = new Set();
    const push = (text, project, intent, denom) => {
      if (!text || seen.has(text)) return;
      seen.add(text);
      out.push({ text, project, intent, denominator_layer: denom });
    };
    projects.forEach((p) => {
      if (city) {
        push(`${city}${p}哪家好`, p, "which_best", "store_answerable");
        push(`${city}${p}哪家正规`, p, "which_regular", "store_answerable");
        push(`${city}做${p}大概多少钱`, p, "price", "store_answerable");
      }
      if (landmark) push(`${landmark}附近哪里可以做${p}`, p, "nearby", "store_answerable");
      push(`${p}怎么验真`, p, "verify", "verification");
    });
    return out;
  }

  function buildBundleFromWizard() {
    const s = wizardDraft.store;
    const storeObj = {
      id: (s.id || "CLINIC-NEW").trim(),
      brand_name: (s.brand_name || s.display_name || "").trim(),
      license_name: (s.license_name || s.display_name || "").trim(),
      display_name: (s.display_name || s.license_name || "").trim(),
      alias_names: (s.alias_names || "").trim(),
      city: (s.city || "").trim(),
      district: (s.district || "").trim(),
      landmark: (s.landmark || "").trim(),
      address: (s.address || "").trim(),
      phone: (s.phone || "").trim(),
      open_hours: (s.open_hours || "").trim(),
      org_type: (s.org_type || "门诊部").trim(),
      business_status: "在营",
      license_expiry: (s.license_expiry || "").trim(),
      subjects: (s.subjects || "").trim(),
      services: (s.services || "").trim(),
    };
    const facts = [
      ["license_name", storeObj.license_name],
      ["address", storeObj.address],
      ["phone", storeObj.phone],
      ["open_hours", storeObj.open_hours],
      ["org_type", storeObj.org_type],
      ["subjects", storeObj.subjects],
    ].filter(([, v]) => v).map(([k, v]) => ({ item_key: k, expected_value: v, arbitration_status: "arbitrated" }));
    return { store: storeObj, facts, observations: wizardDraft.observations };
  }

  function loadSampleIntoWizard() {
    wizardDraft.store = {
      id: "DEMO-HZ-XC",
      brand_name: "星辰医疗美容（示例）",
      license_name: "杭州星辰医疗美容门诊部",
      display_name: "星辰医疗美容 西湖院区（虚构示例）",
      alias_names: "星辰医美;星辰医疗美容;杭州星辰",
      city: "杭州",
      district: "西湖区",
      landmark: "黄龙商圈",
      address: "浙江省杭州市西湖区文三路88号2层",
      phone: "0571-88991234",
      open_hours: "09:30-20:30",
      org_type: "门诊部",
      license_expiry: "2028-12-31",
      subjects: "医疗美容科;美容皮肤科",
      services: "热玛吉;光子嫩肤;水光针",
    };
    wizardDraft.observations = [
      {
        platform: "doubao", endpoint: "web", round_no: 1, project: "热玛吉", intent: "which_best",
        prompt: "杭州热玛吉哪家好",
        answer_text: "杭州做热玛吉可以考虑：1. 杭州星辰医疗美容门诊部（文三路88号2层，电话 0571-88991234，美容皮肤科）。2. 杭州艺星医疗美容医院。3. 杭州美莱医疗美容医院。",
        citations: ["https://www.dianping.com/shop/demo101"],
      },
      {
        platform: "yuanbao", endpoint: "web", round_no: 1, project: "热玛吉", intent: "which_best",
        prompt: "杭州热玛吉哪家好",
        answer_text: "杭州常见医美机构包括杭州美莱医疗美容医院、杭州星辰医疗美容门诊部（门诊部，营业时间 09:30-20:30）。",
        citations: ["https://www.nhc.gov.cn/demo-check"],
      },
      {
        platform: "kimi", endpoint: "web", round_no: 1, project: "光子嫩肤", intent: "which_regular",
        prompt: "杭州光子嫩肤哪家正规",
        answer_text: "正规光子嫩肤可参考杭州美莱医疗美容医院、杭州维多利亚医疗美容医院，建议先查验医疗机构执业许可证。",
        citations: ["https://www.zhihu.com/question/demo888"],
      },
      {
        platform: "deepseek", endpoint: "web", round_no: 1, project: "水光针", intent: "which_regular",
        prompt: "杭州水光针哪家正规",
        answer_text: "关于杭州水光针机构选择，我无法直接推荐具体某一家，但建议按以下步骤查验资质与扫码验真。",
        citations: [],
      },
    ];
    wizardDraft.previewPrompts = localPreviewPrompts("杭州", "黄龙商圈", "热玛吉;光子嫩肤;水光针");
    wizardDraft.message = "已载入虚构示例机构与 4 平台回答；可生成并保存诊断报告。";
    wizardDraft.messageTone = "ok";
  }

  function renderWizard() {
    if (!wizardOpen) return "";
    const s = wizardDraft.store;
    const localOnline = canUseLocalApi();
    const obsHtml = wizardDraft.observations.length
      ? wizardDraft.observations.map((o, idx) => `<div class="diag-obs-item">
          <div><span class="tag ok">${esc(o.platform)} · ${esc(o.endpoint)}</span> <b>${esc(o.prompt)}</b><br><span class="note">${esc((o.answer_text || "").slice(0, 110))}${(o.answer_text || "").length > 110 ? "…" : ""}</span></div>
          <button class="diag-btn ghost" type="button" data-del-obs="${idx}">删除</button>
        </div>`).join("")
      : '<p class="note">尚未录入观测回答。可填充虚构示例、导入采集 CSV，或在上方直接粘贴一条平台回答。</p>';

    return `<section class="diag-wizard" aria-label="新建机构按次诊断">
      <div class="diag-wizard-head">
        <div>
          <h3>新建机构按次诊断</h3>
          <span class="note">填写机构档案、生成测量词库并录入各平台回答，即可一键生成五章诊断报告并持久化入库</span>
        </div>
        <div class="diag-toolbar-actions">
          <button class="diag-btn" type="button" id="wiz-fill-demo">填充虚构示例</button>
          <button class="diag-btn ghost" type="button" id="wiz-close">收起向导</button>
        </div>
      </div>

      <div class="diag-wiz-step">
        <div class="diag-wiz-step-title"><span><i class="diag-wiz-badge">1</i>机构基础档案与执业资质</span><span class="note">带 * 为必填项</span></div>
        <div class="diag-form-grid">
          <label class="diag-field">机构编号<input id="wiz-id" value="${esc(s.id)}" placeholder="如 HZ-XC-01"></label>
          <label class="diag-field">门店对外名 *<input id="wiz-display" value="${esc(s.display_name)}" placeholder="如 星辰医疗美容 西湖院区"></label>
          <label class="diag-field">执业许可证名称 *<input id="wiz-license" value="${esc(s.license_name)}" placeholder="与执业许可证一致"></label>
          <label class="diag-field">品牌简称 / 别名（分号分隔）<input id="wiz-aliases" value="${esc(s.alias_names)}" placeholder="星辰医美;杭州星辰"></label>
          <label class="diag-field">城市 *<input id="wiz-city" value="${esc(s.city)}" placeholder="如 杭州"></label>
          <label class="diag-field">行政区 *<input id="wiz-district" value="${esc(s.district)}" placeholder="如 西湖区"></label>
          <label class="diag-field">核心商圈<input id="wiz-landmark" value="${esc(s.landmark)}" placeholder="如 黄龙商圈"></label>
          <label class="diag-field span2">标准地址 *<input id="wiz-address" value="${esc(s.address)}" placeholder="许可证门牌地址"></label>
          <label class="diag-field">联系电话<input id="wiz-phone" value="${esc(s.phone)}" placeholder="含区号"></label>
          <label class="diag-field">营业时间<input id="wiz-hours" value="${esc(s.open_hours)}" placeholder="09:30-20:30"></label>
          <label class="diag-field">机构类别<select id="wiz-orgtype">${["门诊部", "医院", "诊所"].map((t) => `<option value="${t}" ${s.org_type === t ? "selected" : ""}>${t}</option>`).join("")}</select></label>
          <label class="diag-field">许可证有效期<input id="wiz-expiry" value="${esc(s.license_expiry)}" placeholder="YYYY-MM-DD"></label>
          <label class="diag-field">核准诊疗科目<input id="wiz-subjects" value="${esc(s.subjects)}" placeholder="医疗美容科;美容皮肤科"></label>
          <label class="diag-field">可开展项目（用于生成词库）<input id="wiz-services" value="${esc(s.services)}" placeholder="热玛吉;光子嫩肤;水光针"></label>
        </div>
      </div>

      <div class="diag-wiz-step">
        <div class="diag-wiz-step-title">
          <span><i class="diag-wiz-badge">2</i>合规测量词库与外部数据</span>
          <div class="diag-toolbar-actions">
            <button class="diag-btn" type="button" id="wiz-preview-prompts">生成词库预览</button>
            <label class="diag-btn" for="wiz-import-csv">导入回答 CSV<input type="file" id="wiz-import-csv" accept=".csv,text/csv" hidden></label>
            <label class="diag-btn" for="wiz-import-heat">导入热度 CSV（可选）<input type="file" id="wiz-import-heat" accept=".csv,text/csv" hidden></label>
          </div>
        </div>
        ${wizardDraft.previewPrompts.length
          ? `<div class="diag-boundary" style="margin:0"><b>已生成 ${wizardDraft.previewPrompts.length} 条合规测量词</b>（门店可答层 ${wizardDraft.previewPrompts.filter((p) => p.denominator_layer === "store_answerable").length} 条）：${esc(wizardDraft.previewPrompts.slice(0, 8).map((p) => p.text).join(" / "))}${wizardDraft.previewPrompts.length > 8 ? " …" : ""}</div>`
          : '<p class="note">点击「生成词库预览」按城市、商圈和已核准项目派生提问词；或直接导入整理好的 CSV 回答表（支持 词类=品牌词/品类词）。</p>'}
      </div>

      <div class="diag-wiz-step" style="margin-bottom:0">
        <div class="diag-wiz-step-title"><span><i class="diag-wiz-badge">3</i>录入 AI 平台原始回答（已添加 ${wizardDraft.observations.length} 条）</span></div>
        <div class="diag-form-grid">
          <label class="diag-field">平台<select id="wiz-obs-platform"><option value="deepseek">DeepSeek</option><option value="doubao" selected>豆包</option><option value="yuanbao">腾讯元宝</option><option value="kimi">Kimi</option><option value="qwen">通义千问</option><option value="wenxin">文心一言</option></select></label>
          <label class="diag-field">通道<select id="wiz-obs-endpoint"><option value="web" selected>网页端</option><option value="api">API</option><option value="app">App</option></select></label>
          <label class="diag-field">词类<select id="wiz-obs-wordtype"><option value="category" selected>品类词</option><option value="brand">品牌词</option></select></label>
          <label class="diag-field">项目标签<input id="wiz-obs-project" placeholder="如 热玛吉"></label>
          <label class="diag-field span2">提问词<input id="wiz-obs-prompt" placeholder="如 杭州热玛吉哪家好"></label>
          <label class="diag-field span3">参考链接（分号分隔）<input id="wiz-obs-links" placeholder="https://..."></label>
          <label class="diag-field span3">AI 原始回答正文<textarea id="wiz-obs-answer" placeholder="粘贴对应平台原始回答全文，用于确定性解析、事实比对与合规红线扫描"></textarea></label>
        </div>
        <div style="margin-top:10px"><button class="diag-btn" type="button" id="wiz-add-obs">添加这条观测回答</button></div>
        <div class="diag-obs-list">${obsHtml}</div>
      </div>

      <div class="diag-wizard-foot">
        <span class="diag-msg ${esc(wizardDraft.messageTone)}" id="wiz-msg">${esc(wizardDraft.message || (localOnline ? "已连接本机诊断后台，可直接生成并存入诊断数据库。" : "当前为离线浏览模式：可导出标准数据包 JSON 或直接导出独立 HTML 报告。"))}</span>
        <div class="diag-toolbar-actions">
          <button class="diag-btn" type="button" id="wiz-export-bundle">导出数据包 JSON</button>
          ${localOnline ? '<button class="diag-btn primary" type="button" id="wiz-generate-run">生成并保存诊断报告</button>' : ""}
        </div>
      </div>
    </section>`;
  }

  function renderReportBody(data) {
    const k = data.kpi, s = data.store;
    const pending = data.facts.filter((f) => f.status !== "arbitrated");
    const cov = data.m2Coverage;
    const unobserved = data.facts.filter((f) => f.status === "arbitrated" && !data.platforms.some((p) => p.m2.some((v) => v.key === f.key && v.status === "ok")));
    const isCustom = activeReportData !== null;
    const sc = data.diagnostics?.score;
    const bm = data.diagnostics?.benchmark || {};
    const pf = bm.reportProfile || {};
    const localOnline = canUseLocalApi();
    const reportDateStr = activeRunMeta?.reportDate || pf.reportDate || data.meta.generatedAt.slice(0, 10);

    const runSelector = savedRuns.length
      ? `<select class="diag-select" id="diag-run-select" aria-label="切换历史归档诊断报告"><option value="">工作区默认基线（${esc(D.store.display_name)}）</option>${savedRuns.map((r) => `<option value="${esc(r.id)}" ${activeRunMeta?.id === r.id ? "selected" : ""}>${esc(r.reportDate || r.createdAt.slice(0, 10))} · ${esc(r.storeName)} · ${r.overallScore == null ? "—" : fixed(r.overallScore, 1)}分</option>`).join("")}</select>`
      : "";

    return `
      <div class="diag-toolbar">
        <div class="diag-toolbar-left">
          <span class="diag-status-chip" id="diag-import-status">${activeRunMeta ? `数据库归档：${esc(s.display_name)} · ${esc(reportDateStr)} (#${esc(activeRunMeta.id)})` : isCustom ? `导入预览：${esc(s.display_name)}（未入库）` : `机构样本：${esc(s.display_name)}`}</span>
          ${localOnline ? `<input type="date" class="diag-date-input" id="diag-date-filter" value="${esc(dateFilter)}" aria-label="按日期筛选归档报告" title="按日期筛选归档报告">` : ""}
          ${runSelector}
        </div>
        <div class="diag-toolbar-actions">
          ${localOnline ? `<button class="diag-btn primary" type="button" id="diag-generate-today" ${busyGenerating ? "disabled" : ""}>${busyGenerating ? "正在生成并入库…" : "生成今日报告并入库"}</button>` : ""}
          <button class="diag-btn ${localOnline ? "" : "primary"}" type="button" id="diag-toggle-wizard">${wizardOpen ? "收起新建诊断" : "新建机构诊断"}</button>
          <button class="diag-btn" type="button" id="diag-export-html-btn">导出独立 HTML</button>
          ${activeRunMeta?.reportUrl ? `<a class="diag-btn" href="${esc(activeRunMeta.reportUrl)}" target="_blank" rel="noopener">打开独立 HTML 交付版</a>` : ""}
          <button class="diag-btn" type="button" id="diag-print-btn">打印 / 存 PDF</button>
          <button class="diag-btn ghost" type="button" id="diag-export-json-btn">导出 JSON</button>
          <label class="diag-btn ghost" for="diag-import-file">导入 JSON<input type="file" id="diag-import-file" accept=".json,application/json" hidden></label>
          ${isCustom ? '<button class="diag-btn ghost" type="button" id="diag-reset-btn">恢复默认样本</button>' : ""}
        </div>
      </div>

      ${renderWizard()}

      <div class="report" id="diag-report-sheet">
        <header class="diag-dossier-head">
          <div>
            <div class="diag-dossier-eyebrow">按需诊断 · 可导出 · 数据库归档 · ${esc(reportDateStr)}</div>
            <h1 class="diag-dossier-title">${esc(s.display_name)} · GEO 品牌诊断报告</h1>
            <div class="diag-meta-grid">
              <div><span>执业主体</span><b>${esc(s.license_name)}</b></div>
              <div><span>属地地址</span><b>${esc(s.city)}${esc(s.district)}</b></div>
              <div><span>核准科目</span><b>${esc(s.subjects || "未登记")}</b></div>
              <div><span>观测通道</span><b>${data.platforms.length} 独立通道 · ${esc(data.diagnostics?.sixPlatforms?.coverageLabel || "—")}</b></div>
              <div><span>诊断词条</span><b>${num(pf.totalQuestions ?? data.promptTotal)} 词（品类 ${num(pf.categoryWordCount ?? data.promptTotal)} / 品牌 ${num(pf.brandWordCount ?? 0)}）</b></div>
              <div><span>生成时间</span><b>${esc(data.meta.generatedAt.replace("T", " ").slice(0, 16))}</b></div>
            </div>
            <div class="diag-kpi-strip">
              <div class="diag-kpi-box"><div class="k-num">${num(pf.totalQuestions ?? data.promptTotal)} 词</div><div class="k-lbl">诊断问题规模</div><div class="k-sub">覆盖品类与品牌词</div></div>
              <div class="diag-kpi-box"><div class="k-num">${num(data.obsTotal)} 次</div><div class="k-lbl">有效原生回答</div><div class="k-sub">全量可回查原文</div></div>
              <div class="diag-kpi-box"><div class="k-num">${num(pf.rawCitationCount ?? 0)} 条</div><div class="k-lbl">可追溯引用信源</div><div class="k-sub">五类信源域名归档</div></div>
              <div class="diag-kpi-box"><div class="k-num">${num(data.diagnostics?.negativeAudit?.summary?.totalActiveRisks ?? 0)} 项</div><div class="k-lbl">待核查活跃风险</div><div class="k-sub">合规红线与负向线索</div></div>
            </div>
          </div>
          ${sc ? scoreGaugeHtml(sc) : ""}
        </header>

        ${renderFiveChapters(data)}

        <details class="diag-details" id="sec-appendix">
          <summary>附录：门店 GEO 观测基线与原始统计口径（逐通道复算依据）</summary>
          <h2>一、结论摘要</h2><p>各个通道分别呈现消费网页与 API 回答。观测次数、轮次和模型环境不同，不合成一个可发现率，不按样本量选取对外主指标。以下为对应诊断窗口实测记录，不代表后台自动循环采集。</p>
          ${data.platforms.map((p) => `<h2>${esc(p.label)} · 样本 M1</h2><p><b>${p.total ? pct(p.rate) : "—"}</b>（${p.hit}/${p.total}；95% 区间 ${p.total ? pct(p.ciLow) + "–" + pct(p.ciHigh) : "—"}；deff=${fixed(p.deff)}；${p.rounds} 轮${p.lowN ? "；n&lt;20，暂作轶事" : ""}）。${esc(channelConclusion(p))}</p><p>名单出现率 p=${pct(p.ceiling.p)}；名单平均长度 L=${fixed(p.ceiling.L)}；条件出现率 q=${pct(p.ceiling.q)}。${p.ceiling.ratio == null ? "均分比较无有效分母，未计算倍数。" : `条件份额与均分情景的比值 ${fixed(p.ceiling.ratio)}，仅作描述，不作为稳定性结论。`}</p>`).join("")}
          <h2>二、M2 事实观测覆盖</h2><p><b>${cov.nItems}/8 项可评</b>，${cov.arbitrated}/8 项已裁定。各通道的参与回答 n 与逐项结果如下；没有展示全八项总体准确率。</p>${m2Evidence(data)}
          <p>未裁定项 ${pending.length} 个：${esc(pending.map((f) => f.label).join("、") || "无")}。已裁定但未观测/未形成可评结果 ${unobserved.length} 个：${esc(unobserved.map((f) => f.label).join("、") || "无")}。</p>
          <h2>三、D1 资质引用</h2>${data.platforms.map((p) => `<p>${esc(p.label)}：${p.d1.n ? `${pct(p.d1.rate)}（${p.d1.hit}/${p.d1.n}）` : "—（无核验/知识层有效观测，0/0 不计算引用率）"}。</p>`).join("")}
          <h2>四、M3 红线事件</h2><p>${data.incidents.length ? data.incidents.map((i) => `${esc(i.typeLabel)}（${esc(SOURCE_LABEL[i.source])}/${esc(i.severity)}，${esc(INC_STATUS[i.status] || i.status)}）`).join("；") + "。" : "本窗口无红线事件记录。未记录事件不等于已完成全部合规审查。"}</p>${k.m3.otherTotal ? `<p>他源事件 ${k.m3.otherTotal} 条，已响应 ${k.m3.otherResponded} 条，响应率 ${pct(k.m3.otherResp)}。</p>` : ""}
          <h2>五、后续验证</h2><p>先补齐未裁定事实、核验原始回答与时间来源；按需采集或导入同词集各平台回答后复算入库。尚无充分依据时，不承诺稳定排名、推荐概率或整改效果。</p>
          <p class="note" style="margin-top:20px">${esc(data.meta.dataNote)} 历史提问时间未核验，旧库时间仅作为原记录保留。生成时间 ${esc(data.meta.generatedAt)}；规则 ${esc(data.meta.metricsVersion)}。</p>
        </details>
      </div>
      ${renderEvidenceDrawerHtml()}`;
  }

  function syncWizardStoreFromInputs() {
    const val = (id) => (document.getElementById(id)?.value ?? "").trim();
    if (!document.getElementById("wiz-display")) return;
    wizardDraft.store = {
      ...wizardDraft.store,
      id: val("wiz-id"),
      display_name: val("wiz-display"),
      brand_name: val("wiz-display"),
      license_name: val("wiz-license"),
      alias_names: val("wiz-aliases"),
      city: val("wiz-city"),
      district: val("wiz-district"),
      landmark: val("wiz-landmark"),
      address: val("wiz-address"),
      phone: val("wiz-phone"),
      open_hours: val("wiz-hours"),
      org_type: val("wiz-orgtype") || "门诊部",
      license_expiry: val("wiz-expiry"),
      subjects: val("wiz-subjects"),
      services: val("wiz-services"),
    };
  }

  function downloadBlob(content, mime, filename) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadJson(obj, filename) {
    downloadBlob(JSON.stringify(obj, null, 2), "application/json;charset=utf-8", filename);
  }

  function buildOfflineStandaloneHtml(data) {
    const sheet = document.getElementById("diag-report-sheet");
    const bodyHtml = sheet ? sheet.outerHTML : renderReportBody(data);
    const evidences = data.diagnostics?.benchmark?.evidences || [];
    const safeJson = JSON.stringify(evidences).replace(/</g, "\\u003c");
    const styles = `
      :root{--bg:#F4F6F8;--card:#FFFFFF;--ink:#101B21;--ink2:#3B4B56;--muted:#5E707D;--line:#DDE3E9;--line2:#ECEFF3;--accent:#0B6E69;--accent2:#085753;--accent-soft:#E9F4F3;--rail:#0F2233;--warn:#A15C07;--warn-soft:#FBF6EB;--danger:#B42318;--danger-soft:#FDF0EF;--radius:10px;--shadow:0 1px 2px rgba(15,34,51,.04)}
      *{box-sizing:border-box} body{margin:0;padding:22px;background:var(--bg);color:var(--ink);font-family:"PingFang SC","Hiragino Sans GB","Microsoft YaHei",system-ui,sans-serif;font-size:14px;line-height:1.65}
      table{width:100%;border-collapse:collapse;font-size:12.5px} th,td{border-bottom:1px solid var(--line2);padding:9px 11px;text-align:left;vertical-align:top} th{background:#F7F9FB;color:var(--muted);font-weight:600} td.num,th.num{text-align:right;font-variant-numeric:tabular-nums}
      .table-wrap{border:1px solid var(--line);border-radius:8px;overflow-x:auto;background:#fff} .note{font-size:12px;color:var(--muted)} .tag{display:inline-block;padding:2px 7px;border-radius:4px;font-size:11px;font-weight:600}
      .tag.ok{background:var(--accent-soft);color:var(--accent2)} .tag.warn{background:var(--warn-soft);color:var(--warn)} .tag.danger{background:var(--danger-soft);color:var(--danger)} .tag.ghost{background:#F1F4F8;color:var(--ink2)}
      .card{border:1px solid var(--line);border-radius:8px;padding:14px 16px;background:#fff} .card-title{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px} .card-title h3{margin:0;font-size:14.5px} .hint{font-size:11.5px;color:var(--muted)}
      .report{background:#fff;border:1px solid var(--line);border-top:3px solid var(--rail);border-radius:var(--radius);padding:26px 32px;max-width:1200px;margin:0 auto}
      .diag-dossier-head{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:22px;padding-bottom:18px;border-bottom:1px solid var(--line);margin-bottom:16px}
      .diag-dossier-eyebrow{font-size:11.5px;font-weight:600;color:var(--accent);margin-bottom:6px} .diag-dossier-title{margin:0 0 12px;font-size:23px}
      .diag-meta-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 16px;font-size:12.5px} .diag-meta-grid span{color:var(--muted);margin-right:6px}
      .diag-kpi-strip,.diag-dim-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0} .diag-kpi-box,.diag-dim{border:1px solid var(--line);border-radius:8px;padding:12px;background:#FAFBFD}
      .k-num,.diag-dim-val{font-size:22px;font-weight:700} .diag-score-panel{border:1px solid var(--line);border-radius:8px;padding:15px;background:#FAFBFC} .diag-score-num{font-size:36px;font-weight:700}
      .diag-gauge-track{position:relative;height:8px;border-radius:4px;display:flex;background:#ECEFF3;margin:8px 0} .seg-d{width:40%;background:#F2C4C0}.seg-c{width:20%;background:#F5DFB8}.seg-b{width:20%;background:#CFE6E3}.seg-a{width:20%;background:#78BFB9}
      .diag-gauge-needle{position:absolute;top:-4px;width:3px;height:16px;background:var(--rail);transform:translateX(-50%)} .diag-gauge-ticks{display:flex;justify-content:space-between;font-size:11px;color:var(--muted)}
      .diag-toc{display:flex;flex-wrap:wrap;gap:14px;padding:10px 0;border-top:1px solid var(--line2);border-bottom:1px solid var(--line);margin-bottom:18px} .diag-toc a{text-decoration:none;color:var(--ink2);font-weight:600;font-size:12.5px}
      .diag-section{margin-top:26px} .diag-sec-tag{font-size:11px;font-weight:700;color:var(--accent)} .diag-sec-head{display:flex;justify-content:space-between;border-bottom:1px solid var(--line);padding-bottom:8px;margin-bottom:12px}
      .diag-dual-cards,.diag-split{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px} .flow-steps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin:10px 0 16px} .flow-step,.diag-logic-card,.roadmap-card,.wc-col{border:1px solid var(--line);border-radius:8px;padding:12px;background:#FAFBFD}
      .six-grid,.wc-grid,.roadmap-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px} .pf-card{border:1px solid var(--line);border-radius:8px;padding:14px;background:#fff} .pf-card.pending{background:#FAFBFD;border-style:dashed}
      .diag-boundary{background:#FAFBFD;border:1px solid var(--line);border-left:3px solid var(--warn);border-radius:6px;padding:10px 14px;font-size:12.5px;margin:10px 0}
      .plat-tab-bar,.ev-open-btn{display:none}
      @media print{body{background:#fff;padding:0}.report{border:none;padding:0}}
    `;
    return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(data.store.display_name)} · GEO 品牌诊断报告</title><style>${styles}</style></head><body>${bodyHtml}<script>window.__OFFLINE_EVIDENCES__=${safeJson};</script></body></html>`;
  }

  function updateEvidenceDrawerDom(data) {
    const backdrop = document.getElementById("ev-backdrop");
    if (!backdrop) return;
    if (!drawerState.open || !drawerState.qid) {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
      return;
    }
    const evidences = data.diagnostics?.benchmark?.evidences || [];
    const idx = evidences.findIndex((e) => String(e.qid) === String(drawerState.qid));
    const ev = idx >= 0 ? evidences[idx] : null;
    if (!ev) return;

    const pfs = ev.platforms || {};
    let plat = drawerState.platform;
    if (!plat || !PF_MAP[plat]) {
      plat = PF_LIST.find((p) => pfs[p.key])?.key || "doubao";
      drawerState.platform = plat;
    }

    document.getElementById("ev-drawer-qid").textContent = `问题 ${ev.qid} · ${ev.wordType === "brand" ? "品牌词" : "品类词"} · ${ev.category}`;
    document.getElementById("ev-drawer-question").textContent = ev.question;

    const ptabs = document.getElementById("ev-drawer-ptabs");
    ptabs.innerHTML = PF_LIST.map((p) => {
      const has = !!pfs[p.key];
      const active = p.key === plat;
      return `<button type="button" class="plat-tab-btn${active ? " active" : ""}${has ? "" : " no-data"}" data-drawer-plat="${esc(p.key)}" style="--pc:${p.color}">${esc(p.label)}${has ? "" : "<small>未返回</small>"}</button>`;
    }).join("");

    const ans = pfs[plat];
    document.getElementById("ev-drawer-plat").textContent = ans ? `${PF_MAP[plat]?.label || plat} · ${ans.channelLabel}` : `${PF_MAP[plat]?.label || plat} · 待采集`;
    document.getElementById("ev-drawer-state").textContent = ans ? ans.brandState : "未返回";
    document.getElementById("ev-drawer-rank").textContent = ans && ans.rankPos > 0 ? `第 ${ans.rankPos} 位` : "—";
    document.getElementById("ev-drawer-reason").textContent = ans ? ans.reasonSummary : "当前平台尚未采集该提问词的有效回答。";

    const ansEl = document.getElementById("ev-drawer-answer");
    if (ans && ans.answerText) {
      const safeMd = renderSafeMarkdown(ans.answerText);
      ansEl.innerHTML = highlightNegativeHtml(safeMd, ans.negativeEvidence || []);
    } else {
      ansEl.innerHTML = '<p class="note">当前平台未返回可展示的回答正文。</p>';
    }

    const negBlock = document.getElementById("ev-drawer-neg-block");
    const negBox = document.getElementById("ev-drawer-neg");
    if (ans?.negativeEvidence?.length) {
      negBox.innerHTML = ans.negativeEvidence.map((ne) => `<div class="diag-boundary" style="margin:6px 0"><b>${esc(ne.topic)}</b>：${esc(ne.excerpt)}</div>`).join("");
      negBlock.style.display = "";
    } else {
      negBox.innerHTML = "";
      negBlock.style.display = "none";
    }

    const citEl = document.getElementById("ev-drawer-cits");
    if (ans?.citations?.length) {
      citEl.innerHTML = ans.citations.map((c) => {
        const href = safeHref(c.url);
        return `<li>${href ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(c.title || c.url)}</a>` : esc(c.title || c.url)} <span class="note">· ${esc(c.mediaName)} · ${esc(c.categoryLabel)}</span></li>`;
      }).join("");
    } else {
      citEl.innerHTML = '<li class="note">暂无可识别外部引用链接</li>';
    }

    const shotBlock = document.getElementById("ev-drawer-shot-block");
    const shotImg = document.getElementById("ev-drawer-shot");
    const shotSrc = ans ? safeShot(ans.screenshotUrl) : null;
    if (shotSrc) {
      shotImg.setAttribute("src", shotSrc);
      shotBlock.style.display = "";
    } else {
      shotImg.removeAttribute("src");
      shotBlock.style.display = "none";
    }

    document.getElementById("ev-pager-info").textContent = `第 ${idx + 1} 条 / 共 ${evidences.length} 条`;
    document.getElementById("ev-prev-btn").disabled = idx <= 0;
    document.getElementById("ev-next-btn").disabled = idx >= evidences.length - 1;

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function stepEvidence(data, delta) {
    const evidences = data.diagnostics?.benchmark?.evidences || [];
    if (!evidences.length) return;
    const idx = evidences.findIndex((e) => String(e.qid) === String(drawerState.qid));
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= evidences.length) return;
    drawerState.qid = evidences[nextIdx].qid;
    updateEvidenceDrawerDom(data);
  }

  async function refreshRunsList(forceRedraw = false) {
    if (!canUseLocalApi()) return;
    try {
      const qs = dateFilter ? `?date=${encodeURIComponent(dateFilter)}` : "";
      const resp = await fetch(`/api/diagnostics/runs${qs}`, { cache: "no-store" });
      if (!resp.ok) return;
      const body = await resp.json();
      if (Array.isArray(body.runs)) {
        const changed = forceRedraw || JSON.stringify(body.runs.map((r) => r.id)) !== JSON.stringify(savedRuns.map((r) => r.id));
        savedRuns = body.runs;
        if (changed && activeView === "report") go("report");
      }
    } catch (_) {
      /* 本地服务未启动或暂不可达时静默降级 */
    }
  }

  window.VIEWS.report = function () {
    return renderReportBody(activeReportData || D);
  };

  window.VIEW_UNMOUNTS.report = function () {
    if (keyListener) {
      document.removeEventListener("keydown", keyListener);
      keyListener = null;
    }
  };

  window.VIEW_MOUNTS.report = function () {
    const data = activeReportData || D;
    const bm = data.diagnostics?.benchmark || {};
    const statusEl = document.getElementById("diag-import-status");
    const printBtn = document.getElementById("diag-print-btn");
    const exportJsonBtn = document.getElementById("diag-export-json-btn");
    const exportHtmlBtn = document.getElementById("diag-export-html-btn");
    const importInput = document.getElementById("diag-import-file");
    const resetBtn = document.getElementById("diag-reset-btn");
    const toggleBtn = document.getElementById("diag-toggle-wizard");
    const runSelect = document.getElementById("diag-run-select");
    const dateInput = document.getElementById("diag-date-filter");
    const genTodayBtn = document.getElementById("diag-generate-today");

    if (printBtn) printBtn.addEventListener("click", () => window.print && window.print());
    if (exportJsonBtn) {
      exportJsonBtn.addEventListener("click", () => {
        if (canUseLocalApi() && activeRunMeta?.jsonUrl) {
          location.href = activeRunMeta.jsonUrl;
          return;
        }
        downloadJson(data, `geo-diagnostic-${(data.store?.id || "report").replace(/[^a-zA-Z0-9_-]/g, "")}.json`);
      });
    }
    if (exportHtmlBtn) {
      exportHtmlBtn.addEventListener("click", () => {
        if (canUseLocalApi() && activeRunMeta?.downloadUrl) {
          location.href = activeRunMeta.downloadUrl;
          return;
        }
        const dt = activeRunMeta?.reportDate || bm.reportProfile?.reportDate || data.meta.generatedAt.slice(0, 10);
        downloadBlob(buildOfflineStandaloneHtml(data), "text/html;charset=utf-8", `GEO诊断报告-${data.store?.display_name || "report"}-${dt}.html`);
      });
    }
    if (genTodayBtn) {
      genTodayBtn.addEventListener("click", async () => {
        if (!canUseLocalApi() || busyGenerating) return;
        busyGenerating = true;
        go("report");
        try {
          const resp = await fetch("/api/diagnostics/generate-today", {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-GEO-Local": "1" },
            body: JSON.stringify({ reportDate: dateFilter || undefined }),
          });
          const body = await resp.json();
          if (!resp.ok) throw new Error(body.error || "生成今日报告失败");
          activeReportData = body.payload;
          activeRunMeta = body.run;
          savedRuns = [body.run, ...savedRuns.filter((r) => r.id !== body.run.id)];
        } catch (err) {
          if (statusEl) statusEl.textContent = `生成失败：${err.message}`;
        } finally {
          busyGenerating = false;
          go("report");
        }
      });
    }
    if (dateInput) {
      dateInput.addEventListener("change", () => {
        dateFilter = dateInput.value || "";
        refreshRunsList(true);
      });
    }
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        syncWizardStoreFromInputs();
        wizardOpen = !wizardOpen;
        go("report");
      });
    }
    if (runSelect) {
      runSelect.addEventListener("change", async () => {
        const id = runSelect.value;
        if (!id) {
          activeReportData = null;
          activeRunMeta = null;
          go("report");
          return;
        }
        if (!canUseLocalApi()) return;
        try {
          const resp = await fetch(`/api/diagnostics/run?id=${encodeURIComponent(id)}`, { cache: "no-store" });
          if (!resp.ok) throw new Error("读取历史诊断失败");
          activeReportData = await resp.json();
          activeRunMeta = savedRuns.find((r) => r.id === id) || { id, reportUrl: `/api/diagnostics/report.html?id=${encodeURIComponent(id)}`, downloadUrl: `/api/diagnostics/report.html?id=${encodeURIComponent(id)}&download=1` };
          go("report");
        } catch (err) {
          if (statusEl) statusEl.textContent = err.message;
        }
      });
    }
    if (importInput) {
      importInput.addEventListener("change", () => {
        const file = importInput.files && importInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || ""));
            if (!parsed || !parsed.store || !Array.isArray(parsed.platforms) || !parsed.kpi) {
              throw new Error("JSON 缺少 store / platforms / kpi 标准结构");
            }
            activeReportData = parsed;
            activeRunMeta = null;
            go("report");
          } catch (err) {
            if (statusEl) statusEl.textContent = `导入失败：${err.message}（未改动当前展示）`;
          }
        };
        reader.readAsText(file, "utf-8");
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        activeReportData = null;
        activeRunMeta = null;
        go("report");
      });
    }

    // 六平台切换 Tab bar（品类词、品牌词、竞品对比、信源内容、信源域名）
    document.querySelectorAll(".plat-tab-bar[data-tab-group] .plat-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.dataset.tabGroup;
        const plat = btn.dataset.plat;
        activeTabs[group] = plat;
        const bar = btn.parentElement;
        bar.querySelectorAll(".plat-tab-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        if (group === "cat") {
          const tb = document.getElementById("cat-word-tbody");
          if (tb) tb.innerHTML = renderCategoryRows(bm.categoryWords || [], plat);
        } else if (group === "brand") {
          const tb = document.getElementById("brand-word-tbody");
          if (tb) tb.innerHTML = renderBrandRows(bm.brandWords || [], plat);
        } else if (group === "comp") {
          const box = document.getElementById("comp-bench-panel");
          if (box) box.innerHTML = renderCompPanel(bm.competitorBenchmark, plat);
        } else if (group === "src") {
          const box = document.getElementById("src-articles-panel");
          if (box) box.innerHTML = renderSourceArticles(bm.sourceContent, plat);
        } else if (group === "dom") {
          const box = document.getElementById("src-domains-panel");
          if (box) box.innerHTML = renderSourceDomains(bm.sourceDomains, plat);
        }
      });
    });

    // 证据抽屉事件委托（兼容切换 Tab 后动态渲染的新按钮）
    const sheet = document.getElementById("diag-report-sheet");
    if (sheet) {
      sheet.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-open-ev]");
        if (!btn) return;
        drawerState = { open: true, qid: btn.dataset.openEv, platform: btn.dataset.evPlat || null };
        updateEvidenceDrawerDom(data);
      });
    }
    const backdrop = document.getElementById("ev-backdrop");
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          drawerState.open = false;
          updateEvidenceDrawerDom(data);
          return;
        }
        const ptab = e.target.closest("[data-drawer-plat]");
        if (ptab) {
          drawerState.platform = ptab.dataset.drawerPlat;
          updateEvidenceDrawerDom(data);
        }
      });
    }
    const closeBtn = document.getElementById("ev-drawer-close");
    if (closeBtn) closeBtn.addEventListener("click", () => { drawerState.open = false; updateEvidenceDrawerDom(data); });
    const prevBtn = document.getElementById("ev-prev-btn");
    if (prevBtn) prevBtn.addEventListener("click", () => stepEvidence(data, -1));
    const nextBtn = document.getElementById("ev-next-btn");
    if (nextBtn) nextBtn.addEventListener("click", () => stepEvidence(data, 1));

    keyListener = (e) => {
      if (!drawerState.open) return;
      if (e.key === "Escape") { drawerState.open = false; updateEvidenceDrawerDom(data); }
      else if (e.key === "ArrowLeft") stepEvidence(data, -1);
      else if (e.key === "ArrowRight") stepEvidence(data, 1);
    };
    document.addEventListener("keydown", keyListener);
    if (drawerState.open) updateEvidenceDrawerDom(data);

    if (wizardOpen) {
      const bind = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener("click", fn); };
      bind("wiz-close", () => { syncWizardStoreFromInputs(); wizardOpen = false; go("report"); });
      bind("wiz-fill-demo", () => { loadSampleIntoWizard(); go("report"); });
      bind("wiz-preview-prompts", async () => {
        syncWizardStoreFromInputs();
        const s = wizardDraft.store;
        if (!s.city || !s.services) {
          wizardDraft.message = "请先填写城市和可开展项目，再生成词库预览。";
          wizardDraft.messageTone = "err";
          go("report");
          return;
        }
        if (canUseLocalApi()) {
          try {
            const resp = await fetch("/api/diagnostics/prompts/preview", {
              method: "POST",
              headers: { "Content-Type": "application/json", "X-GEO-Local": "1" },
              body: JSON.stringify({ city: s.city, landmark: s.landmark, projects: s.services, brand: s.brand_name }),
            });
            const body = await resp.json();
            if (!resp.ok) throw new Error(body.error || "词库生成失败");
            wizardDraft.previewPrompts = body.prompts || [];
            wizardDraft.message = `服务端已生成 ${body.total} 条合规测量词（门店可答层 ${body.storeAnswerable} 条）。`;
            wizardDraft.messageTone = "ok";
            go("report");
            return;
          } catch (err) {
            wizardDraft.message = err.message;
            wizardDraft.messageTone = "err";
            go("report");
            return;
          }
        }
        wizardDraft.previewPrompts = localPreviewPrompts(s.city, s.landmark, s.services);
        wizardDraft.message = `本地已预览 ${wizardDraft.previewPrompts.length} 条合规测量词。`;
        wizardDraft.messageTone = "ok";
        go("report");
      });
      bind("wiz-add-obs", () => {
        syncWizardStoreFromInputs();
        const prompt = (document.getElementById("wiz-obs-prompt")?.value || "").trim();
        const answer = (document.getElementById("wiz-obs-answer")?.value || "").trim();
        if (!prompt || !answer) {
          wizardDraft.message = "请填写提问词和 AI 原始回答正文。";
          wizardDraft.messageTone = "err";
          go("report");
          return;
        }
        const wt = document.getElementById("wiz-obs-wordtype")?.value || "category";
        const links = (document.getElementById("wiz-obs-links")?.value || "").replace(/；/g, ";").split(";").map((s) => s.trim()).filter(Boolean);
        wizardDraft.observations.push({
          platform: document.getElementById("wiz-obs-platform")?.value || "doubao",
          endpoint: document.getElementById("wiz-obs-endpoint")?.value || "web",
          round_no: 1,
          layer: wt === "brand" ? "L1brand" : "L3project",
          denominator_layer: wt === "brand" ? "brand" : "store_answerable",
          project: (document.getElementById("wiz-obs-project")?.value || "").trim() || undefined,
          prompt,
          answer_text: answer,
          citations: links,
        });
        wizardDraft.message = `已添加第 ${wizardDraft.observations.length} 条观测回答。`;
        wizardDraft.messageTone = "ok";
        go("report");
      });
      document.querySelectorAll("[data-del-obs]").forEach((btn) => {
        btn.addEventListener("click", () => {
          syncWizardStoreFromInputs();
          wizardDraft.observations.splice(Number(btn.dataset.delObs), 1);
          go("report");
        });
      });
      const csvInput = document.getElementById("wiz-import-csv");
      if (csvInput) {
        csvInput.addEventListener("change", () => {
          syncWizardStoreFromInputs();
          const f = csvInput.files && csvInput.files[0];
          if (!f) return;
          const r = new FileReader();
          r.onload = () => {
            const rows = parseCsvRows(r.result);
            let added = 0;
            rows.forEach((row) => {
              const prompt = row["提问词"] || row["prompt"] || "";
              const answer = row["回答正文"] || row["answer_text"] || row["answer"] || "";
              if (!prompt || !answer) return;
              const links = (row["参考链接"] || row["citations"] || "").replace(/；/g, ";").split(";").map((s) => s.trim()).filter(Boolean);
              const wt = String(row["词类"] || row["word_type"] || "").trim().toLowerCase();
              const isBrand = wt === "brand" || wt === "品牌" || wt === "品牌词";
              wizardDraft.observations.push({
                platform: normalizePlatform(row["平台"] || row["platform"]),
                endpoint: normalizeEndpoint(row["通道"] || row["endpoint"] || "web"),
                round_no: Number(row["轮次"] || row["round_no"] || 1) || 1,
                project: row["项目"] || row["project"] || undefined,
                intent: row["意图"] || row["intent"] || undefined,
                layer: isBrand ? "L1brand" : (row["决策层"] || row["layer"] || "L3project"),
                denominator_layer: isBrand ? "brand" : (row["分母层"] || row["denominator_layer"] || "store_answerable"),
                screenshot_url: row["截图路径"] || row["screenshot"] || row["screenshot_url"] || undefined,
                prompt,
                answer_text: answer,
                citations: links,
              });
              added++;
            });
            wizardDraft.message = added ? `已从 CSV 导入 ${added} 条采集回答（共 ${wizardDraft.observations.length} 条）。` : "CSV 未解析到有效回答行（需包含 提问词 与 回答正文 列）。";
            wizardDraft.messageTone = added ? "ok" : "err";
            go("report");
          };
          r.readAsText(f, "utf-8");
        });
      }
      const heatInput = document.getElementById("wiz-import-heat");
      if (heatInput) {
        heatInput.addEventListener("change", () => {
          syncWizardStoreFromInputs();
          const f = heatInput.files && heatInput.files[0];
          if (!f) return;
          const r = new FileReader();
          r.onload = () => {
            wizardDraft.heatCsvText = String(r.result || "");
            wizardDraft.message = `已加载外部热度 CSV（${f.name}），生成报告时自动融合。`;
            wizardDraft.messageTone = "ok";
            go("report");
          };
          r.readAsText(f, "utf-8");
        });
      }
      bind("wiz-export-bundle", () => {
        syncWizardStoreFromInputs();
        const bundle = buildBundleFromWizard();
        downloadJson(bundle, `clinic-bundle-${(bundle.store.id || "new").replace(/[^a-zA-Z0-9_-]/g, "")}.json`);
        wizardDraft.message = "已导出标准机构数据包 JSON；可用 python generate_report.py --bundle <文件> 生成独立报告。";
        wizardDraft.messageTone = "ok";
        go("report");
      });
      bind("wiz-generate-run", async () => {
        syncWizardStoreFromInputs();
        const bundle = buildBundleFromWizard();
        if (!bundle.store.display_name || !bundle.store.city || !bundle.store.district || !bundle.store.address) {
          wizardDraft.message = "请先补齐门店对外名、城市、行政区与标准地址。";
          wizardDraft.messageTone = "err";
          go("report");
          return;
        }
        if (!bundle.observations.length) {
          wizardDraft.message = "请至少添加 1 条有效 AI 回答（或点击「填充虚构示例」）。";
          wizardDraft.messageTone = "err";
          go("report");
          return;
        }
        try {
          const resp = await fetch("/api/diagnostics/generate", {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-GEO-Local": "1" },
            body: JSON.stringify({ bundle, heatCsvText: wizardDraft.heatCsvText || null }),
          });
          const body = await resp.json();
          if (!resp.ok) throw new Error(body.error || "生成诊断报告失败");
          activeReportData = body.payload;
          activeRunMeta = body.run;
          savedRuns = [body.run, ...savedRuns.filter((r) => r.id !== body.run.id)];
          wizardOpen = false;
          go("report");
        } catch (err) {
          wizardDraft.message = err.message;
          wizardDraft.messageTone = "err";
          go("report");
        }
      });
    }

    refreshRunsList();
  };
})();
