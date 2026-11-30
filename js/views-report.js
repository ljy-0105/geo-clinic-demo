/* 合规事件 + 医美机构临床检验单式诊断报告（Clinical Dossier） */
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
  const PF_MARK = {
    deepseek: "D", doubao: "豆", yuanbao: "元", kimi: "K", qwen: "千", wenxin: "文",
  };

  let activeReportData = null;
  let activeRunMeta = null;
  let savedRuns = [];
  let wizardOpen = false;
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
          <span class="note">按步骤填写机构档案、生成测量词库并录入各平台回答，即可复算生成独立诊断报告</span>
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
          : '<p class="note">点击「生成词库预览」按城市、商圈和已核准项目派生提问词；或直接导入团队整理好的 CSV 回答表。</p>'}
      </div>

      <div class="diag-wiz-step" style="margin-bottom:0">
        <div class="diag-wiz-step-title"><span><i class="diag-wiz-badge">3</i>录入 AI 平台原始回答（已添加 ${wizardDraft.observations.length} 条）</span></div>
        <div class="diag-form-grid">
          <label class="diag-field">平台<select id="wiz-obs-platform"><option value="deepseek">DeepSeek</option><option value="doubao" selected>豆包</option><option value="yuanbao">腾讯元宝</option><option value="kimi">Kimi</option><option value="qwen">通义千问</option><option value="wenxin">文心一言</option></select></label>
          <label class="diag-field">通道<select id="wiz-obs-endpoint"><option value="web" selected>网页端</option><option value="api">API</option><option value="app">App</option></select></label>
          <label class="diag-field">项目标签<input id="wiz-obs-project" placeholder="如 热玛吉"></label>
          <label class="diag-field span2">提问词<input id="wiz-obs-prompt" placeholder="如 杭州热玛吉哪家好"></label>
          <label class="diag-field">参考链接（分号分隔）<input id="wiz-obs-links" placeholder="https://..."></label>
          <label class="diag-field span3">AI 原始回答正文<textarea id="wiz-obs-answer" placeholder="粘贴对应平台原始回答全文，用于确定性解析、事实比对与合规红线扫描"></textarea></label>
        </div>
        <div style="margin-top:10px"><button class="diag-btn" type="button" id="wiz-add-obs">添加这条观测回答</button></div>
        <div class="diag-obs-list">${obsHtml}</div>
      </div>

      <div class="diag-wizard-foot">
        <span class="diag-msg ${esc(wizardDraft.messageTone)}" id="wiz-msg">${esc(wizardDraft.message || (localOnline ? "已连接本机诊断后台，可直接生成并保存独立 HTML 报告。" : "当前为离线浏览模式：导出标准数据包 JSON 后，用 python generate_report.py 生成独立报告。"))}</span>
        <div class="diag-toolbar-actions">
          <button class="diag-btn" type="button" id="wiz-export-bundle">导出数据包 JSON</button>
          ${localOnline ? '<button class="diag-btn primary" type="button" id="wiz-generate-run">生成并保存诊断报告</button>' : ""}
        </div>
      </div>
    </section>`;
  }

  function renderFourModules(data) {
    const diag = data.diagnostics;
    if (!diag || !diag.score) {
      return '<div class="diag-boundary">当前数据包未包含四模块诊断结构，请重新运行 export_web.py 或 generate_report.py 生成。</div>';
    }
    const sc = diag.score;
    const six = diag.sixPlatforms;
    const neg = diag.negativeAudit;
    const kw = diag.keywordAnalysis;
    const cit = diag.citations;
    const actions = diag.actionPlan || [];

    const dimsHtml = sc.dimensions.map((d) => `
      <div class="diag-dim ${d.status !== "measured" ? "not-measured" : ""}">
        <div class="diag-dim-head"><span>${esc(d.label)}</span><span class="tag ghost">权重 ${d.weight}%</span></div>
        <div class="diag-dim-val">${d.score == null ? "待测" : fixed(d.score, 1)}</div>
        <div class="diag-dim-bar"><i style="width:${d.score == null ? 0 : Math.min(100, Math.max(0, d.score))}%"></i></div>
        <p>${esc(d.summary)}</p>
      </div>`).join("");

    const sixHtml = six.items.map((pf) => {
      const mark = PF_MARK[pf.platform] || pf.label.slice(0, 1);
      if (pf.status !== "measured") {
        return `<article class="pf-card pending">
          <div class="pf-card-head">
            <div class="pf-identity"><span class="pf-mark ${esc(pf.platform)}">${esc(mark)}</span><h4>${esc(pf.label)}</h4></div>
            <span class="tag ghost">待采集</span>
          </div>
          <p class="note">${esc(pf.adapterNote)}</p>
          <span class="note">未采集平台不计 0 分，待登录后按同词集补采。</span>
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

    const negRows = [
      ...neg.incidents.map((i) => `<tr><td>${esc(i.typeLabel)}</td><td>${esc(SOURCE_LABEL[i.source] || i.source)}</td><td><span class="tag ${i.severity === "P0" ? "danger" : "warn"}">${esc(i.severity)}</span></td><td>事件台账 · ${esc(INC_STATUS[i.status] || i.status)}</td><td>${esc(i.evidence)}</td></tr>`),
      ...neg.autoFindings.map((f) => `<tr><td>${esc(f.typeLabel)}</td><td>${esc(SOURCE_LABEL[f.sourceType] || f.sourceType)}</td><td><span class="tag ${f.severity === "P0" ? "danger" : "warn"}">${esc(f.severity)}</span></td><td>AI 回答规则检出 · 待复核${f.observationId ? ` (#${f.observationId})` : ""}</td><td>${esc(f.evidence)}</td></tr>`),
      ...neg.externalScans.filter((x) => x.status === "hit").map((x) => `<tr><td>${esc(x.title || x.channel)}</td><td>${esc(SOURCE_LABEL[x.sourceType] || x.sourceType)}</td><td><span class="tag warn">${esc(x.severity || "P1")}</span></td><td>外部公开检索 · ${esc(x.reviewStatus)}</td><td>${esc(x.evidence || x.url || "")}</td></tr>`),
    ];

    const kwRows = kw.items.slice(0, 25).map((item) => `<tr>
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

    return `
      <nav class="diag-nav" aria-label="报告章节导航">
        <a href="#sec-score">机构综合得分</a>
        <a href="#sec-platforms">六大平台与信源</a>
        <a href="#sec-negative">负面与合规排查</a>
        <a href="#sec-keywords">关键词竞争分析</a>
        <a href="#sec-actions">优先整改清单</a>
        <a href="#sec-appendix">基线统计口径附录</a>
      </nav>

      <section class="diag-section" id="sec-score">
        <div class="diag-sec-head">
          <h3>一、机构综合得分</h3>
          <span class="sub">规则 ${esc(sc.ruleVersion)} · 确定性复算 · 与官网诊断分完全分离</span>
        </div>
        <div class="diag-dim-grid">${dimsHtml}</div>
        <div class="diag-boundary"><b>缺测与口径说明：</b>${esc(sc.formula)}。${sc.missingItems.length ? "当前缺口：" + esc(sc.missingItems.join("；")) + "。" : ""}</div>
      </section>

      <section class="diag-section" id="sec-platforms">
        <div class="diag-sec-head">
          <h3>二、六大平台表现与信源溯源</h3>
          <span class="sub">${esc(six.coverageLabel)} · 独立通道不混算</span>
        </div>
        <p class="note" style="margin-bottom:12px">${esc(six.channelDisciplineNotice)}</p>
        <div class="six-grid">${sixHtml}</div>
        <div class="diag-split">
          ${card("信源五类归档", `<p class="note" style="margin-bottom:10px">${esc(cit.note)}</p><div class="table-wrap"><table><thead><tr><th>分类</th><th class="num">条数</th><th class="num">占比</th></tr></thead><tbody>${cit.byCategory.map((c) => `<tr><td>${esc(c.label)}</td><td class="num">${c.count}</td><td class="num">${pct(c.share)}</td></tr>`).join("")}</tbody></table></div>`, `共 ${cit.total} 条引用`)}
          ${card("高频引用域名", cit.topDomains.length ? `<div class="table-wrap"><table><thead><tr><th>域名</th><th>分类</th><th class="num">次数</th></tr></thead><tbody>${cit.topDomains.map((d) => `<tr><td>${esc(d.domain)}</td><td><span class="tag ghost">${esc(d.categoryLabel)}</span></td><td class="num">${d.count}</td></tr>`).join("")}</tbody></table></div>` : '<p class="note">当前样本尚未落库外部引用 URL，接入网页参考链接采集后自动生成高频信源榜。</p>', "信源溯源")}
        </div>
      </section>

      <section class="diag-section" id="sec-negative">
        <div class="diag-sec-head">
          <h3>三、负面信息排查与合规红线</h3>
          <span class="sub">已排查 ${neg.scope.checkedCount}/${neg.scope.totalChannels} 类渠道 · 规则 ${esc(neg.ruleVersion)}</span>
        </div>
        <div class="diag-boundary">
          <b>检索边界声明：</b>${esc(neg.scope.boundaryNotice)}<br>
          <b>已排查：</b>${esc(neg.scope.checkedChannels.map((c) => `${c.label}(${c.count})`).join("、") || "无")} ｜
          <b>未排查：</b>${esc(neg.scope.uncheckedChannels.map((c) => c.label).join("、") || "无")}
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>风险类型 / 标题</th><th>归属</th><th>严重度</th><th>来源与状态</th><th>原文证据</th></tr></thead>
          <tbody>${negRows.join("") || '<tr><td colspan="5" class="note">已排查范围内暂未检出负面或合规红线线索（未排查渠道不可表述为无负面）。</td></tr>'}</tbody>
        </table></div>
      </section>

      <section class="diag-section" id="sec-keywords">
        <div class="diag-sec-head">
          <h3>四、${esc(kw.metricTitle)}</h3>
          <span class="sub">高优缺口 ${kw.summary.highPriorityGaps} 词 · 触发名单 ${kw.summary.listTriggerPrompts} 词</span>
        </div>
        <div class="diag-boundary">${esc(kw.boundaryNotice)}</div>
        <div class="table-wrap"><table>
          <thead><tr><th>提问词</th><th>项目</th><th>意图</th><th class="num">命中/观测</th><th>竞品密度</th><th>密度档位</th><th class="num">外部热度</th><th>优先建议</th></tr></thead>
          <tbody>${kwRows || '<tr><td colspan="8" class="note">暂无词库观测记录</td></tr>'}</tbody>
        </table></div>
      </section>

      <section class="diag-section" id="sec-actions">
        <div class="diag-sec-head">
          <h3>五、优先整改动作清单</h3>
          <span class="sub">规则证据驱动 · 按 P0 / P1 / P2 排序 · 区分自源与他源</span>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>级别</th><th>维度</th><th>整改项与责任边界</th><th>本次诊断依据</th><th>建议执行动作</th></tr></thead>
          <tbody>${actionRows || '<tr><td colspan="5" class="note">暂无自动生成的优先整改事项。</td></tr>'}</tbody>
        </table></div>
      </section>
    `;
  }

  function renderReportBody(data) {
    const k = data.kpi, s = data.store;
    const pending = data.facts.filter((f) => f.status !== "arbitrated");
    const cov = data.m2Coverage;
    const unobserved = data.facts.filter((f) => f.status === "arbitrated" && !data.platforms.some((p) => p.m2.some((v) => v.key === f.key && v.status === "ok")));
    const isCustom = activeReportData !== null;
    const sc = data.diagnostics?.score;
    const runSelector = savedRuns.length
      ? `<select class="diag-select" id="diag-run-select" aria-label="切换历史诊断报告"><option value="">工作区默认样本（${esc(D.store.display_name)}）</option>${savedRuns.map((r) => `<option value="${esc(r.id)}" ${activeRunMeta?.id === r.id ? "selected" : ""}>${esc(r.storeName)} · ${r.overallScore == null ? "—" : fixed(r.overallScore, 1)}分 (${esc(r.createdAt.slice(0, 10))})</option>`).join("")}</select>`
      : "";

    return `
      <div class="diag-toolbar">
        <span class="diag-status-chip" id="diag-import-status">${activeRunMeta ? `已存档诊断：${esc(s.display_name)} (#${esc(activeRunMeta.id)})` : isCustom ? `导入预览：${esc(s.display_name)}（仅内存）` : `工作区样本：${esc(s.display_name)}`}</span>
        <div class="diag-toolbar-actions">
          ${runSelector}
          <button class="diag-btn primary" type="button" id="diag-toggle-wizard">${wizardOpen ? "收起新建诊断" : "新建机构诊断"}</button>
          <button class="diag-btn" type="button" id="diag-print-btn">打印 / 导出 PDF</button>
          ${activeRunMeta?.reportUrl ? `<a class="diag-btn" href="${esc(activeRunMeta.reportUrl)}" target="_blank" rel="noopener">打开独立 HTML 交付版</a>` : ""}
          <button class="diag-btn ghost" type="button" id="diag-export-json-btn">导出 JSON</button>
          <label class="diag-btn ghost" for="diag-import-file">导入 JSON<input type="file" id="diag-import-file" accept=".json,application/json" hidden></label>
          ${isCustom ? '<button class="diag-btn ghost" type="button" id="diag-reset-btn">恢复默认样本</button>' : ""}
        </div>
      </div>

      ${renderWizard()}

      <div class="report">
        <header class="diag-dossier-head">
          <div>
            <h1 class="diag-dossier-title">${esc(s.display_name)} · GEO 智能诊断报告</h1>
            <div class="diag-meta-grid">
              <div><span>执业主体</span><b>${esc(s.license_name)}</b></div>
              <div><span>属地地址</span><b>${esc(s.city)}${esc(s.district)}</b></div>
              <div><span>核准科目</span><b>${esc(s.subjects || "未登记")}</b></div>
              <div><span>观测样本</span><b>${num(data.obsTotal)} 次（${data.platforms.length} 独立通道）</b></div>
              <div><span>平台覆盖</span><b>${esc(data.diagnostics?.sixPlatforms?.coverageLabel || "—")}</b></div>
              <div><span>生成时间</span><b>${esc(data.meta.generatedAt.replace("T", " ").slice(0, 16))}</b></div>
            </div>
          </div>
          ${sc ? scoreGaugeHtml(sc) : ""}
        </header>

        ${renderFourModules(data)}

        <details class="diag-details" id="sec-appendix">
          <summary>附录：门店 GEO 观测基线与原始统计口径（逐通道复算依据）</summary>
          <h2>一、结论摘要</h2><p>三个通道分别呈现消费网页与 API 回答。观测次数、轮次和模型环境不同，不合成一个可发现率，不按样本量选取对外主指标。以下为历史窗口样本，不代表今日自动采集已完成。</p>
          ${data.platforms.map((p) => `<h2>${esc(p.label)} · 样本 M1</h2><p><b>${p.total ? pct(p.rate) : "—"}</b>（${p.hit}/${p.total}；95% 区间 ${p.total ? pct(p.ciLow) + "–" + pct(p.ciHigh) : "—"}；deff=${fixed(p.deff)}；${p.rounds} 轮${p.lowN ? "；n&lt;20，暂作轶事" : ""}）。${esc(channelConclusion(p))}</p><p>名单出现率 p=${pct(p.ceiling.p)}；名单平均长度 L=${fixed(p.ceiling.L)}；条件出现率 q=${pct(p.ceiling.q)}。${p.ceiling.ratio == null ? "均分比较无有效分母，未计算倍数。" : `条件份额与均分情景的比值 ${fixed(p.ceiling.ratio)}，仅作描述，不作为稳定性结论。`}</p>`).join("")}
          <h2>二、M2 事实观测覆盖</h2><p><b>${cov.nItems}/8 项可评</b>，${cov.arbitrated}/8 项已裁定。各通道的参与回答 n 与逐项结果如下；没有展示全八项总体准确率。</p>${m2Evidence(data)}
          <p>未裁定项 ${pending.length} 个：${esc(pending.map((f) => f.label).join("、") || "无")}。已裁定但未观测/未形成可评结果 ${unobserved.length} 个：${esc(unobserved.map((f) => f.label).join("、") || "无")}。</p>
          <h2>三、D1 资质引用</h2>${data.platforms.map((p) => `<p>${esc(p.label)}：${p.d1.n ? `${pct(p.d1.rate)}（${p.d1.hit}/${p.d1.n}）` : "—（无核验/知识层有效观测，0/0 不计算引用率）"}。</p>`).join("")}
          <h2>四、M3 红线事件</h2><p>${data.incidents.length ? data.incidents.map((i) => `${esc(i.typeLabel)}（${esc(SOURCE_LABEL[i.source])}/${esc(i.severity)}，${esc(INC_STATUS[i.status] || i.status)}）`).join("；") + "。" : "本窗口无红线事件记录。未记录事件不等于已完成全部合规审查。"}</p>${k.m3.otherTotal ? `<p>他源事件 ${k.m3.otherTotal} 条，已响应 ${k.m3.otherResponded} 条，响应率 ${pct(k.m3.otherResp)}。</p>` : ""}
          <h2>五、后续验证</h2><p>先补齐未裁定事实、核验原始回答与时间来源；连接网页账号并进行每家一题试采后，按相同词集、单通道增加轮次。尚无充分依据时，不承诺稳定排名、推荐概率或整改效果。</p>
          <p class="note" style="margin-top:20px">${esc(data.meta.dataNote)} 历史提问时间未核验，旧库时间仅作为原记录保留。生成时间 ${esc(data.meta.generatedAt)}；规则 ${esc(data.meta.metricsVersion)}。</p>
        </details>
      </div>`;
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

  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function refreshRunsList() {
    if (!canUseLocalApi()) return;
    try {
      const resp = await fetch("/api/diagnostics/runs", { cache: "no-store" });
      if (!resp.ok) return;
      const body = await resp.json();
      if (Array.isArray(body.runs)) {
        const changed = JSON.stringify(body.runs.map((r) => r.id)) !== JSON.stringify(savedRuns.map((r) => r.id));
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

  window.VIEW_MOUNTS.report = function () {
    const printBtn = document.getElementById("diag-print-btn");
    const exportBtn = document.getElementById("diag-export-json-btn");
    const importInput = document.getElementById("diag-import-file");
    const resetBtn = document.getElementById("diag-reset-btn");
    const toggleBtn = document.getElementById("diag-toggle-wizard");
    const runSelect = document.getElementById("diag-run-select");
    const statusEl = document.getElementById("diag-import-status");

    if (printBtn) printBtn.addEventListener("click", () => window.print && window.print());
    if (exportBtn) {
      exportBtn.addEventListener("click", () => {
        const cur = activeReportData || D;
        downloadJson(cur, `geo-diagnostic-${(cur.store?.id || "report").replace(/[^a-zA-Z0-9_-]/g, "")}.json`);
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
          activeRunMeta = savedRuns.find((r) => r.id === id) || { id, reportUrl: `/api/diagnostics/report.html?id=${encodeURIComponent(id)}` };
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
        const links = (document.getElementById("wiz-obs-links")?.value || "").replace(/；/g, ";").split(";").map((s) => s.trim()).filter(Boolean);
        wizardDraft.observations.push({
          platform: document.getElementById("wiz-obs-platform")?.value || "doubao",
          endpoint: document.getElementById("wiz-obs-endpoint")?.value || "web",
          round_no: 1,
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
              wizardDraft.observations.push({
                platform: normalizePlatform(row["平台"] || row["platform"]),
                endpoint: normalizeEndpoint(row["通道"] || row["endpoint"] || "web"),
                round_no: Number(row["轮次"] || row["round_no"] || 1) || 1,
                project: row["项目"] || row["project"] || undefined,
                intent: row["意图"] || row["intent"] || undefined,
                denominator_layer: row["分母层"] || row["denominator_layer"] || "store_answerable",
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
