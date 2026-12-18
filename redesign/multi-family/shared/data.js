/* AUTO-GENERATED — do not edit. Generated 2026-12-18T14:47:07.092Z (multi-family) */
window.FZ = window.FZ || {};
window.FZ.data = {
  "_meta": {
    "builtAt": "2026-12-18T14:47:07.092Z",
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
        "elapsedMs": 174,
        "builtAt": "2026-12-18T14:47:07.092Z"
      },
      {
        "id": "revenue-forecast",
        "version": "V5-baseline-2026-05-04-shell-1.1",
        "elapsedMs": 92,
        "builtAt": "2026-12-18T14:47:07.092Z"
      },
      {
        "id": "backlog",
        "version": "1.0-rules-encoded",
        "elapsedMs": 6,
        "builtAt": "2026-12-18T14:47:07.092Z"
      },
      {
        "id": "installs-ytd",
        "version": "1.0-rules-encoded",
        "elapsedMs": 30,
        "builtAt": "2026-12-18T14:47:07.092Z"
      }
    ]
  },
  "SALES_OVERVIEW": {
    "_source": "calculator/sales-overview.js v1.0-rules-encoded",
    "title": "Residential Sales Overview",
    "subtitle": "YTD 2026",
    "lastSigned": "2026-12-17",
    "ytdDays": 351,
    "rowCount": 5802,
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
        "value": "$56.80M",
        "sub": "5,802 signed contracts across 12 markets"
      },
      {
        "label": "Sold",
        "value": "$56.80M",
        "sub": "5,802 deals | 100.0% of signed contracts"
      },
      {
        "label": "Production Review",
        "value": "$0",
        "sub": "0 deals | Ops Review, PM Review, Contracted"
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
        "value": "$9,790",
        "sub": "Median: $350 | Install avg: $112,839"
      },
      {
        "label": "Organization",
        "value": "43 Reps",
        "sub": "12 active markets"
      },
      {
        "label": "Annualized Sales Rate",
        "value": "~$59.07M",
        "sub": "Based on 351 days YTD"
      },
      {
        "label": "Install vs Repair",
        "value": "8.0% / 91.9%",
        "sub": "467 installs | 5,333 repairs"
      }
    ],
    "pipelineBuckets": [
      {
        "label": "Sold",
        "count": 5802,
        "amount": 56799665.92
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
        "installs": 32,
        "repairs": 680,
        "avgDeal": 3980,
        "repairPct": 95.5,
        "installAvg": 76532,
        "repairAvg": 566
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
        "installs": 75,
        "repairs": 465,
        "avgDeal": 7783,
        "repairPct": 86.1,
        "installAvg": 50594,
        "repairAvg": 878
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
        "count": 589,
        "amount": 8661432.39,
        "installs": 41,
        "repairs": 548,
        "avgDeal": 14705,
        "repairPct": 93,
        "installAvg": 200659,
        "repairAvg": 793
      },
      {
        "key": "2026-09",
        "label": "September",
        "count": 499,
        "amount": 4098938.68,
        "installs": 46,
        "repairs": 452,
        "avgDeal": 8214,
        "repairPct": 90.6,
        "installAvg": 79803,
        "repairAvg": 944
      },
      {
        "key": "2026-10",
        "label": "October",
        "count": 380,
        "amount": 6091318.7,
        "installs": 39,
        "repairs": 341,
        "avgDeal": 16030,
        "repairPct": 89.7,
        "installAvg": 147770,
        "repairAvg": 963
      },
      {
        "key": "2026-11",
        "label": "November",
        "count": 302,
        "amount": 2859015.82,
        "installs": 27,
        "repairs": 275,
        "avgDeal": 9467,
        "repairPct": 91.1,
        "installAvg": 98436,
        "repairAvg": 732
      },
      {
        "key": "2026-12",
        "label": "December",
        "count": 199,
        "amount": 255157.17,
        "installs": 6,
        "repairs": 193,
        "avgDeal": 1282,
        "repairPct": 97,
        "installAvg": 20509,
        "repairAvg": 684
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
        "2026-08": 4827301.29,
        "2026-09": 2423167.77,
        "2026-10": 3476418.7,
        "2026-11": 2650616.83,
        "2026-12": 255157.17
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
        "2026-11": 182606.99,
        "2026-12": 0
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
        "2026-11": 25792,
        "2026-12": 0
      }
    },
    "jobTypeTotals": [
      {
        "jobType": "Retail-No Financing",
        "count": 5774,
        "amount": 40751822.92,
        "avg": 7058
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
        "count": 174,
        "amount": 1635313.33
      },
      {
        "w": 34,
        "count": 153,
        "amount": 3120420.97
      },
      {
        "w": 35,
        "count": 140,
        "amount": 1736969.54
      },
      {
        "w": 36,
        "count": 100,
        "amount": 1516278.37
      },
      {
        "w": 37,
        "count": 100,
        "amount": 1217551.05
      },
      {
        "w": 38,
        "count": 143,
        "amount": 717739.16
      },
      {
        "w": 39,
        "count": 119,
        "amount": 575712.38
      },
      {
        "w": 40,
        "count": 99,
        "amount": 156521.6
      },
      {
        "w": 41,
        "count": 97,
        "amount": 460530.75
      },
      {
        "w": 42,
        "count": 93,
        "amount": 935695.73
      },
      {
        "w": 43,
        "count": 77,
        "amount": 3333278.56
      },
      {
        "w": 44,
        "count": 68,
        "amount": 1287576.78
      },
      {
        "w": 45,
        "count": 78,
        "amount": 743093.81
      },
      {
        "w": 46,
        "count": 83,
        "amount": 1448079.73
      },
      {
        "w": 47,
        "count": 62,
        "amount": 508409.41
      },
      {
        "w": 48,
        "count": 40,
        "amount": 135742.87
      },
      {
        "w": 49,
        "count": 130,
        "amount": 163205.97
      },
      {
        "w": 50,
        "count": 81,
        "amount": 76456.42
      },
      {
        "w": 51,
        "count": 27,
        "amount": 39184.78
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
          16938940.3,
          1728,
          9803,
          89,
          1639,
          94.8,
          0
        ],
        [
          "Detroit Metro",
          10756186.56,
          1061,
          10138,
          70,
          991,
          93.4,
          0
        ],
        [
          "Raleigh",
          10267286.44,
          1211,
          8478,
          72,
          1138,
          94,
          0
        ],
        [
          "Cleveland",
          6716121.12,
          441,
          15229,
          100,
          341,
          77.3,
          0
        ],
        [
          "Nashville",
          4270298.98,
          181,
          23593,
          20,
          161,
          89,
          0
        ],
        [
          "Cincinnati",
          3554249.22,
          714,
          4978,
          44,
          670,
          93.8,
          0
        ],
        [
          "DC Metro",
          1864563,
          222,
          8399,
          20,
          201,
          90.5,
          0
        ],
        [
          "Richmond",
          778765.25,
          60,
          12979,
          17,
          43,
          71.7,
          0
        ],
        [
          "Dayton",
          747206.55,
          122,
          6125,
          15,
          107,
          87.7,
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
          367305.5,
          16,
          22957,
          12,
          4,
          25,
          9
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
        "Richmond",
        "Dayton",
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
        "amount": 7053644,
        "count": 115,
        "avg": 61336,
        "medDays": 8,
        "jt": {
          "Retail-No Financing": 115
        },
        "installs": 41,
        "repairs": 74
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
        "amount": 3621848,
        "count": 49,
        "avg": 73915,
        "medDays": 5,
        "jt": {
          "Retail-No Financing": 47,
          "Insurance": 2
        },
        "installs": 39,
        "repairs": 10
      },
      {
        "name": "Josh Kennedy",
        "amount": 3411025,
        "count": 4,
        "avg": 852756,
        "medDays": 855,
        "jt": {
          "Insurance": 2,
          "Retail-No Financing": 2
        },
        "installs": 4,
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
        "amount": 2666694,
        "count": 28,
        "avg": 95239,
        "medDays": 109,
        "jt": {
          "Retail-No Financing": 28
        },
        "installs": 23,
        "repairs": 5
      },
      {
        "name": "Kristi Mitchell",
        "amount": 2238137,
        "count": 1055,
        "avg": 2121,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 1055
        },
        "installs": 8,
        "repairs": 1047
      },
      {
        "name": "Aaron Ellis",
        "amount": 1957863.48,
        "count": 32,
        "avg": 61183,
        "medDays": 22,
        "jt": {
          "Retail-No Financing": 32
        },
        "installs": 29,
        "repairs": 3
      },
      {
        "name": "Marko Jovanovic",
        "amount": 1821053,
        "count": 161,
        "avg": 11311,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 161
        },
        "installs": 20,
        "repairs": 140
      },
      {
        "name": "Allyson Lepage",
        "amount": 1268021.8,
        "count": 2013,
        "avg": 630,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 2013
        },
        "installs": 0,
        "repairs": 2013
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
        "amount": 750920.25,
        "count": 32,
        "avg": 23466,
        "medDays": 6,
        "jt": {
          "Retail-No Financing": 32
        },
        "installs": 17,
        "repairs": 15
      },
      {
        "name": "Katelyn Stewart",
        "amount": 380463.38,
        "count": 616,
        "avg": 618,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 616
        },
        "installs": 0,
        "repairs": 616
      },
      {
        "name": "Matthew Cooke",
        "amount": 256409.35,
        "count": 10,
        "avg": 25641,
        "medDays": 34,
        "jt": {
          "Retail-No Financing": 9,
          "Insurance": 1
        },
        "installs": 8,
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
        "amount": 112758.99,
        "count": 191,
        "avg": 590,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 191
        },
        "installs": 0,
        "repairs": 191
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
        "name": "Diane Derderian",
        "medDays": 0
      },
      {
        "name": "Brooklyn Parks",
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
        "repairs": 2013,
        "deals": 2013,
        "pct": 100
      },
      {
        "name": "Katelyn Stewart",
        "repairs": 616,
        "deals": 616,
        "pct": 100
      },
      {
        "name": "Morgan Valois",
        "repairs": 191,
        "deals": 191,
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
          "count": 5633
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
          "count": 5297
        },
        {
          "label": "Install",
          "median": 51,
          "mean": 124,
          "count": 354
        }
      ],
      "byMarket": [
        {
          "market": "Nashville",
          "median": 0,
          "mean": 12,
          "count": 179
        },
        {
          "market": "Richmond",
          "median": 0,
          "mean": 22,
          "count": 57
        },
        {
          "market": "Raleigh",
          "median": 0,
          "mean": 8,
          "count": 1206
        },
        {
          "market": "Cincinnati",
          "median": 0,
          "mean": 3,
          "count": 689
        },
        {
          "market": "Columbus",
          "median": 0,
          "mean": 10,
          "count": 1693
        },
        {
          "market": "Detroit Metro",
          "median": 0,
          "mean": 7,
          "count": 1036
        },
        {
          "market": "DC Metro",
          "median": 0,
          "mean": 10,
          "count": 218
        },
        {
          "market": "Cleveland",
          "median": 0,
          "mean": 12,
          "count": 397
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
          "mean": 4,
          "count": 118
        },
        {
          "market": "Knoxville",
          "median": 9,
          "mean": 48,
          "count": 15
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
      "avgWeeklyNeed": 10334641.4,
      "weeksRemaining": 5,
      "annualPlan": 51673207,
      "byJobType": [],
      "byTrade": [],
      "byMarket": [
        {
          "market": "Columbus",
          "total": 3082022.95,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 33.9
        },
        {
          "market": "Detroit Metro",
          "total": 1957077.2,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 20.8
        },
        {
          "market": "Raleigh",
          "total": 1868122.32,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 23.7
        },
        {
          "market": "Cleveland",
          "total": 1221991.4,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 8.6
        },
        {
          "market": "Nashville",
          "total": 776976.55,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 3.5
        },
        {
          "market": "Cincinnati",
          "total": 646692.03,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 14
        },
        {
          "market": "DC Metro",
          "total": 339255.34,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 4.4
        },
        {
          "market": "Richmond",
          "total": 141695.54,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 1.2
        },
        {
          "market": "Dayton",
          "total": 135953.47,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 2.4
        },
        {
          "market": "Indianapolis",
          "total": 97832.69,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0.8
        },
        {
          "market": "Knoxville",
          "total": 66830.86,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0.3
        },
        {
          "market": "NOVA",
          "total": 191.05,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0.1
        }
      ],
      "weekSchedule": [
        {
          "wk": "12/21/2026",
          "mo": "Dec",
          "target": 10334641.4
        },
        {
          "wk": "12/28/2026",
          "mo": "Dec",
          "target": 10334641.4
        }
      ],
      "recent4WkAvg": 103647.51
    },
    "budgetRecovery": {
      "fullYearBudget": 51673207,
      "sourceFile": "2026 Commercial Budget.xlsx",
      "totalToRecover": 0,
      "upliftPct": -142.4,
      "q1Budget": 4533497.2,
      "q1Actual": 5414371.34,
      "q1Shortfall": 880874.14,
      "aprilGap": 1583469.55,
      "aprilBudget": 3233126.48,
      "aprilFcst": 4816596.03,
      "adjWeeklySalesAvg": -447418.67,
      "origWeeklySalesAvg": 1055922.3,
      "salesDeltaPerWeek": -1503340.96,
      "weeksRemaining": 5,
      "adjWeeklyProdAvg": -447418.67,
      "origWeeklyProdAvg": 1055922.3,
      "prodDeltaPerWeek": -1503340.96,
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
          "deals": 589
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
          "deals": 380
        },
        {
          "mo": "Nov 2026",
          "monthIdx": 10,
          "origBudget": 5872277.99,
          "fcst": 5872277.99,
          "recovTarget": 6519199.68,
          "catchUp": 0,
          "status": "Actual",
          "liveActual": 6519199.68,
          "deals": 302
        },
        {
          "mo": "Dec 2026",
          "monthIdx": 11,
          "origBudget": 5279611.49,
          "fcst": 5279611.49,
          "recovTarget": 5279611.49,
          "catchUp": 0,
          "status": "Active",
          "liveActual": 2125680.65,
          "deals": 199
        }
      ],
      "adjSalesByMarket": [
        {
          "market": "Columbus",
          "recovTarget": 1971518.46,
          "original": 2419848.61,
          "delta": -448330.15
        },
        {
          "market": "Detroit Metro",
          "recovTarget": 1251909.51,
          "original": 1536598.08,
          "delta": -284688.57
        },
        {
          "market": "Raleigh",
          "recovTarget": 1195006.56,
          "original": 1466755.21,
          "delta": -271748.65
        },
        {
          "market": "Cleveland",
          "recovTarget": 781687.43,
          "original": 959445.87,
          "delta": -177758.44
        },
        {
          "market": "Nashville",
          "recovTarget": 497018.89,
          "original": 610042.71,
          "delta": -113023.82
        },
        {
          "market": "Cincinnati",
          "recovTarget": 413678.06,
          "original": 507749.89,
          "delta": -94071.83
        },
        {
          "market": "DC Metro",
          "recovTarget": 217015.96,
          "original": 266366.14,
          "delta": -49350.18
        },
        {
          "market": "Richmond",
          "recovTarget": 90640.27,
          "original": 111252.18,
          "delta": -20611.91
        },
        {
          "market": "Dayton",
          "recovTarget": 86967.16,
          "original": 106743.79,
          "delta": -19776.63
        },
        {
          "market": "Indianapolis",
          "recovTarget": 62581.94,
          "original": 76813.29,
          "delta": -14231.35
        },
        {
          "market": "Knoxville",
          "recovTarget": 42750.58,
          "original": 52472.21,
          "delta": -9721.63
        },
        {
          "market": "NOVA",
          "recovTarget": 122.21,
          "original": 150,
          "delta": -27.79
        }
      ],
      "adjProdByMarket": [
        {
          "market": "Columbus",
          "recovTarget": 1971518.46,
          "original": 2419848.61,
          "delta": -448330.15
        },
        {
          "market": "Detroit Metro",
          "recovTarget": 1251909.51,
          "original": 1536598.08,
          "delta": -284688.57
        },
        {
          "market": "Raleigh",
          "recovTarget": 1195006.56,
          "original": 1466755.21,
          "delta": -271748.65
        },
        {
          "market": "Cleveland",
          "recovTarget": 781687.43,
          "original": 959445.87,
          "delta": -177758.44
        },
        {
          "market": "Nashville",
          "recovTarget": 497018.89,
          "original": 610042.71,
          "delta": -113023.82
        },
        {
          "market": "Cincinnati",
          "recovTarget": 413678.06,
          "original": 507749.89,
          "delta": -94071.83
        },
        {
          "market": "DC Metro",
          "recovTarget": 217015.96,
          "original": 266366.14,
          "delta": -49350.18
        },
        {
          "market": "Richmond",
          "recovTarget": 90640.27,
          "original": 111252.18,
          "delta": -20611.91
        },
        {
          "market": "Dayton",
          "recovTarget": 86967.16,
          "original": 106743.79,
          "delta": -19776.63
        },
        {
          "market": "Indianapolis",
          "recovTarget": 62581.94,
          "original": 76813.29,
          "delta": -14231.35
        },
        {
          "market": "Knoxville",
          "recovTarget": 42750.58,
          "original": 52472.21,
          "delta": -9721.63
        },
        {
          "market": "NOVA",
          "recovTarget": 122.21,
          "original": 150,
          "delta": -27.79
        }
      ],
      "actualSource": "NetSuite AR · invoiced revenue",
      "netsuiteTotal": 56035980.98,
      "netsuiteInvoiceCount": 468,
      "netsuiteLatestDate": "2026-12-15"
    },
    "pathToPlan": null,
    "commentary": {
      "whatsWorking": [
        "Sales Trajectory: Monthly sales moved from January $3.82M to December $255K (-93%). Annualized run rate: $59.07M.",
        "Premium Deal Types: Insurance averages $639,347 per deal. Retail-Financing averages $28,996 (highest per-deal value). Retail-No Financing averages $7,058 (the volume engine).",
        "Sold Conversion: 5,802 of 5,802 signed contracts (100.0%) have made it to Sold status for $56.80M in confirmed sales."
      ],
      "whatNeedsAttention": [
        "Repair Rate Elevated: 91.9% of all deals are repairs (5,333 of 5,802). Repairs average ~$769, low value relative to installs at $112,839."
      ],
      "criticalRisks": [
        "Pipeline kickbacks company-wide: 0 kickbacks totaling $0."
      ],
      "strengthsToAmplify": [
        "Retail Velocity: 0d median close on 5,633 retail deals.",
        "Insurance Density: $639,347 avg on 25 deals = $15.98M; +20% lift = ~$3.20M.",
        "Financing Lifts Ticket: Retail-Financing averages $28,996, highest per-deal value."
      ],
      "fixList": [
        "Financing Push, 2 financing deals YTD (0.0%) at $28,996 avg. Target 15% mix."
      ],
      "actionPlan": {
        "thisWeek": [],
        "thisMonth": [
          "Supplement Escalation SOP, 7/14/30 day cadence with carrier escalation.",
          "Completed-to-Billing SLA, 100% invoiced within 21 days.",
          "Repair Triage Pilot in markets where repair rate exceeds 25%.",
          "Financing Training, peer training led by top financing reps. Target 15% mix."
        ],
        "thisQuarter": [
          "Add Kickback Reason field to accounting workflow.",
          "Repair Business Decision, 5,333 repairs YTD at ~$769 avg.",
          "Ops Capacity Planning, December hit 199 deals; summer typically exceeds spring."
        ]
      }
    }
  },
  "REVENUE_FORECAST": {
    "_source": "calculator/revenue-forecast-mf.js MF-v1.1-2026-05-04",
    "title": "Multi-Family Revenue Forecast",
    "subtitle": "MF-v1 · Job-by-job event model · Data through 2026-12-18",
    "runDate": "2026-12-18",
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
        "value": "$56.04M",
        "sub": "12 months elapsed"
      },
      {
        "label": "YTD vs Plan",
        "value": "+$6.31M",
        "sub": "Plan YTD: $49.73M",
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
        "value": "$56.04M",
        "sub": "YTD actual + remaining-month plan"
      },
      {
        "label": "Annual Budget",
        "value": "$51.67M",
        "sub": "2026 MF target"
      },
      {
        "label": "Forecast vs Budget",
        "value": "+$4.36M",
        "sub": "ahead of plan",
        "trend": "positive"
      },
      {
        "label": "Current WIP",
        "value": "$2.08M",
        "sub": "12 jobs in flight today"
      },
      {
        "label": "Last Month Revenue",
        "value": "$6.52M",
        "sub": "November 2026"
      }
    ],
    "execSummary": {
      "budget": 51673207,
      "modelAnnualInvoiced": 56035980.980000004,
      "gap": 4362773.980000004,
      "narrative": "12 months of FY2026 MF activity reported, $56.04M invoiced YTD. Run-rate annualizes to $56.04M against the $51.67M plan, a surplus."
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
        "wipChange": -212938.05000000075,
        "netRevenue": 8131913.42,
        "startingCount": 43,
        "completingCount": 48,
        "plan": 7086194.828295313,
        "gap": 1045718.5917046871
      },
      "nov": {
        "invoiced": 6519199.68,
        "wipChange": -3270217.3,
        "netRevenue": 6519199.68,
        "startingCount": 46,
        "completingCount": 47,
        "plan": 5651293.539092463,
        "gap": 867906.1409075363
      },
      "dec": {
        "invoiced": 2125680.65,
        "wipChange": -209204.84000000032,
        "netRevenue": 2125680.65,
        "startingCount": 19,
        "completingCount": 29,
        "plan": 5080930.151171241,
        "gap": -2955249.501171241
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
      "combinedGP": 30305611.289999995,
      "combinedGP_pct": 33.5574642076206,
      "combinedRevenue": 90309598.78999995,
      "y2025_GP_pct": 33.00852462558323,
      "y2025_revenue": 50747188.34000004,
      "y2025_jobs": 328,
      "y2026_GP_pct": 34.26159573146028,
      "y2026_revenue": 39562410.45000002,
      "y2026_jobs": 332,
      "materialCost": 31054243.810000017,
      "laborCost": 28135736.760000005,
      "otherCost": 740064.1099999998,
      "commissions": 237531.46999999965,
      "materialPctContract": 34.38642649959229,
      "laborPctContract": 31.15475778540996,
      "otherPctContract": 0.819474474381064,
      "commissionPctContract": 0.2630190734789331,
      "sourceFile": "GregProfitabilityMFResults-2026-12-18.csv",
      "jobsParsed": 660
    },
    "profitabilityByJobType": [
      {
        "key": "Retail",
        "jobs": 316,
        "revenue": 28102799.02,
        "expenses": 19900458.200000007,
        "gross_profit": 8202340.819999996,
        "material": 10407784.299999993,
        "labor": 9286668.17,
        "other": 187633.44999999998,
        "commission": 28227.78,
        "contract": 27979091.56,
        "gp_pct": 29.186917695147063
      },
      {
        "key": "Insurance",
        "jobs": 16,
        "revenue": 11459611.429999998,
        "expenses": 6107239.12,
        "gross_profit": 5352372.3100000005,
        "material": 3165505.68,
        "labor": 2825490.3699999996,
        "other": 71360.56000000001,
        "commission": 0,
        "contract": 11465523.549999999,
        "gp_pct": 46.7064031157992
      }
    ],
    "profitabilityByMarket": [
      {
        "key": "Columbus",
        "jobs": 69,
        "revenue": 13354440.690000001,
        "expenses": 7905156.409999998,
        "gross_profit": 5449284.280000001,
        "material": 4044493.5900000017,
        "labor": 3682051.9000000004,
        "other": 127742.61,
        "commission": 0,
        "contract": 13280814.910000002,
        "gp_pct": 40.80503561695777
      },
      {
        "key": "Detroit Metro",
        "jobs": 48,
        "revenue": 7388046.9,
        "expenses": 5231928.209999999,
        "gross_profit": 2156118.6900000004,
        "material": 2622777.4400000004,
        "labor": 2537697.7199999997,
        "other": 66344.68,
        "commission": 558.73,
        "contract": 7353889.71,
        "gp_pct": 29.183879301036924
      },
      {
        "key": "Raleigh",
        "jobs": 55,
        "revenue": 7058571.600000001,
        "expenses": 5020801.800000002,
        "gross_profit": 2037769.8000000007,
        "material": 2911084.4300000006,
        "labor": 2101246.05,
        "other": 1027,
        "commission": 9846.849999999999,
        "contract": 7059160.23,
        "gp_pct": 28.869435850165498
      },
      {
        "key": "Cleveland",
        "jobs": 79,
        "revenue": 5319181.090000001,
        "expenses": 3351014.629999999,
        "gross_profit": 1968166.4600000002,
        "material": 1783645.2,
        "labor": 1522541.8400000003,
        "other": 39512.44,
        "commission": 76.17,
        "contract": 5313878.49,
        "gp_pct": 37.00130577806667
      },
      {
        "key": "Cincinnati",
        "jobs": 26,
        "revenue": 2740493.6200000006,
        "expenses": 1938945.19,
        "gross_profit": 801548.4300000004,
        "material": 986016.6599999999,
        "labor": 946677.1999999998,
        "other": 10597.28,
        "commission": 5647.89,
        "contract": 2734168.6200000006,
        "gp_pct": 29.248323154279056
      },
      {
        "key": "DC Metro",
        "jobs": 13,
        "revenue": 1129234.41,
        "expenses": 727204.29,
        "gross_profit": 402030.12,
        "material": 351429.62,
        "labor": 371692.42999999993,
        "other": 0,
        "commission": 6210.52,
        "contract": 1128170.71,
        "gp_pct": 35.602007558377544
      },
      {
        "key": "Nashville-Music City",
        "jobs": 8,
        "revenue": 872644.97,
        "expenses": 558652.82,
        "gross_profit": 313992.1500000001,
        "material": 205546.75000000003,
        "labor": 346691.26,
        "other": 6235.589999999999,
        "commission": 4481.38,
        "contract": 868525.27,
        "gp_pct": 35.9816604454845
      },
      {
        "key": "Dayton",
        "jobs": 11,
        "revenue": 590248,
        "expenses": 429786.6700000001,
        "gross_profit": 160461.33,
        "material": 188649.51,
        "labor": 236514.71,
        "other": 2627.17,
        "commission": 0,
        "contract": 585633,
        "gp_pct": 27.185408506254994
      },
      {
        "key": "Richmond",
        "jobs": 14,
        "revenue": 581045.01,
        "expenses": 417167.37,
        "gross_profit": 163877.63999999998,
        "material": 238698.87000000002,
        "labor": 185638.92,
        "other": 4907.24,
        "commission": 0,
        "contract": 574120.01,
        "gp_pct": 28.20394929473708
      },
      {
        "key": "Indianapolis",
        "jobs": 5,
        "revenue": 403627.66,
        "expenses": 306828.5,
        "gross_profit": 96799.16,
        "material": 187128.53999999998,
        "labor": 115012.49,
        "other": 0,
        "commission": 1406.24,
        "contract": 403277.66,
        "gp_pct": 23.982291005527227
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
        "jobs": 308,
        "revenue": 42982976.10000004,
        "expenses": 29676189.81,
        "gross_profit": 13306786.290000014,
        "material": 15289760.21,
        "labor": 14007581.28,
        "other": 397555.9699999999,
        "commission": 166695.4699999997,
        "contract": 43076807.74000005,
        "gp_pct": 30.958271151447796
      },
      {
        "key": "Insurance",
        "jobs": 19,
        "revenue": 7705703.04,
        "expenses": 4276091.110000001,
        "gross_profit": 3429611.93,
        "material": 2165863.9600000004,
        "labor": 1996426.94,
        "other": 83514.12999999999,
        "commission": 42608.22,
        "contract": 7630699.04,
        "gp_pct": 44.50745003015325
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
        "expenses": 9098918.499999998,
        "gross_profit": 3721040.7099999986,
        "material": 4598290.370000003,
        "labor": 4341634.9799999995,
        "other": 164082.63000000003,
        "commission": 22258.990000000005,
        "contract": 12806113.449999992,
        "gp_pct": 29.025370900536597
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
        "jobs": 38,
        "revenue": 7230009.579999998,
        "expenses": 4975793.98,
        "gross_profit": 2254215.6000000006,
        "material": 2628710.0499999993,
        "labor": 2154309.3299999996,
        "other": 149347.32000000004,
        "commission": 593.74,
        "contract": 7280819.579999998,
        "gp_pct": 31.178597691429356
      },
      {
        "key": "DC Metro",
        "jobs": 21,
        "revenue": 6184714.2700000005,
        "expenses": 4030700.870000001,
        "gross_profit": 2154013.399999999,
        "material": 1920116.82,
        "labor": 2139482.59,
        "other": 6695.08,
        "commission": 46048.740000000005,
        "contract": 6190094.03,
        "gp_pct": 34.828018012867695
      },
      {
        "key": "Cleveland",
        "jobs": 40,
        "revenue": 5297658.279999999,
        "expenses": 3034266.5299999993,
        "gross_profit": 2263391.750000001,
        "material": 1507336.4800000004,
        "labor": 1473873.75,
        "other": 52696.37999999999,
        "commission": 37850.049999999996,
        "contract": 5285928.46,
        "gp_pct": 42.72438179987708
      },
      {
        "key": "Cincinnati",
        "jobs": 49,
        "revenue": 4006680.9899999998,
        "expenses": 2634742.4199999995,
        "gross_profit": 1371938.5699999996,
        "material": 1287708.9900000007,
        "labor": 1334808.1099999996,
        "other": 12257.320000000002,
        "commission": 25566.290000000005,
        "contract": 4106806.32,
        "gp_pct": 34.241272849626085
      },
      {
        "key": "Nashville-Music City",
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
        "jobs": 6,
        "revenue": 296501.52,
        "expenses": 248813.61000000002,
        "gross_profit": 47687.91,
        "material": 149428.56000000003,
        "labor": 95010.02,
        "other": 4550.43,
        "commission": 0,
        "contract": 296306.46,
        "gp_pct": 16.083529689830932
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
        "jobs": 7,
        "revenue": 171389.4,
        "expenses": 114857.00000000001,
        "gross_profit": 56532.40000000001,
        "material": 58366.280000000006,
        "labor": 56496,
        "other": 0,
        "commission": 342.78,
        "contract": 171920.4,
        "gp_pct": 32.98477035335908
      }
    ],
    "pipelineSnapshot": {
      "stages": [
        {
          "stage": "In WIP today",
          "jobs": 12,
          "value": 2079099.92
        }
      ],
      "totalJobs": 12,
      "totalValue": 2079099.92
    },
    "commentary": {
      "actionableRecommendations": [
        "Tracking ahead of plan by $4.36M."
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
            "$7.92M",
            "$5.38M",
            48,
            43
          ],
          [
            "November",
            "$6.52M",
            "$5.65M",
            "$868K",
            "$3.25M",
            "$2.13M",
            47,
            46
          ],
          [
            "December",
            "$2.13M",
            "$5.08M",
            "$-2.96M",
            "$1.92M",
            "$2.08M",
            29,
            19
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
            "$6.52M",
            "—",
            "—"
          ],
          [
            "December",
            "—",
            "$2.13M",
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
            "$15.64M",
            "$843K",
            87
          ],
          [
            "Detroit",
            "$12.52M",
            "$0",
            80
          ],
          [
            "Raleigh",
            "$9.06M",
            "$690K",
            82
          ],
          [
            "Cleveland",
            "$6.07M",
            "$3K",
            100
          ],
          [
            "Cincinnati",
            "$5.03M",
            "$187K",
            54
          ],
          [
            "DC Metro",
            "$4.51M",
            "$161K",
            21
          ],
          [
            "Nashville-Music City",
            "$1.35M",
            "$0",
            15
          ],
          [
            "Richmond",
            "$581K",
            "$13K",
            15
          ],
          [
            "Dayton",
            "$590K",
            "$0",
            11
          ],
          [
            "Indianapolis",
            "$456K",
            "$0",
            6
          ],
          [
            "Knoxville",
            "$225K",
            "$0",
            8
          ],
          [
            "Nashville",
            "$0",
            "$182K",
            1
          ],
          [
            "Detroit Metro",
            "$0",
            "$0",
            0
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
            "$42.51M",
            428
          ],
          [
            "Insurance",
            "$11.61M",
            18
          ],
          [
            "LowMar",
            "$65K",
            2
          ],
          [
            "Retail-Financing",
            "$59K",
            2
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
            "Job-117751",
            "Professional Properties Management",
            "Raleigh",
            "$685K",
            "2026-12-01"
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
            "Job-123786",
            "Ghertner & Company",
            "Nashville",
            "$182K",
            "2026-12-14"
          ],
          [
            "Job-123482",
            "Oakwood Management Company",
            "Columbus",
            "$173K",
            "2026-12-03"
          ],
          [
            "Job-110180",
            "WPM Real Estate Management",
            "DC Metro",
            "$161K",
            "2026-10-12"
          ],
          [
            "Job-115219",
            "Towne Properties - East Cincinnati District Office",
            "Cincinnati",
            "$98K",
            "2026-12-02"
          ],
          [
            "Job-122190",
            "Towne Properties - Cincinnati West District Office",
            "Cincinnati",
            "$65K",
            "2026-11-10"
          ],
          [
            "Job-120331",
            "Towne Properties - East Cincinnati District Office",
            "Cincinnati",
            "$23K",
            "2026-11-10"
          ],
          [
            "Job-125177",
            "Sussex Square Services INC",
            "Richmond",
            "$13K",
            "2026-12-18"
          ],
          [
            "Job-120484",
            "Towne Properties - Raleigh District",
            "Raleigh",
            "$5K",
            "2026-12-18"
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
                  6519199.68,
                  2125680.65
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
                  5382157,
                  2133869.6999999997,
                  2079099.92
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
                  7918975.369999999,
                  3248982.38,
                  1916475.8099999996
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
                  6519199.68,
                  2125680.65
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
      6519199.68,
      2125680.65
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
      6519199.68,
      2125680.65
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
      5382157,
      2133869.6999999997,
      2079099.92
    ],
    "tabs": []
  },
  "BACKLOG": {
    "_source": "calculator/backlog.js v1.0-rules-encoded",
    "title": "Job Backlog & Production",
    "subtitle": "Live job-level backlog",
    "headerMeta": {
      "totalJobs": 71,
      "totalWOs": 228,
      "portfolioValue": 13574071.08,
      "avgDaysInStatus": 69,
      "lastBuild": "2026-12-18T14:47:07.062Z"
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
        "value": "71",
        "sub": "228 work orders",
        "tone": "info"
      },
      {
        "label": "In Progress",
        "value": "12",
        "sub": "16.9% of book",
        "tone": "info"
      },
      {
        "label": "Not Started",
        "value": "59",
        "sub": "83.1% of book",
        "tone": "info"
      },
      {
        "label": "Partially Complete",
        "value": "2",
        "sub": "16.7% of In Progress",
        "tone": "crit"
      },
      {
        "label": "Avg Days in Status",
        "value": "69",
        "sub": "Job-level average",
        "tone": "warn"
      },
      {
        "label": "Total Portfolio Value",
        "value": "$13.57M",
        "sub": "Sum of signed contracts in book",
        "tone": "good"
      }
    ],
    "kpisRiskOpportunity": [
      {
        "label": "Revenue at Risk",
        "value": "$11.09M",
        "sub": "Jobs with WOs >30 days in status",
        "tone": "crit"
      },
      {
        "label": "Immediate Throughput Opportunity",
        "value": "$2.79M",
        "sub": "Partial-job value waiting on trailing trades",
        "tone": "good"
      }
    ],
    "kpisPartial": [
      {
        "label": "Partial Jobs",
        "value": "2",
        "sub": "16.7% of In Progress",
        "tone": "warn"
      },
      {
        "label": "Trapped Value",
        "value": "$2.79M",
        "sub": "Recoverable contract value",
        "tone": "good"
      },
      {
        "label": "Open WOs on Partials",
        "value": "6",
        "sub": "Across 2 jobs",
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
        "sub": "4 open WOs / 1 jobs",
        "tone": "warn"
      }
    ],
    "kpisHolds": [
      {
        "label": "Total Holds",
        "value": "100",
        "sub": "WOs in On Hold status",
        "tone": "crit"
      },
      {
        "label": "Pending Permit",
        "value": "18",
        "sub": "18.0% of all holds",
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
        "value": "93d",
        "sub": "Mean days in hold across all sub-statuses",
        "tone": "info"
      }
    ],
    "kpisSales": [
      {
        "label": "Active Reps",
        "value": "17",
        "sub": "Reps with at least one open WO",
        "tone": "info"
      },
      {
        "label": "Stuck Value >30d",
        "value": "$11.09M",
        "sub": "Sum of stale value across all reps",
        "tone": "crit"
      },
      {
        "label": "Reps with Stuck Work",
        "value": "15",
        "sub": "Reps carrying any >30d WO",
        "tone": "warn"
      },
      {
        "label": "Top Stuck Rep",
        "value": "$2.61M",
        "sub": "Highest single-rep stuck value",
        "tone": "warn"
      }
    ],
    "kpisBacklog": [
      {
        "label": "Not Started Jobs",
        "value": "59",
        "sub": "83.1% of book",
        "tone": "info"
      },
      {
        "label": "Not Started Value",
        "value": "$8.90M",
        "sub": "Signed and waiting",
        "tone": "good"
      },
      {
        "label": "Oldest Not Started",
        "value": "806d",
        "sub": "Days in status, oldest job",
        "tone": "crit"
      },
      {
        "label": "Top Branch Concentration",
        "value": "Columbus",
        "sub": "11 jobs (18.6% of backlog)",
        "tone": "warn"
      }
    ],
    "charts": [
      {
        "id": "ch-wo-status",
        "labels": [
          "On Hold",
          "Completed",
          "In Progress",
          "Scheduled",
          "Ready to Schedule",
          "New"
        ],
        "datasets": [
          {
            "label": "Work Orders",
            "data": [
              100,
              58,
              30,
              17,
              15,
              8
            ]
          }
        ]
      },
      {
        "id": "ch-branch",
        "labels": [
          "Raleigh",
          "Nashville",
          "Columbus",
          "Cincinnati",
          "Detroit Metro",
          "Knoxville",
          "DC Metro",
          "Cleveland",
          "Richmond",
          "Dayton"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              0,
              52,
              6,
              0,
              0,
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
              22,
              6,
              4,
              1,
              1,
              1,
              1,
              1,
              1,
              0
            ]
          },
          {
            "label": "On Hold",
            "data": [
              42,
              0,
              9,
              13,
              14,
              9,
              5,
              3,
              2,
              3
            ]
          },
          {
            "label": "RTS",
            "data": [
              0,
              1,
              4,
              7,
              1,
              0,
              0,
              1,
              1,
              0
            ]
          },
          {
            "label": "Scheduled",
            "data": [
              3,
              7,
              5,
              0,
              1,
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
          "Completed",
          "Scheduled",
          "Ready to Schedule",
          "In Progress",
          "New"
        ],
        "datasets": [
          {
            "label": "Avg Days",
            "data": [
              93,
              27,
              25,
              23,
              15,
              0
            ]
          },
          {
            "label": "Max Days",
            "data": [
              806,
              39,
              86,
              44,
              67,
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
          "Carpentry"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              58,
              0,
              0,
              0
            ]
          },
          {
            "label": "Open",
            "data": [
              143,
              18,
              8,
              1
            ]
          }
        ]
      },
      {
        "id": "ch-incomplete-status",
        "labels": [
          "Scheduled",
          "In Progress"
        ],
        "datasets": [
          {
            "label": "WOs",
            "data": [
              4,
              2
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
              1,
              1,
              0,
              4,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "ch-backlog",
        "labels": [
          "Columbus",
          "Cincinnati",
          "Detroit Metro",
          "Raleigh",
          "DC Metro",
          "Nashville",
          "Cleveland",
          "Knoxville",
          "Dayton",
          "Richmond"
        ],
        "datasets": [
          {
            "label": "Jobs",
            "data": [
              11,
              9,
              8,
              7,
              5,
              5,
              4,
              4,
              3,
              3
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
            42,
            0,
            3,
            21,
            0,
            9,
            9,
            2547230
          ],
          [
            "Nashville",
            66,
            52,
            0,
            1,
            7,
            3,
            0,
            0,
            7,
            3347320.98
          ],
          [
            "Columbus",
            28,
            6,
            9,
            4,
            5,
            2,
            0,
            2,
            14,
            1396037.61
          ],
          [
            "Cincinnati",
            21,
            0,
            13,
            7,
            0,
            1,
            0,
            0,
            11,
            557649
          ],
          [
            "Detroit Metro",
            17,
            0,
            14,
            1,
            1,
            0,
            0,
            0,
            8,
            3382793
          ],
          [
            "Knoxville",
            10,
            0,
            9,
            0,
            0,
            0,
            0,
            2,
            4,
            158445
          ],
          [
            "DC Metro",
            7,
            0,
            5,
            0,
            1,
            1,
            0,
            3,
            6,
            822614
          ],
          [
            "Cleveland",
            5,
            0,
            3,
            1,
            0,
            1,
            0,
            1,
            5,
            975751.99
          ],
          [
            "Richmond",
            4,
            0,
            2,
            1,
            0,
            1,
            0,
            1,
            4,
            266561.5
          ],
          [
            "Dayton",
            3,
            0,
            3,
            0,
            0,
            0,
            0,
            0,
            3,
            119668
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
            58,
            83,
            631
          ],
          [
            "Pending Deposit",
            20,
            94,
            149
          ],
          [
            "Pending Permit",
            18,
            121,
            806
          ],
          [
            "(no sub-status)",
            2,
            95,
            147
          ],
          [
            "Pending HOA",
            1,
            86,
            86
          ],
          [
            "Homeowner Request",
            1,
            147,
            147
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
            4,
            1,
            2614900
          ],
          [
            "Gutters",
            2,
            2,
            2787595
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
            8
          ],
          [
            "In Progress",
            3
          ],
          [
            "Scheduled",
            3
          ],
          [
            "New",
            3
          ],
          [
            "Ready to Schedule",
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
            201,
            58,
            143,
            51,
            11271063.11
          ],
          [
            "Gutters",
            18,
            0,
            18,
            18,
            5497113.57
          ],
          [
            "Siding",
            8,
            0,
            8,
            8,
            1472137.4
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
            "Josh Kennedy",
            59,
            2,
            2614900,
            37,
            2
          ],
          [
            "Shawn Dunnigan - INACTIVE",
            4,
            2,
            1733333,
            4,
            1
          ],
          [
            "Micah Williamson",
            13,
            6,
            1619295,
            5,
            1
          ],
          [
            "Nicholas Andrukat",
            5,
            5,
            965303.99,
            4,
            1
          ],
          [
            "Evan Hall",
            35,
            5,
            917540,
            33,
            1
          ],
          [
            "Marko Jovanovic",
            7,
            6,
            815159,
            6,
            1
          ],
          [
            "Kristi Mitchell",
            29,
            3,
            685382,
            2,
            1
          ],
          [
            "Mark Leedy",
            21,
            12,
            479578,
            14,
            2
          ],
          [
            "Todd Sandler",
            8,
            2,
            419972.26,
            1,
            1
          ],
          [
            "Lisa Gibson",
            10,
            9,
            297007,
            5,
            4
          ],
          [
            "Jason Crooke",
            4,
            4,
            185178.5,
            2,
            1
          ],
          [
            "Christy Osborne",
            5,
            1,
            127295,
            5,
            1
          ],
          [
            "Aaron Ellis",
            16,
            7,
            93880,
            8,
            2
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
            "Matthew Cooke",
            2,
            2,
            47687.35,
            1,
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
            "Columbus",
            11,
            553370.35,
            86
          ],
          [
            "Cincinnati",
            9,
            394083,
            127
          ],
          [
            "Detroit Metro",
            8,
            3382793,
            543
          ],
          [
            "Raleigh",
            7,
            1856759,
            44
          ],
          [
            "DC Metro",
            5,
            661194,
            806
          ],
          [
            "Nashville",
            5,
            550808.32,
            8
          ],
          [
            "Cleveland",
            4,
            972963.99,
            101
          ],
          [
            "Knoxville",
            4,
            158445,
            149
          ],
          [
            "Dayton",
            3,
            119668,
            147
          ],
          [
            "Richmond",
            3,
            253074.5,
            134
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
            806,
            69162
          ],
          [
            "Job-093347",
            "Comsource Management, Inc.",
            "DC Metro",
            "Roofing",
            "Spring Hold",
            "Marko Jovanovic",
            631,
            205493
          ],
          [
            "Job-098561",
            "Compass Management Professionals",
            "Detroit Metro",
            "Gutters",
            "Spring Hold",
            "Shawn Dunnigan - INACTIVE",
            543,
            866666
          ],
          [
            "Job-098563",
            "Compass Management Professionals",
            "Detroit Metro",
            "Roofing",
            "Spring Hold",
            "Shawn Dunnigan - INACTIVE",
            543,
            866667
          ],
          [
            "Job-117156",
            "Associa On Call Tennessee Knoxville",
            "Knoxville",
            "Roofing",
            "Pending Deposit",
            "Aaron Ellis",
            149,
            67959
          ],
          [
            "Job-117331",
            "Towne Properties - Dayton",
            "Dayton",
            "Gutters",
            "",
            "Mark Leedy",
            147,
            43988
          ],
          [
            "Job-117333",
            "Towne Properties - Dayton",
            "Dayton",
            "Gutters",
            "Homeowner Request",
            "Mark Leedy",
            147,
            40460
          ],
          [
            "Job-118193",
            "United Property Associates",
            "Richmond",
            "Roofing",
            "Pending Deposit",
            "Jason Crooke",
            134,
            168762.5
          ],
          [
            "Job-118820",
            "D. Bloomington, LLC",
            "Cincinnati",
            "Gutters",
            "Pending Deposit",
            "Lisa Gibson",
            127,
            18327
          ],
          [
            "Job-120315",
            "Cedar Management Group",
            "Cleveland",
            "Siding",
            "Pending Permit",
            "Nicholas Andrukat",
            101,
            613293.42
          ],
          [
            "Job-121065",
            "Comsource Management, Inc.",
            "DC Metro",
            "Roofing",
            "Pending Permit",
            "Marko Jovanovic",
            87,
            118600
          ],
          [
            "Job-114244",
            "Village of Gambier",
            "Columbus",
            "Roofing",
            "Pending HOA",
            "Matthew Cooke",
            86,
            47687.35
          ],
          [
            "Job-117026",
            "Compass Management Professionals",
            "Detroit Metro",
            "Gutters",
            "",
            "Micah Williamson",
            86,
            21090
          ],
          [
            "Job-122773",
            "Towne Properties - Cincinnati West District Office",
            "Cincinnati",
            "Roofing",
            "Pending Deposit",
            "Mark Leedy",
            58,
            114155
          ],
          [
            "Job-122997",
            "Kohr Royer Griffith",
            "Columbus",
            "Roofing",
            "Pending Permit",
            "Cody Roberts",
            53,
            87972
          ]
        ]
      }
    ],
    "computedExtras": {
      "permitsByBranch": [
        {
          "branch": "Raleigh",
          "permits": 9
        },
        {
          "branch": "DC Metro",
          "permits": 3
        },
        {
          "branch": "Columbus",
          "permits": 2
        },
        {
          "branch": "Knoxville",
          "permits": 2
        },
        {
          "branch": "Cleveland",
          "permits": 1
        },
        {
          "branch": "Richmond",
          "permits": 1
        }
      ]
    },
    "actionPlan": {
      "strategicGoal": "Convert $2.79M of trapped partial-job revenue into billable revenue, reduce $11.09M of at-risk contract value, and clear the not-started backlog without adding headcount.",
      "immediate": [
        "Roofing sweep: 4 open WOs across 1 partial jobs blocking $2.61M. Highest single-trade leverage in the book.",
        "Raleigh permit sweep: 9 pending-permit WOs concentrated at one branch. AHJ-relations problem, not a company-wide one."
      ],
      "structural": [
        "Stand up a partial-job dispatch SLA: any job that crosses 14 days with at least one Completed WO and at least one open WO triggers a daily stand-up review.",
        "Add a Permit Aging escalation path: any pending-permit WO over 14 days routes to the branch GM with a daily AHJ touchpoint requirement.",
        "Trade-specific dispatch surge for the dominant trailing trade (currently Roofing): evaluate whether sub-fleet expansion or schedule re-balance moves the number faster than headcount.",
        "Pending Sales disposition cadence: weekly meeting with the top stuck reps to triage. Most are dispositions, not deals to lose.",
        "Not-Started intake review: 59 jobs ($8.90M) sit waiting. Audit the dispatch trigger so jobs do not languish post-signature."
      ],
      "cadence": [
        "Weekly Monday Action Plan refresh: re-baseline the Immediate list every 7 days.",
        "Daily branch standup includes the Permit Aging report and any RAS WO over 30 days.",
        "Bi-weekly partial-job review: walk the trailing-trades table with the production scheduler.",
        "Monthly Salesperson View read: surface the top stuck reps to sales leadership for joint disposition.",
        "Quarterly Trade Analysis read: validate that Roofing-to-Gutters cadence still matches install volume."
      ],
      "bottomLine": "The book is healthy in volume terms. The drag is in the middle of the funnel: partial jobs trap $2.79M, holds are concentrated in permits, and the not-started cohort needs an intake audit. The fix list is operational, not strategic. The top three workstreams (RTS dispatch, RAS re-dispatch, permit sweep) move the number without adding headcount."
    }
  },
  "INSTALLS_YTD": {
    "_source": "calculator/installs-ytd.js v1.0-rules-encoded",
    "title": "Residential Installs YTD",
    "subtitle": "Invoiced Jobs - Jan 08, 2026 - Dec 15, 2026 - De-Duplicated at Job Level - 453 Jobs - 11 Markets - 15 PMs",
    "generated": "2026-12-18",
    "headerMeta": {
      "trueRevenue": 55003560.39,
      "uniqueJobs": 453,
      "markets": 11,
      "pms": 15,
      "medianComplete": 57,
      "avgStart": 62.4,
      "multiTradeJobs": 54,
      "singleTradeJobs": 399,
      "multiTradePct": 11.9,
      "lastBuild": "2026-12-18T14:47:07.092Z"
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
        "value": "$55.00M",
        "sub": "453 unique jobs invoiced"
      },
      {
        "label": "Avg Contract Value",
        "value": "$121,421",
        "sub": "Per job (deduped)"
      },
      {
        "label": "Median Days to Complete",
        "value": "57.0d",
        "sub": "Job-level median"
      },
      {
        "label": "Avg Days to Start",
        "value": "62.4d",
        "sub": "Sale to crew on-site"
      },
      {
        "label": "Multi-Trade Jobs",
        "value": "54",
        "sub": "11.9% of book"
      },
      {
        "label": "Single-Trade Jobs",
        "value": "399",
        "sub": "88.1% of book"
      }
    ],
    "kpisMultiTrade": [
      {
        "label": "Multi-Trade Avg Contract",
        "value": "$248,837",
        "sub": "+138.9% vs single-trade"
      },
      {
        "label": "Single-Trade Avg Contract",
        "value": "$104,176",
        "sub": "Baseline ticket"
      },
      {
        "label": "Completion Time Gap",
        "value": "+19.7d",
        "sub": "MT 73.1d vs ST 53.4d"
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
      },
      {
        "m": "2026-12",
        "label": "December",
        "key": "2026-12",
        "rev": 1971763.59,
        "jobs": 29,
        "med": 72.6,
        "start": 65.6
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
          "2026-11",
          "2026-12"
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
              6505569.68,
              1971763.59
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
              47,
              29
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
          "2026-11",
          "2026-12"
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
              50.5,
              72.6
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
              49.2,
              65.6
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
              54
            ]
          },
          {
            "label": "Single-Trade",
            "data": [
              399
            ]
          }
        ]
      },
      {
        "id": "ch_combos",
        "labels": [
          "Gutters + Roofing",
          "Other + Roofing",
          "Roofing + Siding",
          "Gutters + Roofing + Siding",
          "Siding + Windows",
          "Gutters + Roofing + Siding + Windows",
          "Gutters + Other + Roofing + Siding",
          "Gutters + Roofing + Windows"
        ],
        "datasets": [
          {
            "label": "Jobs",
            "data": [
              41,
              4,
              3,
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
          "Dayton",
          "Richmond",
          "Indianapolis",
          "Knoxville"
        ],
        "datasets": [
          {
            "label": "MT %",
            "data": [
              18.1,
              13.6,
              5.6,
              2.1,
              19.2,
              41.2,
              0,
              9.1,
              7.1,
              16.7,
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
          "Dayton",
          "Richmond",
          "Indianapolis",
          "Knoxville"
        ],
        "datasets": [
          {
            "label": "MT Median",
            "data": [
              74.5,
              95.4,
              63,
              96.6,
              67.9,
              68.4,
              0,
              106.8,
              106.6,
              46.6,
              60.5
            ]
          },
          {
            "label": "ST Median",
            "data": [
              55,
              63.4,
              53.4,
              41.7,
              77.4,
              39,
              46.1,
              73,
              52.4,
              47.4,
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
          "Dayton",
          "Richmond",
          "Indianapolis",
          "Knoxville"
        ],
        "datasets": [
          {
            "label": "Revenue",
            "data": [
              15725225.52,
              11801053.52,
              8998486.25,
              5832292.53,
              5059805.49,
              4506454.71,
              1237498.08,
              590248,
              574120.01,
              456154.09,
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
          "Dayton",
          "Richmond",
          "Indianapolis",
          "Knoxville"
        ],
        "datasets": [
          {
            "label": "Median Days",
            "data": [
              58.4,
              68.6,
              53.4,
              44.3,
              71.6,
              48.5,
              46.1,
              82.5,
              64.7,
              47,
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
          "Chris Atkins",
          "Justin Milliron"
        ],
        "datasets": [
          {
            "label": "Fractional Revenue",
            "data": [
              14036125.69,
              9415485.53,
              6660730.16,
              5725086.99,
              4220947.84,
              2627711.06,
              2296576.93,
              1990330.36,
              1644998.65,
              1488451.38,
              1039635.35,
              789880,
              159523.07,
              158510.8,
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
          "Chris Atkins",
          "Justin Milliron"
        ],
        "datasets": [
          {
            "label": "PMs",
            "data": [
              {
                "x": 56.7,
                "y": 14036125.69,
                "wos": 405,
                "name": "Brian Walker"
              },
              {
                "x": 69.9,
                "y": 9415485.53,
                "wos": 217,
                "name": "Ryan Wolf"
              },
              {
                "x": 60.7,
                "y": 6660730.16,
                "wos": 198,
                "name": "Bryan Paquin-INACTIVE"
              },
              {
                "x": 49.5,
                "y": 5725086.99,
                "wos": 180,
                "name": "James Foky"
              },
              {
                "x": 70.4,
                "y": 4220947.84,
                "wos": 158,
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
                "x": 65.5,
                "y": 1990330.36,
                "wos": 12,
                "name": "Shawn Marlow"
              },
              {
                "x": 46.5,
                "y": 1644998.65,
                "wos": 75,
                "name": "(Unassigned)"
              },
              {
                "x": 29.3,
                "y": 1488451.38,
                "wos": 71,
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
                "x": 89.5,
                "y": 158510.8,
                "wos": 5,
                "name": "Chris Atkins"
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
          "Other",
          "Windows"
        ],
        "datasets": [
          {
            "label": "Revenue",
            "data": [
              47485319.62,
              3738511.63,
              2725393.8,
              527233.99,
              281131.62,
              245969.73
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
          "Other",
          "Windows"
        ],
        "datasets": [
          {
            "label": "Median Days",
            "data": [
              63.6,
              68.4,
              94.3,
              0,
              72.6,
              132.5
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
              306,
              137,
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
              58,
              52.6,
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
              12.1,
              12.4,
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
                "x": 58,
                "y": 141656.34,
                "jobs": 306,
                "name": "Lisa Gibson"
              },
              {
                "x": 52.6,
                "y": 79863.35,
                "jobs": 137,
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
            83,
            15725225.52,
            189460.55,
            58.4,
            51.5,
            18.1,
            74.5,
            55
          ],
          [
            "Detroit Metro",
            81,
            11801053.52,
            145692.02,
            68.6,
            75,
            13.6,
            95.4,
            63.4
          ],
          [
            "Raleigh",
            72,
            8998486.25,
            124978.98,
            53.4,
            58.9,
            5.6,
            63,
            53.4
          ],
          [
            "Cleveland",
            97,
            5832292.53,
            60126.73,
            44.3,
            58.2,
            2.1,
            96.6,
            41.7
          ],
          [
            "Cincinnati",
            52,
            5059805.49,
            97303.95,
            71.6,
            81.5,
            19.2,
            67.9,
            77.4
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
            "Dayton",
            11,
            590248,
            53658.91,
            82.5,
            72.4,
            9.1,
            106.8,
            73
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
            "Indianapolis",
            6,
            456154.09,
            76025.68,
            47,
            59.6,
            16.7,
            46.6,
            47.4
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
            405,
            71,
            14036125.69,
            34657.1,
            56.7,
            50.6
          ],
          [
            "Ryan Wolf",
            217,
            66,
            9415485.53,
            43389.33,
            69.9,
            73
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
            180,
            83,
            5725086.99,
            31806.04,
            49.5,
            60
          ],
          [
            "Wayne Iles",
            158,
            61,
            4220947.84,
            26714.86,
            70.4,
            74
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
            12,
            11,
            1990330.36,
            165860.86,
            65.5,
            83.8
          ],
          [
            "(Unassigned)",
            75,
            60,
            1644998.65,
            21933.32,
            46.5,
            52.1
          ],
          [
            "Daniel Wallace",
            71,
            12,
            1488451.38,
            20964.1,
            29.3,
            26.1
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
            "Chris Atkins",
            5,
            5,
            158510.8,
            31702.16,
            89.5,
            79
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
            1332,
            47485319.62,
            35649.64,
            63.6
          ],
          [
            "Gutters",
            92,
            3738511.63,
            40636,
            68.4
          ],
          [
            "Siding",
            25,
            2725393.8,
            109015.75,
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
            "Other",
            11,
            281131.62,
            25557.42,
            72.6
          ],
          [
            "Windows",
            6,
            245969.73,
            40994.96,
            132.5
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
            306,
            43346840.12,
            141656.34,
            "58d",
            "62.7d",
            12.1,
            141656.34
          ],
          [
            "RaShauna Watts-INACTIVE",
            137,
            10941278.28,
            79863.35,
            "52.6d",
            "60.1d",
            12.4,
            79863.35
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
            42,
            70,
            54,
            8,
            9,
            57,
            4,
            1,
            9,
            42,
            10,
            306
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
            8,
            27,
            27,
            8,
            2,
            23,
            2,
            5,
            5,
            26,
            4,
            137
          ],
          [
            "Total",
            52,
            97,
            83,
            17,
            11,
            81,
            6,
            6,
            14,
            72,
            14,
            453
          ]
        ]
      }
    ],
    "commentary": {
      "areasOfConcern": [
        "Multi-trade penalty is severe in 2 markets: Cleveland MT 96.6d vs ST 41.7d, Detroit Metro MT 95.4d vs ST 63.4d.",
        "Days to Start averages 62.4 days company-wide and 81.5 days in Cincinnati (a sold job sits weeks before a crew touches it)."
      ],
      "watchList": [
        "Lisa Gibson creates 306 jobs at $141,656 average contract and 12.1% multi-trade attach, well below the top creator."
      ],
      "positivesToBuildOn": [
        "October delivered $9.34M across 48 invoiced jobs at 57.6-day median complete, the highest revenue month and one of the fastest cycles of the year.",
        "Cleveland hits 44.3-day median complete and a $60,127 average contract on 97 jobs.",
        "Multi-trade jobs carry a $248,837 average contract versus $104,176 for single-trade, a 139% revenue lift per job."
      ]
    }
  }
};
