/* AUTO-GENERATED — do not edit. Generated 2026-12-08T14:04:20.198Z (multi-family) */
window.FZ = window.FZ || {};
window.FZ.data = {
  "_meta": {
    "builtAt": "2026-12-08T14:04:20.198Z",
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
        "elapsedMs": 190,
        "builtAt": "2026-12-08T14:04:20.198Z"
      },
      {
        "id": "revenue-forecast",
        "version": "V5-baseline-2026-05-04-shell-1.1",
        "elapsedMs": 90,
        "builtAt": "2026-12-08T14:04:20.198Z"
      },
      {
        "id": "backlog",
        "version": "1.0-rules-encoded",
        "elapsedMs": 5,
        "builtAt": "2026-12-08T14:04:20.198Z"
      },
      {
        "id": "installs-ytd",
        "version": "1.0-rules-encoded",
        "elapsedMs": 31,
        "builtAt": "2026-12-08T14:04:20.198Z"
      }
    ]
  },
  "SALES_OVERVIEW": {
    "_source": "calculator/sales-overview.js v1.0-rules-encoded",
    "title": "Residential Sales Overview",
    "subtitle": "YTD 2026",
    "lastSigned": "2026-12-07",
    "ytdDays": 341,
    "rowCount": 5611,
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
        "value": "$56.53M",
        "sub": "5,611 signed contracts across 12 markets"
      },
      {
        "label": "Sold",
        "value": "$56.53M",
        "sub": "5,610 deals | 100.0% of signed contracts"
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
        "value": "$10,075",
        "sub": "Median: $350 | Install avg: $113,564"
      },
      {
        "label": "Organization",
        "value": "44 Reps",
        "sub": "12 active markets"
      },
      {
        "label": "Annualized Sales Rate",
        "value": "~$60.51M",
        "sub": "Based on 341 days YTD"
      },
      {
        "label": "Install vs Repair",
        "value": "8.3% / 91.7%",
        "sub": "463 installs | 5,146 repairs"
      }
    ],
    "pipelineBuckets": [
      {
        "label": "Sold",
        "count": 5610,
        "amount": 56530261.6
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
        "count": 498,
        "amount": 4090281.9,
        "installs": 46,
        "repairs": 451,
        "avgDeal": 8213,
        "repairPct": 90.6,
        "installAvg": 79803,
        "repairAvg": 927
      },
      {
        "key": "2026-10",
        "label": "October",
        "count": 383,
        "amount": 6005931.92,
        "installs": 38,
        "repairs": 345,
        "avgDeal": 15681,
        "repairPct": 90.1,
        "installAvg": 149502,
        "repairAvg": 942
      },
      {
        "key": "2026-11",
        "label": "November",
        "count": 269,
        "amount": 2838303.04,
        "installs": 28,
        "repairs": 241,
        "avgDeal": 10551,
        "repairPct": 89.6,
        "installAvg": 94931,
        "repairAvg": 748
      },
      {
        "key": "2026-12",
        "label": "December",
        "count": 38,
        "amount": 101008.97,
        "installs": 2,
        "repairs": 36,
        "avgDeal": 2658,
        "repairPct": 94.7,
        "installAvg": 37676,
        "repairAvg": 713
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
        "2026-09": 2414510.99,
        "2026-10": 3391031.92,
        "2026-11": 2629604.05,
        "2026-12": 101008.97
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
        "count": 5582,
        "amount": 40482418.6,
        "avg": 7252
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
        "count": 144,
        "amount": 714655.91
      },
      {
        "w": 39,
        "count": 117,
        "amount": 572763.63
      },
      {
        "w": 40,
        "count": 99,
        "amount": 151734.82
      },
      {
        "w": 41,
        "count": 98,
        "amount": 460022.97
      },
      {
        "w": 42,
        "count": 93,
        "amount": 854073.73
      },
      {
        "w": 43,
        "count": 78,
        "amount": 3333628.56
      },
      {
        "w": 44,
        "count": 69,
        "amount": 1287281.78
      },
      {
        "w": 45,
        "count": 74,
        "amount": 741693.81
      },
      {
        "w": 46,
        "count": 74,
        "amount": 1442364.73
      },
      {
        "w": 47,
        "count": 56,
        "amount": 504514.41
      },
      {
        "w": 48,
        "count": 36,
        "amount": 131265.09
      },
      {
        "w": 49,
        "count": 66,
        "amount": 118373.97
      },
      {
        "w": 50,
        "count": 1,
        "amount": 1100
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
          16828878.76,
          1696,
          9923,
          87,
          1609,
          94.9,
          0
        ],
        [
          "Detroit Metro",
          10690186.31,
          1033,
          10349,
          70,
          963,
          93.2,
          0
        ],
        [
          "Raleigh",
          10225696.44,
          1143,
          8946,
          72,
          1070,
          93.6,
          0
        ],
        [
          "Cleveland",
          6707764.34,
          433,
          15491,
          100,
          333,
          76.9,
          0
        ],
        [
          "Nashville",
          4266298.98,
          170,
          25096,
          19,
          151,
          88.8,
          0
        ],
        [
          "Cincinnati",
          3541024.22,
          690,
          5132,
          44,
          646,
          93.6,
          0
        ],
        [
          "DC Metro",
          1859578,
          211,
          8813,
          21,
          189,
          89.6,
          0
        ],
        [
          "Richmond",
          758879.5,
          53,
          14318,
          16,
          37,
          69.8,
          0
        ],
        [
          "Dayton",
          746856.55,
          121,
          6172,
          15,
          106,
          87.6,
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
          366655.5,
          15,
          24444,
          11,
          4,
          26.7,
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
        "amount": 7021379,
        "count": 113,
        "avg": 62136,
        "medDays": 7,
        "jt": {
          "Retail-No Financing": 113
        },
        "installs": 40,
        "repairs": 73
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
        "amount": 2197492,
        "count": 989,
        "avg": 2222,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 989
        },
        "installs": 8,
        "repairs": 981
      },
      {
        "name": "Aaron Ellis",
        "amount": 1957213.48,
        "count": 31,
        "avg": 63136,
        "medDays": 31,
        "jt": {
          "Retail-No Financing": 31
        },
        "installs": 27,
        "repairs": 4
      },
      {
        "name": "Marko Jovanovic",
        "amount": 1819603,
        "count": 158,
        "avg": 11516,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 158
        },
        "installs": 20,
        "repairs": 137
      },
      {
        "name": "Allyson Lepage",
        "amount": 1190247.23,
        "count": 1923,
        "avg": 619,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 1923
        },
        "installs": 0,
        "repairs": 1923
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
        "amount": 731534.5,
        "count": 26,
        "avg": 28136,
        "medDays": 15,
        "jt": {
          "Retail-No Financing": 26
        },
        "installs": 16,
        "repairs": 10
      },
      {
        "name": "Katelyn Stewart",
        "amount": 377578.38,
        "count": 609,
        "avg": 620,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 609
        },
        "installs": 0,
        "repairs": 609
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
        "amount": 112058.99,
        "count": 189,
        "avg": 593,
        "medDays": 0,
        "jt": {
          "Retail-No Financing": 189
        },
        "installs": 0,
        "repairs": 189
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
        "repairs": 1923,
        "deals": 1923,
        "pct": 100
      },
      {
        "name": "Katelyn Stewart",
        "repairs": 609,
        "deals": 609,
        "pct": 100
      },
      {
        "name": "Morgan Valois",
        "repairs": 189,
        "deals": 189,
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
          "count": 5442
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
          "count": 5111
        },
        {
          "label": "Install",
          "median": 52,
          "mean": 123,
          "count": 350
        }
      ],
      "byMarket": [
        {
          "market": "Nashville",
          "median": 0,
          "mean": 13,
          "count": 168
        },
        {
          "market": "Richmond",
          "median": 0,
          "mean": 26,
          "count": 50
        },
        {
          "market": "Raleigh",
          "median": 0,
          "mean": 8,
          "count": 1138
        },
        {
          "market": "Cincinnati",
          "median": 0,
          "mean": 3,
          "count": 665
        },
        {
          "market": "Columbus",
          "median": 0,
          "mean": 9,
          "count": 1661
        },
        {
          "market": "Detroit Metro",
          "median": 0,
          "mean": 7,
          "count": 1009
        },
        {
          "market": "DC Metro",
          "median": 0,
          "mean": 11,
          "count": 207
        },
        {
          "market": "Cleveland",
          "median": 0,
          "mean": 12,
          "count": 389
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
          "count": 117
        },
        {
          "market": "Knoxville",
          "median": 13,
          "mean": 52,
          "count": 14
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
          "total": 3076573.49,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 33.9
        },
        {
          "market": "Detroit Metro",
          "total": 1954327.69,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 20.7
        },
        {
          "market": "Raleigh",
          "total": 1869411.92,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 22.9
        },
        {
          "market": "Cleveland",
          "total": 1226280.74,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 8.7
        },
        {
          "market": "Nashville",
          "total": 779943.96,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 3.4
        },
        {
          "market": "Cincinnati",
          "total": 647352.77,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 13.8
        },
        {
          "market": "DC Metro",
          "total": 339958.98,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 4.2
        },
        {
          "market": "Richmond",
          "total": 138734.65,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 1.1
        },
        {
          "market": "Dayton",
          "total": 136536.67,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 2.4
        },
        {
          "market": "Indianapolis",
          "total": 98298.41,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0.9
        },
        {
          "market": "Knoxville",
          "total": 67030.17,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0.3
        },
        {
          "market": "NOVA",
          "total": 191.96,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0.1
        }
      ],
      "weekSchedule": [
        {
          "wk": "12/14/2026",
          "mo": "Dec",
          "target": 10334641.4
        },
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
      "recent4WkAvg": 188813.37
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
          "deals": 498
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
          "deals": 383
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
          "deals": 269
        },
        {
          "mo": "Dec 2026",
          "monthIdx": 11,
          "origBudget": 5279611.49,
          "fcst": 5279611.49,
          "recovTarget": 5279611.49,
          "catchUp": 0,
          "status": "Active",
          "liveActual": 1088009.56,
          "deals": 38
        }
      ],
      "adjSalesByMarket": [
        {
          "market": "Columbus",
          "recovTarget": 1956588.1,
          "original": 2404125.54,
          "delta": -447537.44
        },
        {
          "market": "Detroit Metro",
          "recovTarget": 1242880.86,
          "original": 1527169.47,
          "delta": -284288.61
        },
        {
          "market": "Raleigh",
          "recovTarget": 1188877.54,
          "original": 1460813.78,
          "delta": -271936.24
        },
        {
          "market": "Cleveland",
          "recovTarget": 779869.65,
          "original": 958252.05,
          "delta": -178382.39
        },
        {
          "market": "Nashville",
          "recovTarget": 496015.8,
          "original": 609471.28,
          "delta": -113455.48
        },
        {
          "market": "Cincinnati",
          "recovTarget": 411692.66,
          "original": 505860.6,
          "delta": -94167.94
        },
        {
          "market": "DC Metro",
          "recovTarget": 216201.46,
          "original": 265654,
          "delta": -49452.54
        },
        {
          "market": "Richmond",
          "recovTarget": 88230.16,
          "original": 108411.36,
          "delta": -20181.2
        },
        {
          "market": "Dayton",
          "recovTarget": 86832.32,
          "original": 106693.79,
          "delta": -19861.47
        },
        {
          "market": "Indianapolis",
          "recovTarget": 62514.19,
          "original": 76813.29,
          "delta": -14299.1
        },
        {
          "market": "Knoxville",
          "recovTarget": 42628.73,
          "original": 52379.36,
          "delta": -9750.62
        },
        {
          "market": "NOVA",
          "recovTarget": 122.08,
          "original": 150,
          "delta": -27.92
        }
      ],
      "adjProdByMarket": [
        {
          "market": "Columbus",
          "recovTarget": 1956588.1,
          "original": 2404125.54,
          "delta": -447537.44
        },
        {
          "market": "Detroit Metro",
          "recovTarget": 1242880.86,
          "original": 1527169.47,
          "delta": -284288.61
        },
        {
          "market": "Raleigh",
          "recovTarget": 1188877.54,
          "original": 1460813.78,
          "delta": -271936.24
        },
        {
          "market": "Cleveland",
          "recovTarget": 779869.65,
          "original": 958252.05,
          "delta": -178382.39
        },
        {
          "market": "Nashville",
          "recovTarget": 496015.8,
          "original": 609471.28,
          "delta": -113455.48
        },
        {
          "market": "Cincinnati",
          "recovTarget": 411692.66,
          "original": 505860.6,
          "delta": -94167.94
        },
        {
          "market": "DC Metro",
          "recovTarget": 216201.46,
          "original": 265654,
          "delta": -49452.54
        },
        {
          "market": "Richmond",
          "recovTarget": 88230.16,
          "original": 108411.36,
          "delta": -20181.2
        },
        {
          "market": "Dayton",
          "recovTarget": 86832.32,
          "original": 106693.79,
          "delta": -19861.47
        },
        {
          "market": "Indianapolis",
          "recovTarget": 62514.19,
          "original": 76813.29,
          "delta": -14299.1
        },
        {
          "market": "Knoxville",
          "recovTarget": 42628.73,
          "original": 52379.36,
          "delta": -9750.62
        },
        {
          "market": "NOVA",
          "recovTarget": 122.08,
          "original": 150,
          "delta": -27.92
        }
      ],
      "actualSource": "NetSuite AR · invoiced revenue",
      "netsuiteTotal": 54998309.89,
      "netsuiteInvoiceCount": 447,
      "netsuiteLatestDate": "2026-12-07"
    },
    "pathToPlan": null,
    "commentary": {
      "whatsWorking": [
        "Sales Trajectory: Monthly sales moved from January $3.82M to December $101K (-97%). Annualized run rate: $60.51M.",
        "Premium Deal Types: Insurance averages $639,347 per deal. Retail-Financing averages $28,996 (highest per-deal value). Retail-No Financing averages $7,252 (the volume engine).",
        "Sold Conversion: 5,610 of 5,611 signed contracts (100.0%) have made it to Sold status for $56.53M in confirmed sales."
      ],
      "whatNeedsAttention": [
        "Production Review Queue: 1 deals worth $300 sitting in Production Review. Watch for backlog growth, it delays revenue recognition.",
        "Repair Rate Elevated: 91.7% of all deals are repairs (5,146 of 5,611). Repairs average ~$767, low value relative to installs at $113,564."
      ],
      "criticalRisks": [
        "Pipeline kickbacks company-wide: 0 kickbacks totaling $0.",
        "Production Review backlog: 1 deals ($300)."
      ],
      "strengthsToAmplify": [
        "Retail Velocity: 0d median close on 5,442 retail deals.",
        "Insurance Density: $639,347 avg on 25 deals = $15.98M; +20% lift = ~$3.20M.",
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
          "Repair Business Decision, 5,146 repairs YTD at ~$767 avg.",
          "Ops Capacity Planning, December hit 38 deals; summer typically exceeds spring."
        ]
      }
    }
  },
  "REVENUE_FORECAST": {
    "_source": "calculator/revenue-forecast-mf.js MF-v1.1-2026-05-04",
    "title": "Multi-Family Revenue Forecast",
    "subtitle": "MF-v1 · Job-by-job event model · Data through 2026-12-08",
    "runDate": "2026-12-08",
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
        "value": "$55M",
        "sub": "12 months elapsed"
      },
      {
        "label": "YTD vs Plan",
        "value": "+$5.27M",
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
        "value": "$55M",
        "sub": "YTD actual + remaining-month plan"
      },
      {
        "label": "Annual Budget",
        "value": "$51.67M",
        "sub": "2026 MF target"
      },
      {
        "label": "Forecast vs Budget",
        "value": "+$3.33M",
        "sub": "ahead of plan",
        "trend": "positive"
      },
      {
        "label": "Current WIP",
        "value": "$2.37M",
        "sub": "23 jobs in flight today"
      },
      {
        "label": "Last Month Revenue",
        "value": "$6.52M",
        "sub": "November 2026"
      }
    ],
    "execSummary": {
      "budget": 51673207,
      "modelAnnualInvoiced": 54998309.89,
      "gap": 3325102.890000008,
      "narrative": "12 months of FY2026 MF activity reported, $55M invoiced YTD. Run-rate annualizes to $55M against the $51.67M plan, a surplus."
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
        "wipChange": -213023.02999999933,
        "netRevenue": 8131913.42,
        "startingCount": 43,
        "completingCount": 48,
        "plan": 7086194.828295313,
        "gap": 1045718.5917046871
      },
      "nov": {
        "invoiced": 6519199.68,
        "wipChange": -3279877.86,
        "netRevenue": 6519199.68,
        "startingCount": 46,
        "completingCount": 47,
        "plan": 5651293.539092463,
        "gap": 867906.1409075363
      },
      "dec": {
        "invoiced": 1088009.56,
        "wipChange": 271446.09999999986,
        "netRevenue": 1088009.56,
        "startingCount": 11,
        "completingCount": 9,
        "plan": 5080930.151171241,
        "gap": -3992920.591171241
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
      "combinedGP": 30170896.64,
      "combinedGP_pct": 33.71486914537669,
      "combinedRevenue": 89488399.04999995,
      "y2025_GP_pct": 33.14153927377839,
      "y2025_revenue": 50322076.480000034,
      "y2025_jobs": 317,
      "y2026_GP_pct": 34.451500714380195,
      "y2026_revenue": 39166322.57000001,
      "y2026_jobs": 311,
      "materialCost": 30803892.870000027,
      "laborCost": 27746670.720000003,
      "otherCost": 729984.6899999997,
      "commissions": 225828.57999999967,
      "materialPctContract": 34.42221918931518,
      "laborPctContract": 31.005885695303448,
      "otherPctContract": 0.8157310866541869,
      "commissionPctContract": 0.25235514591541885,
      "sourceFile": "GregProfitabilityMFResults-2026-12-08.csv",
      "jobsParsed": 628
    },
    "profitabilityByJobType": [
      {
        "key": "Retail",
        "jobs": 295,
        "revenue": 27706711.140000004,
        "expenses": 19566763.25000001,
        "gross_profit": 8139947.889999993,
        "material": 10270659.009999992,
        "labor": 9115495.179999998,
        "other": 183880.31999999995,
        "commission": 20188.439999999995,
        "contract": 27589057.380000003,
        "gp_pct": 29.37897554447883
      },
      {
        "key": "Insurance",
        "jobs": 16,
        "revenue": 11459611.429999998,
        "expenses": 6106173.42,
        "gross_profit": 5353438.01,
        "material": 3180576.48,
        "labor": 2825490.3699999996,
        "other": 71360.56000000001,
        "commission": 0,
        "contract": 11465523.549999999,
        "gp_pct": 46.71570273303761
      }
    ],
    "profitabilityByMarket": [
      {
        "key": "Columbus",
        "jobs": 66,
        "revenue": 13285888.690000001,
        "expenses": 7826281.04,
        "gross_profit": 5459607.65,
        "material": 4023601.5600000015,
        "labor": 3658375.9000000004,
        "other": 126162.72,
        "commission": 0,
        "contract": 13212262.910000002,
        "gp_pct": 41.09328158160265
      },
      {
        "key": "Detroit Metro",
        "jobs": 46,
        "revenue": 7561470.970000001,
        "expenses": 5319753.159999998,
        "gross_profit": 2241717.8099999996,
        "material": 2663648.52,
        "labor": 2590467.1299999994,
        "other": 61780.299999999996,
        "commission": 558.73,
        "contract": 7527313.78,
        "gp_pct": 29.646583566795066
      },
      {
        "key": "Raleigh",
        "jobs": 47,
        "revenue": 6809017.4,
        "expenses": 4854279.660000002,
        "gross_profit": 1954737.7400000005,
        "material": 2839756.2300000004,
        "labor": 2006403.0499999996,
        "other": 905,
        "commission": 8094.2,
        "contract": 6809606.03,
        "gp_pct": 28.708073796374794
      },
      {
        "key": "Cleveland",
        "jobs": 77,
        "revenue": 5297693.600000001,
        "expenses": 3351573.629999999,
        "gross_profit": 1946119.9700000004,
        "material": 1790570.9999999998,
        "labor": 1516131.8400000003,
        "other": 39512.44,
        "commission": 0,
        "contract": 5292391,
        "gp_pct": 36.73523078042868
      },
      {
        "key": "Cincinnati",
        "jobs": 25,
        "revenue": 2675844.0600000005,
        "expenses": 1876942.68,
        "gross_profit": 798901.3800000004,
        "material": 960506.0499999999,
        "labor": 910185.2999999998,
        "other": 10597.28,
        "commission": 5647.89,
        "contract": 2675844.0600000005,
        "gp_pct": 29.856051477080474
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
        "expenses": 507258.38000000006,
        "gross_profit": 282891.33,
        "material": 242633.93,
        "labor": 262853.62,
        "other": 0,
        "commission": 0,
        "contract": 788814.71,
        "gp_pct": 35.80224436202097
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
        "expenses": 235745.15999999997,
        "gross_profit": 89226.5,
        "material": 135399.89,
        "labor": 95657.8,
        "other": 0,
        "commission": 1406.24,
        "contract": 324621.66,
        "gp_pct": 27.45670191671483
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
        "jobs": 298,
        "revenue": 42772151.68000004,
        "expenses": 29392965.889999997,
        "gross_profit": 13379185.790000016,
        "material": 15181105.890000002,
        "labor": 13836744.279999997,
        "other": 393617.93999999994,
        "commission": 163625.6599999997,
        "contract": 42754178.38000004,
        "gp_pct": 31.280132666919425
      },
      {
        "key": "Insurance",
        "jobs": 18,
        "revenue": 7491415.6,
        "expenses": 4207590.590000001,
        "gross_profit": 3283825.01,
        "material": 2146221.83,
        "labor": 1949370.89,
        "other": 81125.87,
        "commission": 42014.48,
        "contract": 7571324.66,
        "gp_pct": 43.83450585761121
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
        "expenses": 2941081.659999999,
        "gross_profit": 2109390.72,
        "material": 1474562.2700000005,
        "labor": 1416657.71,
        "other": 49664.83999999999,
        "commission": 37278.56,
        "contract": 5193655.62,
        "gp_pct": 41.76620643156552
      },
      {
        "key": "Cincinnati",
        "jobs": 45,
        "revenue": 3971207.5299999993,
        "expenses": 2467831.88,
        "gross_profit": 1503375.6499999997,
        "material": 1241454.9700000007,
        "labor": 1214883.97,
        "other": 11350.830000000002,
        "commission": 23698.500000000007,
        "contract": 3959332.86,
        "gp_pct": 37.85688958944938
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
          "jobs": 23,
          "value": 2370667.26
        }
      ],
      "totalJobs": 23,
      "totalValue": 2370667.26
    },
    "commentary": {
      "actionableRecommendations": [
        "Tracking ahead of plan by $3.33M."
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
            "$3.24M",
            "$2.12M",
            47,
            46
          ],
          [
            "December",
            "$1.09M",
            "$5.08M",
            "$-3.99M",
            "$1.36M",
            "$2.37M",
            9,
            11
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
            "$1.09M",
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
            "$974K",
            86
          ],
          [
            "Detroit",
            "$12.24M",
            "$0",
            75
          ],
          [
            "Raleigh",
            "$9.05M",
            "$584K",
            80
          ],
          [
            "Cleveland",
            "$5.87M",
            "$54K",
            99
          ],
          [
            "Cincinnati",
            "$4.9M",
            "$297K",
            54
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
            "$76K",
            5
          ],
          [
            "Knoxville",
            "$207K",
            "$0",
            7
          ],
          [
            "Detroit Metro",
            "$0",
            "$179K",
            3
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
            "$41.66M",
            409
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
            "Job-117751",
            "Professional Properties Management",
            "Raleigh",
            "$584K",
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
            "Job-115971",
            "Sentry Management - East Columbus",
            "Columbus",
            "$89K",
            "2026-10-11"
          ],
          [
            "Job-122975",
            "Association Management Inc.",
            "Indianapolis",
            "$76K",
            "2026-12-02"
          ],
          [
            "Job-121750",
            "Advantage Property Management- Flint",
            "Detroit Metro",
            "$76K",
            "2026-12-07"
          ],
          [
            "Job-122190",
            "Towne Properties - Cincinnati West District Office",
            "Cincinnati",
            "$65K",
            "2026-11-10"
          ],
          [
            "Job-123483",
            "In Rhodes Management, Inc",
            "Detroit Metro",
            "$64K",
            "2026-12-07"
          ],
          [
            "Job-120329",
            "Towne Properties - East Cincinnati District Office",
            "Cincinnati",
            "$58K",
            "2026-11-02"
          ],
          [
            "Job-121732",
            "Advantage Property Management- Flint",
            "Detroit Metro",
            "$39K",
            "2026-12-07"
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
            "Job-124170",
            "The Bray Company",
            "Columbus",
            "$26K",
            "2026-12-07"
          ],
          [
            "Job-120331",
            "Towne Properties - East Cincinnati District Office",
            "Cincinnati",
            "$23K",
            "2026-11-10"
          ],
          [
            "Job-121577",
            "Associated Property Management, LLC",
            "Cleveland",
            "$20K",
            "2026-12-01"
          ],
          [
            "Job-119548",
            "Towne Properties - Dayton",
            "Cincinnati",
            "$18K",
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
            "Job-123035",
            "Associated Property Management, LLC",
            "Dayton",
            "$11K",
            "2026-11-18"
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
                  1088009.56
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
                  5382072.02,
                  2124124.1599999997,
                  2370667.26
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
                  7918890.390000001,
                  3239321.82,
                  1359455.66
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
                  1088009.56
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
      1088009.56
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
      1088009.56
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
      5382072.02,
      2124124.1599999997,
      2370667.26
    ],
    "tabs": []
  },
  "BACKLOG": {
    "_source": "calculator/backlog.js v1.0-rules-encoded",
    "title": "Job Backlog & Production",
    "subtitle": "Live job-level backlog",
    "headerMeta": {
      "totalJobs": 83,
      "totalWOs": 252,
      "portfolioValue": 14072074.08,
      "avgDaysInStatus": 60,
      "lastBuild": "2026-12-08T14:04:20.167Z"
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
        "value": "83",
        "sub": "252 work orders",
        "tone": "info"
      },
      {
        "label": "In Progress",
        "value": "18",
        "sub": "21.7% of book",
        "tone": "info"
      },
      {
        "label": "Not Started",
        "value": "65",
        "sub": "78.3% of book",
        "tone": "info"
      },
      {
        "label": "Partially Complete",
        "value": "4",
        "sub": "22.2% of In Progress",
        "tone": "crit"
      },
      {
        "label": "Avg Days in Status",
        "value": "60",
        "sub": "Job-level average",
        "tone": "warn"
      },
      {
        "label": "Total Portfolio Value",
        "value": "$14.07M",
        "sub": "Sum of signed contracts in book",
        "tone": "good"
      }
    ],
    "kpisRiskOpportunity": [
      {
        "label": "Revenue at Risk",
        "value": "$9.79M",
        "sub": "Jobs with WOs >30 days in status",
        "tone": "crit"
      },
      {
        "label": "Immediate Throughput Opportunity",
        "value": "$2.88M",
        "sub": "Partial-job value waiting on trailing trades",
        "tone": "good"
      }
    ],
    "kpisPartial": [
      {
        "label": "Partial Jobs",
        "value": "4",
        "sub": "22.2% of In Progress",
        "tone": "warn"
      },
      {
        "label": "Trapped Value",
        "value": "$2.88M",
        "sub": "Recoverable contract value",
        "tone": "good"
      },
      {
        "label": "Open WOs on Partials",
        "value": "19",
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
        "sub": "16 open WOs / 2 jobs",
        "tone": "warn"
      }
    ],
    "kpisHolds": [
      {
        "label": "Total Holds",
        "value": "108",
        "sub": "WOs in On Hold status",
        "tone": "crit"
      },
      {
        "label": "Pending Permit",
        "value": "22",
        "sub": "20.4% of all holds",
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
        "value": "84d",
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
        "value": "$9.79M",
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
        "value": "$2.70M",
        "sub": "Highest single-rep stuck value",
        "tone": "warn"
      }
    ],
    "kpisBacklog": [
      {
        "label": "Not Started Jobs",
        "value": "65",
        "sub": "78.3% of book",
        "tone": "info"
      },
      {
        "label": "Not Started Value",
        "value": "$9.31M",
        "sub": "Signed and waiting",
        "tone": "good"
      },
      {
        "label": "Oldest Not Started",
        "value": "796d",
        "sub": "Days in status, oldest job",
        "tone": "crit"
      },
      {
        "label": "Top Branch Concentration",
        "value": "Columbus",
        "sub": "11 jobs (16.9% of backlog)",
        "tone": "warn"
      }
    ],
    "charts": [
      {
        "id": "ch-wo-status",
        "labels": [
          "On Hold",
          "Completed",
          "Scheduled",
          "In Progress",
          "Ready to Schedule",
          "New"
        ],
        "datasets": [
          {
            "label": "Work Orders",
            "data": [
              108,
              50,
              37,
              31,
              20,
              6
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
          "Cleveland",
          "DC Metro",
          "Indianapolis",
          "Dayton",
          "Richmond"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              0,
              41,
              6,
              2,
              0,
              0,
              1,
              0,
              0,
              0,
              0
            ]
          },
          {
            "label": "Open",
            "data": [
              9,
              8,
              5,
              3,
              3,
              1,
              2,
              1,
              3,
              2,
              0
            ]
          },
          {
            "label": "On Hold",
            "data": [
              42,
              1,
              12,
              14,
              14,
              9,
              5,
              6,
              0,
              3,
              2
            ]
          },
          {
            "label": "RTS",
            "data": [
              1,
              4,
              5,
              7,
              2,
              0,
              0,
              0,
              0,
              0,
              1
            ]
          },
          {
            "label": "Scheduled",
            "data": [
              16,
              12,
              1,
              0,
              3,
              0,
              0,
              0,
              4,
              1,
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
          "Completed",
          "Ready to Schedule",
          "In Progress",
          "New"
        ],
        "datasets": [
          {
            "label": "Avg Days",
            "data": [
              84,
              31,
              21,
              15,
              12,
              0
            ]
          },
          {
            "label": "Max Days",
            "data": [
              796,
              75,
              39,
              34,
              70,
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
          "Carpentry"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              50,
              0,
              0,
              0,
              0
            ]
          },
          {
            "label": "Open",
            "data": [
              169,
              22,
              8,
              2,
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
              12,
              6,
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
              5,
              1,
              1,
              11,
              0,
              1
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
          "Nashville",
          "DC Metro",
          "Cleveland",
          "Dayton",
          "Knoxville",
          "Richmond",
          "Indianapolis"
        ],
        "datasets": [
          {
            "label": "Jobs",
            "data": [
              11,
              9,
              9,
              9,
              6,
              5,
              4,
              4,
              4,
              3,
              1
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
            68,
            0,
            42,
            1,
            16,
            8,
            0,
            9,
            10,
            2460532
          ],
          [
            "Nashville",
            66,
            41,
            1,
            4,
            12,
            5,
            0,
            1,
            7,
            3347320.98
          ],
          [
            "Columbus",
            29,
            6,
            12,
            5,
            1,
            4,
            0,
            4,
            15,
            1445096.61
          ],
          [
            "Cincinnati",
            26,
            2,
            14,
            7,
            0,
            3,
            0,
            0,
            13,
            650006
          ],
          [
            "Detroit Metro",
            22,
            0,
            14,
            2,
            3,
            3,
            0,
            0,
            11,
            3560543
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
            "Cleveland",
            8,
            1,
            5,
            0,
            0,
            2,
            0,
            2,
            7,
            1026676.99
          ],
          [
            "DC Metro",
            7,
            0,
            6,
            0,
            0,
            1,
            0,
            3,
            6,
            822614
          ],
          [
            "Indianapolis",
            7,
            0,
            0,
            0,
            4,
            3,
            0,
            0,
            2,
            182159
          ],
          [
            "Dayton",
            6,
            0,
            3,
            0,
            1,
            2,
            0,
            0,
            5,
            165606
          ],
          [
            "Richmond",
            3,
            0,
            2,
            1,
            0,
            0,
            0,
            1,
            3,
            253074.5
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
            57,
            75,
            621
          ],
          [
            "Pending Deposit",
            22,
            80,
            139
          ],
          [
            "Pending Permit",
            22,
            96,
            796
          ],
          [
            "(no sub-status)",
            3,
            134,
            232
          ],
          [
            "Homeowner Request",
            2,
            85,
            137
          ],
          [
            "Pending Material",
            1,
            232,
            232
          ],
          [
            "Pending HOA",
            1,
            76,
            76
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
            16,
            2,
            2672574
          ],
          [
            "Gutters",
            2,
            2,
            2787595
          ],
          [
            "Other",
            1,
            1,
            30926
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
            10
          ],
          [
            "In Progress",
            6
          ],
          [
            "Scheduled",
            3
          ],
          [
            "New",
            2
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
            219,
            50,
            169,
            62,
            11738489.11
          ],
          [
            "Gutters",
            22,
            0,
            22,
            22,
            5672824.57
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
            "Other",
            2,
            0,
            2,
            2,
            106591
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
            58,
            2,
            2696872,
            12,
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
            14,
            6,
            1619295,
            5,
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
            "Evan Hall",
            36,
            6,
            784376,
            29,
            1
          ],
          [
            "Nicholas Andrukat",
            8,
            7,
            647007.42,
            4,
            1
          ],
          [
            "Kristi Mitchell",
            29,
            3,
            583897,
            13,
            1
          ],
          [
            "Mark Leedy",
            36,
            18,
            403026,
            12,
            3
          ],
          [
            "Jason Crooke",
            3,
            3,
            185178.5,
            2,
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
            "Ron Saxe",
            6,
            3,
            74242,
            2,
            1
          ],
          [
            "Aaron Ellis",
            16,
            7,
            67959,
            7,
            2
          ],
          [
            "Matthew Cooke",
            3,
            3,
            47687.35,
            1,
            1
          ],
          [
            "Lisa Gibson",
            11,
            9,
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
            "Columbus",
            11,
            576637.35,
            232
          ],
          [
            "Cincinnati",
            9,
            394083,
            117
          ],
          [
            "Detroit Metro",
            9,
            3445713,
            533
          ],
          [
            "Raleigh",
            9,
            1876635,
            34
          ],
          [
            "Nashville",
            6,
            732420.98,
            15
          ],
          [
            "DC Metro",
            5,
            661194,
            796
          ],
          [
            "Cleveland",
            4,
            972963.99,
            91
          ],
          [
            "Dayton",
            4,
            131096,
            137
          ],
          [
            "Knoxville",
            4,
            158445,
            139
          ],
          [
            "Richmond",
            3,
            253074.5,
            124
          ],
          [
            "Indianapolis",
            1,
            106218,
            6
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
            "Roofing",
            "Pending Permit",
            "Marko Jovanovic",
            796,
            69162
          ],
          [
            "Job-093347",
            "Comsource Management, Inc.",
            "DC Metro",
            "Roofing",
            "Spring Hold",
            "Marko Jovanovic",
            621,
            205493
          ],
          [
            "Job-098561",
            "Compass Management Professionals",
            "Detroit Metro",
            "Roofing",
            "Spring Hold",
            "Shawn Dunnigan - INACTIVE",
            533,
            866666
          ],
          [
            "Job-098563",
            "Compass Management Professionals",
            "Detroit Metro",
            "Gutters",
            "Spring Hold",
            "Shawn Dunnigan - INACTIVE",
            533,
            866667
          ],
          [
            "Job-111825",
            "Capital Property Solutions",
            "Columbus",
            "Siding",
            "Pending Material",
            "Ron Saxe",
            232,
            74242
          ],
          [
            "Job-117156",
            "Associa On Call Tennessee Knoxville",
            "Knoxville",
            "Roofing",
            "Pending Deposit",
            "Aaron Ellis",
            139,
            67959
          ],
          [
            "Job-117331",
            "Towne Properties - Dayton",
            "Dayton",
            "Gutters",
            "",
            "Mark Leedy",
            137,
            43988
          ],
          [
            "Job-117333",
            "Towne Properties - Dayton",
            "Dayton",
            "Gutters",
            "Homeowner Request",
            "Mark Leedy",
            137,
            40460
          ],
          [
            "Job-118193",
            "United Property Associates",
            "Richmond",
            "Roofing",
            "Pending Deposit",
            "Jason Crooke",
            124,
            168762.5
          ],
          [
            "Job-118820",
            "D. Bloomington, LLC",
            "Cincinnati",
            "Roofing",
            "Pending Deposit",
            "Lisa Gibson",
            117,
            18327
          ],
          [
            "Job-120315",
            "Cedar Management Group",
            "Cleveland",
            "Siding",
            "Pending Permit",
            "Nicholas Andrukat",
            91,
            613293.42
          ],
          [
            "Job-121065",
            "Comsource Management, Inc.",
            "DC Metro",
            "Roofing",
            "Pending Permit",
            "Marko Jovanovic",
            77,
            118600
          ],
          [
            "Job-114244",
            "Village of Gambier",
            "Columbus",
            "Roofing",
            "Pending HOA",
            "Matthew Cooke",
            76,
            47687.35
          ],
          [
            "Job-117026",
            "Compass Management Professionals",
            "Detroit Metro",
            "Gutters",
            "",
            "Micah Williamson",
            75,
            21090
          ],
          [
            "Job-122629",
            "NAI Ohio Equities, LLC",
            "Columbus",
            "Roofing",
            "Pending Permit",
            "Josh Kennedy",
            49,
            81972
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
          "branch": "Columbus",
          "permits": 4
        },
        {
          "branch": "DC Metro",
          "permits": 3
        },
        {
          "branch": "Knoxville",
          "permits": 2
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
          "branch": "Richmond",
          "permits": 1
        }
      ]
    },
    "actionPlan": {
      "strategicGoal": "Convert $2.88M of trapped partial-job revenue into billable revenue, reduce $9.79M of at-risk contract value, and clear the not-started backlog without adding headcount.",
      "immediate": [
        "Roofing sweep: 16 open WOs across 2 partial jobs blocking $2.67M. Highest single-trade leverage in the book.",
        "Raleigh permit sweep: 9 pending-permit WOs concentrated at one branch. AHJ-relations problem, not a company-wide one."
      ],
      "structural": [
        "Stand up a partial-job dispatch SLA: any job that crosses 14 days with at least one Completed WO and at least one open WO triggers a daily stand-up review.",
        "Add a Permit Aging escalation path: any pending-permit WO over 14 days routes to the branch GM with a daily AHJ touchpoint requirement.",
        "Trade-specific dispatch surge for the dominant trailing trade (currently Roofing): evaluate whether sub-fleet expansion or schedule re-balance moves the number faster than headcount.",
        "Pending Sales disposition cadence: weekly meeting with the top stuck reps to triage. Most are dispositions, not deals to lose.",
        "Not-Started intake review: 65 jobs ($9.31M) sit waiting. Audit the dispatch trigger so jobs do not languish post-signature."
      ],
      "cadence": [
        "Weekly Monday Action Plan refresh: re-baseline the Immediate list every 7 days.",
        "Daily branch standup includes the Permit Aging report and any RAS WO over 30 days.",
        "Bi-weekly partial-job review: walk the trailing-trades table with the production scheduler.",
        "Monthly Salesperson View read: surface the top stuck reps to sales leadership for joint disposition.",
        "Quarterly Trade Analysis read: validate that Roofing-to-Gutters cadence still matches install volume."
      ],
      "bottomLine": "The book is healthy in volume terms. The drag is in the middle of the funnel: partial jobs trap $2.88M, holds are concentrated in permits, and the not-started cohort needs an intake audit. The fix list is operational, not strategic. The top three workstreams (RTS dispatch, RAS re-dispatch, permit sweep) move the number without adding headcount."
    }
  },
  "INSTALLS_YTD": {
    "_source": "calculator/installs-ytd.js v1.0-rules-encoded",
    "title": "Residential Installs YTD",
    "subtitle": "Invoiced Jobs - Jan 08, 2026 - Dec 07, 2026 - De-Duplicated at Job Level - 433 Jobs - 11 Markets - 14 PMs",
    "generated": "2026-12-08",
    "headerMeta": {
      "trueRevenue": 54125994.36,
      "uniqueJobs": 433,
      "markets": 11,
      "pms": 14,
      "medianComplete": 56.7,
      "avgStart": 62.7,
      "multiTradeJobs": 48,
      "singleTradeJobs": 385,
      "multiTradePct": 11.1,
      "lastBuild": "2026-12-08T14:04:20.198Z"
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
        "value": "$54.13M",
        "sub": "433 unique jobs invoiced"
      },
      {
        "label": "Avg Contract Value",
        "value": "$125,002",
        "sub": "Per job (deduped)"
      },
      {
        "label": "Median Days to Complete",
        "value": "56.7d",
        "sub": "Job-level median"
      },
      {
        "label": "Avg Days to Start",
        "value": "62.7d",
        "sub": "Sale to crew on-site"
      },
      {
        "label": "Multi-Trade Jobs",
        "value": "48",
        "sub": "11.1% of book"
      },
      {
        "label": "Single-Trade Jobs",
        "value": "385",
        "sub": "88.9% of book"
      }
    ],
    "kpisMultiTrade": [
      {
        "label": "Multi-Trade Avg Contract",
        "value": "$272,571",
        "sub": "+155.7% vs single-trade"
      },
      {
        "label": "Single-Trade Avg Contract",
        "value": "$106,604",
        "sub": "Baseline ticket"
      },
      {
        "label": "Completion Time Gap",
        "value": "+19.6d",
        "sub": "MT 73.0d vs ST 53.4d"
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
        "rev": 1094197.56,
        "jobs": 9,
        "med": 84.6,
        "start": 84.1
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
              1094197.56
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
              9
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
              84.6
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
              84.1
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
              48
            ]
          },
          {
            "label": "Single-Trade",
            "data": [
              385
            ]
          }
        ]
      },
      {
        "id": "ch_combos",
        "labels": [
          "Gutters + Roofing",
          "Roofing + Siding",
          "Other + Roofing",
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
              37,
              3,
              2,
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
              13.3,
              5.6,
              1.1,
              18.4,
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
              99.9,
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
              62.4,
              53.4,
              41.6,
              75.1,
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
              11502390.7,
              8983069.25,
              5781282.55,
              4939787.93,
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
              67.6,
              53.4,
              41.7,
              70.5,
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
              9136055.71,
              6660730.16,
              5684414.01,
              3909122.27,
              2627711.06,
              2296576.93,
              1990330.36,
              1591187.99,
              1473034.38,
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
                "x": 69.4,
                "y": 9136055.71,
                "wos": 207,
                "name": "Ryan Wolf"
              },
              {
                "x": 60.7,
                "y": 6660730.16,
                "wos": 198,
                "name": "Bryan Paquin-INACTIVE"
              },
              {
                "x": 48.6,
                "y": 5684414.01,
                "wos": 177,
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
                "x": 65.5,
                "y": 1990330.36,
                "wos": 12,
                "name": "Shawn Marlow"
              },
              {
                "x": 43.4,
                "y": 1591187.99,
                "wos": 72,
                "name": "(Unassigned)"
              },
              {
                "x": 28.8,
                "y": 1473034.38,
                "wos": 70,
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
              46795705.69,
              3618786.11,
              2725393.8,
              527233.99,
              245969.73,
              212905.04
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
              64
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
              294,
              129,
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
              58.7,
              49.7,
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
              11.9,
              10.1,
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
                "x": 58.7,
                "y": 145573.39,
                "jobs": 294,
                "name": "Lisa Gibson"
              },
              {
                "x": 49.7,
                "y": 82263.37,
                "jobs": 129,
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
            75,
            11502390.7,
            153365.21,
            67.6,
            74.6,
            13.3,
            99.9,
            62.4
          ],
          [
            "Raleigh",
            71,
            8983069.25,
            126522.1,
            53.4,
            59.3,
            5.6,
            63,
            53.4
          ],
          [
            "Cleveland",
            95,
            5781282.55,
            60855.61,
            41.7,
            57.8,
            1.1,
            73.6,
            41.6
          ],
          [
            "Cincinnati",
            49,
            4939787.93,
            100812,
            70.5,
            83.4,
            18.4,
            70.4,
            75.1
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
            207,
            61,
            9136055.71,
            44135.53,
            69.4,
            74.3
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
            177,
            81,
            5684414.01,
            32115.33,
            48.6,
            59.7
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
            12,
            11,
            1990330.36,
            165860.86,
            65.5,
            83.8
          ],
          [
            "(Unassigned)",
            72,
            57,
            1591187.99,
            22099.83,
            43.4,
            52.4
          ],
          [
            "Daniel Wallace",
            70,
            11,
            1473034.38,
            21043.35,
            28.8,
            25.6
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
            1292,
            46795705.69,
            36219.59,
            63.6
          ],
          [
            "Gutters",
            85,
            3618786.11,
            42573.95,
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
            "Windows",
            6,
            245969.73,
            40994.96,
            132.5
          ],
          [
            "Other",
            8,
            212905.04,
            26613.13,
            64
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
            294,
            42798577.24,
            145573.39,
            "58.7d",
            "63.4d",
            11.9,
            145573.39
          ],
          [
            "RaShauna Watts-INACTIVE",
            129,
            10611975.13,
            82263.37,
            "49.7d",
            "59.4d",
            10.1,
            82263.37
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
            70,
            52,
            8,
            8,
            53,
            2,
            1,
            9,
            41,
            10,
            294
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
            7,
            25,
            25,
            8,
            1,
            21,
            2,
            5,
            5,
            26,
            4,
            129
          ],
          [
            "Total",
            49,
            95,
            79,
            17,
            9,
            75,
            4,
            6,
            14,
            71,
            14,
            433
          ]
        ]
      }
    ],
    "commentary": {
      "areasOfConcern": [
        "Multi-trade penalty is severe in 2 markets: Detroit Metro MT 99.9d vs ST 62.4d, Cleveland MT 73.6d vs ST 41.6d.",
        "Days to Start averages 62.7 days company-wide and 83.4 days in Cincinnati (a sold job sits weeks before a crew touches it)."
      ],
      "watchList": [
        "RaShauna Watts-INACTIVE creates 129 jobs at $82,263 average contract and 10.1% multi-trade attach, well below the top creator."
      ],
      "positivesToBuildOn": [
        "October delivered $9.34M across 48 invoiced jobs at 57.6-day median complete, the highest revenue month and one of the fastest cycles of the year.",
        "Cleveland hits 41.7-day median complete and a $60,856 average contract on 95 jobs.",
        "Multi-trade jobs carry a $272,571 average contract versus $106,604 for single-trade, a 156% revenue lift per job."
      ]
    }
  }
};
