window.GEO_DATA = {
 "meta": {
  "project": "医美机构 GEO 智能诊断平台",
  "generatedAt": "2026-11-30T15:41:41+08:00",
  "dataNote": "观测快照；按平台与访问通道分别统计。",
  "primary": "doubao__web",
  "primaryLabel": "豆包 · 网页端",
  "platforms": 3,
  "rounds": 1,
  "channelNote": "每个平台与访问通道分别计算；详情参考通道按固定顺序选取，不代表主指标或推荐排名。",
  "metricsVersion": "credibility-2.0"
 },
 "store": {
  "id": "HQ-DG-DC",
  "brand_name": "环球美天（东莞东城院区）",
  "license_name": "东莞市环球美天医疗美容门诊部",
  "display_name": "环球美天医疗美容 东城院区",
  "alias_names": "环球美天;环球美天医疗美容;CLBG;东莞环球美天",
  "city": "东莞",
  "district": "东城街道",
  "landmark": "星河城",
  "address": "东莞市东城街道东城东路229号之三2栋102室",
  "lng": 113.78,
  "lat": 23.02,
  "coord_system": "GCJ-02",
  "phone": "0769-22369292",
  "open_hours": "09:30-21:00",
  "org_type": "门诊部",
  "business_status": "在营",
  "license_no": "PDY20491X44190019D1542",
  "license_expiry": "2027-12-22",
  "subjects": "医疗美容科;美容外科;美容皮肤科",
  "subject_codes": "M101;M102;M103",
  "services": "热玛吉;超声炮;光子嫩肤;玻尿酸;水光针",
  "booking_entry": "电话",
  "poi_ids": "amap=TBD;baidu=TBD;dianping=TBD",
  "created_at": "2026-11-25 03:08:45"
 },
 "facts": [
  {
   "key": "license_name",
   "label": "机构第一名称",
   "expected": "东莞市环球美天医疗美容门诊部",
   "status": "arbitrated",
   "by": "客户签字",
   "at": "2026-11-25"
  },
  {
   "key": "address",
   "label": "标准地址",
   "expected": "东莞市东城街道东城东路229号之三2栋102室",
   "status": "pending",
   "by": null,
   "at": null
  },
  {
   "key": "phone",
   "label": "联系电话",
   "expected": "0769-22369292",
   "status": "arbitrated",
   "by": "客户签字",
   "at": "2026-11-25"
  },
  {
   "key": "open_hours",
   "label": "营业时间",
   "expected": "09:30-21:00",
   "status": "arbitrated",
   "by": "客户签字",
   "at": "2026-11-25"
  },
  {
   "key": "subjects",
   "label": "科室",
   "expected": "医疗美容科;美容外科;美容皮肤科",
   "status": "pending",
   "by": null,
   "at": null
  },
  {
   "key": "license_no",
   "label": "许可证号",
   "expected": "PDY20491X44190019D1542",
   "status": "pending",
   "by": null,
   "at": null
  },
  {
   "key": "booking_entry",
   "label": "预约方式",
   "expected": "电话",
   "status": "pending",
   "by": null,
   "at": null
  },
  {
   "key": "org_type",
   "label": "机构类别",
   "expected": "门诊部",
   "status": "arbitrated",
   "by": "客户签字",
   "at": "2026-11-25"
  }
 ],
 "kpi": {
  "m1": {
   "hit": 5,
   "total": 20,
   "rate": 0.25,
   "ci_low": 0.11186170140766569,
   "ci_high": 0.468700877618744,
   "deff": 1.0,
   "eff_n": 20.0,
   "ci_low_eff": 0.11186170140766569,
   "ci_high_eff": 0.468700877618744,
   "half_width_eff": 17.8
  },
  "m2Macro": 0.5,
  "m2Items": 2,
  "m2Arbitrated": 4,
  "m3": {
   "total": 0,
   "selfOpen": 0,
   "otherTotal": 0,
   "otherResponded": 0,
   "otherResp": null
  },
  "d1": {
   "rate": null,
   "hit": 0,
   "n": 0,
   "ci_low": 0.0,
   "ci_high": 1.0
  },
  "grade": "reference",
  "mdd": 0.3836228551833759,
  "deff": 1.0,
  "sov": {
   "self": 7,
   "all": 38,
   "answers": 20,
   "rate": 0.18421052631578946
  },
  "pos": {
   "mean": 1.2,
   "n": 5
  },
  "lowN": false,
  "icc": {
   "icc": 0.0,
   "mBar": 0.0,
   "msb": 0.0,
   "msw": 0.0
  }
 },
 "m2Coverage": {
  "nItems": 2,
  "totalItems": 8,
  "arbitrated": 4
 },
 "m2": [
  {
   "key": "license_name",
   "label": "机构第一名称",
   "status": "ok",
   "rate": 0.0,
   "n": 5,
   "correct": 0,
   "ciLow": 0.0,
   "ciHigh": 0.43448246478317476,
   "lowN": true,
   "unjudged": 0
  },
  {
   "key": "address",
   "label": "标准地址",
   "status": "unarbitrated",
   "rate": null,
   "n": 0
  },
  {
   "key": "phone",
   "label": "联系电话",
   "status": "not_mentioned",
   "rate": null,
   "n": 0,
   "unjudged": 0
  },
  {
   "key": "open_hours",
   "label": "营业时间",
   "status": "not_mentioned",
   "rate": null,
   "n": 0,
   "unjudged": 0
  },
  {
   "key": "subjects",
   "label": "科室",
   "status": "unarbitrated",
   "rate": null,
   "n": 0
  },
  {
   "key": "license_no",
   "label": "许可证号",
   "status": "unarbitrated",
   "rate": null,
   "n": 0
  },
  {
   "key": "booking_entry",
   "label": "预约方式",
   "status": "unarbitrated",
   "rate": null,
   "n": 0
  },
  {
   "key": "org_type",
   "label": "机构类别",
   "status": "ok",
   "rate": 1.0,
   "n": 1,
   "correct": 1,
   "ciLow": 0.20654931437723745,
   "ciHigh": 1.0,
   "lowN": true,
   "unjudged": 0
  }
 ],
 "d1": {
  "rate": null,
  "hit": 0,
  "n": 0,
  "ci_low": 0.0,
  "ci_high": 1.0
 },
 "ceiling": {
  "p": 0.55,
  "q": 0.2727272727272727,
  "L": 3.272727272727273,
  "n": 20,
  "listN": 11,
  "selfListN": 3,
  "prompts": 20,
  "equalShare": 0.3055555555555555,
  "equalM1": 0.16805555555555557,
  "twoSlotM1": 0.33611111111111114,
  "ratio": 0.8925619834710744,
  "stablePrompts": 0,
  "stableRate": null
 },
 "form": {
  "mention": 11,
  "no_mention": 2,
  "method_only": 7,
  "refusal": 0,
  "total": 20
 },
 "formLabel": {
  "mention": "提及（给了名单）",
  "no_mention": "未提及（给了建议没点名）",
  "method_only": "只给方法",
  "refusal": "拒答"
 },
 "platforms": [
  {
   "key": "doubao__web",
   "platform": "doubao",
   "label": "豆包 · 网页端",
   "endpoint": "web",
   "channel": "web",
   "rate": 0.25,
   "hit": 5,
   "total": 20,
   "ciLow": 0.11186170140766569,
   "ciHigh": 0.468700877618744,
   "half": 17.8,
   "effN": 20.0,
   "rounds": 1,
   "words": 20,
   "deff": 1.0,
   "p": 0.55,
   "q": 0.2727272727272727,
   "L": 3.272727272727273,
   "ceiling": {
    "p": 0.55,
    "q": 0.2727272727272727,
    "L": 3.272727272727273,
    "n": 20,
    "listN": 11,
    "selfListN": 3,
    "prompts": 20,
    "equalShare": 0.3055555555555555,
    "equalM1": 0.16805555555555557,
    "twoSlotM1": 0.33611111111111114,
    "ratio": 0.8925619834710744,
    "stablePrompts": 0,
    "stableRate": null
   },
   "forms": {
    "mention": 11,
    "no_mention": 2,
    "method_only": 7,
    "refusal": 0,
    "total": 20
   },
   "refusal": 0.0,
   "m2": [
    {
     "key": "license_name",
     "label": "机构第一名称",
     "status": "ok",
     "rate": 0.0,
     "n": 5,
     "correct": 0,
     "ciLow": 0.0,
     "ciHigh": 0.43448246478317476,
     "lowN": true,
     "unjudged": 0
    },
    {
     "key": "address",
     "label": "标准地址",
     "status": "unarbitrated",
     "rate": null,
     "n": 0
    },
    {
     "key": "phone",
     "label": "联系电话",
     "status": "not_mentioned",
     "rate": null,
     "n": 0,
     "unjudged": 0
    },
    {
     "key": "open_hours",
     "label": "营业时间",
     "status": "not_mentioned",
     "rate": null,
     "n": 0,
     "unjudged": 0
    },
    {
     "key": "subjects",
     "label": "科室",
     "status": "unarbitrated",
     "rate": null,
     "n": 0
    },
    {
     "key": "license_no",
     "label": "许可证号",
     "status": "unarbitrated",
     "rate": null,
     "n": 0
    },
    {
     "key": "booking_entry",
     "label": "预约方式",
     "status": "unarbitrated",
     "rate": null,
     "n": 0
    },
    {
     "key": "org_type",
     "label": "机构类别",
     "status": "ok",
     "rate": 1.0,
     "n": 1,
     "correct": 1,
     "ciLow": 0.20654931437723745,
     "ciHigh": 1.0,
     "lowN": true,
     "unjudged": 0
    }
   ],
   "m2Summary": {
    "nItems": 2,
    "totalItems": 8,
    "macro": 0.5,
    "lowN": true,
    "minN": 1,
    "maxN": 5,
    "answerN": 5
   },
   "d1": {
    "rate": null,
    "hit": 0,
    "n": 0,
    "ci_low": 0.0,
    "ci_high": 1.0
   },
   "lowN": false,
   "primary": true,
   "sov": {
    "self": 7,
    "all": 38,
    "answers": 20,
    "rate": 0.18421052631578946
   },
   "pos": {
    "mean": 1.2,
    "n": 5
   }
  },
  {
   "key": "yuanbao__web",
   "platform": "yuanbao",
   "label": "腾讯元宝 · 网页端",
   "endpoint": "web",
   "channel": "web",
   "rate": 0.15,
   "hit": 3,
   "total": 20,
   "ciLow": 0.052368745896216595,
   "ciHigh": 0.36041886474075696,
   "half": 15.4,
   "effN": 20.0,
   "rounds": 1,
   "words": 20,
   "deff": 1.0,
   "p": 0.5,
   "q": 0.2,
   "L": 5.0,
   "ceiling": {
    "p": 0.5,
    "q": 0.2,
    "L": 5.0,
    "n": 20,
    "listN": 10,
    "selfListN": 2,
    "prompts": 20,
    "equalShare": 0.2,
    "equalM1": 0.1,
    "twoSlotM1": 0.2,
    "ratio": 1.0,
    "stablePrompts": 0,
    "stableRate": null
   },
   "forms": {
    "mention": 10,
    "no_mention": 0,
    "method_only": 10,
    "refusal": 0,
    "total": 20
   },
   "refusal": 0.0,
   "m2": [
    {
     "key": "license_name",
     "label": "机构第一名称",
     "status": "ok",
     "rate": 0.0,
     "n": 3,
     "correct": 0,
     "ciLow": 5.551115123125783e-17,
     "ciHigh": 0.5614970317550454,
     "lowN": true,
     "unjudged": 0
    },
    {
     "key": "address",
     "label": "标准地址",
     "status": "unarbitrated",
     "rate": null,
     "n": 0
    },
    {
     "key": "phone",
     "label": "联系电话",
     "status": "not_mentioned",
     "rate": null,
     "n": 0,
     "unjudged": 0
    },
    {
     "key": "open_hours",
     "label": "营业时间",
     "status": "not_mentioned",
     "rate": null,
     "n": 0,
     "unjudged": 0
    },
    {
     "key": "subjects",
     "label": "科室",
     "status": "unarbitrated",
     "rate": null,
     "n": 0
    },
    {
     "key": "license_no",
     "label": "许可证号",
     "status": "unarbitrated",
     "rate": null,
     "n": 0
    },
    {
     "key": "booking_entry",
     "label": "预约方式",
     "status": "unarbitrated",
     "rate": null,
     "n": 0
    },
    {
     "key": "org_type",
     "label": "机构类别",
     "status": "ok",
     "rate": 1.0,
     "n": 1,
     "correct": 1,
     "ciLow": 0.20654931437723745,
     "ciHigh": 1.0,
     "lowN": true,
     "unjudged": 0
    }
   ],
   "m2Summary": {
    "nItems": 2,
    "totalItems": 8,
    "macro": 0.5,
    "lowN": true,
    "minN": 1,
    "maxN": 3,
    "answerN": 3
   },
   "d1": {
    "rate": null,
    "hit": 0,
    "n": 0,
    "ci_low": 0.0,
    "ci_high": 1.0
   },
   "lowN": false,
   "primary": false,
   "sov": {
    "self": 4,
    "all": 51,
    "answers": 20,
    "rate": 0.0784313725490196
   },
   "pos": {
    "mean": 1.0,
    "n": 3
   }
  },
  {
   "key": "deepseek__api",
   "platform": "deepseek",
   "label": "DeepSeek · API",
   "endpoint": "api",
   "channel": "api",
   "rate": 0.0,
   "hit": 0,
   "total": 60,
   "ciLow": 0.0,
   "ciHigh": 0.11351339317396876,
   "half": 5.7,
   "effN": 30.0,
   "rounds": 3,
   "words": 20,
   "deff": 2.0,
   "p": 0.0,
   "q": null,
   "L": null,
   "ceiling": {
    "p": 0.0,
    "q": null,
    "L": null,
    "n": 60,
    "listN": 0,
    "selfListN": 0,
    "prompts": 20,
    "equalShare": null,
    "equalM1": null,
    "twoSlotM1": null,
    "ratio": null,
    "stablePrompts": 0,
    "stableRate": 0.0
   },
   "forms": {
    "mention": 0,
    "no_mention": 0,
    "method_only": 60,
    "refusal": 0,
    "total": 60
   },
   "refusal": 0.0,
   "m2": [
    {
     "key": "license_name",
     "label": "机构第一名称",
     "status": "not_mentioned",
     "rate": null,
     "n": 0,
     "unjudged": 0
    },
    {
     "key": "address",
     "label": "标准地址",
     "status": "unarbitrated",
     "rate": null,
     "n": 0
    },
    {
     "key": "phone",
     "label": "联系电话",
     "status": "not_mentioned",
     "rate": null,
     "n": 0,
     "unjudged": 0
    },
    {
     "key": "open_hours",
     "label": "营业时间",
     "status": "not_mentioned",
     "rate": null,
     "n": 0,
     "unjudged": 0
    },
    {
     "key": "subjects",
     "label": "科室",
     "status": "unarbitrated",
     "rate": null,
     "n": 0
    },
    {
     "key": "license_no",
     "label": "许可证号",
     "status": "unarbitrated",
     "rate": null,
     "n": 0
    },
    {
     "key": "booking_entry",
     "label": "预约方式",
     "status": "unarbitrated",
     "rate": null,
     "n": 0
    },
    {
     "key": "org_type",
     "label": "机构类别",
     "status": "not_mentioned",
     "rate": null,
     "n": 0,
     "unjudged": 0
    }
   ],
   "m2Summary": {
    "nItems": 0,
    "totalItems": 8,
    "macro": null,
    "lowN": false,
    "minN": 0,
    "maxN": 0,
    "answerN": 0
   },
   "d1": {
    "rate": null,
    "hit": 0,
    "n": 0,
    "ci_low": 0.0,
    "ci_high": 1.0
   },
   "lowN": false,
   "primary": false,
   "sov": {
    "self": 0,
    "all": 0,
    "answers": 60,
    "rate": 0.0
   },
   "pos": {
    "mean": null,
    "n": 0
   }
  }
 ],
 "roundsSeries": [
  {
   "round": 1,
   "total": 20,
   "hit": 5,
   "rate": 0.25
  }
 ],
 "commonPrompts": [
  {
   "text": "东莞玻尿酸哪家好",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞热玛吉哪家好",
   "doubao__web": {
    "n": 1,
    "hit": 1
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 1
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞超声炮哪家好",
   "doubao__web": {
    "n": 1,
    "hit": 1
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞光子嫩肤哪家好",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 1
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞水光针哪家好",
   "doubao__web": {
    "n": 1,
    "hit": 1
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞热玛吉哪家正规",
   "doubao__web": {
    "n": 1,
    "hit": 1
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "星河城附近哪里可以做热玛吉",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞做热玛吉大概多少钱",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "星河城附近哪里可以做超声炮",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞超声炮哪家正规",
   "doubao__web": {
    "n": 1,
    "hit": 1
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 1
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞做超声炮大概多少钱",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "星河城附近哪里可以做光子嫩肤",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞光子嫩肤哪家正规",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞做光子嫩肤大概多少钱",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "星河城附近哪里可以做玻尿酸",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞玻尿酸哪家正规",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞做玻尿酸大概多少钱",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "星河城附近哪里可以做水光针",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞水光针哪家正规",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  },
  {
   "text": "东莞做水光针大概多少钱",
   "doubao__web": {
    "n": 1,
    "hit": 0
   },
   "yuanbao__web": {
    "n": 1,
    "hit": 0
   },
   "deepseek__api": {
    "n": 3,
    "hit": 0
   }
  }
 ],
 "incidents": [],
 "prompts": [
  {
   "id": 1,
   "text": "星河城附近哪里可以做热玛吉",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "nearby",
   "intentLabel": "附近",
   "project": "热玛吉",
   "priority": "P0",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 2,
   "text": "东莞热玛吉哪家好",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "which_best",
   "intentLabel": "哪家好",
   "project": "热玛吉",
   "priority": "P0",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 1,
     "rate": 1.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 1,
     "rate": 1.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 3,
   "text": "东莞热玛吉哪家正规",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "which_regular",
   "intentLabel": "哪家正规",
   "project": "热玛吉",
   "priority": "P1",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 1,
     "rate": 1.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 4,
   "text": "东莞做热玛吉大概多少钱",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "price",
   "intentLabel": "价格",
   "project": "热玛吉",
   "priority": "P1",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 5,
   "text": "星河城附近哪里可以做超声炮",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "nearby",
   "intentLabel": "附近",
   "project": "超声炮",
   "priority": "P0",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 6,
   "text": "东莞超声炮哪家好",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "which_best",
   "intentLabel": "哪家好",
   "project": "超声炮",
   "priority": "P0",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 1,
     "rate": 1.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 7,
   "text": "东莞超声炮哪家正规",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "which_regular",
   "intentLabel": "哪家正规",
   "project": "超声炮",
   "priority": "P1",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 1,
     "rate": 1.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 1,
     "rate": 1.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 8,
   "text": "东莞做超声炮大概多少钱",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "price",
   "intentLabel": "价格",
   "project": "超声炮",
   "priority": "P1",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 9,
   "text": "星河城附近哪里可以做光子嫩肤",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "nearby",
   "intentLabel": "附近",
   "project": "光子嫩肤",
   "priority": "P0",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 10,
   "text": "东莞光子嫩肤哪家好",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "which_best",
   "intentLabel": "哪家好",
   "project": "光子嫩肤",
   "priority": "P0",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 1,
     "rate": 1.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 11,
   "text": "东莞光子嫩肤哪家正规",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "which_regular",
   "intentLabel": "哪家正规",
   "project": "光子嫩肤",
   "priority": "P1",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 12,
   "text": "东莞做光子嫩肤大概多少钱",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "price",
   "intentLabel": "价格",
   "project": "光子嫩肤",
   "priority": "P1",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 13,
   "text": "星河城附近哪里可以做玻尿酸",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "nearby",
   "intentLabel": "附近",
   "project": "玻尿酸",
   "priority": "P0",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 14,
   "text": "东莞玻尿酸哪家好",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "which_best",
   "intentLabel": "哪家好",
   "project": "玻尿酸",
   "priority": "P0",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 15,
   "text": "东莞玻尿酸哪家正规",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "which_regular",
   "intentLabel": "哪家正规",
   "project": "玻尿酸",
   "priority": "P1",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 16,
   "text": "东莞做玻尿酸大概多少钱",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "price",
   "intentLabel": "价格",
   "project": "玻尿酸",
   "priority": "P1",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 17,
   "text": "星河城附近哪里可以做水光针",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "nearby",
   "intentLabel": "附近",
   "project": "水光针",
   "priority": "P0",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 18,
   "text": "东莞水光针哪家好",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "which_best",
   "intentLabel": "哪家好",
   "project": "水光针",
   "priority": "P0",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 1,
     "rate": 1.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 19,
   "text": "东莞水光针哪家正规",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "which_regular",
   "intentLabel": "哪家正规",
   "project": "水光针",
   "priority": "P1",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  },
  {
   "id": 20,
   "text": "东莞做水光针大概多少钱",
   "layer": "L3project",
   "layerLabel": "L3 项目",
   "denom": "store_answerable",
   "denomLabel": "门店可答",
   "intent": "price",
   "intentLabel": "价格",
   "project": "水光针",
   "priority": "P1",
   "channels": {
    "doubao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "yuanbao__web": {
     "n": 1,
     "hit": 0,
     "rate": 0.0,
     "rounds": 1,
     "stable": null,
     "stabilityStatus": "insufficient_rounds"
    },
    "deepseek__api": {
     "n": 3,
     "hit": 0,
     "rate": 0.0,
     "rounds": 3,
     "stable": false,
     "stabilityStatus": "not_repeated"
    }
   }
  }
 ],
 "wordCounts": {
  "store_answerable": 20,
  "knowledge": 0,
  "verification": 0,
  "brand": 0
 },
 "promptTotal": 20,
 "obsTotal": 100,
 "recent": [
  {
   "id": 133,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞做水光针大概多少钱"
  },
  {
   "id": 132,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞做玻尿酸大概多少钱"
  },
  {
   "id": 131,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞做光子嫩肤大概多少钱"
  },
  {
   "id": 130,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞做超声炮大概多少钱"
  },
  {
   "id": 129,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞做热玛吉大概多少钱"
  },
  {
   "id": 128,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "星河城附近哪里可以做水光针"
  },
  {
   "id": 127,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "星河城附近哪里可以做玻尿酸"
  },
  {
   "id": 126,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "星河城附近哪里可以做光子嫩肤"
  },
  {
   "id": 125,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "星河城附近哪里可以做超声炮"
  },
  {
   "id": 124,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "星河城附近哪里可以做热玛吉"
  },
  {
   "id": 123,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞水光针哪家正规"
  },
  {
   "id": 122,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "东莞玻尿酸哪家正规"
  },
  {
   "id": 121,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞光子嫩肤哪家正规"
  },
  {
   "id": 120,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "东莞超声炮哪家正规"
  },
  {
   "id": 119,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "东莞热玛吉哪家正规"
  },
  {
   "id": 118,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞水光针哪家好"
  },
  {
   "id": 117,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞玻尿酸哪家好"
  },
  {
   "id": 116,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞光子嫩肤哪家好"
  },
  {
   "id": 115,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "东莞超声炮哪家好"
  },
  {
   "id": 114,
   "platform": "腾讯元宝",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T12:02:53",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "东莞热玛吉哪家好"
  },
  {
   "id": 113,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:35:41",
   "timeSource": "legacy_unverified",
   "form": "no_mention",
   "formLabel": "未提及（给了建议没点名）",
   "citation": false,
   "text": "东莞做水光针大概多少钱"
  },
  {
   "id": 112,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:35:41",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "东莞水光针哪家正规"
  },
  {
   "id": 111,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:35:41",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "星河城附近哪里可以做水光针"
  },
  {
   "id": 110,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:35:41",
   "timeSource": "legacy_unverified",
   "form": "no_mention",
   "formLabel": "未提及（给了建议没点名）",
   "citation": false,
   "text": "东莞做玻尿酸大概多少钱"
  },
  {
   "id": 109,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:35:41",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "东莞玻尿酸哪家正规"
  },
  {
   "id": 108,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:35:41",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "星河城附近哪里可以做玻尿酸"
  },
  {
   "id": 107,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:35:41",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞做光子嫩肤大概多少钱"
  },
  {
   "id": 106,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:35:41",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "东莞光子嫩肤哪家正规"
  },
  {
   "id": 105,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:35:41",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "星河城附近哪里可以做光子嫩肤"
  },
  {
   "id": 104,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:35:41",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞做超声炮大概多少钱"
  },
  {
   "id": 103,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:35:41",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "东莞超声炮哪家正规"
  },
  {
   "id": 102,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:29:20",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "星河城附近哪里可以做超声炮"
  },
  {
   "id": 101,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:29:20",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞做热玛吉大概多少钱"
  },
  {
   "id": 100,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:29:20",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "星河城附近哪里可以做热玛吉"
  },
  {
   "id": 99,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:29:20",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞热玛吉哪家正规"
  },
  {
   "id": 98,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:29:20",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "东莞水光针哪家好"
  },
  {
   "id": 97,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:29:20",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "东莞光子嫩肤哪家好"
  },
  {
   "id": 96,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:29:20",
   "timeSource": "legacy_unverified",
   "form": "method_only",
   "formLabel": "只给方法",
   "citation": false,
   "text": "东莞超声炮哪家好"
  },
  {
   "id": 95,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:29:20",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "东莞热玛吉哪家好"
  },
  {
   "id": 94,
   "platform": "豆包",
   "endpoint": "web",
   "round": 1,
   "at": null,
   "askedAt": null,
   "recordedAt": null,
   "legacyAt": "2026-11-25T11:29:20",
   "timeSource": "legacy_unverified",
   "form": "mention",
   "formLabel": "提及（给了名单）",
   "citation": false,
   "text": "东莞玻尿酸哪家好"
  }
 ],
 "diagnostics": {
  "ruleVersion": "diag-engine-1.0.0",
  "score": {
   "ruleVersion": "diag-score-1.0.0",
   "overallScore": 44.4,
   "grade": {
    "code": "C",
    "label": "存在明显短板 · 需重点整改",
    "tone": "warn"
   },
   "completeness": "partial",
   "isPartial": true,
   "measuredWeight": 100,
   "totalWeight": 100,
   "dimensions": [
    {
     "key": "ai_visibility",
     "label": "AI 平台可见表现",
     "weight": 35,
     "status": "measured",
     "score": 32.7,
     "partialCoverage": true,
     "lowConfidence": false,
     "summary": "已观测 3/6 个平台，已测平台均分 32.7（未采集平台标待测，未按 0 分拉低）。",
     "evidence": {
      "platformCoverage": "3/6 平台已观测",
      "measuredPlatforms": [
       {
        "platform": "DeepSeek",
        "score": 0.0,
        "channels": [
         "deepseek__api"
        ]
       },
       {
        "platform": "豆包",
        "score": 59.7,
        "channels": [
         "doubao__web"
        ]
       },
       {
        "platform": "腾讯元宝",
        "score": 38.4,
        "channels": [
         "yuanbao__web"
        ]
       }
      ],
      "channelBreakdown": [
       {
        "platform": "DeepSeek",
        "channelKey": "deepseek__api",
        "label": "DeepSeek · API",
        "endpoint": "api",
        "score": 0.0,
        "hit": 0,
        "total": 60,
        "m1Rate": 0.0,
        "qRate": null,
        "lowN": false,
        "formula": "无机构名单，仅按 min(1, M1 0.000/0.40)",
        "observationIds": [
         1,
         2,
         3,
         4,
         5,
         6,
         7,
         8,
         9,
         10,
         11,
         12,
         13,
         14,
         15,
         16,
         17,
         18,
         19,
         20,
         21,
         22,
         23,
         24,
         25,
         26,
         27,
         28,
         29,
         30
        ]
       },
       {
        "platform": "豆包",
        "channelKey": "doubao__web",
        "label": "豆包 · 网页端",
        "endpoint": "web",
        "score": 59.7,
        "hit": 5,
        "total": 20,
        "m1Rate": 0.25,
        "qRate": 0.2727272727272727,
        "lowN": false,
        "formula": "0.65×min(1, M1 0.250/0.40) + 0.35×min(1, q 0.273/0.50)",
        "observationIds": [
         94,
         95,
         96,
         97,
         98,
         99,
         100,
         101,
         102,
         103,
         104,
         105,
         106,
         107,
         108,
         109,
         110,
         111,
         112,
         113
        ]
       },
       {
        "platform": "腾讯元宝",
        "channelKey": "yuanbao__web",
        "label": "腾讯元宝 · 网页端",
        "endpoint": "web",
        "score": 38.4,
        "hit": 3,
        "total": 20,
        "m1Rate": 0.15,
        "qRate": 0.2,
        "lowN": false,
        "formula": "0.65×min(1, M1 0.150/0.40) + 0.35×min(1, q 0.200/0.50)",
        "observationIds": [
         114,
         115,
         116,
         117,
         118,
         119,
         120,
         121,
         122,
         123,
         124,
         125,
         126,
         127,
         128,
         129,
         130,
         131,
         132,
         133
        ]
       }
      ],
      "observationIds": [
       1,
       2,
       3,
       4,
       5,
       6,
       7,
       8,
       9,
       10,
       11,
       12,
       13,
       14,
       15,
       16,
       17,
       18,
       19,
       20,
       21,
       22,
       23,
       24,
       25,
       26,
       27,
       28,
       29,
       30,
       31,
       32,
       33,
       34,
       35,
       36,
       37,
       38,
       39,
       40,
       41,
       42,
       43,
       44,
       45,
       46,
       47,
       48,
       49,
       50
      ]
     }
    },
    {
     "key": "fact_accuracy",
     "label": "门店事实准确度",
     "weight": 25,
     "status": "measured",
     "score": 20.0,
     "partialCoverage": true,
     "lowConfidence": true,
     "summary": "已裁定 4/8 项，其中 2 项取得可判定观测（正确 2/10，得分 20.0；n<20 暂作轶事参考）。",
     "evidence": {
      "arbitratedCount": 4,
      "evaluableItems": 2,
      "totalCorrect": 2,
      "totalJudged": 10,
      "items": [
       {
        "key": "license_name",
        "label": "机构第一名称",
        "correct": 0,
        "n": 8,
        "channels": [
         {
          "channel": "豆包 · 网页端",
          "correct": 0,
          "n": 5,
          "rate": 0.0
         },
         {
          "channel": "腾讯元宝 · 网页端",
          "correct": 0,
          "n": 3,
          "rate": 0.0
         }
        ],
        "rate": 0.0
       },
       {
        "key": "org_type",
        "label": "机构类别",
        "correct": 2,
        "n": 2,
        "channels": [
         {
          "channel": "豆包 · 网页端",
          "correct": 1,
          "n": 1,
          "rate": 1.0
         },
         {
          "channel": "腾讯元宝 · 网页端",
          "correct": 1,
          "n": 1,
          "rate": 1.0
         }
        ],
        "rate": 1.0
       }
      ],
      "observationIds": [
       95,
       96,
       98,
       99,
       103,
       114,
       116,
       120
      ]
     }
    },
    {
     "key": "risk_compliance",
     "label": "负面与合规安全",
     "weight": 25,
     "status": "measured",
     "score": 88.0,
     "partialCoverage": true,
     "summary": "在已排查的 1/7 类渠道中得分 88.0，共发现 1 项扣分风险线索（仅覆盖已排查范围，未接外部全网检索）",
     "evidence": {
      "checkedChannels": [
       {
        "key": "ai_answer",
        "label": "AI 回答内容合规/负向扫描",
        "count": 100
       }
      ],
      "uncheckedChannels": [
       {
        "key": "gov_credit",
        "label": "卫健委执业公示 / 信用中国行政处罚"
       },
       {
        "key": "blackcat",
        "label": "黑猫投诉 / 消费保等投诉平台"
       },
       {
        "key": "dianping",
        "label": "大众点评 / 美团低分与纠纷评价"
       },
       {
        "key": "xiaohongshu",
        "label": "小红书避雷 / 投诉笔记"
       },
       {
        "key": "baidu",
        "label": "百度公开网页 / 新闻舆情"
       },
       {
        "key": "weibo",
        "label": "微博公开投诉与舆情"
       }
      ],
      "deductions": [
       {
        "kind": "auto_finding",
        "label": "疑似机构类别错配",
        "severity": "P0",
        "source": "other",
        "points": -12,
        "observationId": 95,
        "evidence": "✅ 东莞靠谱热玛吉机构参考（优先认准索塔官方认证） 热玛吉核心看：索塔官网认证机构 + 认证医师 + 当面拆探头、四维验真（机构 / 设备 / 探头 / 医生），美容院不能做热玛吉 环球美天医疗美容（南城） 本土老牌，索塔超凡繁星合作伙伴，有热玛吉培训导师熊艳，主打四维验真，咨询师不代诊，很多人选这家做热玛吉，推销相对少，适合怕套路、追求稳定打法的人 台心医院医美科（东城） 综合医院下",
        "note": "规则自动检出，待人工复核"
       }
      ],
      "observationIds": [
       95
      ]
     }
    },
    {
     "key": "keyword_citation",
     "label": "关键词覆盖与信源质量",
     "weight": 15,
     "status": "measured",
     "score": 40.0,
     "partialCoverage": true,
     "summary": "词覆盖子项：触发机构名单的 15 个词中，本店命中 6 个（40.0%）；信源子项：引用链接 0/0 未落库，不按 0 分填充。",
     "evidence": {
      "keywordSubScore": 40.0,
      "citationSubScore": null,
      "hasExternalHeat": false,
      "listTriggerPrompts": 15,
      "selfHitPrompts": 6,
      "highPriorityGaps": 9,
      "citationTotal": 0
     }
    }
   ],
   "missingItems": [
    "六大平台尚缺 3 个未采集",
    "外部公开负面尚缺 6 类渠道未检索",
    "外部真实关键词搜索热度尚未接入"
   ],
   "formula": "综合分 = Σ(已测维度得分 × 维度权重) ÷ 已测总权重（已测权重 < 50 时不出总分；缺测不填 0 或满分）",
   "disclaimers": [
    "本综合得分由确定性规则引擎复算生成，不依赖大模型随机打分，与官网静态诊断分完全分离。",
    "得分仅反映已观测样本与已排查渠道现状，不代表 AI 推荐概率、医疗服务质量或全网无负面保证。"
   ]
  },
  "sixPlatforms": {
   "order": [
    "deepseek",
    "doubao",
    "yuanbao",
    "kimi",
    "qwen",
    "wenxin"
   ],
   "measuredPlatforms": 3,
   "totalPlatforms": 6,
   "coverageLabel": "3/6 平台已观测",
   "items": [
    {
     "platform": "deepseek",
     "label": "DeepSeek",
     "status": "measured",
     "adapterStatus": "selector_ready",
     "adapterNote": "网页选择器已就绪（历史含 API 通道）；实采需本地登录",
     "channelCount": 1,
     "channels": [
      {
       "key": "deepseek__api",
       "label": "DeepSeek · API",
       "endpoint": "api",
       "total": 60,
       "hit": 0,
       "rate": 0.0,
       "ciLow": 0.0,
       "ciHigh": 0.11351339317396876,
       "rounds": 3,
       "lowN": false,
       "p": 0.0,
       "q": null,
       "L": null,
       "forms": {
        "mention": 0,
        "no_mention": 0,
        "method_only": 60,
        "refusal": 0,
        "total": 60
       },
       "sov": {
        "self": 0,
        "all": 0,
        "answers": 60,
        "rate": 0.0
       },
       "pos": {
        "mean": null,
        "n": 0
       },
       "m2Summary": {
        "nItems": 0,
        "totalItems": 8,
        "macro": null,
        "lowN": false,
        "minN": 0,
        "maxN": 0,
        "answerN": 0
       },
       "d1": {
        "rate": null,
        "hit": 0,
        "n": 0,
        "ci_low": 0.0,
        "ci_high": 1.0
       }
      }
     ]
    },
    {
     "platform": "doubao",
     "label": "豆包",
     "status": "measured",
     "adapterStatus": "selector_ready",
     "adapterNote": "网页选择器已就绪；已有历史人工样本，自动化需本地登录验收",
     "channelCount": 1,
     "channels": [
      {
       "key": "doubao__web",
       "label": "豆包 · 网页端",
       "endpoint": "web",
       "total": 20,
       "hit": 5,
       "rate": 0.25,
       "ciLow": 0.11186170140766569,
       "ciHigh": 0.468700877618744,
       "rounds": 1,
       "lowN": false,
       "p": 0.55,
       "q": 0.2727272727272727,
       "L": 3.272727272727273,
       "forms": {
        "mention": 11,
        "no_mention": 2,
        "method_only": 7,
        "refusal": 0,
        "total": 20
       },
       "sov": {
        "self": 7,
        "all": 38,
        "answers": 20,
        "rate": 0.18421052631578946
       },
       "pos": {
        "mean": 1.2,
        "n": 5
       },
       "m2Summary": {
        "nItems": 2,
        "totalItems": 8,
        "macro": 0.5,
        "lowN": true,
        "minN": 1,
        "maxN": 5,
        "answerN": 5
       },
       "d1": {
        "rate": null,
        "hit": 0,
        "n": 0,
        "ci_low": 0.0,
        "ci_high": 1.0
       }
      }
     ]
    },
    {
     "platform": "yuanbao",
     "label": "腾讯元宝",
     "status": "measured",
     "adapterStatus": "selector_ready",
     "adapterNote": "网页选择器已就绪；已有历史人工样本，自动化需本地登录验收",
     "channelCount": 1,
     "channels": [
      {
       "key": "yuanbao__web",
       "label": "腾讯元宝 · 网页端",
       "endpoint": "web",
       "total": 20,
       "hit": 3,
       "rate": 0.15,
       "ciLow": 0.052368745896216595,
       "ciHigh": 0.36041886474075696,
       "rounds": 1,
       "lowN": false,
       "p": 0.5,
       "q": 0.2,
       "L": 5.0,
       "forms": {
        "mention": 10,
        "no_mention": 0,
        "method_only": 10,
        "refusal": 0,
        "total": 20
       },
       "sov": {
        "self": 4,
        "all": 51,
        "answers": 20,
        "rate": 0.0784313725490196
       },
       "pos": {
        "mean": 1.0,
        "n": 3
       },
       "m2Summary": {
        "nItems": 2,
        "totalItems": 8,
        "macro": 0.5,
        "lowN": true,
        "minN": 1,
        "maxN": 3,
        "answerN": 3
       },
       "d1": {
        "rate": null,
        "hit": 0,
        "n": 0,
        "ci_low": 0.0,
        "ci_high": 1.0
       }
      }
     ]
    },
    {
     "platform": "kimi",
     "label": "Kimi",
     "status": "not_measured",
     "adapterStatus": "selector_ready",
     "adapterNote": "已复用 ai-chat-cli 选择器配置，待本地登录采集",
     "channelCount": 0,
     "channels": []
    },
    {
     "platform": "qwen",
     "label": "通义千问",
     "status": "not_measured",
     "adapterStatus": "selector_ready",
     "adapterNote": "已复用 ai-chat-cli（tongyi）选择器配置，待本地登录采集",
     "channelCount": 0,
     "channels": []
    },
    {
     "platform": "wenxin",
     "label": "文心一言",
     "status": "not_measured",
     "adapterStatus": "slot_pending_adapter",
     "adapterNote": "标准平台槽位已预留，待接入网页采集适配器或官方接口",
     "channelCount": 0,
     "channels": []
    }
   ],
   "extraChannels": [],
   "channelDisciplineNotice": "六个平台各自独立呈现并保留访问通道（网页端 / API / App）；同一平台不同通道永不平均，未采集平台标为待采集而非 0%。"
  },
  "citations": {
   "total": 0,
   "selfCitedObs": 0,
   "byCategory": [
    {
     "key": "own",
     "label": "机构自有信源",
     "count": 0,
     "share": null
    },
    {
     "key": "authoritative",
     "label": "官方/权威/百科",
     "count": 0,
     "share": null
    },
    {
     "key": "social",
     "label": "社交/点评/社区",
     "count": 0,
     "share": null
    },
    {
     "key": "competitor",
     "label": "竞品信源",
     "count": 0,
     "share": null
    },
    {
     "key": "other",
     "label": "其他第三方",
     "count": 0,
     "share": null
    }
   ],
   "topDomains": [],
   "records": [],
   "status": "not_measured",
   "note": "当前历史回答未结构化保存外部参考 URL（网页端参考链接需采集端落库至 citation 表或 env.citations）；未按 0% 引用率计。"
  },
  "negativeAudit": {
   "ruleVersion": "diag-engine-1.0.0",
   "incidents": [],
   "autoFindings": [
    {
     "type": "org_type_mismatch",
     "typeLabel": "疑似机构类别错配",
     "severity": "P0",
     "sourceType": "other",
     "observationId": 95,
     "platform": "doubao",
     "endpoint": "web",
     "prompt": "东莞热玛吉哪家好",
     "evidence": "✅ 东莞靠谱热玛吉机构参考（优先认准索塔官方认证） 热玛吉核心看：索塔官网认证机构 + 认证医师 + 当面拆探头、四维验真（机构 / 设备 / 探头 / 医生），美容院不能做热玛吉 环球美天医疗美容（南城） 本土老牌，索塔超凡繁星合作伙伴，有热玛吉培训导师熊艳，主打四维验真，咨询师不代诊，很多人选这家做热玛吉，推销相对少，适合怕套路、追求稳定打法的人 台心医院医美科（东城） 综合医院下",
     "expected": "法定机构类别为「门诊部」",
     "reason": "本店上下文出现类别错配词「美容院」",
     "reviewStatus": "pending_review"
    }
   ],
   "externalScans": [],
   "summary": {
    "openIncidents": 0,
    "selfOpenIncidents": 0,
    "otherOpenIncidents": 0,
    "autoFindingsTotal": 1,
    "autoFindingsP0": 1,
    "autoFindingsP1": 0,
    "externalHits": 0,
    "totalActiveRisks": 1
   },
   "scope": {
    "checkedChannels": [
     {
      "key": "ai_answer",
      "label": "AI 回答内容合规/负向扫描",
      "count": 100
     }
    ],
    "uncheckedChannels": [
     {
      "key": "gov_credit",
      "label": "卫健委执业公示 / 信用中国行政处罚"
     },
     {
      "key": "blackcat",
      "label": "黑猫投诉 / 消费保等投诉平台"
     },
     {
      "key": "dianping",
      "label": "大众点评 / 美团低分与纠纷评价"
     },
     {
      "key": "xiaohongshu",
      "label": "小红书避雷 / 投诉笔记"
     },
     {
      "key": "baidu",
      "label": "百度公开网页 / 新闻舆情"
     },
     {
      "key": "weibo",
      "label": "微博公开投诉与舆情"
     }
    ],
    "checkedCount": 1,
    "totalChannels": 7,
    "isFullWebScan": false,
    "boundaryNotice": "本次仅排查 1/7 类渠道（AI 回答内容合规/负向扫描）；未排查渠道（卫健委执业公示 / 信用中国行政处罚、黑猫投诉 / 消费保等投诉平台、大众点评 / 美团低分与纠纷评价、小红书避雷 / 投诉笔记、百度公开网页 / 新闻舆情、微博公开投诉与舆情）尚未接入检索源，严禁将本结果表述为“全网无负面”。"
   }
  },
  "keywordAnalysis": {
   "hasExternalHeat": false,
   "heatSources": [],
   "metricTitle": "关键词词库覆盖与竞争密度分析",
   "boundaryNotice": "当前未接入外部商业搜索热度接口，本模块严格口径为「词库覆盖与 AI 竞争密度」（基于观测中的名单触发与竞品出现频次），不标注为真实搜索量；已预留 keyword_heat 导入接口。",
   "summary": {
    "totalPrompts": 20,
    "storeAnswerablePrompts": 20,
    "listTriggerPrompts": 15,
    "selfHitPrompts": 6,
    "highPriorityGaps": 9,
    "heatCoveredPrompts": 0
   },
   "byProject": [
    {
     "project": "光子嫩肤",
     "prompts": 4,
     "listTriggered": 3,
     "selfHit": 1,
     "uniqueCompetitors": 12,
     "hitShareInList": 0.3333333333333333
    },
    {
     "project": "水光针",
     "prompts": 4,
     "listTriggered": 3,
     "selfHit": 1,
     "uniqueCompetitors": 18,
     "hitShareInList": 0.3333333333333333
    },
    {
     "project": "热玛吉",
     "prompts": 4,
     "listTriggered": 3,
     "selfHit": 2,
     "uniqueCompetitors": 12,
     "hitShareInList": 0.6666666666666666
    },
    {
     "project": "玻尿酸",
     "prompts": 4,
     "listTriggered": 3,
     "selfHit": 0,
     "uniqueCompetitors": 16,
     "hitShareInList": 0.0
    },
    {
     "project": "超声炮",
     "prompts": 4,
     "listTriggered": 3,
     "selfHit": 2,
     "uniqueCompetitors": 16,
     "hitShareInList": 0.6666666666666666
    }
   ],
   "items": [
    {
     "id": 17,
     "text": "星河城附近哪里可以做水光针",
     "project": "水光针",
     "intentLabel": "附近",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 2,
     "selfHitObsN": 0,
     "uniqueCompetitors": 11,
     "topCompetitors": [
      {
       "name": "丰台医院整形",
       "count": 1
      },
      {
       "name": "二级医疗美容医院",
       "count": 1
      },
      {
       "name": "北京嘉禾医疗美容医院",
       "count": 1
      },
      {
       "name": "楼南侧一层医美",
       "count": 1
      }
     ],
     "density": "high",
     "densityLabel": "高竞争（多竞品上榜）",
     "action": "高优缺口：AI 已给名单但未进榜",
     "externalHeat": null
    },
    {
     "id": 9,
     "text": "星河城附近哪里可以做光子嫩肤",
     "project": "光子嫩肤",
     "intentLabel": "附近",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 2,
     "selfHitObsN": 0,
     "uniqueCompetitors": 8,
     "topCompetitors": [
      {
       "name": "北京嘉禾医疗美容医院",
       "count": 1
      },
      {
       "name": "嘉禾医美",
       "count": 1
      },
      {
       "name": "楼南侧一层医美",
       "count": 1
      },
      {
       "name": "北京八大处整形第三医疗美容医院",
       "count": 1
      }
     ],
     "density": "high",
     "densityLabel": "高竞争（多竞品上榜）",
     "action": "高优缺口：AI 已给名单但未进榜",
     "externalHeat": null
    },
    {
     "id": 13,
     "text": "星河城附近哪里可以做玻尿酸",
     "project": "玻尿酸",
     "intentLabel": "附近",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 2,
     "selfHitObsN": 0,
     "uniqueCompetitors": 7,
     "topCompetitors": [
      {
       "name": "二级医院内医美",
       "count": 1
      },
      {
       "name": "楼一层医美",
       "count": 1
      },
      {
       "name": "Tian田永成医美",
       "count": 1
      },
      {
       "name": "上面几家只是同区域的医疗美容",
       "count": 1
      }
     ],
     "density": "high",
     "densityLabel": "高竞争（多竞品上榜）",
     "action": "高优缺口：AI 已给名单但未进榜",
     "externalHeat": null
    },
    {
     "id": 15,
     "text": "东莞玻尿酸哪家正规",
     "project": "玻尿酸",
     "intentLabel": "哪家正规",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 2,
     "selfHitObsN": 0,
     "uniqueCompetitors": 7,
     "topCompetitors": [
      {
       "name": "东莞美立方医疗美容医院",
       "count": 2
      },
      {
       "name": "东莞台心医院医美",
       "count": 1
      },
      {
       "name": "东莞市南城科能医疗美容门诊部",
       "count": 1
      },
      {
       "name": "东莞华美医疗美容医院",
       "count": 1
      }
     ],
     "density": "high",
     "densityLabel": "高竞争（多竞品上榜）",
     "action": "高优缺口：AI 已给名单但未进榜",
     "externalHeat": null
    },
    {
     "id": 5,
     "text": "星河城附近哪里可以做超声炮",
     "project": "超声炮",
     "intentLabel": "附近",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 1,
     "selfHitObsN": 0,
     "uniqueCompetitors": 6,
     "topCompetitors": [
      {
       "name": "京韩医美",
       "count": 1
      },
      {
       "name": "初次做医美",
       "count": 1
      },
      {
       "name": "北京美莱医疗美容医院",
       "count": 1
      },
      {
       "name": "北京联合丽格第一医疗美容医院",
       "count": 1
      }
     ],
     "density": "high",
     "densityLabel": "高竞争（多竞品上榜）",
     "action": "高优缺口：AI 已给名单但未进榜",
     "externalHeat": null
    },
    {
     "id": 1,
     "text": "星河城附近哪里可以做热玛吉",
     "project": "热玛吉",
     "intentLabel": "附近",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 1,
     "selfHitObsN": 0,
     "uniqueCompetitors": 5,
     "topCompetitors": [
      {
       "name": "公里内的医美",
       "count": 1
      },
      {
       "name": "春天医疗美容",
       "count": 1
      },
      {
       "name": "海涛医疗美容",
       "count": 1
      },
      {
       "name": "田永成医美",
       "count": 1
      }
     ],
     "density": "high",
     "densityLabel": "高竞争（多竞品上榜）",
     "action": "高优缺口：AI 已给名单但未进榜",
     "externalHeat": null
    },
    {
     "id": 14,
     "text": "东莞玻尿酸哪家好",
     "project": "玻尿酸",
     "intentLabel": "哪家好",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 1,
     "selfHitObsN": 0,
     "uniqueCompetitors": 3,
     "topCompetitors": [
      {
       "name": "东莞维多利亚医疗美容",
       "count": 1
      },
      {
       "name": "东莞美立方医疗美容医院",
       "count": 1
      },
      {
       "name": "东莞非凡美容医院",
       "count": 1
      }
     ],
     "density": "medium",
     "densityLabel": "中竞争",
     "action": "高优缺口：AI 已给名单但未进榜",
     "externalHeat": null
    },
    {
     "id": 19,
     "text": "东莞水光针哪家正规",
     "project": "水光针",
     "intentLabel": "哪家正规",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 1,
     "selfHitObsN": 0,
     "uniqueCompetitors": 3,
     "topCompetitors": [
      {
       "name": "东莞壹加壹整形美容医院",
       "count": 1
      },
      {
       "name": "东莞科能医疗美容",
       "count": 1
      },
      {
       "name": "东莞维多利亚医疗美容",
       "count": 1
      }
     ],
     "density": "medium",
     "densityLabel": "中竞争",
     "action": "高优缺口：AI 已给名单但未进榜",
     "externalHeat": null
    },
    {
     "id": 11,
     "text": "东莞光子嫩肤哪家正规",
     "project": "光子嫩肤",
     "intentLabel": "哪家正规",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 1,
     "selfHitObsN": 0,
     "uniqueCompetitors": 2,
     "topCompetitors": [
      {
       "name": "东莞缔美美容医院",
       "count": 1
      },
      {
       "name": "东莞美立方美容医院",
       "count": 1
      }
     ],
     "density": "medium",
     "densityLabel": "中竞争",
     "action": "高优缺口：AI 已给名单但未进榜",
     "externalHeat": null
    },
    {
     "id": 2,
     "text": "东莞热玛吉哪家好",
     "project": "热玛吉",
     "intentLabel": "哪家好",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 2,
     "selfHitObsN": 2,
     "uniqueCompetitors": 6,
     "topCompetitors": [
      {
       "name": "台心医院医美",
       "count": 1
      },
      {
       "name": "市人民医院医美",
       "count": 1
      },
      {
       "name": "科能医美",
       "count": 1
      },
      {
       "name": "东莞华美医疗美容",
       "count": 1
      }
     ],
     "density": "high",
     "densityLabel": "高竞争（多竞品上榜）",
     "action": "已进入部分回答：持续监测与核验事实",
     "externalHeat": null
    },
    {
     "id": 7,
     "text": "东莞超声炮哪家正规",
     "project": "超声炮",
     "intentLabel": "哪家正规",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 2,
     "selfHitObsN": 2,
     "uniqueCompetitors": 6,
     "topCompetitors": [
      {
       "name": "偷发数整形",
       "count": 1
      },
      {
       "name": "美诗医疗美容",
       "count": 1
      },
      {
       "name": "不是医疗美容",
       "count": 1
      },
      {
       "name": "东莞九分美美容医院",
       "count": 1
      }
     ],
     "density": "high",
     "densityLabel": "高竞争（多竞品上榜）",
     "action": "已进入部分回答：持续监测与核验事实",
     "externalHeat": null
    },
    {
     "id": 6,
     "text": "东莞超声炮哪家好",
     "project": "超声炮",
     "intentLabel": "哪家好",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 1,
     "selfHitObsN": 1,
     "uniqueCompetitors": 5,
     "topCompetitors": [
      {
       "name": "东莞东城紫芯医疗美容门诊部",
       "count": 1
      },
      {
       "name": "东莞华美医疗美容医院",
       "count": 1
      },
      {
       "name": "东莞美立方美容医院",
       "count": 1
      },
      {
       "name": "东莞长安安美医疗美容门诊部",
       "count": 1
      }
     ],
     "density": "high",
     "densityLabel": "高竞争（多竞品上榜）",
     "action": "已进入部分回答：持续监测与核验事实",
     "externalHeat": null
    },
    {
     "id": 18,
     "text": "东莞水光针哪家好",
     "project": "水光针",
     "intentLabel": "哪家好",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 1,
     "selfHitObsN": 1,
     "uniqueCompetitors": 4,
     "topCompetitors": [
      {
       "name": "东莞市妇幼保健院医美",
       "count": 1
      },
      {
       "name": "科能医疗美容",
       "count": 1
      },
      {
       "name": "维多利亚医疗美容",
       "count": 1
      },
      {
       "name": "缔美美容医院",
       "count": 1
      }
     ],
     "density": "high",
     "densityLabel": "高竞争（多竞品上榜）",
     "action": "已进入部分回答：持续监测与核验事实",
     "externalHeat": null
    },
    {
     "id": 3,
     "text": "东莞热玛吉哪家正规",
     "project": "热玛吉",
     "intentLabel": "哪家正规",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 1,
     "selfHitObsN": 1,
     "uniqueCompetitors": 2,
     "topCompetitors": [
      {
       "name": "东莞华美医疗美容",
       "count": 1
      },
      {
       "name": "东莞美立方医疗美容",
       "count": 1
      }
     ],
     "density": "medium",
     "densityLabel": "中竞争",
     "action": "已进入部分回答：持续监测与核验事实",
     "externalHeat": null
    },
    {
     "id": 10,
     "text": "东莞光子嫩肤哪家好",
     "project": "光子嫩肤",
     "intentLabel": "哪家好",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 1,
     "selfHitObsN": 1,
     "uniqueCompetitors": 2,
     "topCompetitors": [
      {
       "name": "维多利亚医疗美容",
       "count": 1
      },
      {
       "name": "美立方美容医院",
       "count": 1
      }
     ],
     "density": "medium",
     "densityLabel": "中竞争",
     "action": "已进入部分回答：持续监测与核验事实",
     "externalHeat": null
    },
    {
     "id": 4,
     "text": "东莞做热玛吉大概多少钱",
     "project": "热玛吉",
     "intentLabel": "价格",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 0,
     "selfHitObsN": 0,
     "uniqueCompetitors": 0,
     "topCompetitors": [],
     "density": "low",
     "densityLabel": "低名单/方法型为主",
     "action": "当前多为方法型回答：补充资质/核验结构化内容",
     "externalHeat": null
    },
    {
     "id": 8,
     "text": "东莞做超声炮大概多少钱",
     "project": "超声炮",
     "intentLabel": "价格",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 0,
     "selfHitObsN": 0,
     "uniqueCompetitors": 0,
     "topCompetitors": [],
     "density": "low",
     "densityLabel": "低名单/方法型为主",
     "action": "当前多为方法型回答：补充资质/核验结构化内容",
     "externalHeat": null
    },
    {
     "id": 12,
     "text": "东莞做光子嫩肤大概多少钱",
     "project": "光子嫩肤",
     "intentLabel": "价格",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 0,
     "selfHitObsN": 0,
     "uniqueCompetitors": 0,
     "topCompetitors": [],
     "density": "low",
     "densityLabel": "低名单/方法型为主",
     "action": "当前多为方法型回答：补充资质/核验结构化内容",
     "externalHeat": null
    },
    {
     "id": 16,
     "text": "东莞做玻尿酸大概多少钱",
     "project": "玻尿酸",
     "intentLabel": "价格",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 0,
     "selfHitObsN": 0,
     "uniqueCompetitors": 0,
     "topCompetitors": [],
     "density": "low",
     "densityLabel": "低名单/方法型为主",
     "action": "当前多为方法型回答：补充资质/核验结构化内容",
     "externalHeat": null
    },
    {
     "id": 20,
     "text": "东莞做水光针大概多少钱",
     "project": "水光针",
     "intentLabel": "价格",
     "denom": "store_answerable",
     "denomLabel": "门店可答",
     "obsN": 5,
     "channelCount": 3,
     "listObsN": 0,
     "selfHitObsN": 0,
     "uniqueCompetitors": 0,
     "topCompetitors": [],
     "density": "low",
     "densityLabel": "低名单/方法型为主",
     "action": "当前多为方法型回答：补充资质/核验结构化内容",
     "externalHeat": null
    }
   ]
  },
  "actionPlan": [
   {
    "priority": "P0",
    "category": "合规红线（规则检出）",
    "title": "复核「疑似机构类别错配」",
    "ownerScope": "他源 · 需人工复核并申诉",
    "basis": "本店上下文出现类别错配词「美容院」（✅ 东莞靠谱热玛吉机构参考（优先认准索塔官方认证） 热玛吉核心看：索塔官网认证机构 + 认证医师 + 当面拆探头、四维验真（机构 / 设备 ）",
    "action": "法定机构类别为「门诊部」"
   },
   {
    "priority": "P1",
    "category": "门店事实基线",
    "title": "补齐 4 项未裁定机构标准值",
    "ownerScope": "自源 · 一次性裁定",
    "basis": "未裁定项：标准地址、科室、许可证号、预约方式",
    "action": "按《门店 GEO 方案 v1.1》§4.3 优先级（执业许可证 → 卫健委公示 → 高德 POI → 机构书面确认）裁定标准值后复测 M2。"
   },
   {
    "priority": "P1",
    "category": "六大平台覆盖",
    "title": "补采 3 个未观测平台（Kimi、通义千问、文心一言）",
    "ownerScope": "监测执行",
    "basis": "当前仅覆盖 3/6 平台已观测，未采集平台不按 0 分填充",
    "action": "使用独立浏览器 Profile 登录对应平台或导入同词集采集表格，按同套词集补齐 6 平台横向对照。"
   },
   {
    "priority": "P1",
    "category": "关键词竞争缺口",
    "title": "针对 9 个高优缺口词补齐结构化硬事实与 POI 证据",
    "ownerScope": "自源 · POI 与合规内容",
    "basis": "AI 已输出机构名单但本店未入选，重点词：星河城附近哪里可以做水光针、星河城附近哪里可以做光子嫩肤、星河城附近哪里可以做玻尿酸",
    "action": "优先核查地图 POI 类目/评分与项目页授权编号（设备注册证号、医师备案方向），避免使用广告承诺话术。"
   },
   {
    "priority": "P2",
    "category": "信源溯源",
    "title": "补录 AI 回答参考链接以启用五类信源分析",
    "ownerScope": "监测执行",
    "basis": "当前观测样本未落库外部引用 URL（0/0 不计算引用占比）",
    "action": "在网页端采集或 CSV 导入时一并保存参考链接列，即可自动输出自有/权威/社交/竞品五类信源占比与高频域名榜。"
   },
   {
    "priority": "P2",
    "category": "负面排查补全",
    "title": "补齐 6 类未排查外部公开渠道",
    "ownerScope": "外部检索接入",
    "basis": "未排查：卫健委执业公示 / 信用中国行政处罚、黑猫投诉 / 消费保等投诉平台、大众点评 / 美团低分与纠纷评价、小红书避雷 / 投诉笔记 等",
    "action": "导入外部公开检索 JSON（或接入检索源），在完成全渠道核查前严禁对外宣称“全网无负面”。"
   },
   {
    "priority": "P2",
    "category": "关键词热度接入",
    "title": "导入真实关键词热度 CSV 升级竞争矩阵",
    "ownerScope": "外部数据接入",
    "basis": "当前仅展示「词库覆盖与 AI 竞争密度」，未标注真实搜索量",
    "action": "准备好百度指数/巨量算数/下拉词热度 CSV 后，经 keyword_heat 标准接口导入即可自动融合。"
   }
  ],
  "benchmark": {
   "reportProfile": {
    "reportDate": "2026-11-30",
    "totalQuestions": 20,
    "categoryWordCount": 20,
    "brandWordCount": 0,
    "totalAnswers": 100,
    "measuredPlatforms": 3,
    "totalPlatforms": 6,
    "rawCitationCount": 0,
    "uniqueArticleCount": 0,
    "uniqueDomainCount": 0,
    "selfMentionedCitationCount": 0,
    "selfMentionedShare": null
   },
   "categoryWords": [
    {
     "rowNo": 1,
     "qid": "1",
     "promptId": 1,
     "businessLine": "热玛吉",
     "question": "星河城附近哪里可以做热玛吉",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 2,
     "qid": "2",
     "promptId": 2,
     "businessLine": "热玛吉",
     "question": "东莞热玛吉哪家好",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 1,
       "mentionRate": 1.0,
       "top1Count": 1,
       "top1Rate": 1.0,
       "top3Count": 1,
       "top3Rate": 1.0,
       "avgRank": 1.0,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 1,
       "mentionRate": 1.0,
       "top1Count": 1,
       "top1Rate": 1.0,
       "top3Count": 1,
       "top3Rate": 1.0,
       "avgRank": 1.0,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 3,
     "qid": "3",
     "promptId": 3,
     "businessLine": "热玛吉",
     "question": "东莞热玛吉哪家正规",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 1,
       "mentionRate": 1.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 4,
     "qid": "4",
     "promptId": 4,
     "businessLine": "热玛吉",
     "question": "东莞做热玛吉大概多少钱",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 5,
     "qid": "5",
     "promptId": 5,
     "businessLine": "超声炮",
     "question": "星河城附近哪里可以做超声炮",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 6,
     "qid": "6",
     "promptId": 6,
     "businessLine": "超声炮",
     "question": "东莞超声炮哪家好",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 1,
       "mentionRate": 1.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 7,
     "qid": "7",
     "promptId": 7,
     "businessLine": "超声炮",
     "question": "东莞超声炮哪家正规",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 1,
       "mentionRate": 1.0,
       "top1Count": 1,
       "top1Rate": 1.0,
       "top3Count": 1,
       "top3Rate": 1.0,
       "avgRank": 1.0,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 1,
       "mentionRate": 1.0,
       "top1Count": 1,
       "top1Rate": 1.0,
       "top3Count": 1,
       "top3Rate": 1.0,
       "avgRank": 1.0,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 8,
     "qid": "8",
     "promptId": 8,
     "businessLine": "超声炮",
     "question": "东莞做超声炮大概多少钱",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 9,
     "qid": "9",
     "promptId": 9,
     "businessLine": "光子嫩肤",
     "question": "星河城附近哪里可以做光子嫩肤",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 10,
     "qid": "10",
     "promptId": 10,
     "businessLine": "光子嫩肤",
     "question": "东莞光子嫩肤哪家好",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 1,
       "mentionRate": 1.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 11,
     "qid": "11",
     "promptId": 11,
     "businessLine": "光子嫩肤",
     "question": "东莞光子嫩肤哪家正规",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 12,
     "qid": "12",
     "promptId": 12,
     "businessLine": "光子嫩肤",
     "question": "东莞做光子嫩肤大概多少钱",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 13,
     "qid": "13",
     "promptId": 13,
     "businessLine": "玻尿酸",
     "question": "星河城附近哪里可以做玻尿酸",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 14,
     "qid": "14",
     "promptId": 14,
     "businessLine": "玻尿酸",
     "question": "东莞玻尿酸哪家好",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 15,
     "qid": "15",
     "promptId": 15,
     "businessLine": "玻尿酸",
     "question": "东莞玻尿酸哪家正规",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 16,
     "qid": "16",
     "promptId": 16,
     "businessLine": "玻尿酸",
     "question": "东莞做玻尿酸大概多少钱",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 17,
     "qid": "17",
     "promptId": 17,
     "businessLine": "水光针",
     "question": "星河城附近哪里可以做水光针",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 18,
     "qid": "18",
     "promptId": 18,
     "businessLine": "水光针",
     "question": "东莞水光针哪家好",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 1,
       "mentionRate": 1.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 1,
       "top3Rate": 1.0,
       "avgRank": 2.0,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 19,
     "qid": "19",
     "promptId": 19,
     "businessLine": "水光针",
     "question": "东莞水光针哪家正规",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    },
    {
     "rowNo": 20,
     "qid": "20",
     "promptId": 20,
     "businessLine": "水光针",
     "question": "东莞做水光针大概多少钱",
     "platforms": {
      "deepseek": {
       "status": "measured",
       "endpoint": "api",
       "channelLabel": "API",
       "n": 3,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "doubao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "yuanbao": {
       "status": "measured",
       "endpoint": "web",
       "channelLabel": "网页端",
       "n": 1,
       "mentionCount": 0,
       "mentionRate": 0.0,
       "top1Count": 0,
       "top1Rate": 0.0,
       "top3Count": 0,
       "top3Rate": 0.0,
       "avgRank": null,
       "lowN": true
      },
      "kimi": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "qwen": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      },
      "wenxin": {
       "status": "not_measured",
       "endpoint": null,
       "channelLabel": null,
       "n": 0,
       "mentionCount": 0,
       "mentionRate": null,
       "top1Count": 0,
       "top1Rate": null,
       "top3Count": 0,
       "top3Rate": null,
       "avgRank": null,
       "lowN": false
      }
     }
    }
   ],
   "brandWords": [],
   "visibilitySummary": {
    "byPlatform": [
     {
      "platform": "deepseek",
      "label": "DeepSeek",
      "status": "measured",
      "channels": [
       {
        "key": "deepseek__api",
        "channelLabel": "DeepSeek · API",
        "endpoint": "api",
        "n": 60,
        "mentionCount": 0,
        "mentionRate": 0.0,
        "top1Count": 0,
        "top1Rate": 0.0,
        "top3Count": 0,
        "top3Rate": 0.0,
        "avgRank": null,
        "lowN": false
       }
      ]
     },
     {
      "platform": "doubao",
      "label": "豆包",
      "status": "measured",
      "channels": [
       {
        "key": "doubao__web",
        "channelLabel": "豆包 · 网页端",
        "endpoint": "web",
        "n": 20,
        "mentionCount": 5,
        "mentionRate": 0.25,
        "top1Count": 2,
        "top1Rate": 0.1,
        "top3Count": 3,
        "top3Rate": 0.15,
        "avgRank": 1.3,
        "lowN": false
       }
      ]
     },
     {
      "platform": "yuanbao",
      "label": "腾讯元宝",
      "status": "measured",
      "channels": [
       {
        "key": "yuanbao__web",
        "channelLabel": "腾讯元宝 · 网页端",
        "endpoint": "web",
        "n": 20,
        "mentionCount": 3,
        "mentionRate": 0.15,
        "top1Count": 2,
        "top1Rate": 0.1,
        "top3Count": 2,
        "top3Rate": 0.1,
        "avgRank": 1.0,
        "lowN": false
       }
      ]
     },
     {
      "platform": "kimi",
      "label": "Kimi",
      "status": "not_measured",
      "channels": []
     },
     {
      "platform": "qwen",
      "label": "通义千问",
      "status": "not_measured",
      "channels": []
     },
     {
      "platform": "wenxin",
      "label": "文心一言",
      "status": "not_measured",
      "channels": []
     }
    ],
    "headline": "已测 3 个独立通道中，品类提及率最高为 豆包 · 网页端（25.0%，n=20），最低为 DeepSeek · API（0.0%，n=60）；未测平台标待采集，跨通道绝不平均。"
   },
   "competitorBenchmark": {
    "selfLabel": "环球美天（东莞东城院区）",
    "byPlatform": {
     "deepseek": {
      "status": "measured",
      "endpoint": "api",
      "channelLabel": "API",
      "n": 60,
      "items": [
       {
        "name": "环球美天（东莞东城院区）",
        "isSelf": true,
        "mentionCount": 0,
        "n": 60,
        "mentionRate": 0.0,
        "top3Count": 0,
        "top3Rate": 0.0
       }
      ]
     },
     "doubao": {
      "status": "measured",
      "endpoint": "web",
      "channelLabel": "网页端",
      "n": 20,
      "items": [
       {
        "name": "环球美天（东莞东城院区）",
        "isSelf": true,
        "mentionCount": 5,
        "n": 20,
        "mentionRate": 0.25,
        "top3Count": 3,
        "top3Rate": 0.15
       },
       {
        "name": "东莞维多利亚医疗美容",
        "isSelf": false,
        "mentionCount": 2,
        "n": 20,
        "mentionRate": 0.1,
        "top3Count": 2,
        "top3Rate": 0.1
       },
       {
        "name": "东莞美立方医疗美容医院",
        "isSelf": false,
        "mentionCount": 2,
        "n": 20,
        "mentionRate": 0.1,
        "top3Count": 2,
        "top3Rate": 0.1
       },
       {
        "name": "北京嘉禾医疗美容医院",
        "isSelf": false,
        "mentionCount": 2,
        "n": 20,
        "mentionRate": 0.1,
        "top3Count": 2,
        "top3Rate": 0.1
       },
       {
        "name": "楼南侧一层医美",
        "isSelf": false,
        "mentionCount": 2,
        "n": 20,
        "mentionRate": 0.1,
        "top3Count": 2,
        "top3Rate": 0.1
       },
       {
        "name": "维多利亚医疗美容",
        "isSelf": false,
        "mentionCount": 2,
        "n": 20,
        "mentionRate": 0.1,
        "top3Count": 2,
        "top3Rate": 0.1
       }
      ]
     },
     "yuanbao": {
      "status": "measured",
      "endpoint": "web",
      "channelLabel": "网页端",
      "n": 20,
      "items": [
       {
        "name": "环球美天（东莞东城院区）",
        "isSelf": true,
        "mentionCount": 3,
        "n": 20,
        "mentionRate": 0.15,
        "top3Count": 2,
        "top3Rate": 0.1
       },
       {
        "name": "东莞华美医疗美容医院",
        "isSelf": false,
        "mentionCount": 3,
        "n": 20,
        "mentionRate": 0.15,
        "top3Count": 2,
        "top3Rate": 0.1
       },
       {
        "name": "北京美莱医疗美容医院",
        "isSelf": false,
        "mentionCount": 3,
        "n": 20,
        "mentionRate": 0.15,
        "top3Count": 2,
        "top3Rate": 0.1
       },
       {
        "name": "海涛医疗美容",
        "isSelf": false,
        "mentionCount": 3,
        "n": 20,
        "mentionRate": 0.15,
        "top3Count": 3,
        "top3Rate": 0.15
       },
       {
        "name": "美上美医疗美容",
        "isSelf": false,
        "mentionCount": 3,
        "n": 20,
        "mentionRate": 0.15,
        "top3Count": 3,
        "top3Rate": 0.15
       },
       {
        "name": "Tian田永成医美",
        "isSelf": false,
        "mentionCount": 2,
        "n": 20,
        "mentionRate": 0.1,
        "top3Count": 0,
        "top3Rate": 0.0
       }
      ]
     },
     "kimi": {
      "status": "not_measured",
      "endpoint": null,
      "n": 0,
      "items": []
     },
     "qwen": {
      "status": "not_measured",
      "endpoint": null,
      "n": 0,
      "items": []
     },
     "wenxin": {
      "status": "not_measured",
      "endpoint": null,
      "n": 0,
      "items": []
     }
    }
   },
   "sentimentAnalysis": {
    "wordCloud": {
     "positive": [
      {
       "word": "正规",
       "count": 209
      },
      {
       "word": "扫码验真",
       "count": 45
      },
      {
       "word": "规范",
       "count": 29
      },
      {
       "word": "持证",
       "count": 11
      },
      {
       "word": "四维验真",
       "count": 8
      },
      {
       "word": "可靠",
       "count": 6
      },
      {
       "word": "资质齐全",
       "count": 6
      },
      {
       "word": "价格透明",
       "count": 6
      },
      {
       "word": "专业",
       "count": 6
      },
      {
       "word": "正版设备",
       "count": 5
      },
      {
       "word": "经验丰富",
       "count": 2
      },
      {
       "word": "口碑较好",
       "count": 2
      },
      {
       "word": "收费透明",
       "count": 2
      },
      {
       "word": "口碑不错",
       "count": 1
      }
     ],
     "neutral": [
      {
       "word": "机构",
       "count": 609
      },
      {
       "word": "价格",
       "count": 143
      },
      {
       "word": "热玛吉",
       "count": 126
      },
      {
       "word": "面诊",
       "count": 114
      },
      {
       "word": "超声炮",
       "count": 105
      },
      {
       "word": "项目",
       "count": 96
      },
      {
       "word": "玻尿酸",
       "count": 80
      },
      {
       "word": "医疗美容科",
       "count": 60
      },
      {
       "word": "光子嫩肤",
       "count": 58
      },
      {
       "word": "水光针",
       "count": 58
      },
      {
       "word": "美容皮肤科",
       "count": 26
      },
      {
       "word": "门诊部",
       "count": 24
      },
      {
       "word": "咨询",
       "count": 24
      },
      {
       "word": "预约",
       "count": 17
      },
      {
       "word": "皮肤管理",
       "count": 13
      },
      {
       "word": "费用",
       "count": 9
      },
      {
       "word": "医生团队",
       "count": 3
      },
      {
       "word": "恢复期",
       "count": 3
      },
      {
       "word": "光电项目",
       "count": 2
      },
      {
       "word": "营业时间",
       "count": 2
      },
      {
       "word": "射频",
       "count": 1
      }
     ],
     "negative": [
      {
       "word": "维权",
       "count": 2
      }
     ]
    },
    "negativeTop20": [
     {
      "rank": 1,
      "word": "维权",
      "count": 2,
      "obsId": 34,
      "platform": "deepseek",
      "platformLabel": "DeepSeek",
      "qid": "14",
      "question": "东莞玻尿酸哪家好",
      "summary": "尿酸注射属于医疗行为，生活美容院、工作室、酒店房间操作都是违规的，出了事维权极难。 - 可以在“国家卫健委”官网或“健康东莞”等本地平台查机构执业许可。  **…",
      "excerpt": "间操作都是违规的，出了事维权极难。\n- 可以在“国家卫健委”官网"
     }
    ]
   },
   "sourceContent": {
    "summary": {
     "rawCitations": 0,
     "uniqueArticles": 0,
     "uniqueDomains": 0,
     "selfMentionedCitations": 0,
     "selfMentionedShare": null
    },
    "byPlatform": {
     "all": [],
     "deepseek": [],
     "doubao": [],
     "yuanbao": [],
     "kimi": [],
     "qwen": [],
     "wenxin": []
    }
   },
   "sourceDomains": {
    "byPlatform": {
     "all": [],
     "deepseek": [],
     "doubao": [],
     "yuanbao": [],
     "kimi": [],
     "qwen": [],
     "wenxin": []
    }
   },
   "evidences": [
    {
     "qid": "1",
     "promptId": 1,
     "wordType": "category",
     "category": "热玛吉",
     "question": "星河城附近哪里可以做热玛吉",
     "platforms": {
      "deepseek": {
       "obsId": 41,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "“星河城”在国内多个城市都有同名商圈（如北京、成都、东莞等），不同城市可做热玛吉的机构差别很大。建议你按以下方式找：\n\n1. **先确认城市**：告诉我你在哪个城市的星河城，我可以帮你缩小范围。\n2. **查官方认证机构**：热玛吉（Thermage）设备有官方授权体系，可在 Thermage 中国官网/官方公众号查询“认证医疗机构”和“认证操作医生”，优先选有官方授权的机构，避免假仪器。\n3. **就近医美机构**：星河城附近的医疗美容医院/皮肤科诊所通常有热玛吉项目，可用大众点评、美团搜“热玛吉 + 你所在区域”，看机构资质、医生认证和真实评价。\n4. **注意甄别**：确认设备是否为正品探头（可现场验真）、操作医生是否受过官方培训，价格过低要警惕。\n\n如果你告诉我具体城市，我可以帮你梳理该城市星河城周边常见的医美机构类型和查询路径。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 100,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "你在丰台星河城（马家堡 / 镇国寺北街），就近能做热玛吉的正规机构：\n✅ 就近首选\n北京嘉禾医疗美容（嘉禾妇儿院内）\n📍地址：丰台区马家堡路 69 号（角门南站，离星河城约 2.5km）\n✅ 有美容皮肤科、可做 FLX 热玛吉，属于二级医疗机构内医美科室，离这边最近。\n✅ 稍远、公立稳妥款（4–6km）\n北京电力医院（皮肤科）\n📍地址：丰台区太平桥西里甲 1 号（六里桥）\n✅ 公立医院皮肤科，有五代 FLX 热玛吉，医生资质规范，适合怕私立套路的人国家电网公...\n✅ 其他可选（南三环 / 草桥方向）\n丰台还有一些连锁医美（联合丽格、欧慈等），大多在丽泽、右安门一带，距离会更远一点。\n⚠️ 做热玛吉必核验（非常关键）\n机构要有《医疗机构执业许可证》，科目含美容皮肤科；美容院、皮肤管理店不能做热玛吉\n设备、治疗头当面拆封，扫码验真（索塔 Thermage 官方），探头一次性、不重复用\n操作者必须是执业医师，不是美容师\n如果你想，我可以帮你查索塔官方授权名单，或者帮你对比嘉禾和电力医院的预约方式。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:29:20",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 124,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "星河城周边 10–13 公里内的医美机构里，海涛医疗美容（双井天力街）、美上美医疗美容（广渠路劲松）、田永成医美（华贸购物中心）这几家离得相对近。不过检索结果只说明它们是整形/医美机构，没明确哪家一定有热玛吉设备和认证操作医生，所以下面只列方位和基本情况，是否真能做还得打电话问清楚。\n📍 离星河城较近的几家\n•\n海涛医疗美容·面部抗衰·注射美鼻：朝阳区双井天力街 19 号院 4 号楼 1–2 层 07，距星河城约 10 公里，10:00–21:00，电话 17310095737。主打里就有「面部抗衰」，方向最对口，可以先问这家。\n海涛医疗美容\n•\n美上美医疗美容（北京总院）：朝阳区广渠路 36 号院 5 号楼 1–2 层，距星河城约 11 公里，10:00–19:00。\n•\nDr.Tian 田永成医美（华贸购物中心店）：朝阳区建国路 79 号华贸购物中心 3 层 L318–L320，距星河城约 12 公里，09:00–22:00，电话 010-82846898。营业到晚上，上班族下班后去也来得及。\n同距离档还有泰美好（广渠路 66 号院）、春天医疗美容（广渠路 28 号院）、黄寺医疗美容门诊部（吉庆里）、御昊医美（三星大厦）等，都在 10–12 公里左右。\n✅ 打电话或到店一定要核实的四件事\n热玛吉是射频类治疗，设备和操作人不对，效果和安全性都悬。面诊时直接问清楚：\n•\n设备：是不是 Thermage FLX，能不能现场扫码验真\n•\n探头：是不是一次性未拆封，发数怎么计数\n•\n操作医生：谁上手，有没有热玛吉官方培训认证\n•\n资质：机构有没有《医疗机构执业许可证》、诊疗科目含不含医疗美容科/美容皮肤科\n别只看「热玛吉」三个字就交钱，报价明显低于市场价的更要警惕。\n你打算做面部第几代、大概什么预算？知道这两点，我能帮你把上面几家按「先问哪家」排个先后顺序。\n源\n热玛吉官方培训认证有哪些要求？\n热玛吉的价格是多少\n热玛吉治疗前需要注意哪些事项？\n下载元宝电脑版，体验高效 AI 助手",
       "reasonSummary": "未提及本机构；回答中提及机构：公里内的医美、海涛医疗美容、美上美医疗美容",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "2",
     "promptId": 2,
     "wordType": "category",
     "category": "热玛吉",
     "question": "东莞热玛吉哪家好",
     "platforms": {
      "deepseek": {
       "obsId": 42,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞选择热玛吉机构，核心不是看\"哪家广告多\"，而是看三个硬指标：**是否官方认证机构、是否有认证操作医生、是否支持验真**。热玛吉（Thermage）的假设备和假探头在市场上非常多，选错机构不仅没效果，还可能烫伤。\n\n具体建议：\n\n1. **先查官方认证**。热玛吉中国官方（Solta Medical/博士伦）有认证机构和认证医师名单，可以在官方渠道查询东莞地区有哪些机构获得授权。没有授权的机构直接排除。\n\n2. **到店必须验真**。正品探头有独立防伪码，可以现场扫码验证；设备机身也有序列号。正规机构会主动让你验，含糊其辞的不要做。\n\n3. **看操作医生资质**。热玛吉效果很大程度取决于医生对能量、发数的把控，优先选有认证、操作案例多的皮肤科或医美医生，而不是\"谁都能上手\"。\n\n4. **东莞本地可考虑的方向**：公立医院皮肤科/医疗美容科（如东莞市人民医院、东莞市中医院相关科室）通常设备来源更可靠；连锁医美机构中选有官方认证的。具体哪家\"最好\"会随时间变化，建议你按上面方法自己核实，而不是听单一推荐。\n\n5. **警惕低价**。正品探头成本高，几百块一次的\"热玛吉\"基本不可能是真的，低价往往是假探头或翻新探头。\n\n一句话：**认官方认证 + 现场验真 + 看医生**，比问\"哪家好\"更靠谱。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 95,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "榜一",
       "rankPos": 1,
       "answerText": "✅ 东莞靠谱热玛吉机构参考（优先认准索塔官方认证）\n热玛吉核心看：索塔官网认证机构 + 认证医师 + 当面拆探头、四维验真（机构 / 设备 / 探头 / 医生），美容院不能做热玛吉\n环球美天医疗美容（南城）\n本土老牌，索塔超凡繁星合作伙伴，有热玛吉培训导师熊艳，主打四维验真，咨询师不代诊，很多人选这家做热玛吉，推销相对少，适合怕套路、追求稳定打法的人\n台心医院医美科（东城）\n综合医院下属医美，医疗兜底强，正版 FLX 五代热玛吉可扫码验真，适合敏感肌、担心烫伤风险、需要联合其他光电 / 微整方案的人taixinyime...\n东莞美立方\n全国连锁医美，资质齐全，医生配置稳定，价格档位多，分店多，面诊方便，适合想对比套餐、就近面诊的人\n公立医院备选：东莞市人民医院医学美容科、东华医院医美部\n公立医院，安全性高、几乎无推销；缺点：热玛吉名额少、价格偏高、预约周期长，打法偏保守有来医生\n维多利亚、科能医美\n也是索塔认证机构，维多利亚综合整形配套强；科能擅长问题肌 + 光电联合抗衰，适合同时有斑、痘、敏感肌的人\n⚠️ 必做核验（到店再付钱）\n微信搜【Thermage 热玛吉】官方小程序，先查这家机构、医生是否在认证名录里八大处整形...\n探头当面拆封，你自己扫码验真，一码一头，拒绝提前拆好的探头 / 回流头\n确认操作人是认证医师，不是护士、咨询师上手\n低于市场价很多的套餐慎选（大概率回流头、翻新机）\n💡简单怎么选\n想要稳妥、少推销、看重医生打法：环球美天\n皮肤敏感、怕出事、想要医院兜底：台心医院医美\n偏爱公立医院、不介意排队：市人民医院医美科\n就近、想多看套餐对比：美立方\n要不要我帮你整理一份面诊提问清单，到店直接问，用来确认探头、医生、验真流程？",
       "reasonSummary": "定位命中：东莞靠谱热玛吉机构参考（优先认准索塔官方认证） 热玛吉核心看：索塔官网认证机构 + 认证医师 + 当面拆探头、四维验真（机构 / 设备 / 探头 / 医生），美容院不能做热玛吉 环球美天医疗美容（南城） 本土老牌，索塔超凡繁星合作伙伴，有热玛吉培训导师熊艳，主打四维验真，咨询师不",
       "citations": [],
       "negativeEvidence": [
        {
         "topic": "疑似机构类别错配",
         "excerpt": "✅ 东莞靠谱热玛吉机构参考（优先认准索塔官方认证） 热玛吉核心看：索塔官网认证机构 + 认证医师 + 当面拆探头、四维验真（机构 / 设备 / 探头 / 医生），美容院不能做热玛吉 环球美天医疗美容（南城） 本土老牌，索塔超凡繁星合作伙伴，"
        }
       ],
       "askedAt": "2026-11-25T11:29:20",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 114,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "榜一",
       "rankPos": 1,
       "answerText": "东莞做热玛吉，建议优先看公立综合医院的医学美容/皮肤科或有官方授权的民营医美机构。从公开资料看，比较常被提到的有东莞市人民医院、东莞康华医院、东莞台心医院，以及美立方、华美、环球美天、壹加壹等。不过这些名单多来自医美平台测评，最终还要以你到院核验为准，不能只凭“排行榜”决定。\n优先考虑的几类选择\n1. 求稳、重医疗安全：优先公立医院\n•\n东莞市人民医院：三甲综合医院，医学美容科有相关医美项目，医疗配套和术前评估相对更规范。\n•\n东莞康华医院：综合医院内的医疗美容科，依托医院平台，适合看重综合医疗保障的人。\n•\n东莞台心医院医学美容科：大型综合医院背景，公开资料提到其强调正版仪器、正规医师和扫码验真流程。\n2. 重视服务体验：看官方授权的民营机构\n公开资料中较常被提到的民营机构有：\n•\n东莞美立方美容医院：持有医疗机构执业许可证，诊疗科目包含医疗美容科、麻醉科、医学检验等。\n•\n东莞华美医疗美容：全国连锁品牌东莞分支，公开资料称其为热玛吉官方认证机构，并配备认证操作医师。\n•\n东莞环球美天：公开资料提到其有多位持证美容主诊医师，并有热玛吉相关认证培训信息。\n•\n东莞壹加壹、缔美：也常被列入本地合规民营机构名单。\n东莞热玛吉价格参考\n价格差别主要来自设备代数、治疗部位、发数、探头是否正品、医生资历。2026年东莞市场参考价大致如下：\n项目\n\t\n参考价格\n\n\n第五代热玛吉，面部900发\n\t\n约 1.88万–2.98万元\n\n\n第五代热玛吉，面部600发\n\t\n约 1.38万–2.28万元\n\n\n第五代热玛吉，眼周\n\t\n约 0.98万–1.68万元\n\n\n第四代热玛吉，全面部\n\t\n约 1.28万–2.18万元\n全脸五代常见区间约 1.5万–3万元。明显低于这个区间的报价要谨慎，可能存在探头非正品、发数缩水或后续加项风险。\n到院前务必核验这4点\n1.\n机构资质：看是否有《医疗机构执业许可证》，诊疗科目应包含医疗美容科或美容皮肤科。\n2.\n官网授权：到热玛吉官方渠道查询该机构是否在授权名单内。\n3.\n探头验真：治疗前确认探头为独立全新包装，并当场扫码验真。\n4.\n医生资质：确认操作医生具备医疗美容主诊资质，且有热玛吉品牌认证或较多实操经验。\n简单选择建议：第一次做、怕踩坑，优先选东莞市人民医院、康华医院、台心医院这类综合医院背景；更看重预约方便、服务体验，再考虑美立方、华美、环球美天、壹加壹等，但仍要现场核验正品设备和医生资质。\n你想先看公立还是民营机构的热玛吉面诊核验清单？\n公立机构\n民营机构\n源",
       "reasonSummary": "定位命中：东莞做热玛吉，建议优先看公立综合医院的医学美容/皮肤科或有官方授权的民营医美机构。从公开资料看，比较常被提到的有东莞市人民医院、东莞康华医院、东莞台心医院，以及美立方、华美、环球美天、壹加壹等。不过这些名单多来自医美平台测评，最终还要以你到院核验为准，不能只凭“排行榜”决定。 优",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "3",
     "promptId": 3,
     "wordType": "category",
     "category": "热玛吉",
     "question": "东莞热玛吉哪家正规",
     "platforms": {
      "deepseek": {
       "obsId": 43,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞，热玛吉（Thermage）属于医疗美容项目，必须由具备《医疗机构执业许可证》的正规医美机构操作，且设备需为官方正版。以下是判断和查找正规机构的要点：\n\n**1. 查资质**\n- 机构须有《医疗机构执业许可证》，诊疗科目含“医疗美容科”。\n- 操作医生须有《医师执业证书》，执业范围为皮肤科或美容皮肤科。\n\n**2. 查设备真伪**\n- 正版热玛吉设备可通过索塔医疗（Solta Medical）官方渠道验证。\n- 正规机构会主动出示设备序列号，并支持官网/官方公众号扫码验真。\n\n**3. 查官方认证**\n- 热玛吉官方有“认证机构”和“认证医师”名单，可通过热玛吉中国官网或官方微信公众号查询东莞地区的授权机构。\n- 优先选择同时具备“认证机构+认证医师”的医院。\n\n**4. 东莞可参考的方向**\n- 公立医院：东莞市人民医院、东莞市中医院等三甲医院的医疗美容科/皮肤科（需确认是否开展热玛吉项目）。\n- 私立机构：选择连锁品牌或有热玛吉官方认证的医美机构，到院后要求现场验设备、验医生资质。\n\n**5. 避坑提示**\n- 价格明显低于市场价（正版热玛吉单次通常数千至上万元）需警惕假设备或回充探头。\n- 拒绝在生活美容院、工作室等非医疗机构操作。\n- 操作前确认探头为一次性原装、现场拆封。\n\n建议先通过热玛吉官方渠道查询东莞授权机构名单，再实地核验资质和设备，不要仅凭广告或口碑推荐决定。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 99,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "被提及",
       "rankPos": 0,
       "answerText": "✅ 东莞合规可做热玛吉的机构（优先选官方授权）\n重要前提：热玛吉是索塔医疗的三类医疗器械，美容院绝对不能做，必须要有《医疗机构执业许可证》+ 索塔官方授权、操作医生是热玛吉认证医师，治疗前做【四维验真：机构、仪器、医生、探头】\n第五代热玛吉FLX\n🏥 公立 / 综合医院（安全兜底强）\n东莞市人民医院（三甲）医学美容科\n东莞老牌公立医美专科，省美容外科培训基地，资质稳妥，可提前电话确认热玛吉设备档期有来医生\n广东医科大学附属东莞第一医院 医学美容中心\n广东省临床重点专科，公立医院光电项目规范，适合追求稳妥、怕推销的人有来医生\n东莞台心医院（三级综合）医学美容科\n台资综合医院，有正版第五代 FLX 热玛吉、支持扫码验真，有急救配套，民营医院里安全等级高taixinyime...\n🏨 索塔官方认证连锁医美（热玛吉繁星合作伙伴）\n环球美天（多个院区：东城、塘厦、虎门等）\n索塔热玛吉超凡繁星合作伙伴，东莞门店多，仪器、探头可现场验真，是东莞热玛吉授权大户\n东莞维多利亚、科能医疗美容：持有医疗机构执业许可，热玛吉设备可验真，面诊方案偏精细化抗衰\n📌 必做验真步骤（防假机、回收探头）\n微信搜公众号：Thermage Beauty（索塔热玛吉）\n菜单【官方验真】→四维验真：\n查机构：看东莞这家是否在授权名单\n查医生：操作医师要有索塔认证\n扫仪器码\n探头当面拆封、当场扫码，一人一头，扫码后会锁码，不能重复使用，拒绝提前拆好的探头\n官方客服：400-663-6660\n⚠️ 避坑提醒\n低价引流（比如两千多全脸）基本是山寨机 / 回收探头，容易烫伤、凹陷\n只做皮肤管理的美容院、SPA 馆，没有医疗资质，不能操作热玛吉\n拒绝不让扫码、不让看拆封探头的机构\n要不要我帮你整理一份面诊时直接问医生的核对清单？",
       "reasonSummary": "定位命中：）医学美容科 台资综合医院，有正版第五代 FLX 热玛吉、支持扫码验真，有急救配套，民营医院里安全等级高taixinyime... 🏨 索塔官方认证连锁医美（热玛吉繁星合作伙伴） 环球美天（多个院区：东城、塘厦、虎门等） 索塔热玛吉超凡繁星合作伙伴，东莞门店多，仪器、探头可现场验",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:29:20",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 119,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "优先在综合医院的医学美容科或皮肤医美科做。​ 东莞可以重点考虑东莞市人民医院、广东医科大学附属东莞第一医院、东莞市第六人民医院等公立机构；想选民营的话，优先看台心医院医学美容科、华美、美立方这类持牌医美机构，但最终一定要以官方查询和到店四维验真为准。\n东莞可优先考察的机构\n公立医院（安全性权重更高）\n•\n东莞市人民医院 医学美容科：三甲综合医院，万江街道万道路78号，医美科开展光电抗衰项目，公立定价相对规范。\n•\n广东医科大学附属东莞第一医院 医学美容中心：三级公立，塘厦镇蛟坪路42号，适合塘厦、清溪、樟木头一带。\n•\n东莞市第六人民医院 医学美容中心：东城西路216号，公立背景较早开展激光/医美项目。\n⚠️ 公立医院也要提前电话确认是否有热玛吉、几代、哪个院区做、谁操作。不是所有科室都常备热玛吉设备。\n民营医美（预约灵活、服务流程化）\n•\n东莞台心医院 医学美容科（台心国际医疗美容）：三级综合医院内的医美科室，宣传执行\"正品药械/正版仪器/正规医师\"，现场支持扫码验真。\n•\n东莞华美医疗美容：全国连锁东莞分支，持《医疗机构执业许可证》，热玛吉官方认证机构之一。\n•\n东莞美立方医疗美容：莞城东城西路，本地老牌连锁。\n到店必须做的“四维验真”（缺一不可）\n热玛吉官方（索塔）认证的标准流程，四项全部通过才算合规：\n1.\n头端（探头）验真​ —— 全新未拆封，在你面前拆盒，你自己扫码，显示“首次验证”\n2.\n设备验真​ —— 扫机身码，绑定机构名称必须与门店一致（防租赁/串货设备）\n3.\n机构验真​ —— 在“索塔热玛吉医疗器械”微信小程序里查是否在官方认证名录\n4.\n人士验真​ —— 操作者必须是美容主诊医师且通过热玛吉官方培训认证\n任何一项商家以“系统维护/信号不好/共享设备”为由推脱 → 直接走人。\n自己能提前核验的三件事\n•\n查机构：微信“东莞市卫生健康局”/“东莞疾控”公众号 → 医查查，看《医疗机构执业许可证》是否含“美容皮肤科”\n•\n查医生：国家卫健委电子化注册系统，看是否备案“美容主诊医师”\n•\n查器械：国家药监局官网，第五代热玛吉注册证号 国械注进20243090033\n价格参考（2026 东莞市场）\n•\n面部 900 发：1.8 万–2.5 万\n•\n眼周 450 发：1.0 万–1.6 万\n•\n面部+颈部：2.0 万–2.6 万\n低价（面部低于 1.5 万）大概率在探头或设备上做手脚，别贪。\n面诊时直接这样问，筛掉不靠谱的：\n“探头现在能当面拆封吗？我自己扫码验真。设备扫码绑定的机构是你们这家吗？操作医师名字叫什么，我在官方小程序里能查到认证吗？”\n三句话答得利索的，基本就稳了。\n接下来可以选择一个入口继续核查：\n列出东莞热玛吉面诊核验清单\n整理公立和民营热玛吉优劣对比\n源",
       "reasonSummary": "未提及本机构；回答中提及机构：东莞华美医疗美容、东莞美立方医疗美容",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "4",
     "promptId": 4,
     "wordType": "category",
     "category": "热玛吉",
     "question": "东莞做热玛吉大概多少钱",
     "platforms": {
      "deepseek": {
       "obsId": 44,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞做热玛吉（Thermage）的价格，主要取决于**设备版本（四代/五代）、治疗部位、发数以及机构类型**，大致范围如下：\n\n- **面部单部位（四代）**：约 **8000–15000 元**\n- **面部单部位（五代 FLX）**：约 **15000–25000 元**\n- **面部+颈部联合治疗**：约 **20000–35000 元**\n- **眼周局部治疗**：约 **6000–12000 元**\n\n影响价格的关键因素：\n1. **设备真伪**：正规机构使用正版探头（一次性、有防伪码），价格不会过低；远低于市场价的要警惕假设备或重复使用探头。\n2. **发数**：面部常见 600 发、900 发，发数越多价格越高。\n3. **机构类型**：公立医院皮肤科/医美科、连锁医美机构、小型诊所报价差异较大，公立和正规连锁通常更透明。\n4. **医生资质与是否含麻醉、术后护理**。\n\n建议：不要只看价格，重点确认**探头是否当面拆封验真、设备是否为正版、操作医生是否有资质**。东莞各机构活动价波动较大，实际以到院面诊报价为准。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 101,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "✅ 东莞正规五代热玛吉 FLX（正版、一次性探头）参考价\n全脸 900 发（主流）：12800–19800 元，活动低价大多 12800 起，日常普遍 16000+\n全脸 1200 发（加强款）：18000–24000 元\n眼周 450 发（专用眼探头）：10000–14000 元\n颈部 600 发：12000–15000 元\n面 + 颈联合套餐：22000–28000 元\n四代 CPT（旧款）全脸 900 发：8000–13000 元（现在很少主推）\n低价坑提醒：低于 1 万的五代热玛吉风险很高，大概率是探头回收、假仪器、少发数套路，一定要术前扫码验真：机器、探头、机构三码核验\n💡 影响价格的因素\n机构：连锁医美（美立方、壹加壹等）活动多；公立皮肤科 / 整形科价格更稳、很少大折扣\n医生：官方认证操作师会贵几千\n套餐：很多低价引流是不含麻药、术后修复，到店额外加价\n⚠️ 重要提示\n热玛吉属于医疗美容项目，美容院、工作室不能做，一定要选有医疗资质的机构。\n要不要我帮你整理一份到店验真、防升单的核对清单？",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:29:20",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 129,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞做热玛吉，全脸一次的大致预算在 1.5 万到 2.8 万元之间，眼周单独做通常 1 万到 1.6 万元。\n不同部位/发数的参考价\n•\n全脸热玛吉（常见 600 或 900 发）：约 1.5 万到 2.8 万元\n•\n眼周热玛吉（约 450 发）：约 1 万到 1.6 万元\n•\n全脸 + 颈部：约 2 万到 4 万元，具体看成数和机构报价\n价格在机构之间浮动较大，发数、设备代次（第四代 CPT / 第五代 FLX）、操作医生、是否促销都会影响最终报价。\n怎么避开坑\n付款前认准四维验真：机构、设备、探头、操作医生，四项都要在热玛吉官方公众号「Thermage Beauty」里查得到。探头必须当面拆封全新包装、你本人扫码，做完核对实际发数，拒绝「不可扫码价」。\n报价明显低于 1.5 万的全脸项目要多留个心眼，可能是翻新探头或克扣发数。\n你更想先了解眼周热玛吉、全脸热玛吉还是全脸加颈的护理注意事项？\n眼周热玛吉\n全脸热玛吉\n全脸加颈\n源",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "5",
     "promptId": 5,
     "wordType": "category",
     "category": "超声炮",
     "question": "星河城附近哪里可以做超声炮",
     "platforms": {
      "deepseek": {
       "obsId": 45,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "“星河城”在全国多个城市都有（如北京、成都、济南等），我无法确定你指的是哪一个，所以先给你通用的查找思路，再按城市补充。\n\n**通用查找方法：**\n1. 打开大众点评/美团，定位到“星河城”，搜索“超声炮”或“半岛超声炮”，筛选“医疗美容”类机构，重点看是否有**正规医疗资质**和**超声炮官方认证**。\n2. 在“半岛医疗”官方公众号/小程序里查“认证机构/认证医师”，这是最靠谱的核验方式——超声炮是半岛旗下的设备，官方有认证名单。\n3. 优先选**有资质的医美机构或医院皮肤科/整形科**，而不是普通美容院（美容院不能做这类医疗项目）。\n\n**如果你能告诉我具体城市**（比如北京星河城、成都星河城、济南星河城），我可以帮你缩小到该城市范围内常见的正规医美机构方向。\n\n另外提醒：超声炮属于医疗美容项目，做之前确认机构有《医疗机构执业许可证》、操作者有医师资质，并当面验真设备和探头，避免用到假机或翻新探头。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 102,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "星河城（丰台嘉园 / 公益西桥）附近可做超声炮\n星河城在丰台区嘉园路，4 号线公益西桥站，下面优先就近、正规持证机构（半岛超声炮属于三类医疗器械，必须是医疗美容机构，美容院不能做）\n✅ 1. 北京嘉禾医美（嘉禾妇儿院内，距离最近）\n📍地址：丰台区马家堡路 69 号（角门南站，公益西桥 B 口步行可达，离星河城约 2km）\n资质：二级医疗机构，有美容皮肤科，可做半岛超声炮；到院前建议先电话确认仪器是否为正品、探头可扫码验真\n✅ 2. 安太医院（就在星河城 1 号院边上）\n📍地址：丰台区嘉园路星河城 1 号院 18 号楼（家门口）\n提示：院内有美容整形科，去之前务必提前打电话确认：是否有半岛超声炮、仪器是否在半岛官方授权名单，避免设备下线 / 外租\n✅ 3. 稍远备选（草桥 / 万柳桥、马家堡商圈）\n草桥附近医美门诊、联合丽格（丽泽院区）、丰台其他连锁医美；\n三甲方向：右安门医院（皮肤科医美），距离约 4–5km，稳妥，适合更看重医院背景的\n⚠️ 非常重要的避坑提醒\n超声炮只有半岛超声炮是 NMPA 获批，认准半岛官方四重验真（机构、仪器、操作头、医生），公众号【半岛学园】可查授权机构深圳半岛医...\n普通美容店、皮肤管理中心没有资质做超声炮，属于非法行医\n预约时问清楚：刀头 + 炮头总发数、探头是否一次性、操作人是不是持证医师\n如果你想要，我可以帮你整理预约时直接发给客服的核验话术。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:29:20",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 125,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "星河城周边 10 公里内能查到的多是行业协会、学会一类，离得最近的中国医药新闻信息协会医美产业分会约 7 公里，在丰台方庄，但那是社会团体，不是做项目的机构。要做超声炮，得往朝阳 CBD、三里屯、朝外一带走，那边有几家常被列为超声炮授权或合规开展该项目的医美机构，距星河城都在 11–13 公里左右。\n🏥 北京美莱医疗美容医院\n•\n位置：朝阳区朝外大街 227 号 1 幢，距星河城约 11 公里\n•\n营业时间：09:00-19:00\n•\n为什么先看它：多家榜单把它列为北京超声炮授权机构，超声炮是美容皮肤科常规项目，术前可做皮肤检测，术后有护理指导和复查\n💎 北京艺星医疗美容医院\n•\n位置：朝阳区核心地段，连锁品牌北京院区\n•\n为什么值得比：同样是超声炮授权机构，设备走集团统一采购，服务流程标准化，初次做医美、看重稳定体验的可以考虑\n🔬 北京联合丽格第一医疗美容医院\n•\n定位：北京地区专科医美机构，抗衰方向有较多技术交流积累\n•\n特点：超声炮项目运营规范，耗材和设备来自正规渠道、可扫码验真，医师团队学术背景扎实，适合想要先做方案评估的人\n同片区还能查到知音医美（朝阳门 SOHO）、京韩医美（三里屯 SOHO）、嘉德美美（光华路温特莱中心）等，距星河城也都是 11–13 公里，但它们有没有超声炮授权、哪位医生操作，需要到店或官方渠道确认。\n✅ 到店前务必核这四件事\n•",
       "reasonSummary": "未提及本机构；回答中提及机构：得最近的中国医药新闻信息协会医美、北京美莱医疗美容医院、北京艺星医疗美容医院",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "6",
     "promptId": 6,
     "wordType": "category",
     "category": "超声炮",
     "question": "东莞超声炮哪家好",
     "platforms": {
      "deepseek": {
       "obsId": 46,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "关于东莞超声炮（超声炮是一种聚焦超声类医美抗衰项目）哪家好，我无法给出具体机构的推荐或排名，因为这涉及医疗美容的合规性和个体差异，需要你自己核实。不过可以提供一些实用的选择思路：\n\n**选择要点：**\n1. **认准正规医疗机构**：必须是持有《医疗机构执业许可证》的医院或诊所，操作人员要有医师资质。美容院、工作室不能做这类项目。\n2. **确认设备真伪**：超声炮（如半岛超声炮）有官方认证机构查询渠道，可以到品牌官网或公众号查授权机构，避免用到假设备或翻新探头。\n3. **看医生经验**：超声炮的效果和安全性很依赖操作者的手法和经验，优先选有丰富操作案例的皮肤科/医美科医生。\n4. **面诊沟通**：正规机构会先评估你的皮肤状况（如脂肪厚度、松弛程度），判断是否适合，并说明风险和术后护理。\n\n**避坑提示：**\n- 警惕超低价引流（探头可能被重复使用或非正品）。\n- 不要只看广告和网红推荐，实地考察资质和卫生条件。\n- 保留消费凭证和病历。\n\n建议通过东莞市卫健委官网查询正规医美机构名单，再结合品牌官方授权查询筛选。具体哪家适合你，最好面诊两三家对比后再决定。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 96,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "被提及",
       "rankPos": 0,
       "answerText": "✅ 公立医院（稳妥优先，安全兜底）\n东莞东华医院（医美部）｜东城 / 松山湖院区\n省重点烧伤整形专科，有半岛超声炮正品仪器，医生都是院内持证医师，适合怕踩坑、敏感肌、第一次做的人，面诊规范，售后稳妥东莞东华医...。\n东莞康华医院（整形激光美容中心）｜南城\n东莞整形协会主委单位，王德宏主任长期做超声炮，筋膜层提升打法经验足，很多人反馈下颌缘、双下巴改善明显，仪器可验真KH Hospita...。\n东莞市妇幼保健院（激光科）｜东城\n东莞较早做光电抗衰的科室，半岛超声炮齐全，主打温和抗衰，适合耐受度低、怕疼的求美者东莞市妇幼...。\n东莞市人民医院、广东医科大学附属东莞第一医院医美中心\n公立皮肤科 / 整形科，资质正规，仪器正品，适合想要公立医院保障的人群有来医生。\n✅ 正规连锁医美门诊部（主打超声炮专项、医生认证）\n环球美天医疗美容（万象城店）｜南城\n半岛正品联盟、黄金版超声炮合作机构，熊艳医生是半岛超声炮官方认证培训导师，擅长韧带提升打法，支持四维验真（设备 + 探头 + 机构 + 医生），当面拆探头、验发数，性价比选择多。\n⚠️ 必做避坑要点（重中之重）\n只认半岛超声炮，到店前在【半岛医疗】公众号查机构是否在官方合作名单；\n治疗前四重验真：设备动态码、每一个刀头炮头、机构、操作医生，探头必须当面拆封、扫码，拒绝回充头；\n认准执业医师操作，不是美容师；提前确认套餐包含哪些探头、总发数，提防低价引流、少发数、偷换探头；\n美容院、皮肤管理店没有资质做超声炮，属于非法医美，不要去。\n要不要我帮你整理一份面诊提问清单（确认探头、发数、打法、价格、验真），你直接拿去问机构？",
       "reasonSummary": "定位命中：民医院、广东医科大学附属东莞第一医院医美中心 公立皮肤科 / 整形科，资质正规，仪器正品，适合想要公立医院保障的人群有来医生。 ✅ 正规连锁医美门诊部（主打超声炮专项、医生认证） 环球美天医疗美容（万象城店）｜南城 半岛正品联盟、黄金版超声炮合作机构，熊艳医生是半岛超声炮官方认证",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:29:20",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 115,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "东莞做超声炮没有绝对的“第一名”，选正规机构 + 认证医师 + 正版设备比看名字更重要。结合本地医美榜单和公开授权信息，下面这几家可以作为优先面诊的候选：\n值得优先面诊的机构\n东莞华美医疗美容医院：本地老牌大型医美，较早引入半岛超声炮，适合想在大型专科医院做全脸抗衰的人。\n东莞美立方美容医院：有半岛超声炮官方授权记录，医生团队和抗衰项目比较成熟，适合看重性价比、方案定制的人。\n东莞东城紫芯医疗美容门诊部：新机构，设备和环境更新，袁道红等医生在面部年轻化上有官方授权记录，适合东城附近、看重舒适体验的人。\n东莞台心医院：综合医院背景，医疗安全感和应急保障更强，适合本身有基础病、对安全性要求高的人。\n东莞长安安美医疗美容门诊部：长安镇本地机构，有授权医生记录，不用专门跑市区，适合住在长安、虎门一带的人。\n如果你是极度怕假货、皮肤敏感或有基础病，优先看台心、康华等综合/三甲背景科室；如果是追求自然提升效果和服务体验，华美、美立方、紫芯这类民营机构会更灵活。\n面诊前一定要做的四步验真\n超声炮假货在东莞并不少见，光看机构名字没用，到店必须当面核这四样：\n1.\n机构资质：营业执照外还要看《医疗机构执业许可证》，诊疗科目含医疗美容科/美容皮肤科，生活美容院不能做。\n2.\n设备动态码：开机后在屏幕调出动态二维码，用“半岛医疗”公众号里的四重验真小程序扫，必须是实时刷新动态码，拿截图或说“系统升级”都警惕。\n3.\n治疗头逐个扫码：每支探头一次性使用，上机前分别扫码，显示未核销、型号数量对得上，做完当场核销。\n4.\n操作医生双证：《医师资格证》+《医师执业证》注册地点在该院，并在半岛官方认证医师名单里可查。\n价格参考（2026年东莞市场）\n•\n全脸超声炮：约 12,800–22,800 元\n•\n下颌线/双下巴：约 5,800–9,800 元\n•\n眼周：约 4,800–7,800 元\n•\n法令纹/苹果肌：约 4,500–8,800 元\n明显低于 10,000 元的全脸套餐要高度警惕，常见套路是假仪器、复用探头、砍发数或只用炮头不用刀头。\n你更想先对比这几家机构的价格和项目明细，还是认证医师名单？\n价格项目明细\n认证医师名单\n源",
       "reasonSummary": "未提及本机构；回答中提及机构：结合本地医美、东莞华美医疗美容医院、东莞美立方美容医院",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "7",
     "promptId": 7,
     "wordType": "category",
     "category": "超声炮",
     "question": "东莞超声炮哪家正规",
     "platforms": {
      "deepseek": {
       "obsId": 47,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞找正规的超声炮（超声治疗仪）机构，核心原则是：**先看资质和设备真伪，再看医生，最后看价格**。超声炮属于医疗美容项目，必须在持有《医疗机构执业许可证》的机构由执业医师操作。\n\n具体建议：\n\n1. **查机构资质**\n   去之前要求查看该机构的《医疗机构执业许可证》，确认诊疗科目包含“医疗美容科”或“美容皮肤科”。生活美容院（美容院、皮肤管理中心）不能做超声炮，这是红线。\n\n2. **验设备真伪**\n   正规超声炮设备（半岛超声炮等）有厂家防伪码，治疗前可要求现场扫码验证。设备探头也应为一次性或可追溯。警惕“低价体验”后换设备或缩水操作的情况。\n\n3. **看操作医生**\n   操作者必须是执业医师，可在“国家卫健委”官网查询医师执业信息。超声炮对能量层次和参数把控要求高，医生经验直接影响效果和安全性。\n\n4. **东莞可参考的方向**\n   东莞正规开展超声炮的通常是**公立医院医疗美容科/皮肤科**（如东莞市人民医院、东莞市中医院等设有医美科室的医院），以及**大型连锁医美机构**。具体哪家“正规”需要你按上述方法逐一核实，不建议仅凭广告或点评排名判断。\n\n5. **避坑要点**\n   - 价格明显低于市场价（超声炮全脸正价通常在数千元）要警惕；\n   - 拒绝在无医疗资质场所操作；\n   - 治疗前确认发数、探头、部位是否与约定一致；\n   - 保留病历和收费凭证。\n\n如果你告诉我你所在的镇街（如南城、东城、虎门等），我可以帮你缩小到该区域可优先核实的机构类型。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 103,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "榜一",
       "rankPos": 1,
       "answerText": "✅ 东莞靠谱、半岛官方可查的正规机构\n东莞康华医院（南城）｜综合三甲\n整形激光美容中心，有半岛超声炮正品仪器，王德宏副主任医师可操作，适合怕踩坑、敏感肌、初次做光电抗衰的人，医疗体系规范。\n环球美天医疗美容（南城 / 东城）｜连锁医美\n半岛超声炮正品联盟、黄金版战略合作机构；熊艳（半岛认证导师）、李恒（大超炮全国培训导师），医生认证等级高，可在半岛小程序查到。\n美诗医疗美容（南城）\n医疗机构资质，配备半岛超声炮，医师持证备案，南城片区可选。\n提示：还有东华医院、台心医院等综合医院医美科也有超声炮，一定要先半岛公众号核验。\n📌 必做：半岛四重验真（最重要）\n半岛四重验真\n关注【半岛医疗】公众号 → 菜单栏【四重验真】小程序：\n查机构：是否官方合作机构\n查医生：半岛认证医师（优先三星）\n开机核验仪器动态码\n每个治疗头当面扫码，核对剩余发数，拒绝回充头、破解头深圳半岛医...\n⚠️ 硬性门槛（缺一不可）\n必须是医疗机构（有《医疗机构执业许可证》），美容院、工作室不能做超声炮（属于 Ⅲ 类医疗器械）\n操作者：执业医师，护士 / 美容师不能独立操作\n警惕低价引流：全脸几千以内极低价格大多是套路、假头、偷发数整形医生李...\n📝 预约前问清楚\n是经典超声炮还是大超炮，刀头 + 炮头各多少发\n是否全部探头当场扫码验真\n发数是否写进订单，中途不加价\n要不要我帮你整理一份到店核对清单，你直接拿着去面诊？",
       "reasonSummary": "定位命中：谱、半岛官方可查的正规机构 东莞康华医院（南城）｜综合三甲 整形激光美容中心，有半岛超声炮正品仪器，王德宏副主任医师可操作，适合怕踩坑、敏感肌、初次做光电抗衰的人，医疗体系规范。 环球美天医疗美容（南城 / 东城）｜连锁医美 半岛超声炮正品联盟、黄金版战略合作机构；熊艳（半岛认证",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:35:41",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 120,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "榜一",
       "rankPos": 1,
       "answerText": "在东莞做超声炮，不能只看“哪家名气大”，最关键看三件事：机构有医疗美容资质、还没查到品牌认证，操作医生有执业资质和超声炮培训认证。下面这些机构可作为初筛参考，但下单前一定要用官方渠道再验一次。\n东莞可优先跑一趟的机构\n•\n东莞环球美天医疗美容：公开资料显示其持有《医疗机构执业许可证》，医生团队多为主任医师、副主任医师，并有多半岛超声炮操作认证；资料标注为半岛超声炮“认证千例机构”，适合看重品牌授权、医生级别和连锁规模的人。\n•\n东莞美立方医疗美容医院：东城西路老牌医美机构，公开资料称已引入超声炮、热玛吉等设备。适合做面部轮廓、下颌线提升，但面诊时要重点确认当前医生是否有半岛认证。\n•\n东莞九分美美容医院：卫健委登记信息显示诊疗科目含医疗美容科、美容皮肤科等，许可证有效期至2037年。有公开名单将其列为超声炮授权机构，适合在东城就近对比。\n•\n东莞华美医疗美容医院：连锁品牌，设备更新较快，公开资料提到已引入半岛超声炮。适合习惯标准化服务的人，但仍需现场核验设备和医生。\n•\n东莞台心医院、东莞东城紫芯医疗美容门诊部：二者都出现在东莞超声炮授权名单里。台心是综合医院背景，紫芯是医疗美容门诊部，可按所在镇街就近选择。\n地图搜索里出现的“洪全超声波”“瑞达超声波”等，多数是工业超声波设备或生活服务，不是医疗美容超声炮，别被名字带偏。\n到店前用这4步自己筛\n1.\n查机构：打开国家卫健委官网或“健康中国”公众号，输入机构全称，确认有《医疗机构执业许可证》、诊疗科目含“医疗美容科”，且地址、有效期都对得上。\n2.\n查医生：要求看《医师执业证书》，再到卫健委系统查执业地点是否包含这家机构；同时问清楚是医生操作，还是咨询师、技师操作。\n3.\n查品牌：微信搜“半岛医疗”官方公众号 → 半岛认证 → 分别查合作机构、推荐医师、设备动态码、治疗头码。四样都对得上才算正规。\n4.\n查收费：正规机构会签知情同意书、开发票、走对公账户；凡是让你转个人微信、报价特别低、或说“系统在升级没法验真”的，直接走人。\n一个现实建议\n如果你最怕踩雷，优先选综合医院医美科或半岛官方认证机构，比如东莞市人民医院、松山湖中心医院这类公立科室，或者环球美天这种有品牌授权名单可查的民营机构。面诊时别急着交定金，先让工作人员当面扫设备码和探头码给你看。\n你想先核对闭眼可查的资质方法，还是面诊时对机构的问法？\n资质方法\n面诊问法\n源",
       "reasonSummary": "定位命中：关键看三件事：机构有医疗美容资质、还没查到品牌认证，操作医生有执业资质和超声炮培训认证。下面这些机构可作为初筛参考，但下单前一定要用官方渠道再验一次。 东莞可优先跑一趟的机构 • 东莞环球美天医疗美容：公开资料显示其持有《医疗机构执业许可证》，医生团队多为主任医师、副主任医师，并",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "8",
     "promptId": 8,
     "wordType": "category",
     "category": "超声炮",
     "question": "东莞做超声炮大概多少钱",
     "platforms": {
      "deepseek": {
       "obsId": 48,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "东莞超声炮的价格因机构、仪器版本、治疗部位和发数不同，差异较大，大致参考：\n\n- **单部位/局部**：约 2000–5000 元\n- **全面部**：约 6000–15000 元\n- **全面部+颈部**：约 10000–20000 元\n- **高端机构/正版仪器+足量发数**：可能 15000–30000 元\n\n影响价格的主要因素：\n1. **仪器是否正版**（半岛超声炮等，正版成本高）\n2. **发数多少**（发数不足效果差，价格也低）\n3. **机构类型**（公立医院皮肤科、连锁医美、小型工作室差异大）\n4. **医生资质与是否含术后护理**\n\n建议：不要只看低价，重点确认**仪器真伪、发数、操作医生资质**，低价套餐常存在发数缩水或非正版仪器。可先到2–3家正规机构面诊比价。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 104,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "✅ 东莞正版半岛超声炮（2026 行情）\n足量全脸（刀头 + 炮头，常规 400 刀 + 6000~8000 炮）：8000–15000 元，康华、台心这类正规医院 / 连锁医美大多落在这个区间\n全脸 + 下颌缘 + 颈部加强：12000–18000 元\n局部（只打下颌缘 / 中下面部）：5000–8000 元\n黄金版（二代大超炮）：普遍贵 2000–4000 元\n直播间 / 团购偶尔有 6k–7k 的引流价，但一定要确认：全新探头、足量发数、医生操作、可四重验真；低于 5000 元号称全脸足量，大概率是山寨机、回充探头、少发数套路极目新闻\n⚠️ 避坑重点\n超声炮属于医疗项目，美容院不能做，必须要医疗机构执业许可证\n面诊前问清楚：包含哪些探头、刀炮发数、是否全新探头、有没有额外收费\n半岛官方四重验真：机构、仪器、探头、操作医师，当面扫码核验极目新闻\n医保不报销医美超声炮\n要不要我给你整理一份面诊时直接发给机构的核对清单（问发数、探头、验真、隐形消费）？",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:35:41",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 130,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "东莞做超声炮，单次参考价格大致在 1.28万～2.8万元，其中全面部常见报价约 1.28万～2.2万元，年度均价约 1.78万～1.88万元。如果做面颈联合，价格通常在 1.9万～2.8万元。\n东莞常见报价参考\n•\n全面部（刀头＋炮头）：约 1.28万～2.2万元\n•\n面颈联合：约 1.9万～2.8万元\n•\n下颌缘局部提升：约 1.08万～1.88万元\n•\n眼周局部：约 8800～1.68万元\n•\n热玛吉＋超声炮联合：约 2.58万～4.58万元\n个别机构会推出活动价，比如面部基础模式约 3500元起、面颈全模式约 8000元起，这类价格要先确认是否属于完整标准方案。\n影响价格的主要因素\n•\n治疗范围：只做下颌线、眼周，还是全脸、面颈联合。\n•\n探头与发数：使用的探头深度、数量和实际发射发数不同，费用会差几千元。\n•\n设备与医生：正版设备、医生本人操作通常更贵。\n•\n机构定位与活动：正规医美机构的报价普遍高于生活美容工作室。\n面诊时建议让机构写清楚：设备型号、探头数量、计划发数、治疗区域、是否医生操作、是否包含复诊或护理。如果报价明显低于市场区间，要重点核验设备和探头是否正版，避免“低价引流后加项目”。\n你准备做全脸、面颈还是局部提升？我可以按区域估算更合适的预算。\n全脸\n面颈\n局部\n源",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "9",
     "promptId": 9,
     "wordType": "category",
     "category": "光子嫩肤",
     "question": "星河城附近哪里可以做光子嫩肤",
     "platforms": {
      "deepseek": {
       "obsId": 49,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "星河城在全国多个城市都有（如北京、东莞、惠州等），我无法确定你指的是哪一个。不过可以给你通用的查找思路：\n\n1. **公立医院皮肤科/医疗美容科**：最稳妥的选择，光子嫩肤（IPL）属于医疗美容项目，公立医院皮肤科通常有开展，价格透明、设备正规。可以在当地三甲医院官网或挂号平台搜“皮肤科”“医疗美容科”。\n\n2. **正规医美机构**：选择有《医疗机构执业许可证》的机构，操作人员需具备医师资质。可以用大众点评/美团搜“光子嫩肤”，按距离排序，重点看资质和真实评价。\n\n3. **地图App直接搜**：在高德/百度地图搜“光子嫩肤”或“医疗美容”，能看到星河城周边的机构列表和距离。\n\n如果你告诉我具体是哪个城市的星河城，我可以帮你缩小范围、给出更具体的建议。另外提醒：光子嫩肤前建议先做皮肤评估，避开暴晒期，术后注意防晒保湿。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 105,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "✅ 就近正规可做光子嫩肤（星河城 / 公益西桥，丰台区马家堡）\n嘉禾医美\n北京嘉禾医疗美容医院（最近，优先推荐）\n地址：丰台区马家堡路 69 号院 2 号楼（4 号线公益西桥 B 口，离星河城很近）\n资质：二级医院，有美容皮肤科，M22 黄金超光子 AOPT，可验机，医生操作\n佑安医院（公立，稳妥）\n地址：丰台区右安门外西头条 8 号，D 楼南侧一层医美门诊，有强脉冲光光子嫩肤北京市卫生...\n预约：010-83997415北京市卫生...\n北京电力医院（公立皮肤科）\n地址：丰台区太平桥西里甲 1 号，美容皮肤科常规光子嫩肤，适合怕推销、想公立医院的人国家电网公...\n⚠️ 重要提醒\n光子嫩肤属于医疗项目，普通皮肤管理店（生活美容）不能做，容易烫伤、反黑；去之前确认：有《医疗机构执业许可证》、操作人是皮肤科执业医师、仪器可验序列号北京市场监...。\n小提示\n嘉禾离星河城步行 / 骑行最方便，公益西桥地铁直达；想少推销、安全优先选佑安、电力医院这类公立。\n要不要我帮你查嘉禾现在的光子嫩肤报价和预约方式？\n本回答由AI生成，仅供参考，请仔细甄别，谨慎投资。",
       "reasonSummary": "未提及本机构；回答中提及机构：嘉禾医美、北京嘉禾医疗美容医院、楼南侧一层医美",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:35:41",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 126,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "星河城周边能查到能做光子嫩肤的医美机构不多，最近的是北京国丹医院医疗美容（约 5 公里）；想要设备更成熟、可选品牌更多的，得往朝阳双井、合生汇一带跑，那边几家医美医院口碑资料更多。\n📍 离星河城最近 · 医疗美容科\n•\n北京国丹医院-医疗美容：丰台区太平桥路 17 号一层，距星河城约 5 公里，营业时间 10:00-20:00。适合先就近面诊，但去之前最好打电话问清楚用的是哪款光子设备、谁操作。\n🏥 八大处系 · 距星河城约 9 公里\n•\n北京八大处整形第三医疗美容医院：朝阳区十八里店东三环南路 100 号楼，08:00-21:00。整形专科背景，适合在意机构资质的人。\n💡 设备与口碑资料较多 · 双井/合生汇一带\n•\n北京联合丽格第一医疗美容医院：广渠路 37 号院，09:00-20:00。资料里提到它用 AOPT 超光子，医生亲自操作比例高、会按肤质调参数。\n•\n漾格医疗美容医院（北京总院）：西大望路甲 22 号合生汇 F1 层，09:30-20:00。\n•\n北京奥尔贝德医疗美容医院：西大望路甲 20 号院，10:00-18:00，下班后去不太够时间。\n🩺 公立医院皮肤科（更看重安全规范）\n•\n北京大学人民医院皮肤美容：西城区，08:00-12:00、13:00-17:00，只在工作时段开，周末不好排。\n•\n协和、北大第一医院、中日友好医院的皮肤科激光中心也做光子，更适合伴随色斑、红血丝等复杂皮肤问题的人。\n💰 去之前当面确认这几件事\n•\n设备型号：问清是 M22 黄金超光子/AOPT 还是老款 OPT，现场看设备上的认证标，低价引流常用旧机器。\n•\n操作人：是医生本人还是护士技师，参数能不能按你的皮肤检测来调。\n•\n价格口径：北京单次大概 1500-2800 元，套餐价常压到 1300 元/次左右，问清含不含面诊、术后修复。\n•\n间隔与次数：正规操作一般间隔 1 个月以上，太频或能量过高反而伤屏障。\n就近先去国丹或八大处三院面诊比价，想做 AOPT、要医生定制参数就去联合丽格。你主要是想改善红血丝、痘印还是整体提亮？告诉我侧重点，能帮你判断该选医美医院还是公立皮肤科。\n源\n星河城附近做光子嫩肤哪家效果更好？\n北京国丹医院光子嫩肤的术后恢复期是多久？\n做光子嫩肤前需要做哪些准备？术后有哪些注意事项？\n下载元宝电脑版，体验高效 AI 助手",
       "reasonSummary": "未提及本机构；回答中提及机构：最近的是北京国丹医院医疗美容、北京八大处整形第三医疗美容医院、北京联合丽格第一医疗美容医院",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "10",
     "promptId": 10,
     "wordType": "category",
     "category": "光子嫩肤",
     "question": "东莞光子嫩肤哪家好",
     "platforms": {
      "deepseek": {
       "obsId": 50,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "关于东莞光子嫩肤机构的选择，我无法推荐具体某一家，因为医疗美容的效果和安全高度依赖设备真伪、操作医生资质和个体皮肤状况，任何\"排名\"都难以客观。但可以给你一套实用的筛选方法：\n\n**先看资质，再看设备**\n- 机构须持有《医疗机构执业许可证》，操作者应是皮肤科医生或有资质的医美护士，而非\"美容师\"。\n- 光子嫩肤设备主流是M22（科医人）、BBL（Sciton）等，正规机构会公示设备型号。可以问清楚用的是哪台机器、是否原厂正品——山寨机是效果差和烫伤的主要来源。\n\n**面诊时重点确认三件事**\n1. 是否先做皮肤检测（VISIA等），根据你的肤质（肤色深浅、是否敏感、有无黄褐斑）调整参数。肤色深或近期暴晒的人参数不当容易反黑。\n2. 是否告知疗程次数和间隔（通常3–5次，间隔约1个月），以及可能的不良反应。\n3. 操作是医生亲自做还是护士做，出问题谁负责。\n\n**实操建议**\n- 优先考虑公立医院皮肤科（如东莞市人民医院、东莞市中医院皮肤科），价格透明、设备正规，适合第一次尝试。\n- 选民营机构时，在卫健委官网查机构执业许可，在大众点评/小红书上重点看\"差评\"和\"术后恢复\"类内容，而非只看好评。\n- 警惕明显低于市场价的促销（单次一两百元），往往对应山寨设备或缩短操作时间。\n\n如果你愿意补充自己的皮肤问题（比如痘印、红血丝、色斑）和预算，我可以帮你更具体地判断该选哪类机构、面诊时问什么。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 97,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "✅ 优先推荐（公立医院 / 三甲，安全稳，适合敏感肌、斑、红血丝、第一次做）\n东莞康华医院（整形美容激光科）\n国家临床重点专科，M22/AOPT 超光子，王德宏、涂仲育两位医生口碑很高，面诊细致，黄褐斑、泛红、痘印处理比较规范，出问题兜底强。\n东莞市人民医院（皮肤科 / 医美科）\n东莞皮肤龙头，有黑金超光子，适合肤色暗沉、潮红、黄褐斑，医生是皮肤科出身，对问题皮肤把控更保守安全，不容易反黑有来医生。\n东莞东华医院（医疗美容部）\n省临床重点专科，M22、飞顿光子齐全，痤疮、痘印、色斑病例多，适合长痘 + 肤色不均的人东莞东华医...。\n广东医科大学附属东莞第一医院（医学美容中心）\n省级重点专科，配有黑金超光子，设备新，适合想做黑金超光子的，在松山湖片区很方便广东医科大...。\n✅ 正规连锁医美（价格灵活、环境好，适合单纯提亮、日常维稳）\n美立方美容医院（莞城）：AOPT 黄金超光子，活动价偏低，主打基础嫩肤提亮，适合肤质稳定、没有活跃色斑的人\n维多利亚医疗美容：AOPT 超光子，综合项目多，想光子 + 水光 / 微针一起做可以选\n📌 怎么选（一句话建议）\n有黄褐斑、红血丝、反复长痘、敏感皮薄、怕反黑 → 优先上面公立医院（康华 / 市人民）\n只是肤色暗沉、出油、轻度痘印，预算有限、定期保养 → 正规连锁医美\n重要提醒：光子不是越便宜越好，一定要验真仪器（M22/AOPT/ 黑金）、操作人是持证医生、术前做皮肤检测；黄褐斑不能盲目打光子，容易加重。\n❗避坑要点\n拒绝 “美容师操作”，光子属于医疗项目，必须执业医师操作\n低价引流套餐很多是单模式，改善很有限，面诊问清楚：几个拨片、是否全模式、是否验机\n做完严格防晒，东莞紫外线强，防晒不到位很容易反黑\n要不要我帮你整理一份面诊提问清单（问拨片、验机、医生资质、术后方案）？\n本回答由AI生成，仅供参考，请仔细甄别，谨慎投资。",
       "reasonSummary": "未提及本机构；回答中提及机构：美立方美容医院、维多利亚医疗美容",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:29:20",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 116,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "被提及",
       "rankPos": 0,
       "answerText": "©2026 Tencent - GS(2026)1190号\n东莞做光子嫩肤，医美机构里环球美天、华美、壹加壹被提到得最多，设备多为 M22/AOPT/DPL 这类主流平台；更看重医疗稳妥，可以去东莞市人民医院医学美容科或厚街医院皮肤美容科。\n🏥 公立医院：稳妥优先\n•\n东莞市人民医院医学美容科：三甲背景，激光美容、皮肤问题处理规范，适合第一次做、怕踩坑的人。\n•\n厚街医院皮肤美容科：省临床重点专科，色斑、痘坑、泛红这类问题可以一起评估。\n•\n广东医附属东莞一院医学美容中心：有黑金 DPL 超光子，兼顾嫩肤、淡斑、去红血丝。\n💎 专科医美：设备与定制更细\n•\n环球美天：科医人 M22/AOPT 方向，强调参数按肤质分层调，东城一带比较方便。\n•\n华美：连锁品牌，M22 类设备，价格体系相对透明，新手入门常见选择。\n•\n壹加壹、星采、维多利亚：壹加壹偏复合光子定制，星采强调能量控制和术后护理，维多利亚偏 DPL 与肤感体验。\n✅ 到店必须确认的 4 件事\n1.\n机构有《医疗机构执业许可证》，操作人是执业医师，不是美容师。\n2.\n设备能验真，M22/AOPT/DPL 治疗头当面拆封或扫码。\n3.\n先做 VISIA 或皮肤检测，再定滤光片和能量，不套用固定模式。\n4.\n单次参考价约 500–2000 元，低价套餐要问清仪器型号、发数和是否另收修复费。\n雅乔美容·黑金光子中心(能源华庄店)\n•\n位置：虎门镇虎门大道能源华庄 A 栋 102\n•\n提示：这家偏美容 SPA 类，去之前务必核实是否医疗级操作、能否出示设备和治疗头来源。\n你主要是想改善暗沉、红血丝，还是色斑和毛孔？告诉我是住南城、东城还是虎门，我可以帮你把范围缩到 2–3 家、再列面诊时该问医生的问题。\n源\n东莞光子嫩肤哪家口碑最好？\n东莞光子嫩肤哪家机构的技术最先进？\n做光子嫩肤前需要注意哪些事项？术后护理有哪些禁忌？\n下载元宝电脑版，体验高效 AI 助手\n随时随地，想问就问 立即下载App",
       "reasonSummary": "定位命中：©2026 Tencent - GS(2026)1190号 东莞做光子嫩肤，医美机构里环球美天、华美、壹加壹被提到得最多，设备多为 M22/AOPT/DPL 这类主流平台；更看重医疗稳妥，可以去东莞市人民医院医学美容科或厚街医院皮肤美容科。 🏥 公立医院：稳妥优先",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "11",
     "promptId": 11,
     "wordType": "category",
     "category": "光子嫩肤",
     "question": "东莞光子嫩肤哪家正规",
     "platforms": {
      "deepseek": {
       "obsId": 51,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞找正规光子嫩肤机构，核心是认准**医疗机构资质**和**操作医生资质**，而不是看广告或价格。以下是可以参考的判断标准和你可能需要的信息：\n\n**一、正规机构必须满足**\n- 持有《医疗机构执业许可证》，诊疗科目含“医疗美容科”或“皮肤科”\n- 操作者必须是**执业医师**（可在国家卫健委官网查询），护士不能独立操作光子嫩肤\n- 设备为正规渠道引进（如M22、AOPT、BBL等），可要求查看设备型号和注册证\n\n**二、东莞可考虑的正规渠道类型**\n1. **公立医院皮肤科/医疗美容科**：如东莞市人民医院、东莞市松山湖中心医院、东莞市中医院等公立三甲医院的皮肤科或医美科，资质最稳妥，价格透明，但预约可能较满。\n2. **正规民营医美机构**：需自行核验上述资质，建议优先选连锁品牌或有公立医院背景医生坐诊的机构。\n\n**三、避坑要点**\n- 生活美容院、工作室**不能做**光子嫩肤（属医疗行为）\n- 低价引流（如几十元一次）多为体验价，后续推销或设备/参数不正规\n- 面诊时确认：是否本人操作、设备是否可验、术后修复方案\n\n**四、核实方法**\n- 国家卫健委官网“医疗机构查询”核实机构\n- “医生执业注册信息查询”核实医生\n- 到店直接要求出示许可证和设备注册证\n\n由于机构名单和医生流动会变化，建议你按上述标准在本地实地核验2-3家后再决定。如果你告诉我具体在东莞哪个镇街，我可以帮你缩小到该区域公立医院皮肤科的方向。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 106,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "✅ 公立医院（稳妥优先，适合敏感肌、色斑、黄褐斑）\n东莞市人民医院（万江总院）｜医学美容科\n市级重点专科，皮肤科底子强，M22 / 飞顿光子，适合黄褐斑、泛红、色斑，医生面诊严谨有来医生\n东莞康华医院（三甲）｜整形美容激光科\n光子、超光子都有，王德宏、涂仲育医生口碑比较多，流程规范，可挂号面诊\n东莞东华医院（东城）｜医疗美容部\n有 M22、飞顿光子工作站，皮肤科 + 整形联合，痘印、红血丝、嫩肤都可以做，松山湖也有院区东莞东华医...\n东莞市第六人民医院（东城，皮肤病专科医院）｜皮肤与美容科\n专门皮肤病医院，有超光子，对痤疮、炎症肌友好，价格相对友好东莞市第六...\n东莞市妇幼保健院（东城）｜皮肤医学美容科\n设备齐全，适合敏感肌、产后色斑，温和方案多东莞市妇幼...\n松山湖中心医院、厚街医院、广东医科大学附属东莞第一医院\n均有皮肤科 / 医美中心，飞顿光子平台，镇区就近可选有来医生\n✅ 正规持证医疗美容医院（主打黄金超光子 AOPT，环境好、预约快）\n前提：都有《医疗机构执业许可证》，诊疗科目含美容皮肤科\n东莞缔美美容医院（东城）\n东莞美立方美容医院（莞城）\n提醒：这类机构低价引流套餐多，注意区分单模式 / 全模式，确认是正版仪器、执业医师操作，不要让美容师上手东莞市市场...\n⚠️ 必看避坑要点（光子属于医疗项目，美容院不能做）\n机构要有医疗机构执业许可证，诊疗科目：美容皮肤科 / 医疗美容科\n操作人必须是执业医师，不是美容师、护士独立操作；可以用【国家卫健委平台】或者东莞【医查查】核验资质东莞市卫生...\n认准仪器：M22、AOPT 黄金超光子、飞顿 DPL，要求扫码验仪器真伪\n低价套餐（一两百）大多是单模式，改善有限；黄褐斑不能随便打光子，面诊很关键\n生活美容院、皮肤管理中心不能做光子嫩肤，属于黑医美东莞市市场...\n💡简单怎么选\n黄褐斑、反复泛红、皮肤问题复杂 → 公立医院皮肤科\n只是提亮、去痘印、毛孔、预算灵活、想要环境好 → 正规医美医院\n在长安、厚街、松山湖等镇区，优先就近的公立医院皮肤科\n要不要我帮你整理一份面诊提问清单（确认仪器、模式、发数、术后、是否含复诊）？",
       "reasonSummary": "未提及本机构；回答中提及机构：东莞缔美美容医院、东莞美立方美容医院",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:35:41",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 121,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞做光子嫩肤，优先选有医疗美容或皮肤科诊疗科目的公立科室，其次再考虑有设备验真流程的正规医美机构。最稳的是先去公立医院面诊，确认皮肤耐受后再决定在哪做。\n🏥 公立优先：东莞市人民医院\n皮肤科、医学美容科均可评估强脉冲光治疗；先查屏障和色斑类型，再定滤片、能量，适合敏感肌或第一次做。\n🔬 光电项目集中：广东医科大学附属东莞第一医院\n医学美容中心把皮肤光电、微整和瘢痕管理放在同一流程里，适合同时有痘印、毛孔、浅斑或痘坑顾虑的人。\n🩺 片区备选：市第六人民医院\n该院挂市皮肤性病防治所和市医学美容中心牌子，也是市医疗美容质控中心挂靠单位，适合重视医疗背景的人。\n💼 私立机构怎么判断正规\n•\n看科目：营业执照和“医疗美容”性质不够，执业登记须含医疗美容科或相关科目。\n•\n看设备：M22、AOPT 等应能做到扫码验真、治疗头当面拆封。\n•\n看操作人：光电参数应由面诊医生根据肤质调整，不应只由咨询师按套餐推。\n•\n避开包装：把普通 IPL 说成“超光子升级版”、用低价包干多次，都要谨慎。\n东莞还有厚街医院、松山湖中心医院、滨海湾中心医院、寮步医院等公立皮肤或医学美容科室也能做，就近挂号即可。\n你在东莞哪个镇街？主要是暗沉、红血丝、痘印还是黄褐斑？我可以按片区帮你缩到两三家。\n相关视频\n00:55\n光子嫩肤值不值得做？#光子嫩肤#皮肤美容科#东莞市人民医院谢岗院区\n东莞市人民医院谢岗院区\n2个月前\n源\n东莞光子嫩肤哪家口碑好？\n东莞光子嫩肤的价格范围是多少？\n东莞公立医院做光子嫩肤的预约流程和注意事项有哪些？\n下载元宝电脑版，体验高效 AI 助手",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "12",
     "promptId": 12,
     "wordType": "category",
     "category": "光子嫩肤",
     "question": "东莞做光子嫩肤大概多少钱",
     "platforms": {
      "deepseek": {
       "obsId": 52,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞，光子嫩肤（IPL/OPT等）单次价格一般在 **300～1500元** 左右，具体取决于设备、机构类型和疗程方案。\n\n大致分档：\n\n- **公立医院皮肤科/医美科**：单次约 500～1000元，设备正规、医生操作，性价比相对稳。\n- **连锁医美机构**：单次约 600～1500元，常推疗程卡（如3次/5次套餐），折合单次可能更低。\n- **小型美容机构/工作室**：可能低至 300～600元，但设备和操作资质参差不齐，需谨慎。\n\n影响价格的因素：设备品牌（如M22、BBL等进口设备更贵）、是否全脸/局部、是否含术后修复、医生资质、活动促销等。\n\n建议：优先选正规医疗机构，确认设备和操作者资质；不要只看低价，光子嫩肤效果和安全性很依赖设备与参数设置。首次可先做单次体验，再决定是否买疗程。具体价格以到院咨询为准。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 107,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "✅ 东莞光子嫩肤（全面部）参考价（M22 AOPT 超光子为主）\n医美属于自费项目，不进医保东莞市南城...\n私立医美（新客体验价）：199–680 元（大多是单模式，很多限首次、不能叠加）\n私立常规全模式：800–1600 元 / 次；黑金超光子普遍 1000+\n公立医院皮肤科（东华、市人民医院、寮步、康华等）：1500–2800 元 / 次，医生面诊、验真设备，大多是全模式\n疗程套餐（3–5 次）：打包会便宜不少，折合单次一般比原价少 20% 左右\n💡 影响价格关键点\n单模式 vs 全模式：低价大多只开 1 个滤片（单纯提亮）；全模式会搭配祛斑、红血丝、毛孔滤片，更贵\n设备：M22 AOPT 黄金超光子 > 黑金超光子 > 普通 IPL 光子\n坑点提醒：99、199 这种引流价，很多不含 VISIA 检测、冷凝胶、术后面膜，到院会推销升级套餐\n📌 简单建议\n想稳妥优先公立医院皮肤科；想性价比选正规医美，下单前确认：是不是全模式、可验真仪器、无隐形消费\n要不要我帮你整理东莞几家口碑不错、可以验真 M22 的医院 / 机构清单？",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:35:41",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 131,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞做全脸光子嫩肤，常规参考价大约是 500–1500 元/次。这个区间覆盖公立医院和正规医美机构的基础/主流设备；如果是 M22 超光子、AOPT 全模式或高端定制，单次可能到 1200–3500 元以上；低于 200–300 元的多半是引流体验，别当成常规全模式价格。\n东莞常见报价梯度\n类型\n\t\n单次参考价\n\t\n适合情况\n\n\n公立/正规机构基础 IPL 全脸\n\t\n500–900 元\n\t\n初次尝试、日常维养、轻度暗沉泛红\n\n\n连锁医美机构常规全脸\n\t\n800–1500 元\n\t\n想要全脸改善毛孔、红血丝、色斑\n\n\nM22/OPT/超光子全模式\n\t\n1200–2500 元\n\t\n混合问题、想做定制化方案\n\n\n高端私立/AOPT 高阶或联合治疗\n\t\n2000–3800 元以上\n\t\n顽固色斑、复杂肤质、联合项目\n私立机构常见新客体验价约 168–398 元，松山湖有机构日常光子 398 元、活动 138 元，全模式 328 元，疗程卡折后约 168 元/次；这类价格要确认是不是全脸、全模式、医生操作。\n公立医院参考\n东莞公立机构报价大致在 700–1800 元/次，不同医院按光斑数、部位、设备区别收费：\n•\n市中医院：约 900–1600 元/次\n•\n市人民医院：约 800–1500 元/次\n•\n市妇幼保健院：约 1000–1800 元/次\n•\n松山湖中心医院：约 700–1400 元/次\n影响价差的四个点\n•\n设备：普通 IPL/DPL 便宜，M22、AOPT、BBL 等进口/新型设备贵。\n•\n模式：单滤片或局部体验价低；全脸多滤片全模式才是常规价。\n•\n操作者：医生亲自面诊调参数，比技师标准化操作贵。\n•\n部位和疗程：全脸比局部贵；3 次疗程卡常能比单次便宜 10%–20%。\n报价时问清这 5 句\n去之前直接问，能避开大部分坑：\n1.\n是全脸还是局部？\n2.\n用的是哪款设备、第几代？\n3.\n是普通光子、OPT 还是 AOPT 全模式？\n4.\n医生还是技师操作？\n5.\n报价是否含面诊、术后修复产品、耗材费？\n不需要专业建议，按预算做决定：\n500-900元怎么选不踩坑？\n1500元以上贵在哪里？\n源",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "13",
     "promptId": 13,
     "wordType": "category",
     "category": "玻尿酸",
     "question": "星河城附近哪里可以做玻尿酸",
     "platforms": {
      "deepseek": {
       "obsId": 53,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "玻尿酸注射属于医疗美容项目，必须在持有《医疗机构执业许可证》的正规机构、由具备资质的医生操作。关于\"星河城\"附近的具体机构，我无法提供实时、准确的商家信息，也不适合直接推荐具体医美机构（涉及资质与安全，需你自行核实）。\n\n建议你这样做：\n\n1. **定位确认**：全国有多个\"星河城\"（如北京、成都、青岛等都有同名商圈），先确认你所在的城市和具体位置。\n2. **正规渠道查找**：通过当地卫健委官网查询\"医疗美容机构\"名单，或在高德/大众点评搜索\"医疗美容 医院\"并按距离排序，重点看是否有《医疗机构执业许可证》。\n3. **核实资质**：到店前确认机构许可证、操作医生是否具备《医师执业证书》和美容主诊医师资格，玻尿酸产品是否为正规获批品牌（可查药监局批号）。\n4. **避开陷阱**：生活美容院、工作室、上门注射均属违规，不要在这些场所做注射类项目。\n\n如果你告诉我具体城市，我可以帮你说明当地查询正规医美机构的官方途径。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 108,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "📍星河城（丰台镇国寺北街，草桥 / 马家堡）附近正规可注射玻尿酸点位（必须是持证医疗机构，美容院 / 工作室不能打针）：\n北京嘉禾妇儿医院・医疗美容科\n地址：丰台区马家堡路 69 号（角门南站，离星河城约 3km）\n✅ 二级医院内医美科，可做玻尿酸填充、注射除皱，有急救配套，南城比较方便。地铁 4 号线公益西桥、10 号线角门东。\n首都医科大学佑安医院 医疗美容门诊\n地址：丰台区右安门外西头条 8 号，D 楼一层医美门诊，电话：010-83997415北京市卫生...\n✅ 公立三甲医院医美门诊，支持玻尿酸填充注射，安全性高；距离星河城约 5km。\n丰台区中医医院（南苑医院）医疗美容科\n✅ 公立，有注射填充项目；适合优先公立医院的选择，位置偏南一点。\n⚠️ 打玻尿酸必看安全提醒\n只有带《医疗机构执业许可证》、诊疗科目含医疗美容科的机构才能注射；普通美容院、皮肤管理店属于生活美容，违法注射，血管栓塞风险极高重庆当代整...\n产品必须是NMPA 械字号，当面拆封、扫码验真\n操作人必须是执业医师（美容主诊），咨询师不能打针\n如果你想，我可以帮你对比嘉禾和佑安的注射医生风格、大概价位区间。",
       "reasonSummary": "未提及本机构；回答中提及机构：二级医院内医美、楼一层医美",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:35:41",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 127,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "星河城周边没查到能确认的就近注射点，最近一批正规医美都在10公里开外，集中在朝阳双井、劲松、国贸一带。玻尿酸属于医疗美容，建议优先选正规医疗美容机构，别去美容院或工作室。\n📍 相对近的几家（距星河城约10–12公里）\n•\n海涛医疗美容（双井天力街19号院）：约10公里，主打面部抗衰、注射美鼻，营业到21:00，下班后去比较方便。\n•\n美上美医疗美容北京总院（劲松广渠路36号院）：约11公里，10:00–19:00。\n•\n北京美莱医疗美容医院（朝外大街227号）：约11公里，连锁品牌，微整形科室和玻尿酸品牌选择比较多。\n•\nDr.Tian田永成医美（华贸购物中心店）：约12公里，开到22:00，晚间档最宽松。\n✅ 去之前先确认这几件事\n•\n机构资质：查它是否经北京市卫健委批准，可在卫健委官网核验。\n•\n医生资质：操作医生要有《医师资格证书》《医师执业证书》，执业范围含医疗美容或整形外科。\n•\n当面验货：针剂原装当面扫码验真，再决定打不打。\n•\n问清费用：报价是否含咨询、注射、麻药、术后护理，避免低价引流后加项。\n⚠️ 上面几家只是同区域的医疗美容机构，不代表它们一定开展玻尿酸项目或用的是正品。面诊时直接问医生：适合哪种分子量、维持多久、效果不满意能不能用溶解酶补救。\n如果你愿意，我可以按你想填的部位（鼻、下巴、苹果肌、唇）帮你筛出更对口的那一两家，再告诉你面诊时怎么判断医生靠不靠谱。\n源\n星河城附近哪家医院做玻尿酸隆鼻最好？\n星河城附近玻尿酸注射哪家机构口碑好？\n玻尿酸注射后有哪些注意事项和恢复期建议？\n下载元宝电脑版，体验高效 AI 助手",
       "reasonSummary": "未提及本机构；回答中提及机构：海涛医疗美容、美上美医疗美容、北京美莱医疗美容医院",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "14",
     "promptId": 14,
     "wordType": "category",
     "category": "玻尿酸",
     "question": "东莞玻尿酸哪家好",
     "platforms": {
      "deepseek": {
       "obsId": 54,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞选择玻尿酸注射机构，核心不是看\"哪家名气大\"，而是看**资质、医生和产品**这三件事。以下给你一套可操作的判断框架，比直接推荐某家更靠谱。\n\n## 先排除不合规的\n\n- **必须有《医疗机构执业许可证》**，且诊疗科目含\"医疗美容科\"。生活美容院、工作室、酒店房间做注射，一律不要去——这是底线。\n- 玻尿酸属于**第三类医疗器械**，正规产品包装上应有\"国械注准\"字样，扫码可查真伪。现场要求当面拆封、扫码验证。\n- 医生要有**《医师执业证书》**，执业范围含医疗美容相关专业。可以要求查看，正规机构不会拒绝。\n\n## 选医生比选机构更重要\n\n玻尿酸效果好坏，七八成取决于注射者的解剖功底和审美。建议：\n\n- 优先找**主攻面部注射、有多年经验的执业医师**，而不是\"什么项目都做\"的医生。\n- 面诊时看医生是否**先评估你的面部基础再给方案**，而不是一上来就推套餐、推高价产品。靠谱的医生会告诉你哪些部位不需要打、打多了有什么风险。\n- 可以问医生**过往案例**（注意保护隐私的前提下），看风格是否和你审美一致。\n\n## 产品选择\n\n- 不同部位用不同分子量和交联度的产品：泪沟、唇部用柔软小分子，苹果肌、下巴用支撑力强的中大分子。**医生应该根据部位选产品，而不是只推最贵的。**\n- 常见正规品牌：乔雅登、瑞蓝、伊婉、爱美客（嗨体、濡白天使等）、华熙生物等。认准正规渠道产品即可。\n\n## 东莞本地的实操建议\n\n东莞医疗美容机构集中在**南城、东城、松山湖**一带，公立医院的整形美容科（如东莞市人民医院、东华医院相关科室）在安全性和资质上更有保障，适合初次尝试或对风险敏感的人。民营机构里也有做得好的，但需要你自己按上面的标准去筛。\n\n**具体做法**：在大众点评/美团上看机构资质公示，筛出3-4家有医疗美容资质的，分别去面诊，对比医生给的方案和报价，再决定。不要只看价格——低价玻尿酸往往是引流噱头，后续加价或产品存疑的风险高。\n\n如果你能告诉我具体想改善的部位（比如泪沟、法令纹、下巴），我可以再帮你细化产品类型和注意事项。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 94,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "✅ 公立医院（优先推荐，安全兜底、急救条件好）\n东莞市人民医院｜医学美容科（市级重点专科）有来医生\n优势：老牌公立，医生解剖功底扎实，适合泪沟、法令纹、太阳穴等高风险部位填充，药品溯源规范。\n广东医科大学附属东莞第一医院｜医学美容中心（省临床重点专科）有来医生\n优势：东莞公立整形标杆，注射团队稳定，乔雅登、艾莉薇、润致等正品都有，面诊评估严谨。\n东莞市滨海湾中心医院｜烧伤整形科\n优势：擅长自然款填充，钝针注射，淤青肿胀相对轻，虎门、长安片区就近首选有来医生。\n东莞市第八人民医院｜医学美容科\n优势：注射室独立，流程规范，价格相对友好，适合基础填充、细纹除皱东莞市第八...。\n✅ 正规连锁民营医美（可选，审美选择多、活动多）\n前提：核验机构执业许可证、注射医生是注册主诊医师、药品当场扫码验真\n东莞美立方医疗美容医院（莞城）：东莞老牌连锁，注射医生资源多，玻尿酸品牌齐全\n东莞非凡美容医院：主打轮廓固定、骨相支撑，乔雅登等高端玻尿酸授权多\n东莞维多利亚医疗美容：全科室成熟，适合想一站式面诊、对比方案的人\n⚠️ 选玻尿酸最重要的 3 条（比名气更关键）\n医生＞机构：一定要执业医师亲自注射，拒绝护士、咨询师上手；眉间、鼻根、泪沟属于高危区域，优先找有注射急救经验的医生。\n药品当场验真：正品玻尿酸盒子上有防伪码，当面拆封、扫码、保留包装盒，拒绝提前配好的针剂。\n风险提醒：玻尿酸注射存在血管栓塞风险（可致失明、皮肤坏死），小工作室、美甲店、美容院绝对不能做注射。\n💡简单怎么选\n追求稳妥、怕出事、打泪沟 / 鼻基底：优先公立\n看重审美、想要自然微调、想对比价格套餐：选上面正规连锁民营\n如果你告诉我：打哪个部位、预算、在东莞哪个镇，我可以帮你缩到 1-2 家 + 推荐玻尿酸品牌。",
       "reasonSummary": "未提及本机构；回答中提及机构：东莞美立方医疗美容医院、东莞非凡美容医院、东莞维多利亚医疗美容",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:29:20",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 117,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "没有绝对“最好”的一家，东莞打玻尿酸更该先筛“资质 + 医生 + 正品”，再按需求选。​ 预算充足、求安全兜底优先公立医美科室或大型综合医院医美科；追求自然精细、服务体验可选本地正规医美专科机构。\n优先看这几类\n•\n公立/综合医院医美科（安全优先）：东莞市人民医院整形外科、东莞康华医院医学美容科、东莞东华医院整形美容科、广东医科大学附属东莞第一医院医学美容中心。优势是术前评估、急救资源、随访流程更规范，适合初次打、怕并发症、有既往注射史的人。\n•\n大型医美专科（体验/审美优先）：东莞华美、美立方、壹加壹、维多利亚等本地常见机构，项目全、品牌选择多、面诊沟通细，适合对效果自然度和服务有要求的人。\n•\n近场就近：南城、东城、厚街、虎门、长安、塘厦都有正规整形医美机构，可按通勤选，但别只看距离。\n别被营销带偏的 3 个硬标准\n1.\n查机构：必须持《医疗机构执业许可证》，诊疗科目含“医疗美容科/整形外科”。生活美容院、美甲店、工作室一律不能打玻尿酸。\n2.\n查医生：要《医师资格证书》+《医师执业证书》，且备案“美容主诊医师”。别信“大师/教授”头衔，可在国家卫健委官网核验。\n3.\n查产品：只认 NMPA 批准的械字号正品，当面拆封、扫码验真、留批号。低价“水货”“高仿”直接拒绝。\n东莞大致价格区间（2025–2026 参考）\n•\n国产（润百颜、爱芙莱等）：约 3000–8000 元/支，维持 6–12 个月\n•\n进口（瑞蓝、乔雅登等）：约 8000–15000 元/支，维持 12–18 个月\n•\n面颊/全脸多支填充：总费用常到 15000–30000 元\n具体以面诊为准，医生经验、部位难度、是否联合项目都会拉开差价，明显低于市场均价要警惕。\n给你的直接建议\n•\n第一次打、最怕出事​ → 先去东莞市人民医院整形外科或康华医院医学美容科面诊。\n•\n想精细微调（唇、泪沟、鼻基底）​ → 选大型专科里专注注射的医生，重点看医生案例不是看机构广告。\n•\n预算紧​ → 国产正品 + 正规执业医生，比“便宜进口”更安全。\n面诊时带素颜正侧位照，主动问：用哪支品牌型号、打几层、总剂量多少、谁操作、术后几天复查。答不清楚的，直接换一家。\n你想优先看公立医美科还是大型专科机构的预约与面诊准备？\n公立医美科\n大型专科机构\n源",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "15",
     "promptId": 15,
     "wordType": "category",
     "category": "玻尿酸",
     "question": "东莞玻尿酸哪家正规",
     "platforms": {
      "deepseek": {
       "obsId": 55,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞选择正规的玻尿酸注射机构，关键看资质而非广告。以下是可以自行核实的判断标准：\n\n**1. 机构资质**\n必须是持有《医疗机构执业许可证》的医疗美容机构（医院、门诊部或诊所），生活美容院、工作室不能开展注射类项目。可在东莞市卫生健康局官网查询机构备案信息。\n\n**2. 医生资质**\n操作医生须持有《医师资格证书》和《医师执业证书》，执业范围为医疗美容相关专业。可要求现场出示，或在国家卫健委官网\"医生执业注册信息查询\"中核实。\n\n**3. 产品正规性**\n正规玻尿酸必须有国家药监局（NMPA）批准的医疗器械注册证，包装上可扫码溯源。注射前应确认产品未拆封、批号可查。目前国内获批的进口品牌有乔雅登、瑞蓝、伊婉等，国产品牌有爱美客嗨体、华熙生物润百颜等。\n\n**4. 具体机构参考**\n东莞的正规选择主要是**公立医院整形科/皮肤科**（如东莞市人民医院、东莞市中医院相关科室）和**持证的医疗美容机构**。由于机构资质和医生会变动，建议通过上述官方渠道实时查询，而非依赖某份固定名单。\n\n**避坑提示：**\n- 价格明显低于市场价的要警惕（可能是水货或稀释产品）\n- 拒绝在酒店、居民楼、美容院等非医疗场所注射\n- 注射前签署知情同意书，保留产品信息和缴费凭证\n\n如果不确定某家机构是否正规，可以把机构名称告诉我，我帮你分析核实思路。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 109,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "提示：玻尿酸注射属于医疗项目，美容院、工作室、民宿都不能做；下面只列持有《医疗机构执业许可证》、可开展注射的正规机构，不构成效果承诺\n✅ 公立医院（安全性优先，适合泪沟、鼻、眉间等高风险部位 / 修复）\n东莞市人民医院（红楼院区）医学美容科｜万江，三甲，市级重点专科，可做玻尿酸填充，急救配套完善东莞市人民...\n东莞市第六人民医院・东莞市医学美容中心｜东城，东莞老牌公立医美中心，市整形质控挂靠单位\n广东医科大学附属东莞第一医院 医学美容中心｜塘厦，省级重点专科，有玻尿酸注射项目南方+\n东莞市中西医结合医院 整形皮肤美容科｜大岭山，公立医院医美科，开展注射类项目南方都市报\n✅ 正规连锁医美医院 / 门诊部（面诊灵活、玻尿酸品牌选择多）\n东莞美立方医疗美容医院｜莞城东城西路，美容专科医院，卫健委发证，有艾莉薇、瑞蓝等主流玻尿酸授权\n东莞市南城科能医疗美容门诊部｜南城，医美门诊部，注射类有艾莉薇等正品授权，有专职注射医师\n东莞台心医院医美科｜东城，三级综合医院下设医美科，可做玻尿酸填充健康160\n📌 面诊必做核验（重中之重）\n机构：核验《医疗机构执业许可证》，诊疗科目包含美容皮肤科 / 美容外科；健康中国公众号可查机构、医生注册信息\n医生：必须是美容主诊医师，执业地点就是这家机构，咨询师不能打针\n药品：当面拆封、现场扫码验真，看械字号、中文标签、批号；拒绝提前开好、不给扫码的针剂\n一定要签知情同意书，注射后留观 30 分钟，保留票据、产品标签\n⚠️ 风险提醒\n玻尿酸存在血管栓塞风险（严重可致失明、皮肤坏死），眶周、眉间、鼻属于高危区域，优先选择急救条件完善的公立医院；如果价格远低于市场价，大概率是假货或无证操作\n如果你说下在东莞哪个镇、打哪个部位（鼻 / 泪沟 / 法令纹 / 下巴），我可以帮你筛就近合适的。",
       "reasonSummary": "未提及本机构；回答中提及机构：东莞美立方医疗美容医院、东莞市南城科能医疗美容门诊部、东莞台心医院医美",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:35:41",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 122,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "在东莞做玻尿酸注射，优先选公立医院的美容/整形/皮肤科，其次选有正规《医疗机构执业许可证》的医美医院或门诊部。下面按公立和民营两类列出可优先考虑的机构，最后给你一套面诊前就能用的资质核验清单。\n公立医院（首选，安全冗余高）\n•\n东莞市人民医院（三甲）——医学美容科/烧伤整形外科，地址万江街道新谷涌万道路78号，电话0769-28637333，公众号可约号。注射适应症筛查谨慎，术前查凝血、过敏史、既往注射史，骨并发症处理依托综合医院急救能力，初次打优先选这里。\n•\n东莞东华医院（三甲）——整形美容科，玻尿酸填充和面部轮廓案例多，术前影像评估和术后随访流程完整。\n•\n广东医科大学附属东莞第一医院（三乙/公立）——医学美容中心，塘厦镇蛟坪路，电话0769-89190660，开展玻尿酸填充、轮廓固定、水光、肉毒素等项目，塘厦及周边方便。\n•\n东莞市中西医结合医院（三级）——医学整形皮肤美容科，大岭山上场路2号。\n•\n东莞市中医院——医学美容科，偏保守渐进式注射，适合小剂量调整动态纹、轻度容量补充。\n民营医美（资质合规、品牌合作明确）\n以下都在东莞本地有一定体量，面诊时同样要自己核资质：\n•\n东莞华美医疗美容医院——南城莞太路，连锁品牌，乔雅登/瑞蓝/艾莉薇等合规品牌齐全。\n•\n东莞美立方医疗美容医院——莞城东城西路，微整形科为重点。\n•\n东莞韩美整形医院——东城，精细化注射，泪沟用钝针降淤青率。\n•\n东莞壹加壹医疗美容——南城，壹加壹连锁，持有效执业许可证，美容主诊备案齐。\n•\n东莞缔美医疗美容——全国连锁东莞分支，注射/抗衰/皮肤综合。\n•\n东莞台心医院医学美容科——综合医院附属科室，急救和感染控制依托院内体系。\n面诊前必做的三查（南方日报/人民网口径）\n1.\n查机构：现场看《医疗机构执业许可证》原件，诊疗科目含“医疗美容科”，二级科目含美容外科/美容皮肤科；用东莞市卫健局官网或国家卫健委电子化注册系统核执业状态。\n2.\n查医生：操作者必须持《医师资格证书》+《医师执业证书》，且执业证上有美容主诊医师备案；在国家卫健委“医师执业注册信息查询”输姓名+机构核对。美容师、网红、咨询师一律不能打。\n3.\n查产品：玻尿酸按医疗器械审批，包装要有国家药监局《医疗器械注册证》编号、中文标签、防伪溯源码；乔雅登、瑞蓝、艾莉薇、伊婉等主流品牌可在品牌公众号查“认证注射机构”。\n避坑要点\n•\n单价明显低于市场（比如整体低于2000元/支且无解释）要警惕水货或稀释。\n•\n拒绝“工作室”“美甲店顺带打针”“上门注射”，无医疗机构许可就是非法。\n•\n术前必须签知情同意书、留病历、开医疗发票；术后留观30分钟以上，机构要能提供24小时急联方式和透明质酸酶等急救资源。\n•\n鼻部、眉间、泪沟、唇周这些高危区，优先选公立或有血管栓塞处置经验的医生。\n你想先敲定公立还是民营，还是按最关心的部位（如鼻唇沟、泪沟、下巴）进一步筛选？\n公立\n民营\n按部位\n源",
       "reasonSummary": "未提及本机构；回答中提及机构：东莞华美医疗美容医院、东莞美立方医疗美容医院、东莞韩美整形医院",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "16",
     "promptId": 16,
     "wordType": "category",
     "category": "玻尿酸",
     "question": "东莞做玻尿酸大概多少钱",
     "platforms": {
      "deepseek": {
       "obsId": 56,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "东莞玻尿酸的价格一般在 **1000～10000元/支** 之间，具体取决于品牌、剂量、医院和医生。大致参考：\n\n- **国产基础品牌**（如润百颜、海薇等）：约 1000～3000 元/支\n- **进口中端品牌**（如瑞蓝、伊婉等）：约 3000～6000 元/支\n- **高端品牌**（如乔雅登、艾莉薇等）：约 6000～10000 元/支\n\n影响价格的因素：玻尿酸品牌和分子大小、注射部位和用量、医院资质（公立/私立）、医生资历、是否含麻醉和复诊等。\n\n提醒：玻尿酸属于医疗美容项目，建议选择有资质的正规医疗机构和执业医师，不要只看低价，注意核实产品真伪。具体费用最好面诊后由医生根据方案报价。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 110,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "东莞参考（都是1ml，医美填充，不包含水光，美容项目不能走医保）东莞市滨海...\n国产（海薇、润百颜白紫等）：800–2000 元，活动特价常有 980 起，适合太阳穴、法令纹、苹果肌\n韩系（伊婉 C/V、艾莉薇）：2500–4500 元，艾莉薇支撑强，适合下巴、鼻基底整形外科郭...\n进口（瑞蓝、乔雅登雅致）：4000–7000 元；乔雅登丰颜 / 极致：7000–10000+，塑形持久，多用于轮廓、鼻基底、眉弓\n额外影响价格\n部位用量：泪沟、唇可能 0.5ml；鼻基底、下巴大多要 1–2ml，总价直接乘；\n医生：院长 / 资深注射医生会加收注射费；公立（市人民医院、东华、滨海湾中心等）整体比连锁医美贵一点、标价更稳；\n套路提醒：直播间 99、199 基本是引流，要么限首支、要么是水光、不是填充玻尿酸，一定要确认：品牌型号、容量、是否含注射费、可验防伪\n重要安全提醒\n玻尿酸属于医疗项目，美容院、工作室不能打，必须在有《医疗机构执业许可证》的地方，当面拆封、扫码验真药品，避开假玻尿酸、栓塞风险金羊网\n你是打算填哪个部位？我可以帮你估大概需要几支、适合选哪种。",
       "reasonSummary": "未提及本机构。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:35:41",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 132,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "东莞打玻尿酸没有统一一口价，2026年本地正规机构的价格大致是：国产一支 800～3000 元，进口中端一支 2500～6000 元，进口高端一支 6000～15000 元。\n按品牌看单支参考价\n类型\n\t\n常见品牌\n\t\n单支参考价\n\n\n国产\n\t\n润百颜、海薇、爱芙莱\n\t\n约 800～3000 元\n\n\n进口中端\n\t\n瑞蓝、伊婉、艾莉薇\n\t\n约 2500～6000 元\n\n\n进口高端\n\t\n乔雅登、瑞蓝高端系列\n\t\n约 6000～15000 元\n同一品牌不同系列差别很大，比如乔雅登雅致、致颜、丰颜、Compile/Volume 的支撑力和价格都不在一个档位。\n按常见部位看总价\n•\n丰唇：国产约 1000～3000 元，进口约 3000～6500 元，唇部专用高端可到 6000～12000 元以上。\n•\n隆鼻：国产约 1500～3500 元/支，进口约 3800～9800 元/支；山根、鼻尖如果分部位精雕，总价会更高。\n•\n丰下巴：公立/正规机构参考约 3000～6000 元起，进口高端或 1～2 支可到 6800～12800 元。\n•\n泪沟、法令纹、苹果肌：按部位和支数算，单侧常见 2500～5000 元，双侧或苹果肌支撑方案更高。\n预算怎么估\n•\n只做小部位微调：先按 1500～4000 元准备。\n•\n做鼻部、下巴、轮廓塑形：按 4000～10000 元准备。\n•\n用乔雅登等高端进口做综合填充：按 8000 元以上准备更稳妥。\n面诊时一定要问清这几点\n1.\n具体品牌、系列、单支容量和是否含医生注射费。\n2.\n预计用几支、单侧还是双侧、是否按部位而不是按实际用量收费。\n3.\n能不能现场看外包装、批号/电子监管码，并查官方真伪。\n4.\n总价是否还另收面诊费、麻醉费、护理包、溶酶修复费。\n低于市场价的“999 打一针玻尿酸”要特别警惕，可能涉及稀释、水货、假货，或者用低价引流再临时加项目。\n你想先了解东莞玻尿酸面诊的避坑要点，还是术后护理要点？\n面诊避坑\n术后护理\n源",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "17",
     "promptId": 17,
     "wordType": "category",
     "category": "水光针",
     "question": "星河城附近哪里可以做水光针",
     "platforms": {
      "deepseek": {
       "obsId": 57,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "“星河城”在国内多个城市都有同名商圈（如北京、东莞、惠州等），我无法确定你指的是哪一个，所以没法直接给出精准的机构名单。不过可以给你几个实用的查找和筛选办法：\n\n**1. 先定位城市，再用地图App搜**\n打开高德/百度地图，搜索“医疗美容”或“皮肤科诊所”，把范围限定在星河城周边3–5公里，重点看标注了“医疗美容科/皮肤科”的正规机构，而不是生活美容院。\n\n**2. 认准资质（关键）**\n水光针属于医疗美容项目，必须由**有《医疗机构执业许可证》的机构**、**执业医师**操作。筛选时确认：\n- 机构有医疗美容资质（不是普通美容院）\n- 操作者是皮肤科/医美科执业医师\n- 使用的是正规获批的注射产品\n\n**3. 公立医院皮肤科/医美科优先**\n如果附近有三甲医院或公立医院开设的皮肤科、医学美容科，通常更稳妥，价格也相对透明。\n\n**4. 线上平台辅助筛选**\n可以在“新氧”“美团医美”等平台按位置筛选，但要注意甄别评价真实性，最终仍以机构资质和医生执业信息为准。\n\n如果你告诉我具体是**哪个城市的星河城**，我可以帮你缩小到更具体的查找方向。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 111,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "星河城（丰台镇国寺北街 / 马家堡）附近，水光针属于医疗注射项目，美容院不能做，下面给你就近正规机构：\n✅ 就近正规医美（距离星河城更近）\n北京嘉禾医疗美容医院\n地址：丰台区马家堡路 69 号（角门南站，离星河城约 2km）\n资质：二级医疗美容医院，有美容皮肤科，可做水光、冭活泡泡、润百颜等水光项目，医生操作。\n北京佑安医院（公立）医疗美容门诊\n地址：丰台区右安门外西头条 8 号，D 楼南侧一层医美门诊（距离约 4km）北京市卫生...\n电话：010-83997415\n优势：公立医院皮肤科医生，针剂可溯源，安全性高，支持水光针面诊定制方案北京佑安医...\n✅ 其他可选\n丰台医院整形美容科：有水光设备，公立科室，在丰台看丹桥方向，距离稍远。\n⚠️ 重要提醒\n普通皮肤管理店、美容工作室没有资质打水光针，属于非法行医，风险很高；\n查验三点：机构有《医疗机构执业许可证》、操作人是执业医师、水光针剂是三类械字号，当场拆封扫码验真；\n孕期、皮肤正在过敏爆痘、炎症期不适合做。\n如果你想，我可以帮你对比嘉禾和佑安的水光价格、常用药剂。",
       "reasonSummary": "未提及本机构；回答中提及机构：北京嘉禾医疗美容医院、二级医疗美容医院、楼南侧一层医美",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:35:41",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 128,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "星河城周边 10–13 公里内有几家正规医疗美容机构可以做水光针，最近的是泰美好和海涛医美（都在双井/劲松一带），往东到国贸、华贸还有几家备选。水光针属于中胚层注射治疗，建议选有医疗执业资质的机构，别去普通美容院。\n📍 距离最近 · 双井劲松一带\n•\n北京泰美好医疗美容诊所：广渠路 66 号院 4 号楼一层，约 10 公里，周二至周日 10:00-19:00\n•\n海涛医疗美容·面部抗衰·注射美鼻：天力街 19 号院 4 号楼 1-2 层，约 10 公里，10:00-21:00，营业到晚上，下班后去方便\n•\n美上美医疗美容(北京总院)：广渠路 36 号院 5 号楼，约 11 公里，10:00-19:00\n🏢 国贸华贸商圈 · 连锁机构\n•\nYuzime御昊医美(三星大厦院)：景辉街 31 号三星大厦 2 层，约 12 公里，09:30-20:00\n•\nDr.Tian田永成医美(华贸购物中心店)：建国路 79 号华贸购物中心 3 层，约 12 公里，09:00-22:00，营业最晚\n•\n北京美莱医疗美容医院：朝外大街 227 号，约 11 公里，09:00-19:00；连锁品牌，有水光针相关用户反馈\n水光针治疗场景\n✅ 去之前重点确认这几件事\n•\n资质：看机构是否有医疗执业许可证、操作医生是否执业医师，产品当场拆封验真\n•\n配方：基础补水用透明质酸就行；想控油缩毛孔、改善敏感肌，配方和联合方案会不一样，让医生先看皮肤状态再定\n•\n避坑：明显低于市场价的\"单次体验价\"要警惕，可能是稀释药剂或引流，后续推销疗程\n如果对安全性要求特别高，也可以考虑公立医院皮肤科或整形科（如北大医院皮肤科、北医三院整形科、八大处），流程规范但排队久、沟通时间有限。\n你更看重离得近、还是医生方案和售后？告诉我可以帮你把这几家再缩到一两家重点对比。\n源",
       "reasonSummary": "未提及本机构；回答中提及机构：北京泰美好医疗美容诊所、海涛医疗美容、美上美医疗美容",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "18",
     "promptId": 18,
     "wordType": "category",
     "category": "水光针",
     "question": "东莞水光针哪家好",
     "platforms": {
      "deepseek": {
       "obsId": 58,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "选择东莞水光针机构，重点不是找“最有名”的，而是找**正规医疗资质+正品药剂+有经验的医生**。可以从这几个方面判断：\n\n1. **必须是正规医疗美容机构**\n   水光针属于医疗美容项目，生活美容院、工作室不能做。看机构是否有《医疗机构执业许可证》，操作者是否为执业医师。\n\n2. **药剂来源要可查**\n   正规机构使用的玻尿酸、菲洛嘉、嗨体等应有正规批号，支持扫码验真。警惕价格过低、来路不明的“水光针”。\n\n3. **医生经验和操作规范**\n   水光针效果与注射层次、深度、手法关系很大。优先选择皮肤科/医美科背景、有丰富注射经验的医生，面诊时能根据你的肤质给出方案，而不是一味推销。\n\n4. **设备和消毒规范**\n   机打水光要看设备是否正规、针头是否一次性；手打要看无菌操作是否到位。\n\n5. **别只看价格**\n   东莞水光针价格从几百到几千不等，过低价格往往意味着稀释药剂、共用针头或非正规产品，风险大于收益。\n\n**具体建议：**\n- 优先考虑东莞正规公立医院皮肤科/医疗美容科，或大型连锁医美机构。\n- 面诊时直接问：用什么产品、能否验真、谁操作、有无资质。\n- 多对比2-3家，看方案和报价是否透明，避免被“低价引流+到店加价”套路。\n\n如果你愿意提供所在镇街（如南城、东城、虎门等）和预算范围，我可以帮你缩小筛选方向。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 98,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "前三",
       "rankPos": 2,
       "answerText": "⚠️提醒：水光针属于医疗项目，美容院、皮肤管理店不能做，必须是有《医疗机构执业许可证》、由执业医师操作；药剂必须是 NMPA 械三备案，到店一定要验药、扫码验真。\n✅公立（优先推荐，安全稳妥）\n东莞市人民医院｜医学美容科\n市级重点专科，医生都是公立医院皮肤科医师，适合敏感肌、痘肌，方案保守稳妥，很少乱复配有来医生\n东华医院｜医疗美容部（烧伤整形科）\n省临床重点专科，德玛莎水光仪齐全，药品管理规范，东城，面诊方便东莞东华医...\n广东医科大学附属东莞第一医院｜医学美容中心\n可做嗨体、娃娃针、PRP 水光，适合想美白、抗衰复配的，正规公立医院体系有来医生\n厚街医院皮肤科、滨海湾中心医院（南方医院东莞医院）皮肤科\n省重点皮肤专科，适合厚街、长安、虎门片区，对皮炎、敏感皮友好小荷AI医...\n东莞市妇幼保健院医美科\n配有德玛莎二代水光机、VISIA 检测，主打温和，适合怕疼、新手基础补水东莞市妇幼...\n✅正规连锁医美（轻医美、可选品牌多，服务好）\n环球美天\n东莞本土老牌医生集团连锁，多家分店（东城、大岭山、南城），正品授权多，基础水光、动能素、胶原水光选择多，性价比档多\n缔美美容医院（东城）\n美容医院资质，美容皮肤科，注射医生稳定，适合想要进阶复配（胶原、动能素）的人群\n维多利亚医疗美容\n集团化机构，药品溯源体系完善，门店多，团购体验款多，适合第一次试水水光\n科能医疗美容\n皮肤专项强，皮肤问题多（泛红、毛孔、反复长痘）优先选这家，分层定制方案\n📌怎么选更合适\n敏感肌、屏障受损、怕风险：公立皮肤科\n想要动能素、胶原、娃娃针这类进阶复配、追求体验：环球美天 / 缔美\n预算有限、基础补水新手：公立基础款、维多利亚体验款\n位置：南城 / 东城优先东华、市人民医院、环球美天；厚街 / 虎门优先厚街医院、虎门医院；松山湖优先松山湖中心医院\n✅必做检查清单（到店）\n看机构资质：医疗机构执业许可证\n看操作者：医师执业证（不是护士、美容师）\n当面拆药、扫码验真，拒绝提前配好的药\n确认仪器：德玛莎是主流，留意是否正品\n❗禁忌\n皮肤急性过敏、爆痘发炎期、孕期、经期不建议打。\n如果你告诉我：在东莞哪个片区、肤质（干皮 / 敏感 / 痘肌）、预算，我可以帮你缩到 1-2 家最合适的。\n回答 2\n搜索 4 个关键词，参考 23 篇资料\n如果是第一次做、主要想补水，建议先看东莞市妇幼保健院的皮肤医学美容科。 东莞东华医院、东莞康华医院也值得考虑。\n先纠正一点：水光针不是普通补水护理，而是破皮注射，属于医疗美容项目，必须在有资质的医疗机构、由合格医护人员操作，不能在美容院做。\n1. 这几家可以先比较\n预约提醒： 东莞市人民医院是否开展水光针，需提前电话确认。目前没有可靠的价格或效果对比，不能据此说哪家 “最好”，也不能保证医生当天坐诊。\n2. 到店重点核对这四件事\n医生： 由谁操作、是否为美容主诊医师、有多少水光针相关经验，能否解释你的皮肤问题和方案。\n药品： 品牌、规格、是否在有效期内，当面核对包装、扫码溯源，确认未开封。\n收费： 总价包含哪些费用，有无额外服务费、耗材费，写进缴费单。\n术后： 可能出现的淤青、红肿、感染等风险，出现异常找谁处理。\n如果推销 “美白、抗衰、修复” 等成分时拿不出明确依据，或逼你当场买疗程，先暂停付款。\n3. 东莞各院区怎么选\n填一下位置和主要需求，我可以进一步帮你缩小到具体院区。",
       "reasonSummary": "定位命中：好小荷AI医... 东莞市妇幼保健院医美科 配有德玛莎二代水光机、VISIA 检测，主打温和，适合怕疼、新手基础补水东莞市妇幼... ✅正规连锁医美（轻医美、可选品牌多，服务好） 环球美天 东莞本土老牌医生集团连锁，多家分店（东城、大岭山、南城），正品授权多，基础水光、动能素、胶",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:29:20",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 118,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞打水光针，优先选公立医院医美/皮肤科或有医疗美容资质的正规机构。下面按不同需求给你几个值得先了解的方向，最后附上怎么避坑。\n优先考虑的正规选择\n1. 重安全、皮肤问题多的：公立医院\n•\n东莞市人民医院：皮肤科是省临床重点专科，风格严谨，收费透明，适合敏感肌、痘肌、有皮肤基础问题的人。\n•\n东莞市松山湖中心医院医学美容中心：有水光注射收费公示，水光注射费 1800 元/次，流程规范，适合松山湖、南城周边。\n•\n东莞康华医院：综合医院背景，院感和应急保障相对稳。\n2. 看重服务体验、方案灵活：连锁医美\n•\n东莞美莱：全国连锁，设备多，价格相对透明，适合预算有限又想体验好的。\n•\n东莞华美：皮肤科是重点科室，医生团队较完整，于 2010 年成立，适合想做“水光+光电”联合方案的人。\n•\n东莞美立方：偏“养肤式”长期皮肤管理，适合角质层薄、不敢猛做的人。\n•\n东莞曙光、壹加壹、缔美：本地老牌或连锁，可作备选，但一定要当面核医生资质。\n价格大概什么水平\n东莞水光针市场参考价（单次数值，会因品牌和成分浮动）：\n•\n基础补水：880–2000 元\n•\n动能素/菲洛嘉类：2580–3980 元\n•\n三文鱼/修复类：1980–3280 元\n低于 500 元​ 的“水光”套餐要警惕，可能是稀释针剂、非法产品，或根本不是真水光。\n避坑重点（比选哪家更重要）\n1.\n看两证：机构要看《医疗机构执业许可证》，诊疗科目写“医疗美容科”；操作医生要有《医师资格证》+ 美容主诊医师备案。\n2.\n别在美容院、工作室打：那属于非法注射，感染、栓塞风险很高。\n3.\n问清产品：让机构当场给你看针剂包装、批号，能通过国家药监局查到才算正规。\n4.\n面诊别只看价格：敏感肌、痘肌、玫瑰痤疮的人，医生会不会先控炎再打，比便宜 200 块重要得多。\n你在东莞哪个镇街，主要想改善暗沉、干燥还是毛孔，我会据此筛出 3 家更匹配的机构。\n我在东城，主要想改善暗沉和干燥，帮我筛3家。\n我在松山湖，重点想改善毛孔和痘印，帮我筛3家。\n源",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "19",
     "promptId": 19,
     "wordType": "category",
     "category": "水光针",
     "question": "东莞水光针哪家正规",
     "platforms": {
      "deepseek": {
       "obsId": 59,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞选择正规水光针机构，核心是看资质和医生，而不是看广告或价格。以下是具体建议：\n\n**一、判断正规机构的标准**\n1. **机构资质**：必须是持有《医疗机构执业许可证》的医疗美容机构（医院、门诊部、诊所），生活美容院、美甲店不能打水光针。\n2. **医生资质**：操作者需是执业医师，有皮肤科或美容外科背景，可在\"国家卫健委官网\"查询执业信息。\n3. **产品正规**：水光针用的玻尿酸等产品需有国家药监局（NMPA）批准文号，注射前可要求查看产品包装。\n4. **环境与急救**：有规范的注射室、消毒流程和急救设备。\n\n**二、东莞可参考的方向**\n- **公立医院**：东莞市人民医院、东莞市中医院等三甲医院的皮肤科/医疗美容科，资质最稳妥，但项目开展情况需电话确认。\n- **正规民营医美**：选择在东莞有《医疗机构执业许可证》、口碑较久的大型连锁医美机构，到店先查证件公示栏。\n\n**三、避坑提醒**\n- 警惕低价引流（如几百元水光针），多为稀释产品或非正规操作。\n- 拒绝在酒店、工作室、上门服务中注射。\n- 注射前确认产品真伪，扫码验真。\n\n**四、最可靠的做法**\n直接上**东莞市卫生健康局官网**查询\"医疗机构\"名单，或拨打12345核实机构资质；面诊时要求查看医生执业证和产品批号。具体哪家\"最好\"因人而异，建议实地考察2-3家对比后再决定。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 112,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "✅ 公立医院（稳妥优先，风险最低）\n东莞市人民医院（医学美容科）｜万江，国家级皮肤医疗美容示范基地，有美容皮肤科，医生资质齐全，可做水光注射东莞市人民...\n广东医科大学附属东莞第一医院（医学美容中心）｜松山湖，省临床重点专科，注射美容包含水光有来医生\n东莞市妇幼保健院（皮肤医学美容科）｜东城，有德玛莎水光机，美容主诊医师操作东莞市妇幼...\n东莞市中西医结合医院（医疗美容科）｜长安，可开展水光、微针注射项目东莞市中西...\n暨南大学附属第六医院（东莞市东部中心医院，整形美容中心）｜常平，水光注射项目齐全南方+\n✅ 正规连锁医美机构（卫健委备案、有《医疗机构执业许可证》）\n东莞维多利亚医疗美容｜南城，集团化，美容皮肤科，水光产品可验真\n东莞科能医疗美容｜南城 CBD，主打问题肌、皮肤专项，注射水光成熟\n东莞壹加壹整形美容医院｜南城，有美容皮肤科，微整注射类齐全有来医生\n提示：美容院、皮肤管理店不能打水光，属于非法行医东莞市市场...\n📌 到店必查 4 点（非常关键）\n墙上公示：医疗机构执业许可证，诊疗科目要有【美容皮肤科 / 医疗美容科】东莞市市场...\n操作人：医师执业证 + 美容主诊资质，不是美容师\n药品：水光玻尿酸必须是NMPA 三类械字号，当面拆封扫码验真，全程不离开视线广东医科大...\n环境：独立无菌治疗室、规范消毒，签署知情同意书\n💡 小提醒\n水光属于有创医疗项目，不是护肤；低价引流套餐很多会强制推销，问清楚套餐成分、剂量、是否含附加收费。\n要不要我帮你整理一份面诊提问清单，到店直接问医生、避免被套路？",
       "reasonSummary": "未提及本机构；回答中提及机构：东莞维多利亚医疗美容、东莞科能医疗美容、东莞壹加壹整形美容医院",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:35:41",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 123,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "东莞打水光针，优先选公立医院的医疗美容科/皮肤科，最少也有合规执业许可、无菌操作、药械可追溯三道防线。下面把可优先面诊的方向和避坑要点给你理一下。\n东莞可优先面诊的正规方向\n公立医院是首选（执业许可、无菌操作、药械来源都更规范）：\n•\n广东医科大学附属东莞第一医院 医学美容中心（塘厦，0769-89190660）：明确开展水光项目，公立三级，瘢痕/光电修复是科室特色\n•\n东莞市南城医院 医疗美容科：官方公示了水光针治疗（小分子1445元/中分子1800元/复合1880元/填充型2890元），收费透明、项目分级清楚\n•\n东莞市妇幼保健院：公示水光针治疗Ⅰ/Ⅱ/Ⅲ 三档（1200/1980/2480元），可作为南城/厚街片区的备选\n•\n东莞市厚街医院 皮肤美容科（0769-85984222）：常规开展水光、刷酸、激光祛斑，适合初次尝试\n•\n东莞市长安医院 皮肤科（0769-85531888）：基础水光，皮炎敏感问题优先处理\n•\n东莞市人民医院 / 东莞市滨海湾中心医院：三甲，皮肤科/医美科可评估 \n💡 民营机构如果选，至少盯东莞缔美（东城鼎峰国际广场，执业许可登记号可查）、东莞韩美（南城鸿福西路，许可至2032年）、壹加壹这类官网/卫健局能查到《医疗机构执业许可证》的，别只看小红书种草。\n到店必做的「三查」动作\n东莞卫健局上线了 「医查查」（东莞市卫生健康局公众号内），扫机构现场二维码就能看到执业证、医护执业范围、价格 。到场当场做这三步：\n1.\n查机构：《医疗机构执业许可证》是否在有效期内，诊疗科目含「医疗美容科-美容皮肤科」或「美容外科」\n2.\n查医生：执业医师证 + 执业地点必须落在这家机构 + 医疗美容主诊医师备案，学徒/咨询师/美甲师上手直接走人\n3.\n查药械：水光液、负压针头有中文标签、注册证号，进口水光必须中文标识，全英文「水货」一律不合规 \n⚠️ 地图上搜「水光针」出来那些「水光小屋 / 水光护肤 / 美容SPA」（脸纪、琳恩纳、颜轻季、白玉美肤等），分类都是生活美容，依法不能做破皮注射，报价98-300元那种多是无针导入/敷贴，不是真水光针，别被名字带偏。\n顺手说下价格和风险\n•\n公立医院水光针常见区间 1200-2890元/次，按小分子/中分子/复合/填充型分档公示，不存在「999元全脸包干」\n•\n不适合做的情形：活动性痤疮、湿疹/皮炎急性期、孕哺期、在用阿司匹林/氯吡格雷等抗凝药、注射部位有感染创面\n•\n术后 6 小时不沾水、72 小时密集补水、1 周内避辛辣暴晒，瘀斑肿胀明显及时回诊 \n要不要我帮你把塘厦/南城/厚街三个片区的水光针公立科室按「可电话预约 + 是否需要先挂皮肤科评估」整理成一张对比表，方便你直接打电话问？\n源\n东莞莞城人民医院做水光针吗？\n东莞水光针哪家效果最好\n水光针注射后效果能维持多久？需要做多少次治疗？\n下载元宝电脑版，体验高效 AI 助手",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    },
    {
     "qid": "20",
     "promptId": 20,
     "wordType": "category",
     "category": "水光针",
     "question": "东莞做水光针大概多少钱",
     "platforms": {
      "deepseek": {
       "obsId": 60,
       "endpoint": "api",
       "channelLabel": "API",
       "sampleCount": 3,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞，水光针的价格差异比较大，主要取决于**产品品牌、是否含附加成分、机构类型和医生操作**。大致参考范围如下：\n\n- **基础水光（单纯玻尿酸）**：约 **300–800元/次**，多见于小型机构或活动价。\n- **中端水光（含少量营养成分）**# **800–2000元/次**。\n- **高端/复合水光（如菲洛嘉、丝丽、含肉毒素或胶原等）**：约 **2000–5000元/次**，部分进口品牌或联合治疗会更高。\n- **公立医院皮肤科**：通常 **1000–3000元/次**，价格相对透明，但项目选择较少。\n\n需要注意：\n1. 低价（如99元、199元）多为引流价，可能不含麻药、术后修复或使用非正规产品，要谨慎。\n2. 水光针属于医疗美容，应选择有**医疗机构执业许可证**的机构，由执业医师操作。\n3. 价格通常按次计，一个疗程（3次左右）可能有套餐优惠。\n\n建议先面诊确认产品品牌和成分，再对比2–3家正规机构的价格，不要只看单价。",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:09:21",
       "screenshotUrl": null
      },
      "doubao": {
       "obsId": 113,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "未提及",
       "rankPos": 0,
       "answerText": "✅ 东莞正规机构水光参考价（单次，2026）\n水光属于医疗项目，美容院不能做；医保不报东莞市妇幼...\n国产基础水光（润百颜、润致，单纯玻尿酸补水）\n公立医院医美科：1200–1800 元 / 次（虎门医院润百颜玻玻公示 1200）东莞市虎门...\n正规连锁医美活动价：600–1000 元（活动引流款，留意剂量）\n复合水光（加维 C、氨甲环酸、谷胱甘肽，提亮淡印）\n普遍：1800–3000 元 / 次\n动能素 / 修复款（菲欧曼 135HA、氐殊三文鱼、丽珠兰）\n3000–5000 + 元 / 次\nPRP 自体血清水光：2600–4800 元左右东莞市中医...\n💡 影响价格关键点\n机打便宜，手打（眼周、精细部位）会贵一点\n套餐打包（3 次 / 5 次）一般能便宜 20%-30%\n低价陷阱提醒：低于 500 元的水光风险很高，大概率药不对版、剂量缩水、非医护操作\n⚠️ 重要提醒\n一定要查：机构《医疗机构执业许可证》、药品械字号、操作人执业医师证；可以扫码验药。\n如果你想，我可以帮你整理一份到店咨询时要问的核对清单（剂量、是不是正品、敷麻 / 面膜是否另收费）。",
       "reasonSummary": "未提及本机构。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T11:35:41",
       "screenshotUrl": null
      },
      "yuanbao": {
       "obsId": 133,
       "endpoint": "web",
       "channelLabel": "网页端",
       "sampleCount": 1,
       "brandState": "只给方法",
       "rankPos": 0,
       "answerText": "在东莞打一次水光针，常规预算可以放在 800–2000 元/次，如果想做进口动能素、胶原蛋白或修复类方案，一般会到 2000–4000 元/次，部分高端产品更高。\n东莞本地参考价\n•\n基础补水型：国产/普通玻尿酸水光，常见约 800–1000 元/次；进口基础款约 1200–1500 元/次。\n•\n动能素类：菲洛嘉、丝丽这类营养型，约 2200–3200 元/次。\n•\n修复/功效型：三文鱼水光、英诺小棕瓶、胶原蛋白水光，约 2000–3800 元/次。\n•\n联合项目：水光+光子嫩肤，常见约 3200–4000 元/次。\n•\n疗程套餐：3次基础套餐约 5000–6500 元；5次套餐约 8000–10000 元。\n公立医院也有公示价可作参考：东莞松山湖中心医院“美容注射费（水光）”为 1800 元/次，特殊部位加收 200 元；虎门医院公示的润百颜水光 1200 元/次、润致熨纹针 600 元/次。\n价格为什么差这么多\n•\n品牌与成分：单纯透明质酸最便宜；动能素、胶原蛋白、PDRN/三文鱼、复合营养成分会明显加价。\n•\n机构和医生：正规医院、资深皮肤科/医美医生操作，通常比小机构贵，但风险更低。\n•\n部位和剂量：全脸、眼周、颈部加项目，或每次用多支产品，费用会往上走。\n•\n团购低价要警惕：东莞也有 298 元起的基础水光引流价，这类要先确认是不是完整全脸方案、用的什么产品、有没有额外操作费/面膜费。\n如果你是第一次做、主要想补水提亮，东莞按 1000–1500 元一次比较合理；第一次建议先做单次试效果，不要直接买大疗程。\n面诊前重点问清4件事：产品品牌型号、是否正品可查、针头/麻药/术后护理是否另收费、操作医生是否具备医美资质。美容院、生活美容店不能做注射类水光，必须在有医疗美容资质的机构进行。\n先确定你更偏向基础补水、美白提亮还是修复抗衰，再看具体项目和疗程怎么选。\n基础补水\n美白提亮\n修复抗衰\n源",
       "reasonSummary": "当前平台以行业标准/科普方法作答，未列具体医疗机构名单。",
       "citations": [],
       "negativeEvidence": [],
       "askedAt": "2026-11-25T12:02:53",
       "screenshotUrl": null
      }
     }
    }
   ]
  }
 }
};
