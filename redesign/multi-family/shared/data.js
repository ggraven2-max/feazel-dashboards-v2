/* AUTO-GENERATED — do not edit. Generated 2026-11-30T14:16:38.852Z (multi-family) */
window.FZ = window.FZ || {};
window.FZ.data = {
  "_meta": {
    "builtAt": "2026-11-30T14:16:38.852Z",
    "pipelineVersion": "2.0.0",
    "lob": "multi-family",
    "lastBuiltProjects": [
      "sales-overview",
      "revenue-forecast",
      "backlog",
      "installs-ytd"
    ],
    "projects": [
      {
        "id": "sales-overview",
        "version": "1.0-rules-encoded",
        "elapsedMs": 203,
        "builtAt": "2026-11-30T14:16:38.852Z"
      },
      {
        "id": "revenue-forecast",
        "version": "V5-baseline-2026-05-04-shell-1.1",
        "elapsedMs": 106,
        "builtAt": "2026-11-30T14:16:38.852Z"
      },
      {
        "id": "backlog",
        "version": "1.0-rules-encoded",
        "elapsedMs": 10,
        "builtAt": "2026-11-30T14:16:38.852Z"
      },
      {
        "id": "installs-ytd",
        "version": "1.0-rules-encoded",
        "elapsedMs": 32,
        "builtAt": "2026-11-30T14:16:38.852Z"
      }
    ]
  },
  "SALES_OVERVIEW": {
    "_source": "calculator/sales-overview.js v1.0-rules-encoded",
    "title": "Residential Sales Overview",
    "subtitle": "YTD 2026",
    "lastSigned": "2026-11-26",
    "ytdDays": 333,
    "rowCount": 5479,
    "tabs": [
      {
        "id": "overview",
        "label": "Executive Overview"
      },
      {
        "id": "trends",
        "label": "Trends & Momentum"
      },
      {
        "id": "market",
        "label": "Market Deep Dive"
      },
      {
        "id": "people",
        "label": "People & Productivity"
      },
      {
        "id": "jobtype",
        "label": "Job Type & Service Mix"
      },
      {
        "id": "salescycle",
        "label": "Sales Cycle Analysis"
      },
      {
        "id": "risks",
        "label": "Risks & Red Flags"
      },
      {
        "id": "good",
        "label": "Build on the Good"
      },
      {
        "id": "weak",
        "label": "Fix the Weak Areas"
      },
      {
        "id": "action",
        "label": "Action Plan"
      },
      {
        "id": "targets",
        "label": "Weekly Sales Targets"
      },
      {
        "id": "recovery",
        "label": "Budget Recovery"
      },
      {
        "id": "billing",
        "label": "Completed → Billing"
      }
    ],
    "kpis": [
      {
        "label": "Signed Contracts YTD",
        "value": "$56.26M",
        "sub": "5,479 signed contracts across 12 markets"
      },
      {
        "label": "Sold",
        "value": "$56.26M",
        "sub": "5,478 deals | 100.0% of signed contracts"
      },
      {
        "label": "Production Review",
        "value": "$300",
        "sub": "1 deals | Ops Review, PM Review, Contracted"
      },
      {
        "label": "Kicked Back",
        "value": "$0",
        "sub": "0 deals | 0.0% of signed contracts",
        "trend": "negative"
      },
      {
        "label": "Sales Action",
        "value": "$0",
        "sub": "0 deals requiring sales follow-up",
        "trend": "neutral"
      },
      {
        "label": "Avg Deal Size",
        "value": "$10,268",
        "sub": "Median: $350 | Install avg: $113,904"
      },
      {
        "label": "Organization",
        "value": "44 Reps",
        "sub": "12 active markets"
      },
      {
        "label": "Annualized Sales Rate",
        "value": "~$61.66M",
        "sub": "Based on 333 days YTD"
      },
      {
        "label": "Install vs Repair",
        "value": "8.4% / 91.6%",
        "sub": "460 installs | 5,017 repairs"
      }
    ],
    "pipelineBuckets": [
      {
        "label": "Sold",
        "count": 5478,
        "amount": 56256531.63
      },
      {
        "label": "Production Review",
        "count": 1,
        "amount": 300
      }
    ],
    "stageBuckets": {
      "Closed - Sold": "Sold",
      "Pending PM/Financial Review": "Production Review",
      "Ops Review": "Production Review",
      "Contracted": "Production Review",
      "CMT": "Production Review",
      "Claim Filed": "Production Review",
      "Sales Action Required": "Sales Action",
      "No Show": "Sales Action",
      "Kicked Back to Salesperson": "Kicked Back"
    },
    "monthly": [
      {
        "key": "2026-01",
        "label": "January",
        "count": 386,
        "amount": 3815023.61,
        "installs": 35,
        "repairs": 350,
        "avgDeal": 9883,
        "repairPct": 90.7,
        "installAvg": 99184,
        "repairAvg": 980
      },
      {
        "key": "2026-02",
        "label": "February",
        "count": 712,
        "amount": 2833850.6,
        "installs": 31,
        "repairs": 681,
        "avgDeal": 3980,
        "repairPct": 95.6,
        "installAvg": 78828,
        "repairAvg": 573
      },
      {
        "key": "2026-03",
        "label": "March",
        "count": 672,
        "amount": 3749053.84,
        "installs": 33,
        "repairs": 639,
        "avgDeal": 5579,
        "repairPct": 95.1,
        "installAvg": 101050,
        "repairAvg": 649
      },
      {
        "key": "2026-04",
        "label": "April",
        "count": 478,
        "amount": 8149728.11,
        "installs": 50,
        "repairs": 428,
        "avgDeal": 17050,
        "repairPct": 89.5,
        "installAvg": 156618,
        "repairAvg": 745
      },
      {
        "key": "2026-05",
        "label": "May",
        "count": 429,
        "amount": 4286391,
        "installs": 35,
        "repairs": 394,
        "avgDeal": 9992,
        "repairPct": 91.8,
        "installAvg": 114366,
        "repairAvg": 720
      },
      {
        "key": "2026-06",
        "label": "June",
        "count": 540,
        "amount": 4203019.77,
        "installs": 76,
        "repairs": 464,
        "avgDeal": 7783,
        "repairPct": 85.9,
        "installAvg": 50181,
        "repairAvg": 839
      },
      {
        "key": "2026-07",
        "label": "July",
        "count": 616,
        "amount": 7796736.23,
        "installs": 48,
        "repairs": 568,
        "avgDeal": 12657,
        "repairPct": 92.2,
        "installAvg": 153551,
        "repairAvg": 750
      },
      {
        "key": "2026-08",
        "label": "August",
        "count": 590,
        "amount": 8661232.61,
        "installs": 41,
        "repairs": 549,
        "avgDeal": 14680,
        "repairPct": 93.1,
        "installAvg": 200659,
        "repairAvg": 791
      },
      {
        "key": "2026-09",
        "label": "September",
        "count": 499,
        "amount": 4098763.9,
        "installs": 47,
        "repairs": 451,
        "avgDeal": 8214,
        "repairPct": 90.4,
        "installAvg": 78334,
        "repairAvg": 922
      },
      {
        "key": "2026-10",
        "label": "October",
        "count": 375,
        "amount": 5997009.92,
        "installs": 39,
        "repairs": 336,
        "avgDeal": 15992,
        "repairPct": 89.6,
        "installAvg": 145799,
        "repairAvg": 925
      },
      {
        "key": "2026-11",
        "label": "November",
        "count": 182,
        "amount": 2666022.04,
        "installs": 25,
        "repairs": 157,
        "avgDeal": 14648,
        "repairPct": 86.3,
        "installAvg": 101337,
        "repairAvg": 845
      }
    ],
    "jobTypeMixByMonth": {
      "Retail-No Financing": {
        "2026-01": 2576027.32,
        "2026-02": 2783148.94,
        "2026-03": 3748553.84,
        "2026-04": 6639883.11,
        "2026-05": 3591643.65,
        "2026-06": 3816270.53,
        "2026-07": 3963633.77,
        "2026-08": 4827101.51,
        "2026-09": 2422992.99,
        "2026-10": 3382109.92,
        "2026-11": 2457323.05
      },
      "Insurance": {
        "2026-01": 1206796.29,
        "2026-02": 50701.66,
        "2026-03": 500,
        "2026-04": 1509845,
        "2026-05": 694747.35,
        "2026-06": 386749.24,
        "2026-07": 3833102.46,
        "2026-08": 3827943.1,
        "2026-09": 1675770.91,
        "2026-10": 2614900,
        "2026-11": 182606.99
      },
      "Retail-Financing": {
        "2026-01": 32200,
        "2026-02": 0,
        "2026-03": 0,
        "2026-04": 0,
        "2026-05": 0,
        "2026-06": 0,
        "2026-07": 0,
        "2026-08": 0,
        "2026-09": 0,
        "2026-10": 0,
        "2026-11": 25792
      }
    },
    "jobTypeTotals": [
      {
        "jobType": "Retail-No Financing",
        "count": 5450,
        "amount": 40208688.63,
        "avg": 7378
      },
      {
        "jobType": "Insurance",
        "count": 25,
        "amount": 15983663,
        "avg": 639347
      },
      {
        "jobType": "Retail-Financing",
        "count": 2,
        "amount": 57992,
        "avg": 28996
      },
      {
        "jobType": "LowMar",
        "count": 1,
        "amount": 6188,
        "avg": 6188
      }
    ],
    "weeklyTrend": [
      {
        "w": 1,
        "count": 2,
        "amount": 318236
      },
      {
        "w": 2,
        "count": 135,
        "amount": 650347.32
      },
      {
        "w": 3,
        "count": 83,
        "amount": 559664
      },
      {
        "w": 4,
        "count": 82,
        "amount": 2008345.29
      },
      {
        "w": 5,
        "count": 84,
        "amount": 278431
      },
      {
        "w": 6,
        "count": 189,
        "amount": 590371.78
      },
      {
        "w": 7,
        "count": 173,
        "amount": 165976.56
      },
      {
        "w": 8,
        "count": 201,
        "amount": 765630.78
      },
      {
        "w": 9,
        "count": 149,
        "amount": 1311871.48
      },
      {
        "w": 10,
        "count": 119,
        "amount": 1401807.78
      },
      {
        "w": 11,
        "count": 126,
        "amount": 426287.9
      },
      {
        "w": 12,
        "count": 258,
        "amount": 1203030.38
      },
      {
        "w": 13,
        "count": 130,
        "amount": 522520.78
      },
      {
        "w": 14,
        "count": 86,
        "amount": 372162.87
      },
      {
        "w": 15,
        "count": 151,
        "amount": 1265270.83
      },
      {
        "w": 16,
        "count": 116,
        "amount": 1398578.78
      },
      {
        "w": 17,
        "count": 77,
        "amount": 3090393.04
      },
      {
        "w": 18,
        "count": 100,
        "amount": 2233482.59
      },
      {
        "w": 19,
        "count": 98,
        "amount": 1446629.6
      },
      {
        "w": 20,
        "count": 90,
        "amount": 1051578.38
      },
      {
        "w": 21,
        "count": 108,
        "amount": 190599.73
      },
      {
        "w": 22,
        "count": 120,
        "amount": 1582830.29
      },
      {
        "w": 23,
        "count": 128,
        "amount": 772553.49
      },
      {
        "w": 24,
        "count": 120,
        "amount": 1395160.02
      },
      {
        "w": 25,
        "count": 113,
        "amount": 618897.38
      },
      {
        "w": 26,
        "count": 135,
        "amount": 1131393.88
      },
      {
        "w": 27,
        "count": 85,
        "amount": 1051815.83
      },
      {
        "w": 28,
        "count": 145,
        "amount": 1201779.85
      },
      {
        "w": 29,
        "count": 128,
        "amount": 1111143.31
      },
      {
        "w": 30,
        "count": 173,
        "amount": 1478127.41
      },
      {
        "w": 31,
        "count": 130,
        "amount": 3239234.83
      },
      {
        "w": 32,
        "count": 104,
        "amount": 2157751.55
      },
      {
        "w": 33,
        "count": 175,
        "amount": 1635263.55
      },
      {
        "w": 34,
        "count": 153,
        "amount": 3120420.97
      },
      {
        "w": 35,
        "count": 140,
        "amount": 1736819.54
      },
      {
        "w": 36,
        "count": 101,
        "amount": 1516628.37
      },
      {
        "w": 37,
        "count": 99,
        "amount": 1216051.05
      },
      {
        "w": 38,
        "count": 145,
        "amount": 725425.91
      },
      {
        "w": 39,
        "count": 117,
        "amount": 570475.63
      },
      {
        "w": 40,
        "count": 99,
        "amount": 151734.82
      },
      {
        "w": 41,
        "count": 94,
        "amount": 450840.97
      },
      {
        "w": 42,
        "count": 92,
        "amount": 855383.73
      },
      {
        "w": 43,
        "count": 77,
        "amount": 3333278.56
      },
      {
        "w": 44,
        "count": 67,
        "amount": 1286581.78
      },
      {
        "w": 45,
        "count": 69,
        "amount": 737793.81
      },
      {
        "w": 46,
        "count": 60,
        "amount": 1443179.73
      },
      {
        "w": 47,
        "count": 43,
        "amount": 467319.41
      },
      {
        "w": 48,
        "count": 10,
        "amount": 17729.09
      }
    ],
    "marketScorecard": {
      "headers": [
        "Branch",
        "Sales",
        "Deals",
        "Avg Deal",
        "Installs",
        "Repairs",
        "Repair %",
        "Median Days"
      ],
      "rows": [
        [
          "Columbus",
          16740468.79,
          1660,
          10085,
          85,
          1575,
          94.9,
          0
        ],
        [
          "Detroit Metro",
          10663716.31,
          1009,
          10569,
          70,
          939,
          93.1,
          0
        ],
        [
          "Raleigh",
          10195751.44,
          1101,
          9260,
          72,
          1028,
          93.4,
          0
        ],
        [
          "Cleveland",
          6707414.34,
          432,
          15526,
          100,
          332,
          76.9,
          0
        ],
        [
          "Nashville",
          4276648.98,
          166,
          25763,
          20,
          146,
          88,
          0
        ],
        [
          "Cincinnati",
          3536424.22,
          677,
          5224,
          44,
          633,
          93.5,
          0
        ],
        [
          "DC Metro",
          1855793,
          203,
          9142,
          21,
          181,
          89.2,
          0
        ],
        [
          "Dayton",
          746506.55,
          120,
          6221,
          15,
          105,
          87.5,
          0
        ],
        [
          "Richmond",
          690983.5,
          52,
          13288,
          15,
          37,
          71.2,
          0
        ],
        [
          "Indianapolis",
          537693,
          43,
          12504,
          8,
          35,
          81.4,
          0
        ],
        [
          "Knoxville",
          304381.5,
          13,
          23414,
          10,
          3,
          23.1,
          13
        ],
        [
          "NOVA",
          1050,
          3,
          350,
          0,
          3,
          100,
          0
        ]
      ]
    },
    "closingByBranch": {
      "headers": [],
      "rows": [],
      "totals": null,
      "source": null,
      "format": "none"
    },
    "marketKickbacks": [],
    "marketJobTypeChart": {
      "_description": "Stacked horizontal bar; sales-by-job-type per branch.",
      "branches": [
        "Columbus",
        "Detroit Metro",
        "Raleigh",
        "Cleveland",
        "Nashville",
        "Cincinnati",
        "DC Metro",
        "Dayton",
        "Richmond",
        "Indianapolis",
        "Knoxville",
        "NOVA"
      ]
    },
    "topPeople": [
      {
        "name": "Christy Osborne",
        "amount": 8190156.54,
        "count": 26,
        "avg": 315006,
        "medDays": 64,
        "jt": {
          "Retail-No Financing": 17,
          "Insurance": 9
        },
        "installs": 19,
        "repairs": 7
      },
      {
        "name": "Micah Williamson",
        "amount": 7016429,
        "count": 111,
        "avg": 63211,
        "medDays": 8,
        "jt": {
          "Retail-No Financing": 111
        },
        "installs": 40,
        "repairs": 71
      },
      {
        "name": "Evan Hall",
        "amount": 6901726.44,
        "count": 63,
        "avg": 109551,
        "medDays": 69,
        "jt": {
          "Retail-No Financing": 63
        },
        "installs": 57,
        "repairs": 5
      },
      {
        "name": "Nicholas Andrukat",
        "amount": 6406615.63,
        "count": 99,
        "avg": 64713,
        "medDays": 39,
        "jt": {
          "Retail-No Financing": 91,
          "Insurance": 7,
          "LowMar": 1
        },
        "installs": 92,
        "repairs": 7
      },
      {
        "name": "Mark Leedy",
        "amount": 4436980.22,
        "count": 83,
        "avg": 53458,
        "medDays": 24,
        "jt": {
          "Retail-No Financing": 80,
          "Retail-Financing": 1,
          "Insurance": 2
        },
        "installs": 65,
        "repairs": 18
      },
      {
        "name": "Ron Saxe",
        "amount": 3589948,
        "count": 48,
        "avg": 74791,
        "medDays": 3,
        "jt": {
          "Retail-No Financing": 46,
          "Insurance": 2
        },
        "installs": 38,
        "repairs": 10
      },
      {
        "name": "Josh Kennedy",
        "amount": 3329053,
        "count": 3,
        "avg": 1109684,
        "medDays": 890,
        "jt": {
          "Insurance": 2,
          "Retail-No Financing": 1
        },
        "installs": 3,
        "repairs": 0
      },
      {
        "name": "Todd Sandler",
        "amount": 2976970.71,
        "count": 20,
        "avg": 148849,
        "medDays": 55,
        "jt": {
          "Retail-No Financing": 18,
          "Insurance": 2
        },
        "installs": 17,
        "repairs": 3
      },
      {
        "name": "Courtney Lyon",
        "amount": 2665399,
        "count": 27,
        "avg": 98718,
        "medDays": 111,
        "jt": {
          "Retail-No Financing": 27
        },
        "installs": 24,
        "repairs": 3
      },
      {
        "name": "Kristi Mitchell",
        "amount": 2167547,
        "count": 947,
        "avg": 2289,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 947
        },
        "installs": 8,
        "repairs": 939
      },
      {
        "name": "Aaron Ellis",
        "amount": 1907039.48,
        "count": 30,
        "avg": 63568,
        "medDays": 40,
        "jt": {
          "Retail-No Financing": 30
        },
        "installs": 27,
        "repairs": 3
      },
      {
        "name": "Marko Jovanovic",
        "amount": 1817568,
        "count": 155,
        "avg": 11726,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 155
        },
        "installs": 20,
        "repairs": 134
      },
      {
        "name": "Allyson Lepage",
        "amount": 1147534.26,
        "count": 1851,
        "avg": 620,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 1851
        },
        "installs": 0,
        "repairs": 1851
      },
      {
        "name": "Nick Warmath",
        "amount": 948940,
        "count": 3,
        "avg": 316313,
        "medDays": 46,
        "jt": {
          "Retail-No Financing": 3
        },
        "installs": 3,
        "repairs": 0
      },
      {
        "name": "Jason Crooke",
        "amount": 663638.5,
        "count": 25,
        "avg": 26546,
        "medDays": 12,
        "jt": {
          "Retail-No Financing": 25
        },
        "installs": 15,
        "repairs": 10
      },
      {
        "name": "Katelyn Stewart",
        "amount": 375478.38,
        "count": 603,
        "avg": 623,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 603
        },
        "installs": 0,
        "repairs": 603
      },
      {
        "name": "Matthew Cooke",
        "amount": 215742.35,
        "count": 9,
        "avg": 23971,
        "medDays": 13,
        "jt": {
          "Retail-No Financing": 8,
          "Insurance": 1
        },
        "installs": 7,
        "repairs": 2
      },
      {
        "name": "Shawn Dunnigan - INACTIVE",
        "amount": 214180,
        "count": 6,
        "avg": 35697,
        "medDays": 165,
        "jt": {
          "Retail-No Financing": 6
        },
        "installs": 6,
        "repairs": 0
      },
      {
        "name": "Morgan Valois",
        "amount": 110708.99,
        "count": 186,
        "avg": 595,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 186
        },
        "installs": 0,
        "repairs": 186
      },
      {
        "name": "Alyssa Stephens",
        "amount": 108237.82,
        "count": 196,
        "avg": 552,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 196
        },
        "installs": 0,
        "repairs": 196
      }
    ],
    "speedSellers": [
      {
        "name": "Allyson Lepage",
        "medDays": 0
      },
      {
        "name": "Kristi Mitchell",
        "medDays": 0
      },
      {
        "name": "Katelyn Stewart",
        "medDays": 0
      },
      {
        "name": "Alyssa Stephens",
        "medDays": 0
      },
      {
        "name": "Morgan Valois",
        "medDays": 0
      },
      {
        "name": "Brooklyn Parks",
        "medDays": 0
      },
      {
        "name": "Diane Derderian",
        "medDays": 0
      },
      {
        "name": "Marko Jovanovic",
        "medDays": 0
      }
    ],
    "repairHeavy": [
      {
        "name": "Allyson Lepage",
        "repairs": 1851,
        "deals": 1851,
        "pct": 100
      },
      {
        "name": "Katelyn Stewart",
        "repairs": 603,
        "deals": 603,
        "pct": 100
      },
      {
        "name": "Morgan Valois",
        "repairs": 186,
        "deals": 186,
        "pct": 100
      }
    ],
    "salesCycle": {
      "kpis": [
        {
          "label": "Overall Median",
          "value": "0 days",
          "sub": "Mean: 8 days (skewed by insurance)"
        },
        {
          "label": "Retail",
          "value": "0 days",
          "sub": "All retail job types"
        },
        {
          "label": "Insurance",
          "value": "148 days",
          "sub": "Median | Mean: 390 days"
        },
        {
          "label": "Repair",
          "value": "0 days",
          "sub": "Fast turn, low value"
        }
      ],
      "byJobType": [
        {
          "label": "Retail-No Fin",
          "median": 0,
          "mean": 7,
          "count": 5310
        },
        {
          "label": "Retail-Fin",
          "median": 0,
          "mean": 0,
          "count": 0
        },
        {
          "label": "Insurance",
          "median": 148,
          "mean": 390,
          "count": 19
        },
        {
          "label": "Repair",
          "median": 0,
          "mean": 1,
          "count": 4982
        },
        {
          "label": "Install",
          "median": 51,
          "mean": 122,
          "count": 347
        }
      ],
      "byMarket": [
        {
          "market": "Nashville",
          "median": 0,
          "mean": 13,
          "count": 164
        },
        {
          "market": "Richmond",
          "median": 0,
          "mean": 18,
          "count": 49
        },
        {
          "market": "Raleigh",
          "median": 0,
          "mean": 8,
          "count": 1096
        },
        {
          "market": "Cincinnati",
          "median": 0,
          "mean": 3,
          "count": 652
        },
        {
          "market": "Columbus",
          "median": 0,
          "mean": 9,
          "count": 1625
        },
        {
          "market": "Detroit Metro",
          "median": 0,
          "mean": 7,
          "count": 985
        },
        {
          "market": "DC Metro",
          "median": 0,
          "mean": 11,
          "count": 199
        },
        {
          "market": "Cleveland",
          "median": 0,
          "mean": 12,
          "count": 388
        },
        {
          "market": "Indianapolis",
          "median": 0,
          "mean": 14,
          "count": 42
        },
        {
          "market": "Dayton",
          "median": 0,
          "mean": 5,
          "count": 116
        },
        {
          "market": "Knoxville",
          "median": 13,
          "mean": 58,
          "count": 12
        }
      ],
      "starInsuranceClosers": []
    },
    "completedBilling": {
      "totalUnbilled": 0,
      "totalJobs": 0,
      "avgAge": 0,
      "medAge": 0,
      "tiers": [],
      "bySubStatus": [],
      "byMarket": [],
      "byRepTop15": [],
      "fullJobList": []
    },
    "weeklyTargets_BUDGET": {
      "avgWeeklyNeed": 5741467.44,
      "weeksRemaining": 9,
      "annualPlan": 51673207,
      "byJobType": [],
      "byTrade": [],
      "byMarket": [
        {
          "market": "Columbus",
          "total": 1708501.06,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 34.6
        },
        {
          "market": "Detroit Metro",
          "total": 1088319.02,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 21
        },
        {
          "market": "Raleigh",
          "total": 1040559.4,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 22.9
        },
        {
          "market": "Cleveland",
          "total": 684546.21,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 9
        },
        {
          "market": "Nashville",
          "total": 436466.83,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 3.5
        },
        {
          "market": "Cincinnati",
          "total": 360920.87,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 14.1
        },
        {
          "market": "DC Metro",
          "total": 189398.78,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 4.2
        },
        {
          "market": "Dayton",
          "total": 76187.07,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 2.5
        },
        {
          "market": "Richmond",
          "total": 70520.49,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 1.1
        },
        {
          "market": "Indianapolis",
          "total": 54875.95,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0.9
        },
        {
          "market": "Knoxville",
          "total": 31064.61,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0.3
        },
        {
          "market": "NOVA",
          "total": 107.16,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0.1
        }
      ],
      "weekSchedule": [
        {
          "wk": "12/07/2026",
          "mo": "Dec",
          "target": 5741467.44
        },
        {
          "wk": "12/14/2026",
          "mo": "Dec",
          "target": 5741467.44
        },
        {
          "wk": "12/21/2026",
          "mo": "Dec",
          "target": 5741467.44
        },
        {
          "wk": "12/28/2026",
          "mo": "Dec",
          "target": 5741467.44
        }
      ],
      "recent4WkAvg": 666505.51
    },
    "budgetRecovery": {
      "fullYearBudget": 51673207,
      "sourceFile": "2026 Commercial Budget.xlsx",
      "totalToRecover": 0,
      "upliftPct": -61.6,
      "q1Budget": 4533497.2,
      "q1Actual": 5414371.34,
      "q1Shortfall": 880874.14,
      "aprilGap": 1583469.55,
      "aprilBudget": 3233126.48,
      "aprilFcst": 4816596.03,
      "adjWeeklySalesAvg": 475789.59,
      "origWeeklySalesAvg": 1239098.83,
      "salesDeltaPerWeek": -763309.24,
      "weeksRemaining": 9,
      "adjWeeklyProdAvg": 475789.59,
      "origWeeklyProdAvg": 1239098.83,
      "prodDeltaPerWeek": -763309.24,
      "monthlyBridge": [
        {
          "mo": "Jan 2026",
          "monthIdx": 0,
          "origBudget": 664114.1,
          "fcst": 664114.1,
          "recovTarget": 1085061.87,
          "catchUp": 0,
          "status": "Actual",
          "liveActual": 1085061.87,
          "deals": 386
        },
        {
          "mo": "Feb 2026",
          "monthIdx": 1,
          "origBudget": 788730.42,
          "fcst": 788730.42,
          "recovTarget": 788730.42,
          "catchUp": 0,
          "status": "Actual",
          "liveActual": 363231.03,
          "deals": 712
        },
        {
          "mo": "Mar 2026",
          "monthIdx": 2,
          "origBudget": 3080652.68,
          "fcst": 3080652.68,
          "recovTarget": 3966078.44,
          "catchUp": 0,
          "status": "Actual",
          "liveActual": 3966078.44,
          "deals": 672
        },
        {
          "mo": "Apr 2026",
          "monthIdx": 3,
          "origBudget": 3233126.48,
          "fcst": 3233126.48,
          "recovTarget": 4816596.03,
          "catchUp": 0,
          "status": "Actual",
          "liveActual": 4816596.03,
          "deals": 478
        },
        {
          "mo": "May 2026",
          "monthIdx": 4,
          "origBudget": 6618395.96,
          "fcst": 6618395.96,
          "recovTarget": 6618395.96,
          "catchUp": 0,
          "status": "Actual",
          "liveActual": 5965958.91,
          "deals": 429
        },
        {
          "mo": "Jun 2026",
          "monthIdx": 5,
          "origBudget": 3664695.3,
          "fcst": 3664695.3,
          "recovTarget": 5981269.68,
          "catchUp": 0,
          "status": "Actual",
          "liveActual": 5981269.68,
          "deals": 540
        },
        {
          "mo": "Jul 2026",
          "monthIdx": 6,
          "origBudget": 5298470.3,
          "fcst": 5298470.3,
          "recovTarget": 5298470.3,
          "catchUp": 0,
          "status": "Actual",
          "liveActual": 5112126.06,
          "deals": 616
        },
        {
          "mo": "Aug 2026",
          "monthIdx": 7,
          "origBudget": 5335688.23,
          "fcst": 5335688.23,
          "recovTarget": 6026432.95,
          "catchUp": 0,
          "status": "Actual",
          "liveActual": 6026432.95,
          "deals": 590
        },
        {
          "mo": "Sep 2026",
          "monthIdx": 8,
          "origBudget": 4474155.35,
          "fcst": 4474155.35,
          "recovTarget": 5942432.26,
          "catchUp": 0,
          "status": "Actual",
          "liveActual": 5942432.26,
          "deals": 499
        },
        {
          "mo": "Oct 2026",
          "monthIdx": 9,
          "origBudget": 7363288.71,
          "fcst": 7363288.71,
          "recovTarget": 8131913.42,
          "catchUp": 0,
          "status": "Actual",
          "liveActual": 8131913.42,
          "deals": 375
        },
        {
          "mo": "Nov 2026",
          "monthIdx": 10,
          "origBudget": 5872277.99,
          "fcst": 5872277.99,
          "recovTarget": 5872277.99,
          "catchUp": 0,
          "status": "Active",
          "liveActual": 6498799.68,
          "deals": 182
        },
        {
          "mo": "Dec 2026",
          "monthIdx": 11,
          "origBudget": 5279611.49,
          "fcst": 5279611.49,
          "recovTarget": 5279611.49,
          "catchUp": 0,
          "status": "Recovery",
          "deals": 0
        }
      ],
      "adjSalesByMarket": [
        {
          "market": "Columbus",
          "recovTarget": 2164355.94,
          "original": 2391495.54,
          "delta": -227139.6
        },
        {
          "market": "Detroit Metro",
          "recovTarget": 1378699.61,
          "original": 1523388.04,
          "delta": -144688.44
        },
        {
          "market": "Raleigh",
          "recovTarget": 1318196.97,
          "original": 1456535.92,
          "delta": -138338.95
        },
        {
          "market": "Cleveland",
          "recovTarget": 867193.88,
          "original": 958202.05,
          "delta": -91008.17
        },
        {
          "market": "Nashville",
          "recovTarget": 552923.02,
          "original": 610949.85,
          "delta": -58026.83
        },
        {
          "market": "Cincinnati",
          "recovTarget": 457220.22,
          "original": 505203.46,
          "delta": -47983.24
        },
        {
          "market": "DC Metro",
          "recovTarget": 239933.34,
          "original": 265113.29,
          "delta": -25179.95
        },
        {
          "market": "Dayton",
          "recovTarget": 96514.97,
          "original": 106643.79,
          "delta": -10128.82
        },
        {
          "market": "Richmond",
          "recovTarget": 89336.46,
          "original": 98711.93,
          "delta": -9375.47
        },
        {
          "market": "Indianapolis",
          "recovTarget": 69517.71,
          "original": 76813.29,
          "delta": -7295.58
        },
        {
          "market": "Knoxville",
          "recovTarget": 39353.13,
          "original": 43483.07,
          "delta": -4129.94
        },
        {
          "market": "NOVA",
          "recovTarget": 135.75,
          "original": 150,
          "delta": -14.25
        }
      ],
      "adjProdByMarket": [
        {
          "market": "Columbus",
          "recovTarget": 2164355.94,
          "original": 2391495.54,
          "delta": -227139.6
        },
        {
          "market": "Detroit Metro",
          "recovTarget": 1378699.61,
          "original": 1523388.04,
          "delta": -144688.44
        },
        {
          "market": "Raleigh",
          "recovTarget": 1318196.97,
          "original": 1456535.92,
          "delta": -138338.95
        },
        {
          "market": "Cleveland",
          "recovTarget": 867193.88,
          "original": 958202.05,
          "delta": -91008.17
        },
        {
          "market": "Nashville",
          "recovTarget": 552923.02,
          "original": 610949.85,
          "delta": -58026.83
        },
        {
          "market": "Cincinnati",
          "recovTarget": 457220.22,
          "original": 505203.46,
          "delta": -47983.24
        },
        {
          "market": "DC Metro",
          "recovTarget": 239933.34,
          "original": 265113.29,
          "delta": -25179.95
        },
        {
          "market": "Dayton",
          "recovTarget": 96514.97,
          "original": 106643.79,
          "delta": -10128.82
        },
        {
          "market": "Richmond",
          "recovTarget": 89336.46,
          "original": 98711.93,
          "delta": -9375.47
        },
        {
          "market": "Indianapolis",
          "recovTarget": 69517.71,
          "original": 76813.29,
          "delta": -7295.58
        },
        {
          "market": "Knoxville",
          "recovTarget": 39353.13,
          "original": 43483.07,
          "delta": -4129.94
        },
        {
          "market": "NOVA",
          "recovTarget": 135.75,
          "original": 150,
          "delta": -14.25
        }
      ],
      "actualSource": "NetSuite AR · invoiced revenue",
      "netsuiteTotal": 53889900.33,
      "netsuiteInvoiceCount": 438,
      "netsuiteLatestDate": "2026-11-25"
    },
    "pathToPlan": null,
    "commentary": {
      "whatsWorking": [
        "Sales Trajectory: Monthly sales moved from January $3.82M to November $2.67M (-30%). Annualized run rate: $61.66M.",
        "Premium Deal Types: Insurance averages $639,347 per deal. Retail-Financing averages $28,996 (highest per-deal value). Retail-No Financing averages $7,378 (the volume engine).",
        "Sold Conversion: 5,478 of 5,479 signed contracts (100.0%) have made it to Sold status for $56.26M in confirmed sales."
      ],
      "whatNeedsAttention": [
        "Production Review Queue: 1 deals worth $300 sitting in Production Review. Watch for backlog growth, it delays revenue recognition.",
        "Repair Rate Elevated: 91.6% of all deals are repairs (5,017 of 5,479). Repairs average ~$769, low value relative to installs at $113,904."
      ],
      "criticalRisks": [
        "Pipeline kickbacks company-wide: 0 kickbacks totaling $0.",
        "Production Review backlog: 1 deals ($300)."
      ],
      "strengthsToAmplify": [
        "Retail Velocity: 0d median close on 5,310 retail deals.",
        "Insurance Density: $639,347 avg on 25 deals = $15.98M; +20% lift = ~$3.20M.",
        "November repair rate at 86.3% vs YTD 91.6%, correction in latest month.",
        "Financing Lifts Ticket: Retail-Financing averages $28,996, highest per-deal value."
      ],
      "fixList": [
        "Production Review Bottleneck, 1 deals; add temporary PM capacity.",
        "Financing Push, 2 financing deals YTD (0.0%) at $28,996 avg. Target 15% mix."
      ],
      "actionPlan": {
        "thisWeek": [
          "Production Review Surge Plan, 1 deals ($300) in queue."
        ],
        "thisMonth": [
          "Supplement Escalation SOP, 7/14/30 day cadence with carrier escalation.",
          "Completed-to-Billing SLA, 100% invoiced within 21 days.",
          "Repair Triage Pilot in markets where repair rate exceeds 25%.",
          "Financing Training, peer training led by top financing reps. Target 15% mix."
        ],
        "thisQuarter": [
          "Add Kickback Reason field to accounting workflow.",
          "Repair Business Decision, 5,017 repairs YTD at ~$769 avg.",
          "Ops Capacity Planning, November hit 182 deals; summer typically exceeds spring."
        ]
      }
    }
  },
  "REVENUE_FORECAST": {
    "_source": "calculator/revenue-forecast-mf.js MF-v1.1-2026-05-04",
    "title": "Multi-Family Revenue Forecast",
    "subtitle": "MF-v1 · Job-by-job event model · Data through 2026-11-30",
    "runDate": "2026-11-30",
    "methodologyLock": {
      "version": "MF-v1.1-2026-05-04",
      "lockedOn": "2026-05-04",
      "items": [
        "Annual budget $51.67M (sourced from Commercial Budget XLSX)",
        "Revenue = Date Moved to Invoiced",
        "Start = Date Moved to In Progress (or Start Date if missing)",
        "WIP = jobs with start ≤ month-end AND no invoice (or invoice > month-end)"
      ]
    },
    "kpis": [
      {
        "label": "Invoiced YTD",
        "value": "$53.89M",
        "sub": "11 months elapsed"
      },
      {
        "label": "YTD vs Plan",
        "value": "+$9.24M",
        "sub": "Plan YTD: $44.65M",
        "trend": "positive"
      },
      {
        "label": "YTD vs Forecast",
        "value": "—",
        "sub": "No monthly schedules uploaded yet",
        "trend": "positive"
      },
      {
        "label": "Plan-Rest Forecast",
        "value": "$58.97M",
        "sub": "YTD actual + remaining-month plan"
      },
      {
        "label": "Annual Budget",
        "value": "$51.67M",
        "sub": "2026 MF target"
      },
      {
        "label": "Forecast vs Budget",
        "value": "+$7.3M",
        "sub": "ahead of plan",
        "trend": "positive"
      },
      {
        "label": "Current WIP",
        "value": "$2.08M",
        "sub": "20 jobs in flight today"
      },
      {
        "label": "Last Month Revenue",
        "value": "$8.13M",
        "sub": "October 2026"
      }
    ],
    "execSummary": {
      "budget": 51673207,
      "modelAnnualInvoiced": 58788982.17818183,
      "gap": 7297623.48117125,
      "narrative": "11 months of FY2026 MF activity reported, $53.89M invoiced YTD. Run-rate annualizes to $58.79M against the $51.67M plan, a surplus."
    },
    "monthRevenue": {
      "jan": {
        "invoiced": 1085061.87,
        "wipChange": -777936.1700000002,
        "netRevenue": 1085061.87,
        "startingCount": 5,
        "completingCount": 14,
        "plan": 639122.2851245126,
        "gap": 445939.5848754875
      },
      "feb": {
        "invoiced": 363231.03,
        "wipChange": 40753.27999999997,
        "netRevenue": 363231.03,
        "startingCount": 10,
        "completingCount": 10,
        "plan": 759049.0680259366,
        "gap": -395818.0380259366
      },
      "mar": {
        "invoiced": 3966078.4399999995,
        "wipChange": 3834748.2600000016,
        "netRevenue": 3966078.4399999995,
        "startingCount": 29,
        "completingCount": 33,
        "plan": 2964722.142117475,
        "gap": 1001356.2978825243
      },
      "apr": {
        "invoiced": 4816596.029999999,
        "wipChange": 812888.79,
        "netRevenue": 4816596.029999999,
        "startingCount": 31,
        "completingCount": 37,
        "plan": 3111458.078051097,
        "gap": 1705137.951948902
      },
      "may": {
        "invoiced": 5965958.91,
        "wipChange": -765924.8200000012,
        "netRevenue": 5965958.91,
        "startingCount": 23,
        "completingCount": 39,
        "plan": 6369333.738681715,
        "gap": -403374.82868171483
      },
      "jun": {
        "invoiced": 5981269.680000001,
        "wipChange": -1509892.6100000003,
        "netRevenue": 5981269.680000001,
        "startingCount": 40,
        "completingCount": 36,
        "plan": 3526786.183669391,
        "gap": 2454483.4963306095
      },
      "jul": {
        "invoiced": 5112126.0600000005,
        "wipChange": -337586.5200000005,
        "netRevenue": 5112126.0600000005,
        "startingCount": 37,
        "completingCount": 65,
        "plan": 5099079.268445946,
        "gap": 13046.791554054245
      },
      "aug": {
        "invoiced": 6026432.949999999,
        "wipChange": -1439682.7799999984,
        "netRevenue": 6026432.949999999,
        "startingCount": 50,
        "completingCount": 51,
        "plan": 5134896.622445581,
        "gap": 891536.3275544187
      },
      "sep": {
        "invoiced": 5942432.259999998,
        "wipChange": 424199.8500000015,
        "netRevenue": 5942432.259999998,
        "startingCount": 39,
        "completingCount": 41,
        "plan": 4305784.787290315,
        "gap": 1636647.4727096828
      },
      "oct": {
        "invoiced": 8131913.42,
        "wipChange": -239851.95000000112,
        "netRevenue": 8131913.42,
        "startingCount": 43,
        "completingCount": 48,
        "plan": 7086194.828295313,
        "gap": 1045718.5917046871
      },
      "nov": {
        "invoiced": 6498799.68,
        "wipChange": -3280497.84,
        "netRevenue": 6498799.68,
        "startingCount": 44,
        "completingCount": 47,
        "plan": 5651293.539092463,
        "gap": 847506.1409075363
      },
      "dec": {
        "invoiced": 0,
        "wipChange": 0,
        "netRevenue": 0,
        "startingCount": 0,
        "completingCount": 0,
        "plan": 5080930.151171241,
        "gap": -5080930.151171241
      }
    },
    "weeklyTargetsHeader": {
      "avgWeeklyNeed": 993715.5192307692,
      "recent4WkAvg": 0,
      "gap": 0,
      "productionAvgWeeklyNeed": 0,
      "productionCycleStart": 0,
      "productionCycleComplete": 0,
      "productionTotalCycle": 0
    },
    "budgetRecoveryHeader": {
      "fullYearBudget": 51673207,
      "gap": 0,
      "upliftPct": 0,
      "aprilGap": 0,
      "q1OriginalBudget": 0,
      "q1Actual": 0,
      "q1Shortfall": 0,
      "recoveryRatio": 0
    },
    "profitabilitySummary": {
      "combinedGP": 29775186.770000003,
      "combinedGP_pct": 33.91370151290158,
      "combinedRevenue": 87796924.07999997,
      "y2025_GP_pct": 33.23406697602537,
      "y2025_revenue": 50212201.480000034,
      "y2025_jobs": 316,
      "y2026_GP_pct": 34.821675389989444,
      "y2026_revenue": 37584722.6,
      "y2026_jobs": 299,
      "materialCost": 30260977.880000025,
      "laborCost": 27008261.080000002,
      "otherCost": 715635.9399999996,
      "commissions": 225828.57999999967,
      "materialPctContract": 34.46701373322193,
      "laborPctContract": 30.762195103088413,
      "otherPctContract": 0.8151036582419641,
      "commissionPctContract": 0.2572169610341089,
      "sourceFile": "GregProfitabilityMFResults-2026-11-30.csv",
      "jobsParsed": 615
    },
    "profitabilityByJobType": [
      {
        "key": "Retail",
        "jobs": 285,
        "revenue": 26613197.56,
        "expenses": 18636225.970000003,
        "gross_profit": 7976971.589999993,
        "material": 9797744.689999992,
        "labor": 8672183.829999998,
        "other": 171521.85999999996,
        "commission": 20188.439999999995,
        "contract": 26496077.47,
        "gp_pct": 29.973743560937194
      },
      {
        "key": "Insurance",
        "jobs": 14,
        "revenue": 10971525.039999997,
        "expenses": 5860866.53,
        "gross_profit": 5110658.51,
        "material": 3127595.0700000003,
        "labor": 2635873.3800000004,
        "other": 69370.27,
        "commission": 0,
        "contract": 10977437.159999998,
        "gp_pct": 46.58111330346106
      }
    ],
    "profitabilityByMarket": [
      {
        "key": "Columbus",
        "jobs": 64,
        "revenue": 12915532.96,
        "expenses": 7582859.34,
        "gross_profit": 5332673.619999999,
        "material": 3967655.230000001,
        "labor": 3472248.6900000004,
        "other": 124948.44,
        "commission": 0,
        "contract": 12841922.180000002,
        "gp_pct": 41.288839078615915
      },
      {
        "key": "Detroit Metro",
        "jobs": 44,
        "revenue": 6747892.500000001,
        "expenses": 4750861.849999999,
        "gross_profit": 1997030.6500000004,
        "material": 2387750.0000000005,
        "labor": 2307076.2799999993,
        "other": 52791.68,
        "commission": 558.73,
        "contract": 6713735.3100000005,
        "gp_pct": 29.594879438283883
      },
      {
        "key": "Raleigh",
        "jobs": 44,
        "revenue": 6676069.29,
        "expenses": 4729953.520000001,
        "gross_profit": 1946115.77,
        "material": 2762390.0900000003,
        "labor": 1959833.0499999996,
        "other": 905,
        "commission": 8094.2,
        "contract": 6677176.59,
        "gp_pct": 29.150622701221245
      },
      {
        "key": "Cleveland",
        "jobs": 74,
        "revenue": 5092205.94,
        "expenses": 3190982.9399999995,
        "gross_profit": 1901223.0000000002,
        "material": 1711743.1099999996,
        "labor": 1438464.7900000003,
        "other": 35739.61,
        "commission": 0,
        "contract": 5086903.34,
        "gp_pct": 37.335940894802064
      },
      {
        "key": "Cincinnati",
        "jobs": 24,
        "revenue": 2633284.0600000005,
        "expenses": 1824191.61,
        "gross_profit": 809092.4500000003,
        "material": 928877.34,
        "labor": 890209.3599999999,
        "other": 10224.26,
        "commission": 5647.89,
        "contract": 2633284.0600000005,
        "gp_pct": 30.72560466568123
      },
      {
        "key": "Nashville",
        "jobs": 9,
        "revenue": 1171054.97,
        "expenses": 772130.0599999998,
        "gross_profit": 398924.9100000001,
        "material": 328760.70999999996,
        "labor": 431651.26,
        "other": 11375.900000000001,
        "commission": 4481.38,
        "contract": 1166935.2699999998,
        "gp_pct": 34.0654299088966
      },
      {
        "key": "DC Metro",
        "jobs": 10,
        "revenue": 790149.71,
        "expenses": 506820.55000000005,
        "gross_profit": 283329.16000000003,
        "material": 242633.93,
        "labor": 262853.62,
        "other": 0,
        "commission": 0,
        "contract": 788814.71,
        "gp_pct": 35.85765538026965
      },
      {
        "key": "Richmond",
        "jobs": 13,
        "revenue": 564375.01,
        "expenses": 396015.13,
        "gross_profit": 168359.88,
        "material": 232550.92,
        "labor": 170634.63,
        "other": 4907.24,
        "commission": 0,
        "contract": 557450.01,
        "gp_pct": 29.831207444851255
      },
      {
        "key": "Dayton",
        "jobs": 9,
        "revenue": 544310,
        "expenses": 391594.1000000001,
        "gross_profit": 152715.9,
        "material": 173839.36000000002,
        "labor": 217226.71,
        "other": 0,
        "commission": 0,
        "contract": 539695,
        "gp_pct": 28.0567874924216
      },
      {
        "key": "Indianapolis",
        "jobs": 4,
        "revenue": 324971.66,
        "expenses": 231471.97,
        "gross_profit": 93499.69,
        "material": 135319.7,
        "labor": 91464.8,
        "other": 0,
        "commission": 1406.24,
        "contract": 324621.66,
        "gp_pct": 28.771644271995907
      },
      {
        "key": "Knoxville",
        "jobs": 4,
        "revenue": 124876.5,
        "expenses": 120211.43000000001,
        "gross_profit": 4665.07,
        "material": 53819.37,
        "labor": 66394.01999999999,
        "other": 0,
        "commission": 0,
        "contract": 142976.5,
        "gp_pct": 3.7357469179549394
      }
    ],
    "profitabilityByJobType2025": [
      {
        "key": "Retail",
        "jobs": 297,
        "revenue": 42662276.68000004,
        "expenses": 29307201.529999994,
        "gross_profit": 13355075.150000015,
        "material": 15164150.500000002,
        "labor": 13765357.479999997,
        "other": 393617.93999999994,
        "commission": 163625.6599999997,
        "contract": 42644303.38000004,
        "gp_pct": 31.30417827949824
      },
      {
        "key": "Insurance",
        "jobs": 18,
        "revenue": 7491415.6,
        "expenses": 4173434.020000001,
        "gross_profit": 3317981.58,
        "material": 2146157.96,
        "labor": 1915276.39,
        "other": 81125.87,
        "commission": 42014.48,
        "contract": 7571324.66,
        "gp_pct": 44.29044865699348
      },
      {
        "key": "LowMar",
        "jobs": 1,
        "revenue": 58509.2,
        "expenses": 44009.26,
        "gross_profit": 14499.939999999995,
        "material": 25329.66,
        "labor": 19570,
        "other": 0,
        "commission": 0,
        "contract": 58509.2,
        "gp_pct": 24.782324830966747
      }
    ],
    "profitabilityByMarket2025": [
      {
        "key": "Detroit Metro",
        "jobs": 76,
        "revenue": 12819959.209999992,
        "expenses": 9033894.869999997,
        "gross_profit": 3786064.3399999985,
        "material": 4604653.540000002,
        "labor": 4270248.18,
        "other": 164082.63000000003,
        "commission": 22258.990000000005,
        "contract": 12806113.449999992,
        "gp_pct": 29.532577116522674
      },
      {
        "key": "Raleigh",
        "jobs": 68,
        "revenue": 10770594.090000002,
        "expenses": 7552978.959999999,
        "gross_profit": 3217615.129999999,
        "material": 4098683.369999999,
        "labor": 3383436.4200000004,
        "other": 64141.77,
        "commission": 41706.77999999999,
        "contract": 10775718.280000001,
        "gp_pct": 29.874072898053093
      },
      {
        "key": "Columbus",
        "jobs": 37,
        "revenue": 7170635.199999998,
        "expenses": 4940661.25,
        "gross_profit": 2229973.9500000007,
        "material": 2609972.559999999,
        "labor": 2139522.03,
        "other": 146959.06000000003,
        "commission": 0,
        "contract": 7221445.199999998,
        "gp_pct": 31.09869471535801
      },
      {
        "key": "DC Metro",
        "jobs": 19,
        "revenue": 6132323.2700000005,
        "expenses": 3994371.020000001,
        "gross_profit": 2137952.2499999995,
        "material": 1901452.54,
        "labor": 2121817.02,
        "other": 6695.08,
        "commission": 45418.21000000001,
        "contract": 6137703.03,
        "gp_pct": 34.86365861465747
      },
      {
        "key": "Cleveland",
        "jobs": 38,
        "revenue": 5050472.38,
        "expenses": 2906925.0899999994,
        "gross_profit": 2143547.2899999996,
        "material": 1474498.4000000004,
        "labor": 1382563.21,
        "other": 49664.83999999999,
        "commission": 37278.56,
        "contract": 5193655.62,
        "gp_pct": 42.44251089241675
      },
      {
        "key": "Cincinnati",
        "jobs": 44,
        "revenue": 3861332.5299999993,
        "expenses": 2447091.15,
        "gross_profit": 1414241.3799999997,
        "material": 1218136.4100000006,
        "labor": 1214883.97,
        "other": 11350.830000000002,
        "commission": 23698.500000000007,
        "contract": 3849457.86,
        "gp_pct": 36.62573396650715
      },
      {
        "key": "Nashville",
        "jobs": 9,
        "revenue": 1841735.6199999999,
        "expenses": 994457.8999999999,
        "gross_profit": 847277.7200000001,
        "material": 502741.73000000004,
        "labor": 474823.49,
        "other": 14053.54,
        "commission": 15841.939999999999,
        "contract": 1726735.6199999999,
        "gp_pct": 46.00430761066565
      },
      {
        "key": "Winston-Salem",
        "jobs": 5,
        "revenue": 1602303.2,
        "expenses": 959829.91,
        "gross_profit": 642473.2899999999,
        "material": 537354.01,
        "labor": 415100.53,
        "other": 9383.93,
        "commission": 16023.029999999999,
        "contract": 1599017.2,
        "gp_pct": 40.09686119331222
      },
      {
        "key": "Dayton",
        "jobs": 6,
        "revenue": 346262.7,
        "expenses": 226257.36999999997,
        "gross_profit": 120005.32999999999,
        "material": 124503.94000000002,
        "labor": 97577,
        "other": 3861.7,
        "commission": 3071.35,
        "contract": 346262.7,
        "gp_pct": 34.65730787636092
      },
      {
        "key": "Indianapolis",
        "jobs": 5,
        "revenue": 269994.4,
        "expenses": 229938.57,
        "gross_profit": 40055.83000000001,
        "material": 138053.52000000002,
        "labor": 87510.02,
        "other": 4550.43,
        "commission": 0,
        "contract": 269994.4,
        "gp_pct": 14.83580029808026
      },
      {
        "key": "Richmond",
        "jobs": 3,
        "revenue": 179379.48,
        "expenses": 124673.12999999999,
        "gross_profit": 54706.350000000006,
        "material": 67713.23,
        "labor": 57026,
        "other": 0,
        "commission": 0,
        "contract": 180293.48,
        "gp_pct": 30.497551893895558
      },
      {
        "key": "Knoxville",
        "jobs": 6,
        "revenue": 167209.4,
        "expenses": 113565.59000000001,
        "gross_profit": 53643.810000000005,
        "material": 57874.87,
        "labor": 55696,
        "other": 0,
        "commission": 342.78,
        "contract": 167740.4,
        "gp_pct": 32.08181477835576
      }
    ],
    "pipelineSnapshot": {
      "stages": [
        {
          "stage": "In WIP today",
          "jobs": 20,
          "value": 2076275.26
        }
      ],
      "totalJobs": 20,
      "totalValue": 2076275.26
    },
    "commentary": {
      "actionableRecommendations": [
        "Tracking ahead of plan by $7.3M."
      ],
      "strategyHighlights": []
    },
    "tables": [
      {
        "id": "mf-monthly-rollup",
        "title": "Monthly Roll-Up",
        "headers": [
          "Month",
          {
            "label": "Revenue",
            "num": true
          },
          {
            "label": "Plan",
            "num": true
          },
          {
            "label": "Gap",
            "num": true
          },
          {
            "label": "Starts",
            "num": true
          },
          {
            "label": "WIP End",
            "num": true
          },
          {
            "label": "# Inv.",
            "num": true
          },
          {
            "label": "# Start",
            "num": true
          }
        ],
        "rows": [
          [
            "January",
            "$1.09M",
            "$639K",
            "$446K",
            "$307K",
            "$2.22M",
            14,
            5
          ],
          [
            "February",
            "$363K",
            "$759K",
            "$-396K",
            "$404K",
            "$2.35M",
            10,
            10
          ],
          [
            "March",
            "$3.97M",
            "$2.96M",
            "$1M",
            "$7.8M",
            "$6.33M",
            33,
            29
          ],
          [
            "April",
            "$4.82M",
            "$3.11M",
            "$1.71M",
            "$5.63M",
            "$8.3M",
            37,
            31
          ],
          [
            "May",
            "$5.97M",
            "$6.37M",
            "$-403K",
            "$5.2M",
            "$5.08M",
            39,
            23
          ],
          [
            "June",
            "$5.98M",
            "$3.53M",
            "$2.45M",
            "$4.47M",
            "$5.81M",
            36,
            40
          ],
          [
            "July",
            "$5.11M",
            "$5.1M",
            "$13K",
            "$4.77M",
            "$5.37M",
            65,
            37
          ],
          [
            "August",
            "$6.03M",
            "$5.13M",
            "$892K",
            "$4.59M",
            "$5.5M",
            51,
            50
          ],
          [
            "September",
            "$5.94M",
            "$4.31M",
            "$1.64M",
            "$6.37M",
            "$6.71M",
            41,
            39
          ],
          [
            "October",
            "$8.13M",
            "$7.09M",
            "$1.05M",
            "$7.89M",
            "$5.36M",
            48,
            43
          ],
          [
            "November",
            "$6.5M",
            "$5.65M",
            "$848K",
            "$3.22M",
            "$2.08M",
            47,
            44
          ],
          [
            "December",
            "$0",
            "$5.08M",
            "$-5.08M",
            "$0",
            "$2.08M",
            0,
            0
          ]
        ]
      },
      {
        "id": "mf-variance",
        "title": "Forecast vs Actual (per month)",
        "headers": [
          "Month",
          {
            "label": "Forecast",
            "num": true
          },
          {
            "label": "Actual",
            "num": true
          },
          {
            "label": "Variance",
            "num": true
          },
          {
            "label": "Variance %",
            "num": true
          }
        ],
        "rows": [
          [
            "January",
            "—",
            "$1.09M",
            "—",
            "—"
          ],
          [
            "February",
            "—",
            "$363K",
            "—",
            "—"
          ],
          [
            "March",
            "—",
            "$3.97M",
            "—",
            "—"
          ],
          [
            "April",
            "—",
            "$4.82M",
            "—",
            "—"
          ],
          [
            "May",
            "—",
            "$5.97M",
            "—",
            "—"
          ],
          [
            "June",
            "—",
            "$5.98M",
            "—",
            "—"
          ],
          [
            "July",
            "—",
            "$5.11M",
            "—",
            "—"
          ],
          [
            "August",
            "—",
            "$6.03M",
            "—",
            "—"
          ],
          [
            "September",
            "—",
            "$5.94M",
            "—",
            "—"
          ],
          [
            "October",
            "—",
            "$8.13M",
            "—",
            "—"
          ],
          [
            "November",
            "—",
            "$6.5M",
            "—",
            "—"
          ],
          [
            "December",
            "—",
            "$0",
            "—",
            "—"
          ]
        ]
      },
      {
        "id": "mf-branch-forecast",
        "title": "Forecasted Revenue by Branch (per month)",
        "headers": [
          "Month",
          "Branch",
          {
            "label": "Forecast",
            "num": true
          },
          {
            "label": "# Jobs",
            "num": true
          },
          "Avg GM"
        ],
        "rows": []
      },
      {
        "id": "mf-wip-schedule",
        "title": "Forecasted WIP Schedule (from Lisa's monthly forecasts)",
        "headers": [
          "Month",
          "Job",
          {
            "label": "Contract",
            "num": true
          },
          "% Complete by EOM",
          "Anticipated Completion",
          "Est. GM"
        ],
        "rows": []
      },
      {
        "id": "mf-by-branch",
        "title": "By Branch (YTD)",
        "headers": [
          "Branch",
          {
            "label": "Invoiced",
            "num": true
          },
          {
            "label": "WIP",
            "num": true
          },
          {
            "label": "# Jobs",
            "num": true
          }
        ],
        "rows": [
          [
            "Columbus",
            "$15.48M",
            "$775K",
            84
          ],
          [
            "Detroit",
            "$11.43M",
            "$0",
            73
          ],
          [
            "Raleigh",
            "$9.01M",
            "$0",
            77
          ],
          [
            "Cleveland",
            "$5.65M",
            "$68K",
            97
          ],
          [
            "Cincinnati",
            "$4.86M",
            "$240K",
            53
          ],
          [
            "DC Metro",
            "$4.51M",
            "$161K",
            21
          ],
          [
            "Nashville",
            "$1.35M",
            "$0",
            15
          ],
          [
            "Detroit Metro",
            "$0",
            "$786K",
            2
          ],
          [
            "Dayton",
            "$544K",
            "$46K",
            11
          ],
          [
            "Richmond",
            "$581K",
            "$0",
            14
          ],
          [
            "Indianapolis",
            "$267K",
            "$0",
            4
          ],
          [
            "Knoxville",
            "$207K",
            "$0",
            7
          ],
          [
            "Greenville",
            "$0",
            "$0",
            0
          ],
          [
            "Greensboro",
            "$0",
            "$0",
            0
          ],
          [
            "Winston-Salem",
            "$0",
            "$0",
            0
          ]
        ]
      },
      {
        "id": "mf-by-jobtype",
        "title": "Revenue by Job Type (YTD)",
        "headers": [
          "Job Type",
          {
            "label": "Revenue",
            "num": true
          },
          {
            "label": "# Jobs",
            "num": true
          }
        ],
        "rows": [
          [
            "Retail-No Financing",
            "$40.75M",
            402
          ],
          [
            "Insurance",
            "$11.43M",
            17
          ],
          [
            "LowMar",
            "$59K",
            1
          ],
          [
            "Retail-Financing",
            "$32K",
            1
          ]
        ]
      },
      {
        "id": "mf-in-wip",
        "title": "Currently in WIP",
        "headers": [
          "Job",
          "Account",
          "Branch",
          {
            "label": "Contract",
            "num": true
          },
          "Started"
        ],
        "rows": [
          [
            "Job-119028",
            "Village at Cornerstone",
            "Detroit Metro",
            "$693K",
            "2026-10-15"
          ],
          [
            "Job-120658",
            "The Bray Company",
            "Columbus",
            "$420K",
            "2026-11-02"
          ],
          [
            "Job-117641",
            "Towne Properties - Columbus",
            "Columbus",
            "$250K",
            "2026-11-11"
          ],
          [
            "Job-110180",
            "WPM Real Estate Management",
            "DC Metro",
            "$161K",
            "2026-10-12"
          ],
          [
            "Job-119838",
            "KMG Prestige",
            "Detroit Metro",
            "$92K",
            "2026-11-20"
          ],
          [
            "Job-115971",
            "Sentry Management - East Columbus",
            "Columbus",
            "$89K",
            "2026-10-11"
          ],
          [
            "Job-122190",
            "Towne Properties - Cincinnati West District Office",
            "Cincinnati",
            "$65K",
            "2026-11-10"
          ],
          [
            "Job-120329",
            "Towne Properties - East Cincinnati District Office",
            "Cincinnati",
            "$58K",
            "2026-11-02"
          ],
          [
            "Job-106353",
            "Towne Properties - Northern Kentucky",
            "Cincinnati",
            "$43K",
            "2026-10-13"
          ],
          [
            "Job-123445",
            "Towne Properties - Apartments",
            "Cincinnati",
            "$35K",
            "2026-11-17"
          ],
          [
            "Job-119576",
            "Towne Properties - Dayton",
            "Dayton",
            "$35K",
            "2026-09-29"
          ],
          [
            "Job-118868",
            "Continental Management",
            "Cleveland",
            "$31K",
            "2026-10-29"
          ],
          [
            "Job-120331",
            "Towne Properties - East Cincinnati District Office",
            "Cincinnati",
            "$23K",
            "2026-11-10"
          ],
          [
            "Job-119548",
            "Towne Properties - Dayton",
            "Cincinnati",
            "$17K",
            "2026-11-29"
          ],
          [
            "Job-122071",
            "Alliance Realty",
            "Columbus",
            "$17K",
            "2026-11-19"
          ],
          [
            "Job-120497",
            "Lawrence Community Management Group, Inc",
            "Cleveland",
            "$16K",
            "2026-11-23"
          ],
          [
            "Job-120870",
            "Kare Condominium Management Company",
            "Cleveland",
            "$14K",
            "2026-11-30"
          ],
          [
            "Job-123035",
            "Associated Property Management, LLC",
            "Dayton",
            "$11K",
            "2026-11-18"
          ],
          [
            "Job-122583",
            "Lawrence Community Management Group, Inc",
            "Cleveland",
            "$4K",
            "2026-11-23"
          ],
          [
            "Job-121744",
            "Roxanne Briggs",
            "Cleveland",
            "$3K",
            "2026-11-04"
          ]
        ]
      }
    ],
    "charts": [
      {
        "id": "mf-rev-vs-plan-vs-forecast",
        "title": "Monthly Revenue: Forecast vs Actual vs Plan",
        "sub": "Forecast = Lisa's monthly schedule. Actual = Salesforce invoiced dates. Plan = Commercial Budget.",
        "config": {
          "type": "bar",
          "data": {
            "labels": [
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec"
            ],
            "datasets": [
              {
                "label": "Forecast",
                "data": [
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ],
                "backgroundColor": "#7895c4"
              },
              {
                "label": "Actual",
                "data": [
                  1085061.87,
                  363231.03,
                  3966078.4399999995,
                  4816596.029999999,
                  5965958.91,
                  5981269.680000001,
                  5112126.0600000005,
                  6026432.949999999,
                  5942432.259999998,
                  8131913.42,
                  6498799.68,
                  0
                ],
                "backgroundColor": "#1f2d4b"
              },
              {
                "label": "Plan",
                "data": [
                  639122.2851245126,
                  759049.0680259366,
                  2964722.142117475,
                  3111458.078051097,
                  6369333.738681715,
                  3526786.183669391,
                  5099079.268445946,
                  5134896.622445581,
                  4305784.787290315,
                  7086194.828295313,
                  5651293.539092463,
                  5080930.151171241
                ],
                "type": "line",
                "borderColor": "#b23a2c",
                "borderDash": [
                  6,
                  4
                ],
                "backgroundColor": "transparent",
                "pointRadius": 2
              }
            ]
          }
        }
      },
      {
        "id": "mf-variance",
        "title": "Forecast Variance per Month",
        "sub": "Actual − Forecast. Positive = overperformed Lisa's schedule, negative = underperformed.",
        "config": {
          "type": "bar",
          "data": {
            "labels": [
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec"
            ],
            "datasets": [
              {
                "label": "Variance",
                "data": [
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0,
                  0
                ],
                "backgroundColor": [
                  "#e3e6ec",
                  "#e3e6ec",
                  "#e3e6ec",
                  "#e3e6ec",
                  "#e3e6ec",
                  "#e3e6ec",
                  "#e3e6ec",
                  "#e3e6ec",
                  "#e3e6ec",
                  "#e3e6ec",
                  "#e3e6ec",
                  "#e3e6ec"
                ]
              }
            ]
          }
        }
      },
      {
        "id": "mf-wip-balance",
        "title": "WIP Balance at Month-End",
        "sub": "Sum of contract values for jobs in flight (started, not yet invoiced)",
        "config": {
          "type": "line",
          "data": {
            "labels": [
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec"
            ],
            "datasets": [
              {
                "label": "WIP Balance",
                "data": [
                  2216538.16,
                  2352958.42,
                  6325747.79,
                  8302221.68,
                  5084876.27,
                  5805984.26,
                  5366913.41,
                  5497835.3100000005,
                  6707139.9,
                  5355243.1,
                  2076275.26,
                  2076275.26
                ],
                "borderColor": "#1f2d4b",
                "backgroundColor": "rgba(31,45,75,0.12)",
                "fill": true,
                "tension": 0.3
              }
            ]
          }
        }
      },
      {
        "id": "mf-starts-vs-completions",
        "title": "WIP Starts vs Completions per Month",
        "sub": "Are we adding to WIP faster than we drain it?",
        "config": {
          "type": "bar",
          "data": {
            "labels": [
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec"
            ],
            "datasets": [
              {
                "label": "New Starts",
                "data": [
                  307125.7,
                  403984.31,
                  7800826.700000001,
                  5629484.819999999,
                  5200034.089999999,
                  4471377.07,
                  4774539.54,
                  4586750.170000001,
                  6366632.109999999,
                  7892061.469999999,
                  3218301.84,
                  0
                ],
                "backgroundColor": "#c77a1a"
              },
              {
                "label": "Completions",
                "data": [
                  1085061.87,
                  363231.03,
                  3966078.4399999995,
                  4816596.029999999,
                  5965958.91,
                  5981269.680000001,
                  5112126.0600000005,
                  6026432.949999999,
                  5942432.259999998,
                  8131913.42,
                  6498799.68,
                  0
                ],
                "backgroundColor": "#2e7d55"
              }
            ]
          }
        }
      }
    ],
    "monthsLabel": [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec"
    ],
    "budgetInv": [
      639122.2851245126,
      759049.0680259366,
      2964722.142117475,
      3111458.078051097,
      6369333.738681715,
      3526786.183669391,
      5099079.268445946,
      5134896.622445581,
      4305784.787290315,
      7086194.828295313,
      5651293.539092463,
      5080930.151171241
    ],
    "revModel": [
      1085061.87,
      363231.03,
      3966078.4399999995,
      4816596.029999999,
      5965958.91,
      5981269.680000001,
      5112126.0600000005,
      6026432.949999999,
      5942432.259999998,
      8131913.42,
      6498799.68,
      0
    ],
    "revFromKnown": [
      1085061.87,
      363231.03,
      3966078.4399999995,
      4816596.029999999,
      5965958.91,
      5981269.680000001,
      5112126.0600000005,
      6026432.949999999,
      5942432.259999998,
      8131913.42,
      6498799.68,
      0
    ],
    "requiredSales": [
      639122.2851245126,
      759049.0680259366,
      2964722.142117475,
      3111458.078051097,
      6369333.738681715,
      3526786.183669391,
      5099079.268445946,
      5134896.622445581,
      4305784.787290315,
      7086194.828295313,
      5651293.539092463,
      5080930.151171241
    ],
    "backlogData": [
      2216538.16,
      2352958.42,
      6325747.79,
      8302221.68,
      5084876.27,
      5805984.26,
      5366913.41,
      5497835.3100000005,
      6707139.9,
      5355243.1,
      2076275.26,
      2076275.26
    ],
    "tabs": []
  },
  "BACKLOG": {
    "_source": "calculator/backlog.js v1.0-rules-encoded",
    "title": "Job Backlog & Production",
    "subtitle": "Live job-level backlog",
    "headerMeta": {
      "totalJobs": 91,
      "totalWOs": 283,
      "portfolioValue": 15138177.51,
      "avgDaysInStatus": 57,
      "lastBuild": "2026-11-30T14:16:38.820Z"
    },
    "tabs": [
      {
        "id": "index",
        "label": "Overview"
      },
      {
        "id": "executive",
        "label": "Executive Summary"
      },
      {
        "id": "partial",
        "label": "Partially Complete"
      },
      {
        "id": "holds",
        "label": "Holds & Blockers"
      },
      {
        "id": "trades",
        "label": "Trade Analysis"
      },
      {
        "id": "branches",
        "label": "Branch Drilldown"
      },
      {
        "id": "salespeople",
        "label": "Salesperson View"
      },
      {
        "id": "pipeline",
        "label": "Backlog Pipeline"
      },
      {
        "id": "action-plan",
        "label": "Action Plan"
      }
    ],
    "kpisExecutive": [
      {
        "label": "Total Jobs",
        "value": "91",
        "sub": "283 work orders",
        "tone": "info"
      },
      {
        "label": "In Progress",
        "value": "19",
        "sub": "20.9% of book",
        "tone": "info"
      },
      {
        "label": "Not Started",
        "value": "72",
        "sub": "79.1% of book",
        "tone": "info"
      },
      {
        "label": "Partially Complete",
        "value": "4",
        "sub": "21.1% of In Progress",
        "tone": "crit"
      },
      {
        "label": "Avg Days in Status",
        "value": "57",
        "sub": "Job-level average",
        "tone": "warn"
      },
      {
        "label": "Total Portfolio Value",
        "value": "$15.14M",
        "sub": "Sum of signed contracts in book",
        "tone": "good"
      }
    ],
    "kpisRiskOpportunity": [
      {
        "label": "Revenue at Risk",
        "value": "$5.76M",
        "sub": "Jobs with WOs >30 days in status",
        "tone": "crit"
      },
      {
        "label": "Immediate Throughput Opportunity",
        "value": "$2.80M",
        "sub": "Partial-job value waiting on trailing trades",
        "tone": "good"
      }
    ],
    "kpisPartial": [
      {
        "label": "Partial Jobs",
        "value": "4",
        "sub": "21.1% of In Progress",
        "tone": "warn"
      },
      {
        "label": "Trapped Value",
        "value": "$2.80M",
        "sub": "Recoverable contract value",
        "tone": "good"
      },
      {
        "label": "Open WOs on Partials",
        "value": "22",
        "sub": "Across 4 jobs",
        "tone": "info"
      },
      {
        "label": "RTS Ready Today",
        "value": "0",
        "sub": "No blocker, dispatch now",
        "tone": "good"
      },
      {
        "label": "Top Trailing Trade",
        "value": "Roofing",
        "sub": "20 open WOs / 3 jobs",
        "tone": "warn"
      }
    ],
    "kpisHolds": [
      {
        "label": "Total Holds",
        "value": "113",
        "sub": "WOs in On Hold status",
        "tone": "crit"
      },
      {
        "label": "Pending Permit",
        "value": "25",
        "sub": "22.1% of all holds",
        "tone": "warn"
      },
      {
        "label": "Pending Sales",
        "value": "0",
        "sub": "Awaiting sales disposition",
        "tone": "warn"
      },
      {
        "label": "Avg Hold Age",
        "value": "77d",
        "sub": "Mean days in hold across all sub-statuses",
        "tone": "info"
      }
    ],
    "kpisSales": [
      {
        "label": "Active Reps",
        "value": "18",
        "sub": "Reps with at least one open WO",
        "tone": "info"
      },
      {
        "label": "Stuck Value >30d",
        "value": "$5.76M",
        "sub": "Sum of stale value across all reps",
        "tone": "crit"
      },
      {
        "label": "Reps with Stuck Work",
        "value": "14",
        "sub": "Reps carrying any >30d WO",
        "tone": "warn"
      },
      {
        "label": "Top Stuck Rep",
        "value": "$1.73M",
        "sub": "Highest single-rep stuck value",
        "tone": "warn"
      }
    ],
    "kpisBacklog": [
      {
        "label": "Not Started Jobs",
        "value": "72",
        "sub": "79.1% of book",
        "tone": "info"
      },
      {
        "label": "Not Started Value",
        "value": "$10.48M",
        "sub": "Signed and waiting",
        "tone": "good"
      },
      {
        "label": "Oldest Not Started",
        "value": "788d",
        "sub": "Days in status, oldest job",
        "tone": "crit"
      },
      {
        "label": "Top Branch Concentration",
        "value": "Detroit Metro",
        "sub": "13 jobs (18.1% of backlog)",
        "tone": "warn"
      }
    ],
    "charts": [
      {
        "id": "ch-wo-status",
        "labels": [
          "On Hold",
          "Scheduled",
          "Completed",
          "In Progress",
          "Ready to Schedule",
          "New"
        ],
        "datasets": [
          {
            "label": "Work Orders",
            "data": [
              113,
              54,
              49,
              31,
              29,
              7
            ]
          }
        ]
      },
      {
        "id": "ch-branch",
        "labels": [
          "Raleigh",
          "Nashville",
          "Detroit Metro",
          "Columbus",
          "Cincinnati",
          "Cleveland",
          "Knoxville",
          "Dayton",
          "DC Metro",
          "Indianapolis",
          "Richmond"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              0,
              39,
              1,
              6,
              2,
              1,
              0,
              0,
              0,
              0,
              0
            ]
          },
          {
            "label": "Open",
            "data": [
              1,
              6,
              14,
              4,
              3,
              4,
              1,
              3,
              2,
              0,
              0
            ]
          },
          {
            "label": "On Hold",
            "data": [
              40,
              1,
              15,
              16,
              16,
              5,
              8,
              2,
              5,
              4,
              1
            ]
          },
          {
            "label": "RTS",
            "data": [
              1,
              5,
              6,
              6,
              5,
              1,
              0,
              1,
              0,
              3,
              1
            ]
          },
          {
            "label": "Scheduled",
            "data": [
              25,
              15,
              10,
              0,
              0,
              3,
              0,
              1,
              0,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "ch-wo-aging",
        "labels": [
          "On Hold",
          "Scheduled",
          "In Progress",
          "Completed",
          "Ready to Schedule",
          "New"
        ],
        "datasets": [
          {
            "label": "Avg Days",
            "data": [
              77,
              27,
              24,
              20,
              11,
              0
            ]
          },
          {
            "label": "Max Days",
            "data": [
              788,
              67,
              62,
              45,
              32,
              0
            ]
          }
        ]
      },
      {
        "id": "ch-trade",
        "labels": [
          "Roofing",
          "Gutters",
          "Siding",
          "Other",
          "Windows",
          "Carpentry"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              47,
              1,
              0,
              1,
              0,
              0
            ]
          },
          {
            "label": "Open",
            "data": [
              197,
              24,
              8,
              3,
              1,
              1
            ]
          }
        ]
      },
      {
        "id": "ch-incomplete-status",
        "labels": [
          "Scheduled",
          "In Progress",
          "On Hold"
        ],
        "datasets": [
          {
            "label": "WOs",
            "data": [
              16,
              5,
              1
            ]
          }
        ]
      },
      {
        "id": "ch-incomplete-age",
        "labels": [
          "<7d",
          "7-14d",
          "14-30d",
          "30-60d",
          "60-90d",
          "90+d"
        ],
        "datasets": [
          {
            "label": "Open WOs",
            "data": [
              2,
              3,
              16,
              0,
              0,
              1
            ]
          }
        ]
      },
      {
        "id": "ch-backlog",
        "labels": [
          "Detroit Metro",
          "Columbus",
          "Raleigh",
          "Cincinnati",
          "Cleveland",
          "Nashville",
          "DC Metro",
          "Dayton",
          "Knoxville",
          "Richmond",
          "Indianapolis"
        ],
        "datasets": [
          {
            "label": "Jobs",
            "data": [
              13,
              11,
              11,
              9,
              6,
              6,
              5,
              4,
              3,
              2,
              2
            ]
          }
        ]
      }
    ],
    "tables": [
      {
        "id": "branchDetail",
        "title": "Branch detail",
        "headers": [
          "Branch",
          "WOs",
          "Completed",
          "On Hold",
          "RTS",
          "Scheduled",
          "In Progress",
          "RAS",
          "Permits",
          "Jobs",
          "Value"
        ],
        "rows": [
          [
            "Raleigh",
            67,
            0,
            40,
            1,
            25,
            0,
            0,
            7,
            11,
            2473044.44
          ],
          [
            "Nashville",
            66,
            39,
            1,
            5,
            15,
            3,
            0,
            1,
            7,
            3354320.98
          ],
          [
            "Detroit Metro",
            46,
            1,
            15,
            6,
            10,
            14,
            0,
            0,
            15,
            4429422
          ],
          [
            "Columbus",
            32,
            6,
            16,
            6,
            0,
            3,
            0,
            6,
            15,
            1472477.61
          ],
          [
            "Cincinnati",
            26,
            2,
            16,
            5,
            0,
            3,
            0,
            1,
            13,
            690396
          ],
          [
            "Cleveland",
            14,
            1,
            5,
            1,
            3,
            4,
            0,
            2,
            11,
            1243322.98
          ],
          [
            "Knoxville",
            9,
            0,
            8,
            0,
            0,
            0,
            0,
            1,
            3,
            99371
          ],
          [
            "Dayton",
            7,
            0,
            2,
            1,
            1,
            3,
            0,
            0,
            6,
            182556
          ],
          [
            "DC Metro",
            7,
            0,
            5,
            0,
            0,
            1,
            0,
            3,
            6,
            825929
          ],
          [
            "Indianapolis",
            7,
            0,
            4,
            3,
            0,
            0,
            0,
            4,
            2,
            182159
          ],
          [
            "Richmond",
            2,
            0,
            1,
            1,
            0,
            0,
            0,
            0,
            2,
            185178.5
          ]
        ]
      },
      {
        "id": "holdsBySubStatus",
        "title": "On-Hold sub-status breakdown",
        "headers": [
          "Sub-Status",
          "WOs",
          "Avg Age (d)",
          "Oldest (d)"
        ],
        "rows": [
          [
            "Spring Hold",
            56,
            69,
            613
          ],
          [
            "Pending Permit",
            25,
            82,
            788
          ],
          [
            "Pending Deposit",
            23,
            75,
            131
          ],
          [
            "(no sub-status)",
            4,
            101,
            224
          ],
          [
            "Pending HOA",
            2,
            116,
            165
          ],
          [
            "Homeowner Request",
            2,
            77,
            129
          ],
          [
            "Pending Material",
            1,
            224,
            224
          ]
        ]
      },
      {
        "id": "trailingTrades",
        "title": "Trailing trades on partial jobs",
        "headers": [
          "Trade",
          "Open WOs",
          "Jobs Blocked",
          "Trapped Value"
        ],
        "rows": [
          [
            "Roofing",
            20,
            3,
            2764764
          ],
          [
            "Other",
            1,
            1,
            30926
          ],
          [
            "Gutters",
            1,
            1,
            2614900
          ]
        ]
      },
      {
        "id": "gutterStatusBreakdown",
        "title": "Gutter WO status breakdown",
        "headers": [
          "Status",
          "Count"
        ],
        "rows": [
          [
            "On Hold",
            12
          ],
          [
            "In Progress",
            6
          ],
          [
            "Ready to Schedule",
            2
          ],
          [
            "New",
            2
          ],
          [
            "Scheduled",
            2
          ],
          [
            "Completed",
            1
          ]
        ]
      },
      {
        "id": "tradeDetail",
        "title": "Trade performance",
        "headers": [
          "Trade",
          "WOs",
          "Completed",
          "Open",
          "Jobs",
          "Value"
        ],
        "rows": [
          [
            "Roofing",
            244,
            47,
            197,
            66,
            12758233.54
          ],
          [
            "Gutters",
            25,
            1,
            24,
            25,
            5790816.57
          ],
          [
            "Siding",
            8,
            0,
            8,
            8,
            1453801.4
          ],
          [
            "Other",
            4,
            1,
            3,
            4,
            218014
          ],
          [
            "Windows",
            1,
            0,
            1,
            1,
            10770
          ],
          [
            "Carpentry",
            1,
            0,
            1,
            1,
            16416
          ]
        ]
      },
      {
        "id": "specialtyWatch",
        "title": "Specialty trade watch",
        "headers": [
          "Trade",
          "WOs"
        ],
        "rows": [
          [
            "Solar",
            0
          ],
          [
            "Metal",
            0
          ]
        ]
      },
      {
        "id": "salesTop15ByStuck",
        "title": "Top 15 salespeople by stuck value (>30d)",
        "headers": [
          "Salesperson",
          "WOs",
          "Jobs",
          "Stuck Value",
          "Stale WOs",
          "Branches"
        ],
        "rows": [
          [
            "Shawn Dunnigan - INACTIVE",
            4,
            2,
            1733333,
            4,
            1
          ],
          [
            "Courtney Lyon",
            28,
            7,
            712569,
            13,
            1
          ],
          [
            "Nicholas Andrukat",
            14,
            11,
            644219.42,
            3,
            1
          ],
          [
            "Kristi Mitchell",
            29,
            3,
            583897,
            21,
            1
          ],
          [
            "Marko Jovanovic",
            7,
            6,
            554675,
            5,
            1
          ],
          [
            "Micah Williamson",
            14,
            6,
            425820,
            3,
            1
          ],
          [
            "Mark Leedy",
            38,
            20,
            409021,
            10,
            3
          ],
          [
            "Ron Saxe",
            10,
            4,
            194087,
            9,
            1
          ],
          [
            "Jason Crooke",
            2,
            2,
            168762.5,
            1,
            1
          ],
          [
            "Cody Roberts",
            1,
            1,
            87972,
            1,
            1
          ],
          [
            "Josh Kennedy",
            58,
            2,
            81972,
            1,
            2
          ],
          [
            "Aaron Ellis",
            15,
            6,
            67959,
            7,
            2
          ],
          [
            "Matthew Cooke",
            2,
            2,
            47687.35,
            1,
            1
          ],
          [
            "Lisa Gibson",
            10,
            8,
            44837,
            3,
            4
          ],
          [
            "Todd Sandler",
            8,
            2,
            0,
            0,
            1
          ]
        ]
      },
      {
        "id": "backlogByBranch",
        "title": "Backlog (not started) by branch",
        "headers": [
          "Branch",
          "Jobs",
          "Value",
          "Oldest (d)"
        ],
        "rows": [
          [
            "Detroit Metro",
            13,
            3643896,
            525
          ],
          [
            "Columbus",
            11,
            697232.35,
            224
          ],
          [
            "Raleigh",
            11,
            2473044.44,
            34
          ],
          [
            "Cincinnati",
            9,
            490041,
            165
          ],
          [
            "Cleveland",
            6,
            1175569.98,
            83
          ],
          [
            "Nashville",
            6,
            739420.98,
            13
          ],
          [
            "DC Metro",
            5,
            664509,
            788
          ],
          [
            "Dayton",
            4,
            131096,
            129
          ],
          [
            "Knoxville",
            3,
            99371,
            131
          ],
          [
            "Richmond",
            2,
            185178.5,
            116
          ],
          [
            "Indianapolis",
            2,
            182159,
            18
          ]
        ]
      },
      {
        "id": "oldest15NotStarted",
        "title": "Oldest 15 not-started jobs",
        "headers": [
          "Job #",
          "Account",
          "Branch",
          "Trade",
          "Sub-Status",
          "Salesperson",
          "Days",
          "Contract"
        ],
        "rows": [
          [
            "Job-089560",
            "Scott Management INC",
            "DC Metro",
            "Gutters",
            "Pending Permit",
            "Marko Jovanovic",
            788,
            69162
          ],
          [
            "Job-093347",
            "Comsource Management, Inc.",
            "DC Metro",
            "Roofing",
            "Spring Hold",
            "Marko Jovanovic",
            613,
            205493
          ],
          [
            "Job-098561",
            "Compass Management Professionals",
            "Detroit Metro",
            "Gutters",
            "Spring Hold",
            "Shawn Dunnigan - INACTIVE",
            525,
            866666
          ],
          [
            "Job-098563",
            "Compass Management Professionals",
            "Detroit Metro",
            "Roofing",
            "Spring Hold",
            "Shawn Dunnigan - INACTIVE",
            525,
            866667
          ],
          [
            "Job-111825",
            "Capital Property Solutions",
            "Columbus",
            "Siding",
            "Pending Material",
            "Ron Saxe",
            224,
            74242
          ],
          [
            "Job-115219",
            "Towne Properties - East Cincinnati District Office",
            "Cincinnati",
            "Gutters",
            "Pending HOA",
            "Mark Leedy",
            165,
            98128
          ],
          [
            "Job-117156",
            "Associa On Call Tennessee Knoxville",
            "Knoxville",
            "Roofing",
            "Pending Deposit",
            "Aaron Ellis",
            131,
            67959
          ],
          [
            "Job-117331",
            "Towne Properties - Dayton",
            "Dayton",
            "Gutters",
            "",
            "Mark Leedy",
            129,
            43988
          ],
          [
            "Job-117333",
            "Towne Properties - Dayton",
            "Dayton",
            "Gutters",
            "Homeowner Request",
            "Mark Leedy",
            129,
            40460
          ],
          [
            "Job-118193",
            "United Property Associates",
            "Richmond",
            "Roofing",
            "Pending Deposit",
            "Jason Crooke",
            116,
            168762.5
          ],
          [
            "Job-118820",
            "D. Bloomington, LLC",
            "Cincinnati",
            "Roofing",
            "Pending Deposit",
            "Lisa Gibson",
            109,
            18327
          ],
          [
            "Job-114967",
            "Piper Reality & Management",
            "Detroit Metro",
            "Other",
            "Pending Deposit",
            "Courtney Lyon",
            108,
            19233
          ],
          [
            "Job-120315",
            "Cedar Management Group",
            "Cleveland",
            "Siding",
            "Pending Permit",
            "Nicholas Andrukat",
            83,
            613293.42
          ],
          [
            "Job-121065",
            "Comsource Management, Inc.",
            "DC Metro",
            "Roofing",
            "Pending Permit",
            "Marko Jovanovic",
            69,
            118600
          ],
          [
            "Job-114244",
            "Village of Gambier",
            "Columbus",
            "Roofing",
            "Pending HOA",
            "Matthew Cooke",
            68,
            47687.35
          ]
        ]
      }
    ],
    "computedExtras": {
      "permitsByBranch": [
        {
          "branch": "Raleigh",
          "permits": 7
        },
        {
          "branch": "Columbus",
          "permits": 6
        },
        {
          "branch": "Indianapolis",
          "permits": 4
        },
        {
          "branch": "DC Metro",
          "permits": 3
        },
        {
          "branch": "Cleveland",
          "permits": 2
        },
        {
          "branch": "Nashville",
          "permits": 1
        },
        {
          "branch": "Cincinnati",
          "permits": 1
        },
        {
          "branch": "Knoxville",
          "permits": 1
        }
      ]
    },
    "actionPlan": {
      "strategicGoal": "Convert $2.80M of trapped partial-job revenue into billable revenue, reduce $5.76M of at-risk contract value, and clear the not-started backlog without adding headcount.",
      "immediate": [
        "Roofing sweep: 20 open WOs across 3 partial jobs blocking $2.76M. Highest single-trade leverage in the book.",
        "Raleigh permit sweep: 7 pending-permit WOs concentrated at one branch. AHJ-relations problem, not a company-wide one.",
        "Close out the 1 zombie jobs (all WOs Completed, parent still In Progress). Pure paperwork."
      ],
      "structural": [
        "Stand up a partial-job dispatch SLA: any job that crosses 14 days with at least one Completed WO and at least one open WO triggers a daily stand-up review.",
        "Add a Permit Aging escalation path: any pending-permit WO over 14 days routes to the branch GM with a daily AHJ touchpoint requirement.",
        "Trade-specific dispatch surge for the dominant trailing trade (currently Roofing): evaluate whether sub-fleet expansion or schedule re-balance moves the number faster than headcount.",
        "Pending Sales disposition cadence: weekly meeting with the top stuck reps to triage. Most are dispositions, not deals to lose.",
        "Not-Started intake review: 72 jobs ($10.48M) sit waiting. Audit the dispatch trigger so jobs do not languish post-signature."
      ],
      "cadence": [
        "Weekly Monday Action Plan refresh: re-baseline the Immediate list every 7 days.",
        "Daily branch standup includes the Permit Aging report and any RAS WO over 30 days.",
        "Bi-weekly partial-job review: walk the trailing-trades table with the production scheduler.",
        "Monthly Salesperson View read: surface the top stuck reps to sales leadership for joint disposition.",
        "Quarterly Trade Analysis read: validate that Roofing-to-Gutters cadence still matches install volume."
      ],
      "bottomLine": "The book is healthy in volume terms. The drag is in the middle of the funnel: partial jobs trap $2.80M, holds are concentrated in permits, and the not-started cohort needs an intake audit. The fix list is operational, not strategic. The top three workstreams (RTS dispatch, RAS re-dispatch, permit sweep) move the number without adding headcount."
    }
  },
  "INSTALLS_YTD": {
    "_source": "calculator/installs-ytd.js v1.0-rules-encoded",
    "title": "Residential Installs YTD",
    "subtitle": "Invoiced Jobs - Jan 08, 2026 - Nov 25, 2026 - De-Duplicated at Job Level - 424 Jobs - 11 Markets - 14 PMs",
    "generated": "2026-11-30",
    "headerMeta": {
      "trueRevenue": 53031796.8,
      "uniqueJobs": 424,
      "markets": 11,
      "pms": 14,
      "medianComplete": 56.5,
      "avgStart": 62.2,
      "multiTradeJobs": 47,
      "singleTradeJobs": 377,
      "multiTradePct": 11.1,
      "lastBuild": "2026-11-30T14:16:38.852Z"
    },
    "tabs": [
      {
        "id": "index",
        "label": "Overview"
      },
      {
        "id": "kpis",
        "label": "KPIs"
      },
      {
        "id": "trends",
        "label": "Monthly Trends"
      },
      {
        "id": "multi-trade",
        "label": "Multi-Trade"
      },
      {
        "id": "markets",
        "label": "Markets"
      },
      {
        "id": "pms",
        "label": "Project Managers"
      },
      {
        "id": "work-types",
        "label": "Work Types"
      },
      {
        "id": "creators",
        "label": "Created By"
      },
      {
        "id": "findings",
        "label": "Key Findings"
      }
    ],
    "kpis": [
      {
        "label": "True Revenue",
        "value": "$53.03M",
        "sub": "424 unique jobs invoiced"
      },
      {
        "label": "Avg Contract Value",
        "value": "$125,075",
        "sub": "Per job (deduped)"
      },
      {
        "label": "Median Days to Complete",
        "value": "56.5d",
        "sub": "Job-level median"
      },
      {
        "label": "Avg Days to Start",
        "value": "62.2d",
        "sub": "Sale to crew on-site"
      },
      {
        "label": "Multi-Trade Jobs",
        "value": "47",
        "sub": "11.1% of book"
      },
      {
        "label": "Single-Trade Jobs",
        "value": "377",
        "sub": "88.9% of book"
      }
    ],
    "kpisMultiTrade": [
      {
        "label": "Multi-Trade Avg Contract",
        "value": "$276,383",
        "sub": "+160.2% vs single-trade"
      },
      {
        "label": "Single-Trade Avg Contract",
        "value": "$106,212",
        "sub": "Baseline ticket"
      },
      {
        "label": "Completion Time Gap",
        "value": "+19.0d",
        "sub": "MT 72.4d vs ST 53.4d"
      }
    ],
    "monthly": [
      {
        "m": "2026-01",
        "label": "January",
        "key": "2026-01",
        "rev": 959133.87,
        "jobs": 14,
        "med": 71.1,
        "start": 51.7
      },
      {
        "m": "2026-02",
        "label": "February",
        "key": "2026-02",
        "rev": 321676.41,
        "jobs": 11,
        "med": 49.7,
        "start": 89.5
      },
      {
        "m": "2026-03",
        "label": "March",
        "key": "2026-03",
        "rev": 4022615.43,
        "jobs": 35,
        "med": 60.3,
        "start": 72.8
      },
      {
        "m": "2026-04",
        "label": "April",
        "key": "2026-04",
        "rev": 3745588.93,
        "jobs": 36,
        "med": 45.9,
        "start": 65.1
      },
      {
        "m": "2026-05",
        "label": "May",
        "key": "2026-05",
        "rev": 8648464.86,
        "jobs": 39,
        "med": 41.4,
        "start": 74.2
      },
      {
        "m": "2026-06",
        "label": "June",
        "key": "2026-06",
        "rev": 4478837.21,
        "jobs": 37,
        "med": 54,
        "start": 58
      },
      {
        "m": "2026-07",
        "label": "July",
        "key": "2026-07",
        "rev": 5315445.06,
        "jobs": 65,
        "med": 49.4,
        "start": 62.8
      },
      {
        "m": "2026-08",
        "label": "August",
        "key": "2026-08",
        "rev": 4489988.77,
        "jobs": 51,
        "med": 64.6,
        "start": 58.3
      },
      {
        "m": "2026-09",
        "label": "September",
        "key": "2026-09",
        "rev": 5206505.16,
        "jobs": 41,
        "med": 64.6,
        "start": 66.3
      },
      {
        "m": "2026-10",
        "label": "October",
        "key": "2026-10",
        "rev": 9337971.42,
        "jobs": 48,
        "med": 57.6,
        "start": 61.4
      },
      {
        "m": "2026-11",
        "label": "November",
        "key": "2026-11",
        "rev": 6505569.68,
        "jobs": 47,
        "med": 50.5,
        "start": 49.2
      }
    ],
    "charts": [
      {
        "id": "ch_monthly",
        "labels": [
          "2026-01",
          "2026-02",
          "2026-03",
          "2026-04",
          "2026-05",
          "2026-06",
          "2026-07",
          "2026-08",
          "2026-09",
          "2026-10",
          "2026-11"
        ],
        "datasets": [
          {
            "label": "Revenue",
            "data": [
              959133.87,
              321676.41,
              4022615.43,
              3745588.93,
              8648464.86,
              4478837.21,
              5315445.06,
              4489988.77,
              5206505.16,
              9337971.42,
              6505569.68
            ]
          },
          {
            "label": "Jobs",
            "data": [
              14,
              11,
              35,
              36,
              39,
              37,
              65,
              51,
              41,
              48,
              47
            ]
          }
        ]
      },
      {
        "id": "ch_efficiency",
        "labels": [
          "2026-01",
          "2026-02",
          "2026-03",
          "2026-04",
          "2026-05",
          "2026-06",
          "2026-07",
          "2026-08",
          "2026-09",
          "2026-10",
          "2026-11"
        ],
        "datasets": [
          {
            "label": "Median Days to Complete",
            "data": [
              71.1,
              49.7,
              60.3,
              45.9,
              41.4,
              54,
              49.4,
              64.6,
              64.6,
              57.6,
              50.5
            ]
          },
          {
            "label": "Avg Days to Start",
            "data": [
              51.7,
              89.5,
              72.8,
              65.1,
              74.2,
              58,
              62.8,
              58.3,
              66.3,
              61.4,
              49.2
            ]
          }
        ]
      },
      {
        "id": "ch_jobmix",
        "labels": [
          "Job Mix"
        ],
        "datasets": [
          {
            "label": "Multi-Trade",
            "data": [
              47
            ]
          },
          {
            "label": "Single-Trade",
            "data": [
              377
            ]
          }
        ]
      },
      {
        "id": "ch_combos",
        "labels": [
          "Gutters + Roofing",
          "Roofing + Siding",
          "Gutters + Roofing + Siding",
          "Siding + Windows",
          "Gutters + Roofing + Siding + Windows",
          "Gutters + Other + Roofing + Siding",
          "Gutters + Roofing + Windows",
          "Gutters + Other + Roofing"
        ],
        "datasets": [
          {
            "label": "Jobs",
            "data": [
              37,
              3,
              1,
              1,
              1,
              1,
              1,
              1
            ]
          }
        ]
      },
      {
        "id": "ch_mt_by_market",
        "labels": [
          "Columbus",
          "Detroit Metro",
          "Raleigh",
          "Cleveland",
          "Cincinnati",
          "DC Metro",
          "Nashville",
          "Richmond",
          "Dayton",
          "Indianapolis",
          "Knoxville"
        ],
        "datasets": [
          {
            "label": "MT %",
            "data": [
              17.7,
              12.3,
              5.7,
              1.1,
              18.8,
              41.2,
              0,
              7.1,
              0,
              0,
              33.3
            ]
          }
        ]
      },
      {
        "id": "ch_mt_vs_st",
        "labels": [
          "Columbus",
          "Detroit Metro",
          "Raleigh",
          "Cleveland",
          "Cincinnati",
          "DC Metro",
          "Nashville",
          "Richmond",
          "Dayton",
          "Indianapolis",
          "Knoxville"
        ],
        "datasets": [
          {
            "label": "MT Median",
            "data": [
              71.4,
              104.4,
              63,
              73.6,
              70.4,
              68.4,
              0,
              106.6,
              0,
              0,
              60.5
            ]
          },
          {
            "label": "ST Median",
            "data": [
              55.4,
              60.9,
              53.4,
              41.3,
              72.7,
              39,
              46.1,
              52.4,
              82.5,
              53.6,
              24.9
            ]
          }
        ]
      },
      {
        "id": "ch_mk_rev",
        "labels": [
          "Columbus",
          "Detroit Metro",
          "Raleigh",
          "Cleveland",
          "Cincinnati",
          "DC Metro",
          "Nashville",
          "Richmond",
          "Dayton",
          "Indianapolis",
          "Knoxville"
        ],
        "datasets": [
          {
            "label": "Revenue",
            "data": [
              15568048.52,
              10688812.23,
              8970556.81,
              5555735.9,
              4897227.93,
              4506454.71,
              1237498.08,
              574120.01,
              544310,
              266810.42,
              222222.19
            ]
          }
        ]
      },
      {
        "id": "ch_mk_days",
        "labels": [
          "Columbus",
          "Detroit Metro",
          "Raleigh",
          "Cleveland",
          "Cincinnati",
          "DC Metro",
          "Nashville",
          "Richmond",
          "Dayton",
          "Indianapolis",
          "Knoxville"
        ],
        "datasets": [
          {
            "label": "Median Days",
            "data": [
              58.4,
              66.6,
              53.4,
              41.4,
              70.4,
              48.5,
              46.1,
              64.7,
              82.5,
              53.6,
              34.9
            ]
          }
        ]
      },
      {
        "id": "ch_pm_top",
        "labels": [
          "Brian Walker",
          "Ryan Wolf",
          "Bryan Paquin-INACTIVE",
          "James Foky",
          "Wayne Iles",
          "Jeremy Wolfe",
          "Erik Patla",
          "Shawn Marlow",
          "(Unassigned)",
          "Daniel Wallace",
          "Rob Vanderlinden",
          "Jordan Pyle",
          "Mike Scott",
          "Justin Milliron"
        ],
        "datasets": [
          {
            "label": "Fractional Revenue",
            "data": [
              13878948.69,
              8394110.44,
              6660730.16,
              5458867.36,
              3909122.27,
              2627711.06,
              2296576.93,
              1947770.36,
              1519554.79,
              1460521.94,
              1039635.35,
              789880,
              159523.07,
              62921.85
            ]
          }
        ]
      },
      {
        "id": "ch_pm_scatter",
        "labels": [
          "Brian Walker",
          "Ryan Wolf",
          "Bryan Paquin-INACTIVE",
          "James Foky",
          "Wayne Iles",
          "Jeremy Wolfe",
          "Erik Patla",
          "Shawn Marlow",
          "(Unassigned)",
          "Daniel Wallace",
          "Rob Vanderlinden",
          "Jordan Pyle",
          "Mike Scott",
          "Justin Milliron"
        ],
        "datasets": [
          {
            "label": "PMs",
            "data": [
              {
                "x": 56.7,
                "y": 13878948.69,
                "wos": 387,
                "name": "Brian Walker"
              },
              {
                "x": 68.6,
                "y": 8394110.44,
                "wos": 190,
                "name": "Ryan Wolf"
              },
              {
                "x": 60.7,
                "y": 6660730.16,
                "wos": 198,
                "name": "Bryan Paquin-INACTIVE"
              },
              {
                "x": 48.4,
                "y": 5458867.36,
                "wos": 170,
                "name": "James Foky"
              },
              {
                "x": 70.4,
                "y": 3909122.27,
                "wos": 144,
                "name": "Wayne Iles"
              },
              {
                "x": 60.3,
                "y": 2627711.06,
                "wos": 43,
                "name": "Jeremy Wolfe"
              },
              {
                "x": 48.5,
                "y": 2296576.93,
                "wos": 45,
                "name": "Erik Patla"
              },
              {
                "x": 65.4,
                "y": 1947770.36,
                "wos": 11,
                "name": "Shawn Marlow"
              },
              {
                "x": 42.5,
                "y": 1519554.79,
                "wos": 69,
                "name": "(Unassigned)"
              },
              {
                "x": 29.3,
                "y": 1460521.94,
                "wos": 69,
                "name": "Daniel Wallace"
              },
              {
                "x": 90.5,
                "y": 1039635.35,
                "wos": 9,
                "name": "Rob Vanderlinden"
              },
              {
                "x": 52.6,
                "y": 789880,
                "wos": 21,
                "name": "Jordan Pyle"
              },
              {
                "x": 71.6,
                "y": 159523.07,
                "wos": 6,
                "name": "Mike Scott"
              },
              {
                "x": 143.4,
                "y": 62921.85,
                "wos": 6,
                "name": "Justin Milliron"
              }
            ]
          }
        ]
      },
      {
        "id": "ch_wt_pie",
        "labels": [
          "Roofing",
          "Gutters",
          "Siding",
          "Window",
          "Windows",
          "Other"
        ],
        "datasets": [
          {
            "label": "Revenue",
            "data": [
              45801607.98,
              3592384.11,
              2682833.8,
              527233.99,
              245969.73,
              181767.19
            ]
          }
        ]
      },
      {
        "id": "ch_wt_days",
        "labels": [
          "Roofing",
          "Gutters",
          "Siding",
          "Window",
          "Windows",
          "Other"
        ],
        "datasets": [
          {
            "label": "Median Days",
            "data": [
              63.6,
              68.4,
              94.3,
              0,
              132.5,
              63.6
            ]
          }
        ]
      },
      {
        "id": "ch_cb_vol",
        "labels": [
          "Lisa Gibson",
          "RaShauna Watts-INACTIVE",
          "Jamie Sanders - INACTIVE",
          "Evan Hall",
          "Katelyn Stewart",
          "Allyson Lepage",
          "Micah Williamson",
          "Kristi Mitchell",
          "Lisa Stachura - INACTIVE"
        ],
        "datasets": [
          {
            "label": "Jobs",
            "data": [
              291,
              123,
              4,
              1,
              1,
              1,
              1,
              1,
              1
            ]
          }
        ]
      },
      {
        "id": "ch_cb_eff",
        "labels": [
          "Lisa Gibson",
          "RaShauna Watts-INACTIVE",
          "Jamie Sanders - INACTIVE",
          "Evan Hall",
          "Katelyn Stewart",
          "Allyson Lepage",
          "Micah Williamson",
          "Kristi Mitchell",
          "Lisa Stachura - INACTIVE"
        ],
        "datasets": [
          {
            "label": "Median Complete",
            "data": [
              58.8,
              49.4,
              351.4,
              147.5,
              17.4,
              8.1,
              49.4,
              46.4,
              71.6
            ]
          }
        ]
      },
      {
        "id": "ch_cb_mt",
        "labels": [
          "Lisa Gibson",
          "RaShauna Watts-INACTIVE",
          "Jamie Sanders - INACTIVE",
          "Evan Hall",
          "Katelyn Stewart",
          "Allyson Lepage",
          "Micah Williamson",
          "Kristi Mitchell",
          "Lisa Stachura - INACTIVE"
        ],
        "datasets": [
          {
            "label": "MT %",
            "data": [
              12,
              9.8,
              0,
              0,
              0,
              0,
              0,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "ch_cb_scatter",
        "labels": [
          "Lisa Gibson",
          "RaShauna Watts-INACTIVE",
          "Jamie Sanders - INACTIVE",
          "Evan Hall",
          "Katelyn Stewart",
          "Allyson Lepage",
          "Micah Williamson",
          "Kristi Mitchell",
          "Lisa Stachura - INACTIVE"
        ],
        "datasets": [
          {
            "label": "Creators",
            "data": [
              {
                "x": 58.8,
                "y": 146339.9,
                "jobs": 291,
                "name": "Lisa Gibson"
              },
              {
                "x": 49.4,
                "y": 79117.44,
                "jobs": 123,
                "name": "RaShauna Watts-INACTIVE"
              },
              {
                "x": 351.4,
                "y": 165903.25,
                "jobs": 4,
                "name": "Jamie Sanders - INACTIVE"
              },
              {
                "x": 147.5,
                "y": 34512,
                "jobs": 1,
                "name": "Evan Hall"
              },
              {
                "x": 17.4,
                "y": 7236,
                "jobs": 1,
                "name": "Katelyn Stewart"
              },
              {
                "x": 8.1,
                "y": 6000,
                "jobs": 1,
                "name": "Allyson Lepage"
              },
              {
                "x": 49.4,
                "y": 2250,
                "jobs": 1,
                "name": "Micah Williamson"
              },
              {
                "x": 46.4,
                "y": 1481,
                "jobs": 1,
                "name": "Kristi Mitchell"
              },
              {
                "x": 71.6,
                "y": 350,
                "jobs": 1,
                "name": "Lisa Stachura - INACTIVE"
              }
            ]
          }
        ]
      }
    ],
    "tables": [
      {
        "id": "tbl_markets",
        "title": "All markets",
        "headers": [
          "Market",
          "Jobs",
          "Revenue",
          "Avg Contract",
          "Median Complete",
          "Avg Start",
          "MT %",
          "MT Median",
          "ST Median"
        ],
        "rows": [
          [
            "Columbus",
            79,
            15568048.52,
            197063.91,
            58.4,
            51.8,
            17.7,
            71.4,
            55.4
          ],
          [
            "Detroit Metro",
            73,
            10688812.23,
            146422.09,
            66.6,
            74.7,
            12.3,
            104.4,
            60.9
          ],
          [
            "Raleigh",
            70,
            8970556.81,
            128150.81,
            53.4,
            60.1,
            5.7,
            63,
            53.4
          ],
          [
            "Cleveland",
            90,
            5555735.9,
            61730.4,
            41.4,
            57.2,
            1.1,
            73.6,
            41.3
          ],
          [
            "Cincinnati",
            48,
            4897227.93,
            102025.58,
            70.4,
            78.4,
            18.8,
            70.4,
            72.7
          ],
          [
            "DC Metro",
            17,
            4506454.71,
            265085.57,
            48.5,
            50.6,
            41.2,
            68.4,
            39
          ],
          [
            "Nashville",
            14,
            1237498.08,
            88392.72,
            46.1,
            48.9,
            0,
            0,
            46.1
          ],
          [
            "Richmond",
            14,
            574120.01,
            41008.57,
            64.7,
            64.8,
            7.1,
            106.6,
            52.4
          ],
          [
            "Dayton",
            9,
            544310,
            60478.89,
            82.5,
            83.3,
            0,
            0,
            82.5
          ],
          [
            "Indianapolis",
            4,
            266810.42,
            66702.61,
            53.6,
            72.6,
            0,
            0,
            53.6
          ],
          [
            "Knoxville",
            6,
            222222.19,
            37037.03,
            34.9,
            32.4,
            33.3,
            60.5,
            24.9
          ]
        ]
      },
      {
        "id": "tbl_pms",
        "title": "All PMs (5+ work orders)",
        "headers": [
          "PM",
          "WOs",
          "Jobs",
          "Fractional Revenue",
          "Rev / WO",
          "Median Complete",
          "Avg Start"
        ],
        "rows": [
          [
            "Brian Walker",
            387,
            67,
            13878948.69,
            35862.92,
            56.7,
            50.8
          ],
          [
            "Ryan Wolf",
            190,
            59,
            8394110.44,
            44179.53,
            68.6,
            74.5
          ],
          [
            "Bryan Paquin-INACTIVE",
            198,
            57,
            6660730.16,
            33640.05,
            60.7,
            64.6
          ],
          [
            "James Foky",
            170,
            76,
            5458867.36,
            32110.98,
            48.4,
            59.2
          ],
          [
            "Wayne Iles",
            144,
            54,
            3909122.27,
            27146.68,
            70.4,
            78.7
          ],
          [
            "Jeremy Wolfe",
            43,
            15,
            2627711.06,
            61109.56,
            60.3,
            59
          ],
          [
            "Erik Patla",
            45,
            15,
            2296576.93,
            51035.04,
            48.5,
            54
          ],
          [
            "Shawn Marlow",
            11,
            10,
            1947770.36,
            177070.03,
            65.4,
            62.3
          ],
          [
            "(Unassigned)",
            69,
            55,
            1519554.79,
            22022.53,
            42.5,
            50.3
          ],
          [
            "Daniel Wallace",
            69,
            10,
            1460521.94,
            21166.98,
            29.3,
            27.1
          ],
          [
            "Rob Vanderlinden",
            9,
            7,
            1039635.35,
            115515.04,
            90.5,
            86
          ],
          [
            "Jordan Pyle",
            21,
            5,
            789880,
            37613.33,
            52.6,
            49.4
          ],
          [
            "Mike Scott",
            6,
            5,
            159523.07,
            26587.18,
            71.6,
            28.1
          ],
          [
            "Justin Milliron",
            6,
            3,
            62921.85,
            10486.98,
            143.4,
            93.4
          ]
        ]
      },
      {
        "id": "tbl_worktypes",
        "title": "Work type detail",
        "headers": [
          "Service Object",
          "WOs",
          "Fractional Revenue",
          "Avg Contract / WO",
          "Median Complete"
        ],
        "rows": [
          [
            "Roofing",
            1269,
            45801607.98,
            36092.68,
            63.6
          ],
          [
            "Gutters",
            82,
            3592384.11,
            43809.56,
            68.4
          ],
          [
            "Siding",
            23,
            2682833.8,
            116644.95,
            94.3
          ],
          [
            "Window",
            1,
            527233.99,
            527233.99,
            0
          ],
          [
            "Windows",
            6,
            245969.73,
            40994.96,
            132.5
          ],
          [
            "Other",
            7,
            181767.19,
            25966.74,
            63.6
          ]
        ]
      },
      {
        "id": "tbl_creators",
        "title": "Creator detail",
        "headers": [
          "Creator",
          "Jobs",
          "Revenue",
          "Avg Contract",
          "Median Complete",
          "Avg Start",
          "MT %",
          "Rev / Job"
        ],
        "rows": [
          [
            "Lisa Gibson",
            291,
            42584910.14,
            146339.9,
            "58.8d",
            "63.8d",
            12,
            146339.9
          ],
          [
            "RaShauna Watts-INACTIVE",
            123,
            9731444.67,
            79117.44,
            "49.4d",
            "56.7d",
            9.8,
            79117.44
          ],
          [
            "Jamie Sanders - INACTIVE",
            4,
            663612.99,
            165903.25,
            "351.4d",
            "140.9d",
            0,
            165903.25
          ],
          [
            "Evan Hall",
            1,
            34512,
            34512,
            "147.5d",
            "142.4d",
            0,
            34512
          ],
          [
            "Katelyn Stewart",
            1,
            7236,
            7236,
            "17.4d",
            "13.3d",
            0,
            7236
          ],
          [
            "Allyson Lepage",
            1,
            6000,
            6000,
            "8.1d",
            "0d",
            0,
            6000
          ],
          [
            "Micah Williamson",
            1,
            2250,
            2250,
            "49.4d",
            "0d",
            0,
            2250
          ],
          [
            "Kristi Mitchell",
            1,
            1481,
            1481,
            "46.4d",
            "34.4d",
            0,
            1481
          ],
          [
            "Lisa Stachura - INACTIVE",
            1,
            350,
            350,
            "71.6d",
            "22.5d",
            0,
            350
          ]
        ]
      },
      {
        "id": "creatorMarketHeatmap",
        "title": "Creator x Market Volume Heatmap (Jobs)",
        "headers": [
          "Creator",
          "Cincinnati",
          "Cleveland",
          "Columbus",
          "DC Metro",
          "Dayton",
          "Detroit Metro",
          "Indianapolis",
          "Knoxville",
          "Nashville",
          "Raleigh",
          "Richmond",
          "Total"
        ],
        "rows": [
          [
            "Allyson Lepage",
            1,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            1
          ],
          [
            "Evan Hall",
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            1,
            0,
            1
          ],
          [
            "Jamie Sanders - INACTIVE",
            1,
            0,
            1,
            0,
            0,
            0,
            0,
            0,
            0,
            2,
            0,
            4
          ],
          [
            "Katelyn Stewart",
            0,
            0,
            0,
            1,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            1
          ],
          [
            "Kristi Mitchell",
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            1,
            0,
            1
          ],
          [
            "Lisa Gibson",
            40,
            68,
            52,
            8,
            8,
            53,
            2,
            1,
            9,
            40,
            10,
            291
          ],
          [
            "Lisa Stachura - INACTIVE",
            0,
            0,
            1,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            1
          ],
          [
            "Micah Williamson",
            0,
            0,
            0,
            0,
            0,
            1,
            0,
            0,
            0,
            0,
            0,
            1
          ],
          [
            "RaShauna Watts-INACTIVE",
            6,
            22,
            25,
            8,
            1,
            19,
            2,
            5,
            5,
            26,
            4,
            123
          ],
          [
            "Total",
            48,
            90,
            79,
            17,
            9,
            73,
            4,
            6,
            14,
            70,
            14,
            424
          ]
        ]
      }
    ],
    "commentary": {
      "areasOfConcern": [
        "Multi-trade penalty is severe in 2 markets: Detroit Metro MT 104.4d vs ST 60.9d, Cleveland MT 73.6d vs ST 41.3d.",
        "Days to Start averages 62.2 days company-wide and 78.4 days in Cincinnati (a sold job sits weeks before a crew touches it)."
      ],
      "watchList": [
        "RaShauna Watts-INACTIVE creates 123 jobs at $79,117 average contract and 9.8% multi-trade attach, well below the top creator."
      ],
      "positivesToBuildOn": [
        "October delivered $9.34M across 48 invoiced jobs at 57.6-day median complete, the highest revenue month and one of the fastest cycles of the year.",
        "Cleveland hits 41.4-day median complete and a $61,730 average contract on 90 jobs.",
        "Multi-trade jobs carry a $276,383 average contract versus $106,212 for single-trade, a 160% revenue lift per job."
      ]
    }
  }
};
