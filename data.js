window.GEO_DATA = {
 "meta": {
  "project": "门店 GEO 监测",
  "generatedAt": "2026-11-27T19:40:34+08:00",
  "dataNote": "历史探针快照：DeepSeek API 60 次、豆包网页 20 次、腾讯元宝网页 20 次（独立通道核算）。",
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
  ]
 }
};
