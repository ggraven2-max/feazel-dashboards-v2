/* AUTO-GENERATED — do not edit. Generated 2026-12-14T14:04:26.221Z (service) */
window.FZ = window.FZ || {};
window.FZ.data = {
  "_meta": {
    "builtAt": "2026-12-14T14:04:26.221Z",
    "pipelineVersion": "2.0.0",
    "lob": "service",
    "lastBuiltProjects": [
      "revenue-forecast",
      "service-calls"
    ],
    "projects": [
      {
        "id": "revenue-forecast",
        "version": "V5-baseline-2026-05-04-shell-1.1",
        "elapsedMs": 663,
        "builtAt": "2026-12-14T14:04:26.221Z"
      },
      {
        "id": "service-calls",
        "version": "Service-Calls-v1.1-2026-05-07",
        "elapsedMs": 1010,
        "builtAt": "2026-12-14T14:04:26.221Z"
      }
    ]
  },
  "REVENUE_FORECAST": {
    "_source": "calculator/revenue-forecast-service.js Service-v1.0-2026-05-06",
    "title": "Service Revenue Forecast",
    "subtitle": "Service-v1 · Budget-anchored forecast · Data through 2026-12-11",
    "runDate": "2026-12-14",
    "methodologyLock": {
      "version": "Service-v1.0-2026-05-06",
      "lockedOn": "2026-05-06",
      "items": [
        "Annual budget $6.80M (sourced from 2026 Service Budget XLSX)",
        "Revenue = NetSuite invoiced revenue (Type = Invoice, Date in FY)",
        "Annualized pace = (YTD revenue / months elapsed) × 12",
        "Plan-rest forecast = YTD actual + monthly plan for remaining months",
        "Profitability cost mix sourced from GregProfitabilityServiceResults*.csv"
      ]
    },
    "kpis": [
      {
        "label": "Invoiced YTD",
        "value": "$6.98M",
        "sub": "12 months elapsed · 6888 invoices"
      },
      {
        "label": "YTD vs Plan",
        "value": "+$42K",
        "sub": "Plan YTD: $6.94M",
        "trend": "positive"
      },
      {
        "label": "Annualized Pace",
        "value": "$6.98M",
        "sub": "YTD × 12/12",
        "trend": "positive"
      },
      {
        "label": "Plan-Rest Forecast",
        "value": "$6.98M",
        "sub": "YTD actual + remaining-month plan"
      },
      {
        "label": "Annual Budget",
        "value": "$6.8M",
        "sub": "2026 Service plan"
      },
      {
        "label": "Forecast vs Budget",
        "value": "+$184K",
        "sub": "0.0% uplift needed",
        "trend": "positive"
      },
      {
        "label": "Last Month Revenue",
        "value": "$407K",
        "sub": "December 2026"
      },
      {
        "label": "Last Month vs Plan",
        "value": "$-17,659",
        "sub": "Plan: $424K"
      }
    ],
    "execSummary": {
      "budget": 6800179.48,
      "modelAnnualInvoiced": 6983900.280000025,
      "gap": 183720.80000002496,
      "narrative": "12 months of FY2026 Service activity reported, $6.98M invoiced YTD. Run-rate annualizes to $6.98M against the $6.8M plan, a $184K lead."
    },
    "monthRevenue": {
      "january": {
        "label": "January",
        "invoiced": 434089.77000000025,
        "budget": 461401.71,
        "gap": -27311.93999999977
      },
      "february": {
        "label": "February",
        "invoiced": 412095.43,
        "budget": 363591.85,
        "gap": 48503.580000000016
      },
      "march": {
        "label": "March",
        "invoiced": 617919.8800000002,
        "budget": 615966.1746066653,
        "gap": 1953.705393334967
      },
      "april": {
        "label": "April",
        "invoiced": 613096.8999999998,
        "budget": 480636.8053489713,
        "gap": 132460.0946510285
      },
      "may": {
        "label": "May",
        "invoiced": 604498.2100000003,
        "budget": 910406.9363225256,
        "gap": -305908.7263225253
      },
      "june": {
        "label": "June",
        "invoiced": 686672.0700000001,
        "budget": 626060.4024353181,
        "gap": 60611.667564681964
      },
      "july": {
        "label": "July",
        "invoiced": 654209.1300000001,
        "budget": 567463.4730525267,
        "gap": 86745.65694747341
      },
      "august": {
        "label": "August",
        "invoiced": 699253.2200000002,
        "budget": 647749.3443287316,
        "gap": 51503.87567126856
      },
      "september": {
        "label": "September",
        "invoiced": 623406.29,
        "budget": 578096.2729940619,
        "gap": 45310.017005938105
      },
      "october": {
        "label": "October",
        "invoiced": 611719.6099999998,
        "budget": 765976.1409289142,
        "gap": -154256.53092891444
      },
      "november": {
        "label": "November",
        "invoiced": 620287.2699999996,
        "budget": 500371.7714224677,
        "gap": 119915.49857753183
      },
      "december": {
        "label": "December",
        "invoiced": 406652.49999999994,
        "budget": 424311.64,
        "gap": -17659.140000000072
      }
    },
    "weeklyTargetsHeader": {
      "avgWeeklyNeed": 130772.68230769232,
      "recent4WkAvg": 0,
      "gap": 0
    },
    "budgetRecoveryHeader": {
      "fullYearBudget": 6800179.48,
      "gap": 0,
      "upliftPct": 0,
      "aprilGap": 132460.0946510285,
      "q1OriginalBudget": 1440959.7346066653,
      "q1Actual": 1464105.0800000005,
      "q1Shortfall": 23145.345393335214,
      "recoveryRatio": 0
    },
    "profitabilitySummary": {
      "combinedGP": 1129071.6600000013,
      "combinedGP_pct": 50.26223938841049,
      "combinedRevenue": 2246361.6300000027,
      "y2025_GP_pct": 0,
      "y2025_revenue": 0,
      "y2025_jobs": 0,
      "y2026_GP_pct": 50.26223938841049,
      "y2026_revenue": 2246361.6300000027,
      "y2026_jobs": 1314,
      "materialCost": 361425.6900000007,
      "laborCost": 724967.9799999997,
      "otherCost": 27872.55999999999,
      "commissions": 63905.65000000003,
      "materialPctContract": 16.089381387804433,
      "laborPctContract": 32.27298625110503,
      "otherPctContract": 1.2407868629771759,
      "commissionPctContract": 2.8448513875301527,
      "sourceFile": "GregProfitabilityServiceResults-2026-12-14.csv",
      "jobsParsed": 1314
    },
    "profitabilityByJobType": [
      {
        "key": "Repair",
        "jobs": 614,
        "revenue": 1610913.1800000009,
        "expenses": 838172.0599999997,
        "gross_profit": 772741.1200000003,
        "material": 289657.8099999999,
        "labor": 528749.5,
        "other": 18893.639999999996,
        "commission": 63213.49000000003,
        "contract": 1627006.7900000005,
        "gp_pct": 47.969135121236015
      },
      {
        "key": "T&M",
        "jobs": 687,
        "revenue": 619823.45,
        "expenses": 267157.45999999996,
        "gross_profit": 352665.9899999996,
        "material": 67645.88999999996,
        "labor": 188418.71999999997,
        "other": 8978.92,
        "commission": 0,
        "contract": 613932.45,
        "gp_pct": 56.89781340154194
      },
      {
        "key": "Warranty",
        "jobs": 13,
        "revenue": 15625,
        "expenses": 11960.45,
        "gross_profit": 3664.5499999999997,
        "material": 4121.99,
        "labor": 7799.76,
        "other": 0,
        "commission": 692.16,
        "contract": 15275,
        "gp_pct": 23.45312
      }
    ],
    "profitabilityByMarket": [
      {
        "key": "Columbus",
        "jobs": 508,
        "revenue": 877633.7400000001,
        "expenses": 449123.4700000003,
        "gross_profit": 428510.27,
        "material": 156160.99999999983,
        "labor": 280375.9200000001,
        "other": 9248.51,
        "commission": 35102.659999999996,
        "contract": 880475.6900000001,
        "gp_pct": 48.82563767432186
      },
      {
        "key": "Detroit Metro",
        "jobs": 157,
        "revenue": 542143.97,
        "expenses": 273554.28,
        "gross_profit": 268589.6899999998,
        "material": 67474.29000000001,
        "labor": 192073.93,
        "other": 14004.14,
        "commission": 10974.060000000001,
        "contract": 552745.97,
        "gp_pct": 49.54213361443453
      },
      {
        "key": "Cincinnati",
        "jobs": 251,
        "revenue": 248330.1,
        "expenses": 153194.92999999993,
        "gross_profit": 95135.17000000003,
        "material": 44412.950000000026,
        "labor": 109241.53,
        "other": 0,
        "commission": 1987.43,
        "contract": 246432.1,
        "gp_pct": 38.30996323039375
      },
      {
        "key": "Raleigh",
        "jobs": 193,
        "revenue": 216968.91999999998,
        "expenses": 93335.36000000003,
        "gross_profit": 123633.55999999997,
        "material": 18400.03000000001,
        "labor": 70610.8,
        "other": 4114.17,
        "commission": 1431.8500000000001,
        "contract": 216783.86,
        "gp_pct": 56.98215209809773
      },
      {
        "key": "DC Metro",
        "jobs": 60,
        "revenue": 129255.84,
        "expenses": 38744.249999999985,
        "gross_profit": 90511.59000000001,
        "material": 29783.749999999996,
        "labor": 8470,
        "other": 0,
        "commission": 5627.1900000000005,
        "contract": 127569.48999999999,
        "gp_pct": 70.02514547891995
      },
      {
        "key": "Dayton",
        "jobs": 37,
        "revenue": 65787.33,
        "expenses": 40855.52000000001,
        "gross_profit": 24931.809999999994,
        "material": 11634.069999999998,
        "labor": 29473.98,
        "other": 38.3,
        "commission": 2280.34,
        "contract": 65787.33,
        "gp_pct": 37.89758605494401
      },
      {
        "key": "Cleveland",
        "jobs": 28,
        "revenue": 53660.23,
        "expenses": 20308.77,
        "gross_profit": 33351.46000000001,
        "material": 15056.519999999997,
        "labor": 5204.92,
        "other": 226.39000000000001,
        "commission": 1588.98,
        "contract": 53792.090000000004,
        "gp_pct": 62.15303214317196
      },
      {
        "key": "Nashville-Music City",
        "jobs": 46,
        "revenue": 52822.409999999996,
        "expenses": 14622.279999999997,
        "gross_profit": 38200.12999999999,
        "material": 7281.380000000001,
        "labor": 7361,
        "other": 100,
        "commission": 3935.17,
        "contract": 52868.62,
        "gp_pct": 72.3180369846813
      },
      {
        "key": "Richmond",
        "jobs": 23,
        "revenue": 43341.39,
        "expenses": 24076.129999999997,
        "gross_profit": 19265.26,
        "material": 8599.419999999998,
        "labor": 15360,
        "other": 41.05,
        "commission": 178.5,
        "contract": 43341.39,
        "gp_pct": 44.45002802171319
      },
      {
        "key": "Indianapolis",
        "jobs": 4,
        "revenue": 5025,
        "expenses": 5387.589999999999,
        "gross_profit": -362.5900000000001,
        "material": 1005.7900000000001,
        "labor": 4425,
        "other": 0,
        "commission": 0,
        "contract": 5025,
        "gp_pct": -7.215721393034828
      },
      {
        "key": "Grand Rapids",
        "jobs": 2,
        "revenue": 3901.7,
        "expenses": 1470.1000000000001,
        "gross_profit": 2431.5999999999995,
        "material": 674.2,
        "labor": 695.9,
        "other": 100,
        "commission": 275.55,
        "contract": 3901.7,
        "gp_pct": 62.32155214393724
      },
      {
        "key": "Knoxville",
        "jobs": 2,
        "revenue": 3550,
        "expenses": 2188.77,
        "gross_profit": 1361.23,
        "material": 763.77,
        "labor": 1425,
        "other": 0,
        "commission": 96,
        "contract": 3550,
        "gp_pct": 38.344507042253525
      },
      {
        "key": "Greenville",
        "jobs": 1,
        "revenue": 2941,
        "expenses": 128.39,
        "gross_profit": 2812.61,
        "material": 128.39,
        "labor": 0,
        "other": 0,
        "commission": 427.92,
        "contract": 2941,
        "gp_pct": 95.63447806868413
      },
      {
        "key": "NOVA",
        "jobs": 1,
        "revenue": 500,
        "expenses": 250,
        "gross_profit": 250,
        "material": 0,
        "labor": 250,
        "other": 0,
        "commission": 0,
        "contract": 500,
        "gp_pct": 50
      },
      {
        "key": "Nashville-Feazel",
        "jobs": 1,
        "revenue": 500,
        "expenses": 50.13,
        "gross_profit": 449.87,
        "material": 50.13,
        "labor": 0,
        "other": 0,
        "commission": 0,
        "contract": 500,
        "gp_pct": 89.974
      }
    ],
    "profitabilityByJobType2025": [],
    "profitabilityByMarket2025": [],
    "profitabilityByTrade": [
      {
        "key": "Roofing",
        "jobs": 1026,
        "revenue": 1773571.0700000015,
        "expenses": 857427.6499999998,
        "gross_profit": 916143.4200000003,
        "material": 298198.0900000002,
        "labor": 544910.89,
        "other": 11914.73,
        "commission": 57714.220000000016,
        "contract": 1774672.5400000014,
        "gp_pct": 51.65529791822774
      },
      {
        "key": "Siding",
        "jobs": 119,
        "revenue": 208543.52000000002,
        "expenses": 113148.28999999995,
        "gross_profit": 95395.23000000004,
        "material": 24431.170000000002,
        "labor": 75806.56,
        "other": 12878.019999999999,
        "commission": 1219.1399999999999,
        "contract": 218648.85000000003,
        "gp_pct": 45.74355990538571
      },
      {
        "key": "Gutters",
        "jobs": 130,
        "revenue": 167441.30000000002,
        "expenses": 90569.96999999999,
        "gross_profit": 76871.33,
        "material": 18934.959999999995,
        "labor": 68259.35,
        "other": 2772.76,
        "commission": 1124,
        "contract": 164346.30000000002,
        "gp_pct": 45.909420196809265
      },
      {
        "key": "(unassigned)",
        "jobs": 24,
        "revenue": 56897.96,
        "expenses": 39670.01999999999,
        "gross_profit": 17227.94,
        "material": 16618.73,
        "labor": 22770.379999999997,
        "other": 307.05,
        "commission": 1985.74,
        "contract": 58238.77,
        "gp_pct": 30.278660254251644
      },
      {
        "key": "Masonry",
        "jobs": 6,
        "revenue": 25300.78,
        "expenses": 11430.56,
        "gross_profit": 13870.220000000001,
        "material": 1370.5600000000002,
        "labor": 10060,
        "other": 0,
        "commission": 1862.55,
        "contract": 25300.78,
        "gp_pct": 54.82131380929759
      },
      {
        "key": "Other",
        "jobs": 4,
        "revenue": 9067,
        "expenses": 2328.08,
        "gross_profit": 6738.92,
        "material": 936.78,
        "labor": 1380.8,
        "other": 0,
        "commission": 0,
        "contract": 9067,
        "gp_pct": 74.3235910444469
      },
      {
        "key": "Carpentry",
        "jobs": 3,
        "revenue": 3300,
        "expenses": 954.82,
        "gross_profit": 2345.1800000000003,
        "material": 174.82,
        "labor": 780,
        "other": 0,
        "commission": 0,
        "contract": 3300,
        "gp_pct": 71.06606060606062
      },
      {
        "key": "Windows",
        "jobs": 2,
        "revenue": 2240,
        "expenses": 1760.5800000000002,
        "gross_profit": 479.4199999999999,
        "material": 760.5799999999999,
        "labor": 1000,
        "other": 0,
        "commission": 0,
        "contract": 2640,
        "gp_pct": 21.402678571428567
      }
    ],
    "pipelineSnapshot": {
      "stages": [],
      "totalJobs": 0,
      "totalValue": 0
    },
    "commentary": {
      "actionableRecommendations": [
        "Service tracking ahead of plan by $184K. Hold pace."
      ],
      "strategyHighlights": []
    },
    "tables": [
      {
        "id": "sv-monthly-rollup",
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
            "label": "# Inv.",
            "num": true
          }
        ],
        "rows": [
          [
            "January",
            "$434K",
            "$461K",
            "$-27,312",
            519
          ],
          [
            "February",
            "$412K",
            "$364K",
            "+$49K",
            505
          ],
          [
            "March",
            "$618K",
            "$616K",
            "+$2K",
            753
          ],
          [
            "April",
            "$613K",
            "$481K",
            "+$132K",
            595
          ],
          [
            "May",
            "$604K",
            "$910K",
            "$-305,909",
            640
          ],
          [
            "June",
            "$687K",
            "$626K",
            "+$61K",
            653
          ],
          [
            "July",
            "$654K",
            "$567K",
            "+$87K",
            628
          ],
          [
            "August",
            "$699K",
            "$648K",
            "+$52K",
            699
          ],
          [
            "September",
            "$623K",
            "$578K",
            "+$45K",
            540
          ],
          [
            "October",
            "$612K",
            "$766K",
            "$-154,257",
            593
          ],
          [
            "November",
            "$620K",
            "$500K",
            "+$120K",
            450
          ],
          [
            "December",
            "$407K",
            "$424K",
            "$-17,659",
            313
          ]
        ]
      },
      {
        "id": "sv-by-branch",
        "title": "YTD Invoiced by Branch",
        "headers": [
          "Branch",
          {
            "label": "Invoiced",
            "num": true
          },
          {
            "label": "# Inv.",
            "num": true
          }
        ],
        "rows": [
          [
            "Columbus",
            "$2.23M",
            2185
          ],
          [
            "Detroit",
            "$1.74M",
            1176
          ],
          [
            "Raleigh",
            "$939K",
            1184
          ],
          [
            "Cincinnati",
            "$644K",
            949
          ],
          [
            "DC Metro",
            "$566K",
            341
          ],
          [
            "Cleveland",
            "$322K",
            456
          ],
          [
            "Nashville-Music City",
            "$198K",
            222
          ],
          [
            "Richmond",
            "$156K",
            140
          ],
          [
            "Dayton",
            "$141K",
            173
          ],
          [
            "Indianapolis",
            "$35K",
            45
          ],
          [
            "Nashville-Feazel",
            "$5K",
            3
          ],
          [
            "Grand Rapids",
            "$5K",
            4
          ],
          [
            "Greenville",
            "$5K",
            3
          ],
          [
            "Knoxville",
            "$2K",
            7
          ]
        ]
      }
    ],
    "charts": [
      {
        "id": "sv-rev-vs-plan",
        "title": "Monthly Revenue vs Plan",
        "labels": [
          "Jan 2026",
          "Feb 2026",
          "Mar 2026",
          "Apr 2026",
          "May 2026",
          "Jun 2026",
          "Jul 2026",
          "Aug 2026",
          "Sep 2026",
          "Oct 2026",
          "Nov 2026",
          "Dec 2026"
        ],
        "datasets": [
          {
            "type": "bar",
            "label": "Invoiced",
            "data": [
              434089.77000000025,
              412095.43,
              617919.8800000002,
              613096.8999999998,
              604498.2100000003,
              686672.0700000001,
              654209.1300000001,
              699253.2200000002,
              623406.29,
              611719.6099999998,
              620287.2699999996,
              406652.49999999994
            ],
            "backgroundColor": "#16a085"
          },
          {
            "type": "bar",
            "label": "Plan",
            "data": [
              461401.71,
              363591.85,
              615966.1746066653,
              480636.8053489713,
              910406.9363225256,
              626060.4024353181,
              567463.4730525267,
              647749.3443287316,
              578096.2729940619,
              765976.1409289142,
              500371.7714224677,
              424311.64
            ],
            "backgroundColor": "#1f2d4b"
          }
        ],
        "config": {
          "type": "bar",
          "data": {
            "labels": [
              "Jan 2026",
              "Feb 2026",
              "Mar 2026",
              "Apr 2026",
              "May 2026",
              "Jun 2026",
              "Jul 2026",
              "Aug 2026",
              "Sep 2026",
              "Oct 2026",
              "Nov 2026",
              "Dec 2026"
            ],
            "datasets": [
              {
                "label": "Invoiced",
                "data": [
                  434089.77000000025,
                  412095.43,
                  617919.8800000002,
                  613096.8999999998,
                  604498.2100000003,
                  686672.0700000001,
                  654209.1300000001,
                  699253.2200000002,
                  623406.29,
                  611719.6099999998,
                  620287.2699999996,
                  406652.49999999994
                ],
                "backgroundColor": "#16a085",
                "borderRadius": 4
              },
              {
                "label": "Plan",
                "data": [
                  461401.71,
                  363591.85,
                  615966.1746066653,
                  480636.8053489713,
                  910406.9363225256,
                  626060.4024353181,
                  567463.4730525267,
                  647749.3443287316,
                  578096.2729940619,
                  765976.1409289142,
                  500371.7714224677,
                  424311.64
                ],
                "backgroundColor": "#1f2d4b",
                "borderRadius": 4
              }
            ]
          }
        }
      }
    ],
    "monthsLabel": [
      "Jan 2026",
      "Feb 2026",
      "Mar 2026",
      "Apr 2026",
      "May 2026",
      "Jun 2026",
      "Jul 2026",
      "Aug 2026",
      "Sep 2026",
      "Oct 2026",
      "Nov 2026",
      "Dec 2026"
    ],
    "budgetInv": [
      461401.71,
      363591.85,
      615966.1746066653,
      480636.8053489713,
      910406.9363225256,
      626060.4024353181,
      567463.4730525267,
      647749.3443287316,
      578096.2729940619,
      765976.1409289142,
      500371.7714224677,
      424311.64
    ],
    "revModel": [
      434089.77000000025,
      412095.43,
      617919.8800000002,
      613096.8999999998,
      604498.2100000003,
      686672.0700000001,
      654209.1300000001,
      699253.2200000002,
      623406.29,
      611719.6099999998,
      620287.2699999996,
      406652.49999999994
    ],
    "revFromKnown": [
      434089.77000000025,
      412095.43,
      617919.8800000002,
      613096.8999999998,
      604498.2100000003,
      686672.0700000001,
      654209.1300000001,
      699253.2200000002,
      623406.29,
      611719.6099999998,
      620287.2699999996,
      406652.49999999994
    ],
    "requiredSales": [
      461401.71,
      363591.85,
      615966.1746066653,
      480636.8053489713,
      910406.9363225256,
      626060.4024353181,
      567463.4730525267,
      647749.3443287316,
      578096.2729940619,
      765976.1409289142,
      500371.7714224677,
      424311.64
    ],
    "backlogData": [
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
    "netsuiteInvoiced": {
      "source": "ServiceInvoicedYTDResults-2026-12-14.csv",
      "format": "per-invoice",
      "totalInvoiced": 6983900.280000025,
      "invoiceCount": 6888,
      "monthly": [
        434089.77000000025,
        412095.43,
        617919.8800000002,
        613096.8999999998,
        604498.2100000003,
        686672.0700000001,
        654209.1300000001,
        699253.2200000002,
        623406.29,
        611719.6099999998,
        620287.2699999996,
        406652.49999999994
      ],
      "byBranch": {
        "Cincinnati": {
          "invoiced": 644295.17,
          "count": 949
        },
        "Raleigh": {
          "invoiced": 938566.3200000043,
          "count": 1184
        },
        "DC Metro": {
          "invoiced": 566310.61,
          "count": 341
        },
        "Dayton": {
          "invoiced": 141368.14,
          "count": 173
        },
        "Detroit": {
          "invoiced": 1738288.6099999999,
          "count": 1176
        },
        "Columbus": {
          "invoiced": 2226697.89,
          "count": 2185
        },
        "Richmond": {
          "invoiced": 156323.44,
          "count": 140
        },
        "Nashville-Music City": {
          "invoiced": 198117.24,
          "count": 222
        },
        "Indianapolis": {
          "invoiced": 34645,
          "count": 45
        },
        "Cleveland": {
          "invoiced": 322228.9799999999,
          "count": 456
        },
        "Knoxville": {
          "invoiced": 2350,
          "count": 7
        },
        "Grand Rapids": {
          "invoiced": 4901.7,
          "count": 4
        },
        "Greenville": {
          "invoiced": 4557.18,
          "count": 3
        },
        "Nashville-Feazel": {
          "invoiced": 5250,
          "count": 3
        }
      },
      "latestInvoiceDate": "2026-12-11"
    },
    "installServiceOverlap": {
      "sourceFile": "All Jobs with WOs and SAs-2026-12-14-09-00-06.xlsx",
      "rowCount": 24762,
      "totals": {
        "installJobs": 5710,
        "installJobsWithSvc": 832,
        "installAccounts": 5187,
        "installAccountsWithSvc": 561,
        "repairWOsAtInstallAccts": 8126,
        "hoursAtInstallAccts": 0,
        "avgHoursPerWO": 0,
        "repairAmtAtInstallAccts": 5881005
      },
      "buckets": {
        "<1h": 0,
        "1-2h": 0,
        "2-4h": 0,
        "4-8h": 0,
        ">8h": 0
      },
      "branchRows": [
        {
          "branch": "Columbus",
          "installJobs": 2115,
          "installJobsWithSvc": 332,
          "repairWOs": 2354,
          "hours": 0,
          "repairAmt": 1389005.570000002
        },
        {
          "branch": "Detroit",
          "installJobs": 793,
          "installJobsWithSvc": 101,
          "repairWOs": 1356,
          "hours": 0,
          "repairAmt": 1387899.0899999999
        },
        {
          "branch": "Cleveland",
          "installJobs": 684,
          "installJobsWithSvc": 90,
          "repairWOs": 557,
          "hours": 0,
          "repairAmt": 649111.5299999999
        },
        {
          "branch": "Raleigh",
          "installJobs": 250,
          "installJobsWithSvc": 68,
          "repairWOs": 1979,
          "hours": 0,
          "repairAmt": 1051321.84
        },
        {
          "branch": "Cincinnati",
          "installJobs": 320,
          "installJobsWithSvc": 60,
          "repairWOs": 1125,
          "hours": 0,
          "repairAmt": 378569.13
        },
        {
          "branch": "DC Metro",
          "installJobs": 372,
          "installJobsWithSvc": 49,
          "repairWOs": 275,
          "hours": 0,
          "repairAmt": 665783
        },
        {
          "branch": "Nashville",
          "installJobs": 319,
          "installJobsWithSvc": 46,
          "repairWOs": 91,
          "hours": 0,
          "repairAmt": 34974
        },
        {
          "branch": "Dayton",
          "installJobs": 245,
          "installJobsWithSvc": 31,
          "repairWOs": 210,
          "hours": 0,
          "repairAmt": 69935
        },
        {
          "branch": "Richmond",
          "installJobs": 263,
          "installJobsWithSvc": 31,
          "repairWOs": 119,
          "hours": 0,
          "repairAmt": 220526.25
        },
        {
          "branch": "Knoxville",
          "installJobs": 186,
          "installJobsWithSvc": 13,
          "repairWOs": 10,
          "hours": 0,
          "repairAmt": 5800
        },
        {
          "branch": "Indianapolis",
          "installJobs": 7,
          "installJobsWithSvc": 6,
          "repairWOs": 43,
          "hours": 0,
          "repairAmt": 21980
        },
        {
          "branch": "Grand Rapids",
          "installJobs": 42,
          "installJobsWithSvc": 3,
          "repairWOs": 5,
          "hours": 0,
          "repairAmt": 6100
        },
        {
          "branch": "Greenville",
          "installJobs": 114,
          "installJobsWithSvc": 2,
          "repairWOs": 2,
          "hours": 0,
          "repairAmt": 0
        }
      ],
      "tradeRows": [
        {
          "trade": "Roofing",
          "installJobs": 3934,
          "installJobsWithSvc": 566,
          "repairWOs": 6890,
          "hours": 0,
          "repairAmt": 4911915.190000001
        },
        {
          "trade": "Gutters",
          "installJobs": 1109,
          "installJobsWithSvc": 158,
          "repairWOs": 609,
          "hours": 0,
          "repairAmt": 436701.55999999994
        },
        {
          "trade": "Siding",
          "installJobs": 424,
          "installJobsWithSvc": 69,
          "repairWOs": 470,
          "hours": 0,
          "repairAmt": 420498.4199999999
        },
        {
          "trade": "Windows",
          "installJobs": 57,
          "installJobsWithSvc": 9,
          "repairWOs": 86,
          "hours": 0,
          "repairAmt": 54148.23999999999
        },
        {
          "trade": "Other",
          "installJobs": 12,
          "installJobsWithSvc": 8,
          "repairWOs": 37,
          "hours": 0,
          "repairAmt": 20775
        },
        {
          "trade": "Masonry",
          "installJobs": 34,
          "installJobsWithSvc": 7,
          "repairWOs": 19,
          "hours": 0,
          "repairAmt": 24835
        },
        {
          "trade": "Rack Mounted Solar",
          "installJobs": 37,
          "installJobsWithSvc": 4,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "trade": "Flat Roof",
          "installJobs": 17,
          "installJobsWithSvc": 4,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "trade": "Skylights",
          "installJobs": 13,
          "installJobsWithSvc": 3,
          "repairWOs": 1,
          "hours": 0,
          "repairAmt": 4400
        },
        {
          "trade": "Carpentry",
          "installJobs": 9,
          "installJobsWithSvc": 2,
          "repairWOs": 9,
          "hours": 0,
          "repairAmt": 6450
        },
        {
          "trade": "Metal",
          "installJobs": 32,
          "installJobsWithSvc": 1,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "trade": "Painting",
          "installJobs": 19,
          "installJobsWithSvc": 1,
          "repairWOs": 4,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "trade": "GAF Solar",
          "installJobs": 6,
          "installJobsWithSvc": 0,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "trade": "Door",
          "installJobs": 0,
          "installJobsWithSvc": 0,
          "repairWOs": 1,
          "hours": 0,
          "repairAmt": 1282
        },
        {
          "trade": "Electrical",
          "installJobs": 4,
          "installJobsWithSvc": 0,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "trade": "Stucco",
          "installJobs": 2,
          "installJobsWithSvc": 0,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "trade": "Insulation",
          "installJobs": 1,
          "installJobsWithSvc": 0,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        }
      ],
      "accountRows": [
        {
          "account": "Amy Schmitz",
          "installJobs": 1,
          "installAmt": 20233.66,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Anika Busby",
          "installJobs": 1,
          "installAmt": 27850,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Towne Properties - Northern Kentucky",
          "installJobs": 5,
          "installAmt": 204646,
          "repairWOs": 81,
          "hours": 0,
          "repairAmt": 26345
        },
        {
          "account": "Mark Beers",
          "installJobs": 1,
          "installAmt": 23354.67,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Management Plus",
          "installJobs": 3,
          "installAmt": 436122.88,
          "repairWOs": 51,
          "hours": 0,
          "repairAmt": 14200
        },
        {
          "account": "North American Properties",
          "installJobs": 1,
          "installAmt": 27008,
          "repairWOs": 16,
          "hours": 0,
          "repairAmt": 7449
        },
        {
          "account": "Kathy Patterson",
          "installJobs": 1,
          "installAmt": 22804,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Mary Esbenshade",
          "installJobs": 1,
          "installAmt": 19732.8,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Kevin Siegel",
          "installJobs": 2,
          "installAmt": 29203.44,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Michelle Dillion",
          "installJobs": 1,
          "installAmt": 18500,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Charles Rj Snider",
          "installJobs": 1,
          "installAmt": 39095.29,
          "repairWOs": 1,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Laura Vest",
          "installJobs": 1,
          "installAmt": 31000,
          "repairWOs": 1,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "JVW Properties LLC (Jennifer White)",
          "installJobs": 1,
          "installAmt": 16068,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Bobby Moore",
          "installJobs": 1,
          "installAmt": 34771.07,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Richard Elma",
          "installJobs": 1,
          "installAmt": 32923.76,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Chuck & Jennifer Fedders",
          "installJobs": 1,
          "installAmt": 9580.31,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Kathleen Forrester",
          "installJobs": 1,
          "installAmt": 29883.36,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Jordan Mueller",
          "installJobs": 1,
          "installAmt": 1800,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Tim Mark Runyan",
          "installJobs": 1,
          "installAmt": 23000,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Samuel Shah",
          "installJobs": 1,
          "installAmt": 18400,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Clarence M.  Livesay",
          "installJobs": 1,
          "installAmt": 14400,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Daniel Schraffenberger",
          "installJobs": 1,
          "installAmt": 30797.42,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Stonegate Property Management - Northern Kentucky",
          "installJobs": 4,
          "installAmt": 343011,
          "repairWOs": 79,
          "hours": 0,
          "repairAmt": 33775
        },
        {
          "account": "glen brendel gutter guards",
          "installJobs": 1,
          "installAmt": 2223.23,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "account": "Towne Properties - Cincinnati West District Office",
          "installJobs": 5,
          "installAmt": 277210.79000000004,
          "repairWOs": 302,
          "hours": 0,
          "repairAmt": 92950
        }
      ],
      "installJobRows": [
        {
          "jobNumber": "Job-106348",
          "account": "Towne Properties - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Siding",
          "salesperson": "Mark Leedy",
          "installAmt": 40825,
          "acctRepairWOs": 81,
          "acctHours": 0,
          "acctRepairAmt": 26345
        },
        {
          "jobNumber": "Job-106353",
          "account": "Towne Properties - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Siding",
          "salesperson": "Mark Leedy",
          "installAmt": 42560,
          "acctRepairWOs": 81,
          "acctHours": 0,
          "acctRepairAmt": 26345
        },
        {
          "jobNumber": "Job-109960",
          "account": "Towne Properties - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Gutters",
          "salesperson": "Mark Leedy",
          "installAmt": 10847,
          "acctRepairWOs": 81,
          "acctHours": 0,
          "acctRepairAmt": 26345
        },
        {
          "jobNumber": "Job-117667",
          "account": "Towne Properties - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 69490,
          "acctRepairWOs": 81,
          "acctHours": 0,
          "acctRepairAmt": 26345
        },
        {
          "jobNumber": "Job-124012",
          "account": "Towne Properties - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 40924,
          "acctRepairWOs": 81,
          "acctHours": 0,
          "acctRepairAmt": 26345
        },
        {
          "jobNumber": "Job-106687",
          "account": "Management Plus",
          "branch": "Cincinnati",
          "trade": "Other",
          "salesperson": "Mark Leedy",
          "installAmt": 32200,
          "acctRepairWOs": 51,
          "acctHours": 0,
          "acctRepairAmt": 14200
        },
        {
          "jobNumber": "Job-111089",
          "account": "Management Plus",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 221438.74,
          "acctRepairWOs": 51,
          "acctHours": 0,
          "acctRepairAmt": 14200
        },
        {
          "jobNumber": "Job-111090",
          "account": "Management Plus",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 182484.14,
          "acctRepairWOs": 51,
          "acctHours": 0,
          "acctRepairAmt": 14200
        },
        {
          "jobNumber": "Job-106693",
          "account": "North American Properties",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Samuel Kayser - INACTIVE",
          "installAmt": 27008,
          "acctRepairWOs": 16,
          "acctHours": 0,
          "acctRepairAmt": 7449
        },
        {
          "jobNumber": "Job-106825",
          "account": "Charles Rj Snider",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Kyle Gibson - INACTIVE",
          "installAmt": 39095.29,
          "acctRepairWOs": 1,
          "acctHours": 0,
          "acctRepairAmt": 0
        },
        {
          "jobNumber": "Job-106834",
          "account": "Laura Vest",
          "branch": "Cincinnati",
          "trade": "Gutters",
          "salesperson": "Michael Conley-INACTIVE",
          "installAmt": 31000,
          "acctRepairWOs": 1,
          "acctHours": 0,
          "acctRepairAmt": 0
        },
        {
          "jobNumber": "Job-108176",
          "account": "Stonegate Property Management - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Gutters",
          "salesperson": "Mark Leedy",
          "installAmt": 33431,
          "acctRepairWOs": 79,
          "acctHours": 0,
          "acctRepairAmt": 33775
        },
        {
          "jobNumber": "Job-112100",
          "account": "Stonegate Property Management - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 178585,
          "acctRepairWOs": 79,
          "acctHours": 0,
          "acctRepairAmt": 33775
        },
        {
          "jobNumber": "Job-112101",
          "account": "Stonegate Property Management - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Gutters",
          "salesperson": "Mark Leedy",
          "installAmt": 40232,
          "acctRepairWOs": 79,
          "acctHours": 0,
          "acctRepairAmt": 33775
        },
        {
          "jobNumber": "Job-112103",
          "account": "Stonegate Property Management - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 90763,
          "acctRepairWOs": 79,
          "acctHours": 0,
          "acctRepairAmt": 33775
        },
        {
          "jobNumber": "Job-108318",
          "account": "Towne Properties - Cincinnati West District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 30745.4,
          "acctRepairWOs": 302,
          "acctHours": 0,
          "acctRepairAmt": 92950
        },
        {
          "jobNumber": "Job-108754",
          "account": "Towne Properties - Cincinnati West District Office",
          "branch": "Cincinnati",
          "trade": "Siding",
          "salesperson": "Mark Leedy",
          "installAmt": 4500,
          "acctRepairWOs": 302,
          "acctHours": 0,
          "acctRepairAmt": 92950
        },
        {
          "jobNumber": "Job-122168",
          "account": "Towne Properties - Cincinnati West District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 62372.39,
          "acctRepairWOs": 302,
          "acctHours": 0,
          "acctRepairAmt": 92950
        },
        {
          "jobNumber": "Job-122190",
          "account": "Towne Properties - Cincinnati West District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 65438,
          "acctRepairWOs": 302,
          "acctHours": 0,
          "acctRepairAmt": 92950
        },
        {
          "jobNumber": "Job-122773",
          "account": "Towne Properties - Cincinnati West District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 114155,
          "acctRepairWOs": 302,
          "acctHours": 0,
          "acctRepairAmt": 92950
        },
        {
          "jobNumber": "Job-108416",
          "account": "Towne Properties - East Cincinnati District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 56812.3,
          "acctRepairWOs": 412,
          "acctHours": 0,
          "acctRepairAmt": 147655
        },
        {
          "jobNumber": "Job-108707",
          "account": "Towne Properties - East Cincinnati District Office",
          "branch": "Cincinnati",
          "trade": "Gutters",
          "salesperson": "Mark Leedy",
          "installAmt": 7074,
          "acctRepairWOs": 412,
          "acctHours": 0,
          "acctRepairAmt": 147655
        },
        {
          "jobNumber": "Job-112768",
          "account": "Towne Properties - East Cincinnati District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 129146.36,
          "acctRepairWOs": 412,
          "acctHours": 0,
          "acctRepairAmt": 147655
        },
        {
          "jobNumber": "Job-115219",
          "account": "Towne Properties - East Cincinnati District Office",
          "branch": "Cincinnati",
          "trade": "Gutters",
          "salesperson": "Mark Leedy",
          "installAmt": 98128,
          "acctRepairWOs": 412,
          "acctHours": 0,
          "acctRepairAmt": 147655
        },
        {
          "jobNumber": "Job-116644",
          "account": "Towne Properties - East Cincinnati District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 107499.01,
          "acctRepairWOs": 412,
          "acctHours": 0,
          "acctRepairAmt": 147655
        }
      ]
    },
    "tabs": []
  },
  "SERVICE_CALLS": {
    "_source": "calculator/service-calls.js Service-Calls-v1.1-2026-05-07",
    "title": "Service Calls YTD",
    "subtitle": "Service Appointments · 15,300 calls across 104 techs · 2026-01 through 2026-12",
    "sourceFile": "Service Appointments YTD-2026-12-14-09-00-06.xlsx",
    "headerMeta": {
      "totalAppts": 15300,
      "uniqTechs": 104,
      "uniqWOs": 12329,
      "uniqAccounts": 4300,
      "uniqJobs": 11693,
      "totalHours": 28425.5,
      "totalBillable": 16134,
      "networkBillRatio": 0.568,
      "totalContract": 11670298.21,
      "avgMinPerAppt": 111,
      "aptsCompleted": 10587,
      "aptsOpen": 4713,
      "monthsCovered": 12
    },
    "kpis": [
      {
        "label": "Appointments YTD",
        "value": "15,300",
        "sub": "12 months · 12,329 work orders",
        "tone": "info"
      },
      {
        "label": "Service Techs",
        "value": "104",
        "sub": "distinct primary resources",
        "tone": "info"
      },
      {
        "label": "Total Hours",
        "value": "28,425.5 h",
        "sub": "avg 111 min/appt",
        "tone": "info"
      },
      {
        "label": "Billable Man-Hours",
        "value": "16,134 h",
        "sub": "0.60x actual (laborers × time)",
        "tone": "info"
      },
      {
        "label": "Contract $ on Calls",
        "value": "$11.67M",
        "sub": "4,300 unique accounts",
        "tone": "good"
      },
      {
        "label": "Open Appointments",
        "value": "4,713",
        "sub": "no Actual End in Salesforce",
        "tone": "warn"
      }
    ],
    "monthly": [
      {
        "key": "2026-01",
        "label": "2026-01",
        "count": 412,
        "hours": 760.8,
        "billable": 1399,
        "contract": 192724.02
      },
      {
        "key": "2026-02",
        "label": "2026-02",
        "count": 1038,
        "hours": 2543.4,
        "billable": 3909.5,
        "contract": 452392.68
      },
      {
        "key": "2026-03",
        "label": "2026-03",
        "count": 1105,
        "hours": 2682.4,
        "billable": 3831,
        "contract": 577924.02
      },
      {
        "key": "2026-04",
        "label": "2026-04",
        "count": 952,
        "hours": 2939.3,
        "billable": 3512.5,
        "contract": 432876.04
      },
      {
        "key": "2026-05",
        "label": "2026-05",
        "count": 831,
        "hours": 1921.5,
        "billable": 1062,
        "contract": 433200.28
      },
      {
        "key": "2026-06",
        "label": "2026-06",
        "count": 970,
        "hours": 2346,
        "billable": 1079.5,
        "contract": 672506.84
      },
      {
        "key": "2026-07",
        "label": "2026-07",
        "count": 1046,
        "hours": 1761.5,
        "billable": 135,
        "contract": 659716.69
      },
      {
        "key": "2026-08",
        "label": "2026-08",
        "count": 1214,
        "hours": 3970.2,
        "billable": 92.5,
        "contract": 630120.04
      },
      {
        "key": "2026-09",
        "label": "2026-09",
        "count": 988,
        "hours": 3670.4,
        "billable": 242,
        "contract": 625329.34
      },
      {
        "key": "2026-10",
        "label": "2026-10",
        "count": 1000,
        "hours": 2560.6,
        "billable": 286,
        "contract": 733636.28
      },
      {
        "key": "2026-11",
        "label": "2026-11",
        "count": 788,
        "hours": 2405.4,
        "billable": 472.5,
        "contract": 659203.37
      },
      {
        "key": "2026-12",
        "label": "2026-12",
        "count": 477,
        "hours": 864.1,
        "billable": 112.5,
        "contract": 288744.27
      }
    ],
    "techRows": [
      {
        "tech": "(unassigned)",
        "count": 2034,
        "hours": 15.5,
        "billHours": 15.5,
        "billRatio": 1,
        "avgMinPerAppt": 0,
        "contract": 1393792.43,
        "avgContract": 685,
        "jobs": 1981,
        "accounts": 1378,
        "branches": "Cincinnati, Cleveland, Columbus, DC Metro, Dayton, Detroit, Grand Rapids, Greenville, Indianapolis, Knoxville, Nashville, Raleigh, Richmond"
      },
      {
        "tech": "Matt Large",
        "count": 878,
        "hours": 2038.9,
        "billHours": 606.5,
        "billRatio": 0.297,
        "avgMinPerAppt": 139,
        "contract": 406469.83,
        "avgContract": 463,
        "jobs": 764,
        "accounts": 319,
        "branches": "Columbus, Dayton, Raleigh"
      },
      {
        "tech": "Darren Vaught",
        "count": 869,
        "hours": 1024.1,
        "billHours": 1228.5,
        "billRatio": 1.2,
        "avgMinPerAppt": 71,
        "contract": 332357.62,
        "avgContract": 382,
        "jobs": 791,
        "accounts": 346,
        "branches": "Columbus"
      },
      {
        "tech": "Nick Foster",
        "count": 780,
        "hours": 1231.9,
        "billHours": 492.5,
        "billRatio": 0.4,
        "avgMinPerAppt": 95,
        "contract": 373694.3,
        "avgContract": 479,
        "jobs": 737,
        "accounts": 147,
        "branches": "Raleigh"
      },
      {
        "tech": "Chris Coyour",
        "count": 741,
        "hours": 1416.2,
        "billHours": 622.5,
        "billRatio": 0.44,
        "avgMinPerAppt": 115,
        "contract": 392504.76,
        "avgContract": 530,
        "jobs": 665,
        "accounts": 142,
        "branches": "Greenville, Raleigh"
      },
      {
        "tech": "Kevin Green",
        "count": 659,
        "hours": 1147.1,
        "billHours": 382.5,
        "billRatio": 0.33299999999999996,
        "avgMinPerAppt": 104,
        "contract": 254664.4,
        "avgContract": 386,
        "jobs": 615,
        "accounts": 123,
        "branches": "Raleigh"
      },
      {
        "tech": "Randy Pfeiffer",
        "count": 644,
        "hours": 1430.2,
        "billHours": 837,
        "billRatio": 0.585,
        "avgMinPerAppt": 133,
        "contract": 176560.53,
        "avgContract": 274,
        "jobs": 541,
        "accounts": 240,
        "branches": "Cincinnati, Columbus, Dayton, Detroit, Indianapolis"
      },
      {
        "tech": "Wayne Young",
        "count": 559,
        "hours": 924.9,
        "billHours": 394,
        "billRatio": 0.426,
        "avgMinPerAppt": 99,
        "contract": 226512.86,
        "avgContract": 405,
        "jobs": 497,
        "accounts": 237,
        "branches": "Columbus"
      },
      {
        "tech": "Richard Hoffman",
        "count": 521,
        "hours": 2218.9,
        "billHours": 2529.5,
        "billRatio": 1.14,
        "avgMinPerAppt": 256,
        "contract": 522332.83,
        "avgContract": 1003,
        "jobs": 458,
        "accounts": 209,
        "branches": "Cincinnati, Cleveland, Columbus, Detroit"
      },
      {
        "tech": "Will Vickers",
        "count": 497,
        "hours": 961.9,
        "billHours": 1159,
        "billRatio": 1.205,
        "avgMinPerAppt": 116,
        "contract": 363824.5,
        "avgContract": 732,
        "jobs": 425,
        "accounts": 144,
        "branches": "Cleveland, Detroit, Grand Rapids"
      },
      {
        "tech": "Maxwell Sousa",
        "count": 494,
        "hours": 928.4,
        "billHours": 3,
        "billRatio": 0.003,
        "avgMinPerAppt": 113,
        "contract": 247910.39,
        "avgContract": 502,
        "jobs": 423,
        "accounts": 113,
        "branches": "Cincinnati, Dayton, Raleigh"
      },
      {
        "tech": "David Frindt",
        "count": 484,
        "hours": 950.3,
        "billHours": 399.5,
        "billRatio": 0.42,
        "avgMinPerAppt": 118,
        "contract": 416222.36,
        "avgContract": 860,
        "jobs": 407,
        "accounts": 191,
        "branches": "Cleveland, Columbus"
      },
      {
        "tech": "Edwin Irizarry-Vasquez",
        "count": 446,
        "hours": 794.9,
        "billHours": 502.5,
        "billRatio": 0.632,
        "avgMinPerAppt": 107,
        "contract": 367505.7,
        "avgContract": 824,
        "jobs": 396,
        "accounts": 154,
        "branches": "Detroit, Grand Rapids"
      },
      {
        "tech": "Ricardo Nunez",
        "count": 443,
        "hours": 1393.6,
        "billHours": 650,
        "billRatio": 0.466,
        "avgMinPerAppt": 189,
        "contract": 360153,
        "avgContract": 813,
        "jobs": 405,
        "accounts": 162,
        "branches": "Detroit, Grand Rapids"
      },
      {
        "tech": "Wilver Velasquez",
        "count": 384,
        "hours": 759.8,
        "billHours": 247.5,
        "billRatio": 0.326,
        "avgMinPerAppt": 119,
        "contract": 468665.97,
        "avgContract": 1220,
        "jobs": 346,
        "accounts": 186,
        "branches": "Columbus, DC Metro, Detroit, Richmond"
      },
      {
        "tech": "Rene Alvarado",
        "count": 380,
        "hours": 974.5,
        "billHours": 278.5,
        "billRatio": 0.28600000000000003,
        "avgMinPerAppt": 154,
        "contract": 178856.44,
        "avgContract": 471,
        "jobs": 316,
        "accounts": 170,
        "branches": "Cincinnati, Knoxville, Nashville"
      },
      {
        "tech": "Andrii Shvets",
        "count": 357,
        "hours": 599.8,
        "billHours": 408.5,
        "billRatio": 0.6809999999999999,
        "avgMinPerAppt": 101,
        "contract": 92881.33,
        "avgContract": 260,
        "jobs": 316,
        "accounts": 124,
        "branches": "Cincinnati, Columbus, Dayton, Detroit, Indianapolis"
      },
      {
        "tech": "Andrew Pruitt",
        "count": 346,
        "hours": 434.6,
        "billHours": 401.5,
        "billRatio": 0.924,
        "avgMinPerAppt": 75,
        "contract": 94422.78,
        "avgContract": 273,
        "jobs": 321,
        "accounts": 97,
        "branches": "Cincinnati, Columbus, Dayton, Indianapolis"
      },
      {
        "tech": "Santos Alfaro-Delcid",
        "count": 338,
        "hours": 1954.1,
        "billHours": 1632.5,
        "billRatio": 0.835,
        "avgMinPerAppt": 347,
        "contract": 433428.69,
        "avgContract": 1282,
        "jobs": 278,
        "accounts": 181,
        "branches": "DC Metro, Nashville, Richmond"
      },
      {
        "tech": "G3 Construction",
        "count": 327,
        "hours": 37.3,
        "billHours": 38,
        "billRatio": 1.02,
        "avgMinPerAppt": 7,
        "contract": 136056.63,
        "avgContract": 416,
        "jobs": 320,
        "accounts": 68,
        "branches": "Cincinnati, Dayton"
      },
      {
        "tech": "Israel Velasquez",
        "count": 289,
        "hours": 922,
        "billHours": 336,
        "billRatio": 0.364,
        "avgMinPerAppt": 191,
        "contract": 448864.59,
        "avgContract": 1553,
        "jobs": 235,
        "accounts": 159,
        "branches": "DC Metro, Richmond"
      },
      {
        "tech": "Tristan Waters",
        "count": 247,
        "hours": 915.6,
        "billHours": 4.5,
        "billRatio": 0.005,
        "avgMinPerAppt": 222,
        "contract": 305552.7,
        "avgContract": 1237,
        "jobs": 220,
        "accounts": 100,
        "branches": "Cincinnati, Detroit, Grand Rapids"
      },
      {
        "tech": "Nick Velazquez",
        "count": 247,
        "hours": 375.9,
        "billHours": 532,
        "billRatio": 1.415,
        "avgMinPerAppt": 91,
        "contract": 107738.95,
        "avgContract": 436,
        "jobs": 218,
        "accounts": 111,
        "branches": "Cincinnati, Columbus"
      },
      {
        "tech": "GGM Guillermo Campuzano",
        "count": 222,
        "hours": 0,
        "billHours": 1,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 549325.47,
        "avgContract": 2474,
        "jobs": 210,
        "accounts": 150,
        "branches": "Columbus"
      },
      {
        "tech": "Matt Velazquez",
        "count": 211,
        "hours": 249.3,
        "billHours": 374.5,
        "billRatio": 1.5019999999999998,
        "avgMinPerAppt": 71,
        "contract": 66097.26,
        "avgContract": 313,
        "jobs": 188,
        "accounts": 105,
        "branches": "Cincinnati, Cleveland, Columbus"
      },
      {
        "tech": "Gavyn Stone",
        "count": 203,
        "hours": 375.7,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 111,
        "contract": 75000.73,
        "avgContract": 369,
        "jobs": 183,
        "accounts": 104,
        "branches": "Columbus"
      },
      {
        "tech": "Leonardo Acosta",
        "count": 199,
        "hours": 216.8,
        "billHours": 9,
        "billRatio": 0.042,
        "avgMinPerAppt": 65,
        "contract": 62424.65,
        "avgContract": 314,
        "jobs": 190,
        "accounts": 98,
        "branches": "Columbus"
      },
      {
        "tech": "Jose Cartagena",
        "count": 197,
        "hours": 385.8,
        "billHours": 714.5,
        "billRatio": 1.8519999999999999,
        "avgMinPerAppt": 118,
        "contract": 81547.98,
        "avgContract": 414,
        "jobs": 188,
        "accounts": 117,
        "branches": "Cincinnati, Columbus"
      },
      {
        "tech": "Ethan Epperson",
        "count": 194,
        "hours": 743.4,
        "billHours": 815.5,
        "billRatio": 1.097,
        "avgMinPerAppt": 230,
        "contract": 243536.97,
        "avgContract": 1255,
        "jobs": 181,
        "accounts": 85,
        "branches": "Columbus, Detroit, Grand Rapids"
      },
      {
        "tech": "Joseph Duncan",
        "count": 172,
        "hours": 124.7,
        "billHours": 3,
        "billRatio": 0.024,
        "avgMinPerAppt": 43,
        "contract": 49124,
        "avgContract": 286,
        "jobs": 165,
        "accounts": 65,
        "branches": "Cincinnati, Columbus, Dayton, Indianapolis"
      },
      {
        "tech": "David Salisbury",
        "count": 118,
        "hours": 94.8,
        "billHours": 17,
        "billRatio": 0.179,
        "avgMinPerAppt": 48,
        "contract": 59685.97,
        "avgContract": 506,
        "jobs": 108,
        "accounts": 70,
        "branches": "Columbus"
      },
      {
        "tech": "Ignacio Roofing and Siding",
        "count": 95,
        "hours": 0,
        "billHours": 2,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 181641.33,
        "avgContract": 1912,
        "jobs": 95,
        "accounts": 71,
        "branches": "Columbus"
      },
      {
        "tech": "Jose Alberto-Amaya",
        "count": 91,
        "hours": 256.4,
        "billHours": 254,
        "billRatio": 0.991,
        "avgMinPerAppt": 169,
        "contract": 65207.35,
        "avgContract": 717,
        "jobs": 80,
        "accounts": 45,
        "branches": "Knoxville, Nashville"
      },
      {
        "tech": "Alonzie/Lonnie Wright",
        "count": 82,
        "hours": 5.2,
        "billHours": 7.5,
        "billRatio": 1.452,
        "avgMinPerAppt": 4,
        "contract": 48590,
        "avgContract": 593,
        "jobs": 81,
        "accounts": 41,
        "branches": "Cincinnati, Columbus, Dayton, Indianapolis"
      },
      {
        "tech": "Ryan deKalands",
        "count": 64,
        "hours": 207.2,
        "billHours": 9.5,
        "billRatio": 0.046,
        "avgMinPerAppt": 194,
        "contract": 22943,
        "avgContract": 358,
        "jobs": 62,
        "accounts": 34,
        "branches": "Cincinnati, Dayton, Indianapolis"
      },
      {
        "tech": "Daniel Brown",
        "count": 64,
        "hours": 2202.5,
        "billHours": 73.5,
        "billRatio": 0.033,
        "avgMinPerAppt": 2065,
        "contract": 84615.01,
        "avgContract": 1322,
        "jobs": 61,
        "accounts": 34,
        "branches": "Raleigh"
      },
      {
        "tech": "Above All Exteriors LLC",
        "count": 57,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 252245.25,
        "avgContract": 4425,
        "jobs": 57,
        "accounts": 21,
        "branches": "Detroit"
      },
      {
        "tech": "ASM Construction",
        "count": 51,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 128267.15,
        "avgContract": 2515,
        "jobs": 51,
        "accounts": 18,
        "branches": "Detroit"
      },
      {
        "tech": "M&K Repairs",
        "count": 45,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 388678.62,
        "avgContract": 8637,
        "jobs": 37,
        "accounts": 20,
        "branches": "Detroit"
      },
      {
        "tech": "Ryan Brady",
        "count": 39,
        "hours": 44.8,
        "billHours": 46,
        "billRatio": 1.0270000000000001,
        "avgMinPerAppt": 69,
        "contract": 26800.35,
        "avgContract": 687,
        "jobs": 36,
        "accounts": 21,
        "branches": "Richmond"
      },
      {
        "tech": "Allied Gutter Company",
        "count": 18,
        "hours": 1.8,
        "billHours": 2,
        "billRatio": 1.143,
        "avgMinPerAppt": 6,
        "contract": 73840.7,
        "avgContract": 4102,
        "jobs": 18,
        "accounts": 15,
        "branches": "Detroit, Grand Rapids"
      },
      {
        "tech": "Anthony Berry",
        "count": 17,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 7773.91,
        "avgContract": 457,
        "jobs": 17,
        "accounts": 13,
        "branches": "Columbus"
      },
      {
        "tech": "Rene/Choppo",
        "count": 16,
        "hours": 10,
        "billHours": 10,
        "billRatio": 1,
        "avgMinPerAppt": 38,
        "contract": 65872.1,
        "avgContract": 4117,
        "jobs": 15,
        "accounts": 12,
        "branches": "Cincinnati, Dayton, Indianapolis"
      },
      {
        "tech": "PREMIER ROOFING",
        "count": 12,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 39274.13,
        "avgContract": 3273,
        "jobs": 12,
        "accounts": 12,
        "branches": "Cincinnati, Dayton"
      },
      {
        "tech": "Gutters Unlimited - Brian Bell",
        "count": 12,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 21777.78,
        "avgContract": 1815,
        "jobs": 12,
        "accounts": 10,
        "branches": "Columbus"
      },
      {
        "tech": "Jonnell Morgan",
        "count": 11,
        "hours": 14.3,
        "billHours": 11.5,
        "billRatio": 0.807,
        "avgMinPerAppt": 78,
        "contract": 7063,
        "avgContract": 642,
        "jobs": 11,
        "accounts": 10,
        "branches": "Cincinnati, Dayton"
      },
      {
        "tech": "Chris Kerns",
        "count": 11,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 24163.89,
        "avgContract": 2197,
        "jobs": 11,
        "accounts": 11,
        "branches": "Columbus"
      },
      {
        "tech": "Manuel Vega",
        "count": 11,
        "hours": 23.5,
        "billHours": 47,
        "billRatio": 1.9969999999999999,
        "avgMinPerAppt": 128,
        "contract": 22992,
        "avgContract": 2090,
        "jobs": 11,
        "accounts": 9,
        "branches": "Detroit"
      },
      {
        "tech": "Intermediaries In Construction Services LLC",
        "count": 8,
        "hours": 5,
        "billHours": 5,
        "billRatio": 1,
        "avgMinPerAppt": 38,
        "contract": 17263,
        "avgContract": 2158,
        "jobs": 7,
        "accounts": 6,
        "branches": "Columbus"
      },
      {
        "tech": "Orman Construction",
        "count": 7,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 37537.42,
        "avgContract": 5362,
        "jobs": 6,
        "accounts": 6,
        "branches": "Cincinnati, Dayton"
      },
      {
        "tech": "Arias Builders",
        "count": 7,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 50978.32,
        "avgContract": 7283,
        "jobs": 7,
        "accounts": 7,
        "branches": "Columbus"
      },
      {
        "tech": "Alpha & Omega Gutters Installation LLC",
        "count": 7,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 17913,
        "avgContract": 2559,
        "jobs": 7,
        "accounts": 7,
        "branches": "DC Metro, Richmond"
      },
      {
        "tech": "Chris Atkins",
        "count": 5,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 1098,
        "avgContract": 220,
        "jobs": 4,
        "accounts": 4,
        "branches": "Detroit"
      },
      {
        "tech": "EAL Roofing",
        "count": 4,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 7011,
        "avgContract": 1753,
        "jobs": 4,
        "accounts": 4,
        "branches": "Columbus"
      },
      {
        "tech": "Quality Roof Source LLC",
        "count": 4,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 11639.56,
        "avgContract": 2910,
        "jobs": 3,
        "accounts": 3,
        "branches": "Columbus"
      },
      {
        "tech": "Guerra Construction",
        "count": 4,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 35112.99,
        "avgContract": 8778,
        "jobs": 4,
        "accounts": 4,
        "branches": "Columbus"
      },
      {
        "tech": "Brittian Construction LLC",
        "count": 4,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 148025,
        "avgContract": 37006,
        "jobs": 3,
        "accounts": 3,
        "branches": "Detroit"
      },
      {
        "tech": "EVER ROOFING",
        "count": 3,
        "hours": 8,
        "billHours": 8,
        "billRatio": 1,
        "avgMinPerAppt": 160,
        "contract": 8368,
        "avgContract": 2789,
        "jobs": 3,
        "accounts": 3,
        "branches": "Cincinnati"
      },
      {
        "tech": "GM Custom Gutters, LLC",
        "count": 3,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 53779.24,
        "avgContract": 17926,
        "jobs": 3,
        "accounts": 3,
        "branches": "Cincinnati"
      },
      {
        "tech": "Skillz Contracting Co",
        "count": 3,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 6245.2,
        "avgContract": 2082,
        "jobs": 3,
        "accounts": 3,
        "branches": "Columbus"
      },
      {
        "tech": "JLT Roofing & Construction LLC",
        "count": 3,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 43644.53,
        "avgContract": 14548,
        "jobs": 3,
        "accounts": 3,
        "branches": "Columbus"
      },
      {
        "tech": "Rodela's Masonry LLC",
        "count": 3,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 10532.78,
        "avgContract": 3511,
        "jobs": 3,
        "accounts": 3,
        "branches": "Columbus"
      },
      {
        "tech": "Shaddai Services",
        "count": 3,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 3560.1,
        "avgContract": 1187,
        "jobs": 3,
        "accounts": 3,
        "branches": "DC Metro"
      },
      {
        "tech": "JMU Construction",
        "count": 3,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 450,
        "avgContract": 150,
        "jobs": 3,
        "accounts": 3,
        "branches": "DC Metro"
      },
      {
        "tech": "HDZ Roofing and Construction",
        "count": 3,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 11329.02,
        "avgContract": 3776,
        "jobs": 3,
        "accounts": 3,
        "branches": "Raleigh"
      },
      {
        "tech": "JCR Roofing, LLC",
        "count": 2,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 35408,
        "avgContract": 17704,
        "jobs": 2,
        "accounts": 2,
        "branches": "Columbus"
      },
      {
        "tech": "Bow Fish",
        "count": 2,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 14235,
        "avgContract": 7118,
        "jobs": 2,
        "accounts": 2,
        "branches": "Columbus"
      },
      {
        "tech": "Mike Scott",
        "count": 2,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 0,
        "avgContract": 0,
        "jobs": 2,
        "accounts": 2,
        "branches": "Columbus"
      },
      {
        "tech": "Richard Lenyk",
        "count": 2,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 1550,
        "avgContract": 775,
        "jobs": 2,
        "accounts": 2,
        "branches": "Columbus"
      },
      {
        "tech": "Mexus Construction",
        "count": 2,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 38971.53,
        "avgContract": 19486,
        "jobs": 2,
        "accounts": 2,
        "branches": "Dayton"
      },
      {
        "tech": "Wili's Alpha Construction",
        "count": 2,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 21055,
        "avgContract": 10528,
        "jobs": 2,
        "accounts": 2,
        "branches": "DC Metro, Richmond"
      },
      {
        "tech": "BM Exterior Construction LLC",
        "count": 2,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 30245,
        "avgContract": 15123,
        "jobs": 2,
        "accounts": 2,
        "branches": "Detroit"
      },
      {
        "tech": "Cameron Campbell",
        "count": 2,
        "hours": 0.5,
        "billHours": 4,
        "billRatio": 8.889,
        "avgMinPerAppt": 14,
        "contract": 700,
        "avgContract": 350,
        "jobs": 2,
        "accounts": 1,
        "branches": "Detroit"
      },
      {
        "tech": "Roofs by Chavez",
        "count": 2,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 47568,
        "avgContract": 23784,
        "jobs": 2,
        "accounts": 2,
        "branches": "Detroit"
      },
      {
        "tech": "Casa Home Services, LLC",
        "count": 2,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 7542.27,
        "avgContract": 3771,
        "jobs": 2,
        "accounts": 2,
        "branches": "Nashville"
      },
      {
        "tech": "Coco Construction LLC - Adrian Villegas",
        "count": 2,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 2745.9,
        "avgContract": 1373,
        "jobs": 2,
        "accounts": 2,
        "branches": "Nashville"
      },
      {
        "tech": "Malva Roofing LLC",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 14500,
        "avgContract": 14500,
        "jobs": 1,
        "accounts": 1,
        "branches": "Cleveland"
      },
      {
        "tech": "380 Exteriors",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 12325.45,
        "avgContract": 12325,
        "jobs": 1,
        "accounts": 1,
        "branches": "Cleveland"
      },
      {
        "tech": "Monde Home Improvement",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 2380,
        "avgContract": 2380,
        "jobs": 1,
        "accounts": 1,
        "branches": "Cleveland"
      },
      {
        "tech": "Streamline Gutter Services",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 2519.08,
        "avgContract": 2519,
        "jobs": 1,
        "accounts": 1,
        "branches": "Cleveland"
      },
      {
        "tech": "Edwin Morales Roofing",
        "count": 1,
        "hours": 5.5,
        "billHours": 8,
        "billRatio": 1.455,
        "avgMinPerAppt": 330,
        "contract": 2800,
        "avgContract": 2800,
        "jobs": 1,
        "accounts": 1,
        "branches": "Cleveland"
      },
      {
        "tech": "Tase Inc",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 0,
        "avgContract": 0,
        "jobs": 1,
        "accounts": 1,
        "branches": "Columbus"
      },
      {
        "tech": "A&H Roofing Services",
        "count": 1,
        "hours": 0.7,
        "billHours": 10,
        "billRatio": 14.634,
        "avgMinPerAppt": 41,
        "contract": 2700,
        "avgContract": 2700,
        "jobs": 1,
        "accounts": 1,
        "branches": "Columbus"
      },
      {
        "tech": "A1 Exteriors",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 3600,
        "avgContract": 3600,
        "jobs": 1,
        "accounts": 1,
        "branches": "Columbus"
      },
      {
        "tech": "Everfield Exteriors",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 7784.56,
        "avgContract": 7785,
        "jobs": 1,
        "accounts": 1,
        "branches": "Columbus"
      },
      {
        "tech": "Kerns Gutters Plus LLC",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 3354.81,
        "avgContract": 3355,
        "jobs": 1,
        "accounts": 1,
        "branches": "Columbus"
      },
      {
        "tech": "JL Shingles, LLC",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 7294.97,
        "avgContract": 7295,
        "jobs": 1,
        "accounts": 1,
        "branches": "Columbus"
      },
      {
        "tech": "Smart Roofing Services - Jose",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 4252.75,
        "avgContract": 4253,
        "jobs": 1,
        "accounts": 1,
        "branches": "Columbus"
      },
      {
        "tech": "Gale Gutters",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 31000,
        "avgContract": 31000,
        "jobs": 1,
        "accounts": 1,
        "branches": "Columbus"
      },
      {
        "tech": "Porfirio Pacheco",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 15594.35,
        "avgContract": 15594,
        "jobs": 1,
        "accounts": 1,
        "branches": "Columbus"
      },
      {
        "tech": "Skylights Plus",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 4400,
        "avgContract": 4400,
        "jobs": 1,
        "accounts": 1,
        "branches": "Columbus"
      },
      {
        "tech": "Matt Sherry",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 0,
        "avgContract": 0,
        "jobs": 1,
        "accounts": 1,
        "branches": "Columbus"
      },
      {
        "tech": "Cazales Roofing - Alfredo",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 9118,
        "avgContract": 9118,
        "jobs": 1,
        "accounts": 1,
        "branches": "Columbus"
      },
      {
        "tech": "Gutter Doctor",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 37811,
        "avgContract": 37811,
        "jobs": 1,
        "accounts": 1,
        "branches": "Dayton"
      },
      {
        "tech": "Zunun Roofing LLC",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 0,
        "avgContract": 0,
        "jobs": 1,
        "accounts": 1,
        "branches": "Dayton"
      },
      {
        "tech": "DS Windows",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 4496,
        "avgContract": 4496,
        "jobs": 1,
        "accounts": 1,
        "branches": "DC Metro"
      },
      {
        "tech": "Martinez Exterior Solutions",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 2500,
        "avgContract": 2500,
        "jobs": 1,
        "accounts": 1,
        "branches": "DC Metro"
      },
      {
        "tech": "Gutter Werks",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 1845,
        "avgContract": 1845,
        "jobs": 1,
        "accounts": 1,
        "branches": "DC Metro"
      },
      {
        "tech": "Arctic Insulation Co.",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 46500,
        "avgContract": 46500,
        "jobs": 1,
        "accounts": 1,
        "branches": "Detroit"
      },
      {
        "tech": "Operation Exterior Shield, LLC",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 2590,
        "avgContract": 2590,
        "jobs": 1,
        "accounts": 1,
        "branches": "Detroit"
      },
      {
        "tech": "Top Experts Renovation",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 17897,
        "avgContract": 17897,
        "jobs": 1,
        "accounts": 1,
        "branches": "Detroit"
      },
      {
        "tech": "Reyes Construction",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 15425,
        "avgContract": 15425,
        "jobs": 1,
        "accounts": 1,
        "branches": "Detroit"
      },
      {
        "tech": "Almez Renovations",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 2433.01,
        "avgContract": 2433,
        "jobs": 1,
        "accounts": 1,
        "branches": "Raleigh"
      },
      {
        "tech": "Rain Carriers",
        "count": 1,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 1207.18,
        "avgContract": 1207,
        "jobs": 1,
        "accounts": 1,
        "branches": "Richmond"
      }
    ],
    "branchRows": [
      {
        "branch": "Columbus",
        "count": 4859,
        "techs": 48,
        "accounts": 1671,
        "hours": 5975.7,
        "billHours": 3948.5,
        "contract": 2986822.29,
        "avgMinPerAppt": 74
      },
      {
        "branch": "Raleigh",
        "count": 2787,
        "techs": 9,
        "accounts": 344,
        "hours": 6854.3,
        "billHours": 1579,
        "contract": 1390336.44,
        "avgMinPerAppt": 148
      },
      {
        "branch": "Detroit",
        "count": 2426,
        "techs": 24,
        "accounts": 622,
        "hours": 4843.5,
        "billHours": 3172.5,
        "contract": 3332813.61,
        "avgMinPerAppt": 120
      },
      {
        "branch": "Cincinnati",
        "count": 1763,
        "techs": 21,
        "accounts": 400,
        "hours": 2229.6,
        "billHours": 886.5,
        "contract": 662474.53,
        "avgMinPerAppt": 76
      },
      {
        "branch": "Cleveland",
        "count": 1101,
        "techs": 10,
        "accounts": 351,
        "hours": 3165.2,
        "billHours": 2921,
        "contract": 999038.01,
        "avgMinPerAppt": 172
      },
      {
        "branch": "DC Metro",
        "count": 952,
        "techs": 11,
        "accounts": 389,
        "hours": 3336.8,
        "billHours": 2134.5,
        "contract": 1386136.05,
        "avgMinPerAppt": 210
      },
      {
        "branch": "Nashville",
        "count": 573,
        "techs": 6,
        "accounts": 259,
        "hours": 1234.2,
        "billHours": 535.5,
        "contract": 272930.16,
        "avgMinPerAppt": 129
      },
      {
        "branch": "Dayton",
        "count": 472,
        "techs": 17,
        "accounts": 191,
        "hours": 555.5,
        "billHours": 784,
        "contract": 284506.75,
        "avgMinPerAppt": 71
      },
      {
        "branch": "Richmond",
        "count": 245,
        "techs": 8,
        "accounts": 100,
        "hours": 86.5,
        "billHours": 71.5,
        "contract": 303322.09,
        "avgMinPerAppt": 21
      },
      {
        "branch": "Indianapolis",
        "count": 88,
        "techs": 8,
        "accounts": 29,
        "hours": 115.8,
        "billHours": 73.5,
        "contract": 26130,
        "avgMinPerAppt": 79
      },
      {
        "branch": "Knoxville",
        "count": 16,
        "techs": 3,
        "accounts": 11,
        "hours": 9.6,
        "billHours": 10.5,
        "contract": 7100,
        "avgMinPerAppt": 36
      },
      {
        "branch": "Grand Rapids",
        "count": 13,
        "techs": 7,
        "accounts": 9,
        "hours": 17.8,
        "billHours": 17,
        "contract": 14131.1,
        "avgMinPerAppt": 82
      },
      {
        "branch": "Greenville",
        "count": 5,
        "techs": 2,
        "accounts": 5,
        "hours": 1,
        "billHours": 0,
        "contract": 4557.18,
        "avgMinPerAppt": 12
      }
    ],
    "accountRows": [
      {
        "account": "Towne Properties - Columbus",
        "count": 567,
        "jobs": 443,
        "hours": 1612.8,
        "billHours": 385.5,
        "contract": 342948.28,
        "branches": "Columbus"
      },
      {
        "account": "Priestley Management Company",
        "count": 494,
        "jobs": 358,
        "hours": 1264.5,
        "billHours": 334,
        "contract": 360598,
        "branches": "Raleigh"
      },
      {
        "account": "Charleston Management",
        "count": 445,
        "jobs": 324,
        "hours": 995.1,
        "billHours": 148,
        "contract": 232180,
        "branches": "Raleigh"
      },
      {
        "account": "Capital Property Solutions",
        "count": 423,
        "jobs": 320,
        "hours": 560.2,
        "billHours": 408.5,
        "contract": 230889.3,
        "branches": "Columbus"
      },
      {
        "account": "Towne Properties - East Cincinnati District Office",
        "count": 412,
        "jobs": 356,
        "hours": 500,
        "billHours": 227.5,
        "contract": 147655,
        "branches": "Cincinnati"
      },
      {
        "account": "Towne Properties - Cincinnati West District Office",
        "count": 302,
        "jobs": 266,
        "hours": 273.8,
        "billHours": 127,
        "contract": 92950,
        "branches": "Cincinnati, Dayton"
      },
      {
        "account": "Condo Management of Columbus",
        "count": 301,
        "jobs": 230,
        "hours": 319.9,
        "billHours": 172,
        "contract": 197737.92,
        "branches": "Cincinnati, Columbus"
      },
      {
        "account": "Towne Properties - Raleigh District",
        "count": 300,
        "jobs": 224,
        "hours": 807.7,
        "billHours": 166.5,
        "contract": 121395,
        "branches": "Raleigh"
      },
      {
        "account": "Professional Properties Management",
        "count": 284,
        "jobs": 213,
        "hours": 589.1,
        "billHours": 151.5,
        "contract": 149704,
        "branches": "Raleigh"
      },
      {
        "account": "KS Management",
        "count": 263,
        "jobs": 201,
        "hours": 307.6,
        "billHours": 177.5,
        "contract": 173902.94,
        "branches": "DC Metro, Detroit, Grand Rapids"
      },
      {
        "account": "Associated Property Management, LLC",
        "count": 255,
        "jobs": 193,
        "hours": 475.3,
        "billHours": 205,
        "contract": 195643.28,
        "branches": "Cincinnati, Cleveland, Columbus, Dayton, Detroit"
      },
      {
        "account": "Compass Management Professionals",
        "count": 249,
        "jobs": 189,
        "hours": 295.5,
        "billHours": 250.5,
        "contract": 222365.44,
        "branches": "Detroit"
      },
      {
        "account": "Singh Management",
        "count": 239,
        "jobs": 185,
        "hours": 938.6,
        "billHours": 828.5,
        "contract": 312342.8,
        "branches": "Detroit"
      },
      {
        "account": "Solomon Organization, LLC",
        "count": 213,
        "jobs": 160,
        "hours": 336.8,
        "billHours": 421,
        "contract": 245442,
        "branches": "Cincinnati, Cleveland, Columbus, Detroit, Grand Rapids"
      },
      {
        "account": "Towne Properties - Dayton",
        "count": 167,
        "jobs": 137,
        "hours": 155.3,
        "billHours": 118,
        "contract": 62440,
        "branches": "Cincinnati, Dayton"
      },
      {
        "account": "Associa On Call",
        "count": 159,
        "jobs": 121,
        "hours": 145.6,
        "billHours": 67.5,
        "contract": 78667.94,
        "branches": "Cincinnati, Columbus, Dayton"
      },
      {
        "account": "RowCal Construction & Maintenance TN, LLC",
        "count": 136,
        "jobs": 112,
        "hours": 277.8,
        "billHours": 119.5,
        "contract": 47700,
        "branches": "Cincinnati, Nashville, Knoxville"
      },
      {
        "account": "Kare Condominium Management Company",
        "count": 129,
        "jobs": 104,
        "hours": 175.1,
        "billHours": 60.5,
        "contract": 68684.61,
        "branches": "Cincinnati, Cleveland"
      },
      {
        "account": "Link Real Estate Group",
        "count": 104,
        "jobs": 70,
        "hours": 82.7,
        "billHours": 44,
        "contract": 53964.8,
        "branches": "Cincinnati, Columbus"
      },
      {
        "account": "In Rhodes Management, Inc",
        "count": 98,
        "jobs": 70,
        "hours": 198.9,
        "billHours": 479,
        "contract": 246170,
        "branches": "Detroit"
      },
      {
        "account": "Sentry Management - Columbus",
        "count": 83,
        "jobs": 69,
        "hours": 71.1,
        "billHours": 52,
        "contract": 38637.82,
        "branches": "Columbus"
      },
      {
        "account": "Towne Properties - Northern Kentucky",
        "count": 81,
        "jobs": 63,
        "hours": 304,
        "billHours": 25.5,
        "contract": 26345,
        "branches": "Cincinnati"
      },
      {
        "account": "Stonegate Property Management - Northern Kentucky",
        "count": 79,
        "jobs": 64,
        "hours": 54.4,
        "billHours": 26,
        "contract": 33775,
        "branches": "Cincinnati"
      },
      {
        "account": "Greystar Real Estate Management - NC",
        "count": 74,
        "jobs": 47,
        "hours": 158.4,
        "billHours": 159.5,
        "contract": 17820,
        "branches": "Raleigh"
      },
      {
        "account": "Oakwood Management Company",
        "count": 72,
        "jobs": 62,
        "hours": 66.2,
        "billHours": 64,
        "contract": 65231,
        "branches": "Columbus"
      }
    ],
    "woStats": {
      "stuck": [
        {
          "wo": "00200898",
          "account": "Tonya Molett",
          "branch": "Detroit",
          "tech": "Ricardo Nunez",
          "appointments": 2,
          "hours": 2.6,
          "billHours": 5,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-02-11",
          "newest": "2026-08-04",
          "spanDays": 174
        },
        {
          "wo": "00198478",
          "account": "Barrett & Stokely Inc",
          "branch": "Columbus",
          "tech": "Darren Vaught",
          "appointments": 3,
          "hours": 8.8,
          "billHours": 1,
          "contract": 4900,
          "hoursPer100": 0.2,
          "oldest": "2026-01-21",
          "newest": "2026-06-24",
          "spanDays": 154
        },
        {
          "wo": "00202568",
          "account": "Associa On Call",
          "branch": "Columbus",
          "tech": "Matt Velazquez",
          "appointments": 3,
          "hours": 2.5,
          "billHours": 1,
          "contract": 350,
          "hoursPer100": 0.7,
          "oldest": "2026-03-20",
          "newest": "2026-08-21",
          "spanDays": 154
        },
        {
          "wo": "00204241",
          "account": "Kramer Triad Management - Troy",
          "branch": "Detroit",
          "tech": "Ethan Epperson",
          "appointments": 2,
          "hours": 2.6,
          "billHours": 1.5,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-04-24",
          "newest": "2026-09-02",
          "spanDays": 131
        },
        {
          "wo": "00222132",
          "account": "Josh Henry",
          "branch": "Detroit",
          "tech": "Ethan Epperson",
          "appointments": 2,
          "hours": 4.2,
          "billHours": 0,
          "contract": 2000,
          "hoursPer100": 0.2,
          "oldest": "2026-07-15",
          "newest": "2026-11-19",
          "spanDays": 127
        },
        {
          "wo": "00203665",
          "account": "Capital Property Solutions",
          "branch": "Columbus",
          "tech": "Matt Velazquez",
          "appointments": 2,
          "hours": 1.2,
          "billHours": 2,
          "contract": 350,
          "hoursPer100": 0.3,
          "oldest": "2026-03-30",
          "newest": "2026-07-27",
          "spanDays": 119
        },
        {
          "wo": "00219825",
          "account": "Kare Condominium Management Company",
          "branch": "Cleveland",
          "tech": "David Frindt",
          "appointments": 5,
          "hours": 5.5,
          "billHours": 0,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-06-10",
          "newest": "2026-10-05",
          "spanDays": 117
        },
        {
          "wo": "00206354",
          "account": "Associated Property Management, LLC",
          "branch": "Cleveland",
          "tech": "Richard Hoffman",
          "appointments": 3,
          "hours": 3.8,
          "billHours": 1.5,
          "contract": 350,
          "hoursPer100": 1.1,
          "oldest": "2026-03-23",
          "newest": "2026-07-16",
          "spanDays": 115
        },
        {
          "wo": "00201158",
          "account": "Lawrence Community Management Group, Inc",
          "branch": "Cleveland",
          "tech": "Richard Hoffman",
          "appointments": 5,
          "hours": 6.1,
          "billHours": 357.5,
          "contract": 35750,
          "hoursPer100": 0,
          "oldest": "2026-03-09",
          "newest": "2026-06-30",
          "spanDays": 113
        },
        {
          "wo": "00230158",
          "account": "Johnathan Doman",
          "branch": "Detroit",
          "tech": "Tristan Waters",
          "appointments": 5,
          "hours": 166.6,
          "billHours": 0,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-08-12",
          "newest": "2026-12-02",
          "spanDays": 112
        },
        {
          "wo": "00212471",
          "account": "Terese M Coon",
          "branch": "Cleveland",
          "tech": "Richard Hoffman",
          "appointments": 6,
          "hours": 5.1,
          "billHours": 0,
          "contract": 1001.63,
          "hoursPer100": 0.5,
          "oldest": "2026-04-30",
          "newest": "2026-08-19",
          "spanDays": 111
        },
        {
          "wo": "00205653",
          "account": "Capital Property Solutions",
          "branch": "Columbus",
          "tech": "Jose Cartagena",
          "appointments": 2,
          "hours": 3.8,
          "billHours": 5,
          "contract": 500,
          "hoursPer100": 0.8,
          "oldest": "2026-03-17",
          "newest": "2026-07-06",
          "spanDays": 111
        },
        {
          "wo": "00224882",
          "account": "Towne Properties - Columbus",
          "branch": "Columbus",
          "tech": "Darren Vaught",
          "appointments": 3,
          "hours": 1.2,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 0.3,
          "oldest": "2026-07-30",
          "newest": "2026-11-18",
          "spanDays": 111
        },
        {
          "wo": "00224554",
          "account": "EJF Real Estate",
          "branch": "DC Metro",
          "tech": "Wilver Velasquez",
          "appointments": 3,
          "hours": 1.9,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 0.5,
          "oldest": "2026-07-15",
          "newest": "2026-11-03",
          "spanDays": 111
        },
        {
          "wo": "00206614",
          "account": "Maurice Potvin",
          "branch": "Columbus",
          "tech": "Darren Vaught",
          "appointments": 2,
          "hours": 0.7,
          "billHours": 1,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-04-06",
          "newest": "2026-07-25",
          "spanDays": 110
        },
        {
          "wo": "00199135",
          "account": "In Rhodes Management, Inc",
          "branch": "Detroit",
          "tech": "Will Vickers",
          "appointments": 2,
          "hours": 7.4,
          "billHours": 3,
          "contract": 350,
          "hoursPer100": 2.1,
          "oldest": "2026-01-20",
          "newest": "2026-05-08",
          "spanDays": 108
        },
        {
          "wo": "00208245",
          "account": "Stephen Russell",
          "branch": "Columbus",
          "tech": "Matt Large",
          "appointments": 4,
          "hours": 4.6,
          "billHours": 1,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-03-31",
          "newest": "2026-07-16",
          "spanDays": 107
        },
        {
          "wo": "00228688",
          "account": "John Moniz",
          "branch": "Detroit",
          "tech": "Ricardo Nunez",
          "appointments": 2,
          "hours": 4.3,
          "billHours": 0,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-08-04",
          "newest": "2026-11-16",
          "spanDays": 104
        },
        {
          "wo": "00210416",
          "account": "Associa On Call",
          "branch": "Columbus",
          "tech": "Wilver Velasquez",
          "appointments": 3,
          "hours": 1.9,
          "billHours": 1,
          "contract": 350,
          "hoursPer100": 0.5,
          "oldest": "2026-05-07",
          "newest": "2026-08-14",
          "spanDays": 99
        },
        {
          "wo": "00213025",
          "account": "Singh Management",
          "branch": "Detroit",
          "tech": "Ricardo Nunez",
          "appointments": 3,
          "hours": 1.5,
          "billHours": 1,
          "contract": 350,
          "hoursPer100": 0.4,
          "oldest": "2026-04-27",
          "newest": "2026-08-03",
          "spanDays": 98
        },
        {
          "wo": "00227352",
          "account": "Kramer Triad Management - Ann Arbor",
          "branch": "Detroit",
          "tech": "Will Vickers",
          "appointments": 3,
          "hours": 1.4,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 0.4,
          "oldest": "2026-08-03",
          "newest": "2026-11-09",
          "spanDays": 98
        },
        {
          "wo": "00198374",
          "account": "Capital Property Solutions",
          "branch": "Columbus",
          "tech": "Darren Vaught",
          "appointments": 3,
          "hours": 1.1,
          "billHours": 1.5,
          "contract": 350,
          "hoursPer100": 0.3,
          "oldest": "2026-01-09",
          "newest": "2026-04-14",
          "spanDays": 95
        },
        {
          "wo": "00198210",
          "account": "Towne Properties - Columbus",
          "branch": "Columbus",
          "tech": "Jose Cartagena",
          "appointments": 3,
          "hours": 7.8,
          "billHours": 17,
          "contract": 1700,
          "hoursPer100": 0.5,
          "oldest": "2026-01-19",
          "newest": "2026-04-22",
          "spanDays": 93
        },
        {
          "wo": "00207898",
          "account": "Adam Ferne",
          "branch": "Columbus",
          "tech": "Matt Velazquez",
          "appointments": 5,
          "hours": 6.8,
          "billHours": 3,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-04-13",
          "newest": "2026-07-15",
          "spanDays": 93
        },
        {
          "wo": "00229284",
          "account": "Kettler Management",
          "branch": "DC Metro",
          "tech": "Israel Velasquez",
          "appointments": 4,
          "hours": 3,
          "billHours": 0,
          "contract": 450,
          "hoursPer100": 0.7,
          "oldest": "2026-08-19",
          "newest": "2026-11-20",
          "spanDays": 93
        }
      ],
      "inProgress60Plus": [
        {
          "wo": "00237078",
          "account": "Associated Property Management, LLC",
          "branch": "Cleveland",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 73.04,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00236856",
          "account": "Associated Property Management, LLC",
          "branch": "Cleveland",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 69.77,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00238242",
          "account": "Associated Property Management, LLC",
          "branch": "Cleveland",
          "trade": "Gutters",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 68.86,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00238236",
          "account": "Associated Property Management, LLC",
          "branch": "Cleveland",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 68.75,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00238246",
          "account": "Associated Property Management, LLC",
          "branch": "Cleveland",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 62.84,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00240320",
          "account": "Towne Properties - Raleigh District",
          "branch": "Raleigh",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Work Completed",
          "days": 41.91,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00239152",
          "account": "Singh Management",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 41.81,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00238633",
          "account": "Solomon Organization, LLC",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 40.94,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00235973",
          "account": "Solomon Organization, LLC",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 40.89,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00235554",
          "account": "Dan Gates",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 39.99,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00240234",
          "account": "KS Management",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 34.92,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00237137",
          "account": "John Duneske",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Work Completed",
          "days": 34.81,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00239212",
          "account": "In Rhodes Management, Inc",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 33.01,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00239285",
          "account": "Solomon Organization, LLC",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 32.91,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00242089",
          "account": "Solomon Organization, LLC",
          "branch": "Detroit",
          "trade": "Siding",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 31.94,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00241539",
          "account": "Continental Management",
          "branch": "Cleveland",
          "trade": "Gutters",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 31.91,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00241214",
          "account": "Singh Construction Co",
          "branch": "DC Metro",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Work Completed",
          "days": 31.06,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00238841",
          "account": "Ravneesh Garg",
          "branch": "DC Metro",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "",
          "days": 24.96,
          "contract": 1000,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00241322",
          "account": "Lemmon Tree Management",
          "branch": "Raleigh",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Work Completed",
          "days": 24.93,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00243111",
          "account": "Towne Properties - Raleigh District",
          "branch": "Raleigh",
          "trade": "Gutters",
          "status": "In Progress",
          "subStatus": "Work Completed",
          "days": 24.92,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00242861",
          "account": "Kramer Triad Management - Ann Arbor",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 24.88,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00243946",
          "account": "Solomon Organization, LLC",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 23.83,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00243631",
          "account": "Chris Herbst",
          "branch": "Nashville",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 23.79,
          "contract": 500,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00244428",
          "account": "Solomon Organization, LLC",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 23.75,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00244546",
          "account": "Jeanine Haddix",
          "branch": "Cleveland",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 19.8,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        }
      ],
      "notStarted": [
        {
          "wo": "00198032",
          "account": "Associa Tennessee",
          "branch": "Nashville",
          "trade": "Roofing",
          "status": "Pending Insurance Claim",
          "subStatus": "",
          "days": 340.88,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00198750",
          "account": "Associa Tennessee",
          "branch": "Nashville",
          "trade": "Roofing",
          "status": "Pending Insurance Claim",
          "subStatus": "",
          "days": 331.95,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00198489",
          "account": "Associa Tennessee",
          "branch": "Nashville",
          "trade": "Roofing",
          "status": "Pending Insurance Claim",
          "subStatus": "",
          "days": 328.83,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00200375",
          "account": "Associa Tennessee",
          "branch": "Nashville",
          "trade": "Roofing",
          "status": "Pending Insurance Claim",
          "subStatus": "",
          "days": 283.9,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00218982",
          "account": "Mark Taylor",
          "branch": "Columbus",
          "trade": "Roofing",
          "status": "Ready to Schedule",
          "subStatus": "",
          "days": 200.97,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00227212",
          "account": "Harbor Group Management",
          "branch": "Columbus",
          "trade": "Roofing",
          "status": "Ready to Schedule",
          "subStatus": "",
          "days": 139.82,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00229054",
          "account": "United Property Associates",
          "branch": "Richmond",
          "trade": "Roofing",
          "status": "On Hold",
          "subStatus": "Pending Deposit",
          "days": 129.92,
          "contract": 168762.5,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00229380",
          "account": "Angie & MIke Fleshman",
          "branch": "Columbus",
          "trade": "Siding",
          "status": "On Hold",
          "subStatus": "Pending Sales",
          "days": 125.72,
          "contract": 2608,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00233896",
          "account": "Greenway Realty Management - Charlotte",
          "branch": "Raleigh",
          "trade": "Roofing",
          "status": "Pending Estimate Approval",
          "subStatus": "",
          "days": 94.72,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00222403",
          "account": "RowCal Construction & Maintenance TN, LLC",
          "branch": "Nashville",
          "trade": "Roofing",
          "status": "Pending Estimate Approval",
          "subStatus": "",
          "days": 88.57,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00230983",
          "account": "United Church Homes",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "status": "Scheduled",
          "subStatus": "",
          "days": 87.95,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00235794",
          "account": "Carol Dovell",
          "branch": "Dayton",
          "trade": "Windows",
          "status": "Ready to Schedule",
          "subStatus": "",
          "days": 87.9,
          "contract": 2802.42,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00232320",
          "account": "Associa Richmond VA",
          "branch": "Richmond",
          "trade": "Roofing",
          "status": "Pending Estimate Approval",
          "subStatus": "",
          "days": 83.65,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00230157",
          "account": "Air Communties",
          "branch": "Raleigh",
          "trade": "Roofing",
          "status": "Pending Estimate Approval",
          "subStatus": "",
          "days": 82.86,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00237942",
          "account": "KS Management",
          "branch": "Detroit",
          "trade": "Other",
          "status": "Ready to Schedule",
          "subStatus": "",
          "days": 72.85,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00233890",
          "account": "May-Britt Spen",
          "branch": "Raleigh",
          "trade": "Roofing",
          "status": "On Hold",
          "subStatus": "Homeowner Request",
          "days": 69.04,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00227848",
          "account": "Priestley Management Company",
          "branch": "Raleigh",
          "trade": "Roofing",
          "status": "On Hold",
          "subStatus": "",
          "days": 66.82,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00238499",
          "account": "John Niebuhr",
          "branch": "Dayton",
          "trade": "Roofing",
          "status": "Ready to Schedule",
          "subStatus": "",
          "days": 62.86,
          "contract": 1350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00237618",
          "account": "Real Manage - Charlotte",
          "branch": "Raleigh",
          "trade": "Roofing",
          "status": "Pending Estimate Approval",
          "subStatus": "",
          "days": 62.83,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00239354",
          "account": "Condo Management of Columbus",
          "branch": "Columbus",
          "trade": "Roofing",
          "status": "On Hold",
          "subStatus": "Pending Material",
          "days": 61.72,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00236326",
          "account": "Singh Management",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "Pending Estimate Approval",
          "subStatus": "",
          "days": 59.91,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00237996",
          "account": "Herriman & Associates, Inc.",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "Pending Estimate Approval",
          "subStatus": "",
          "days": 59.88,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00220317",
          "account": "Melissa Powell",
          "branch": "Detroit",
          "trade": "Siding",
          "status": "On Hold",
          "subStatus": "Homeowner Request",
          "days": 59.77,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00240148",
          "account": "Charleston Management",
          "branch": "Raleigh",
          "trade": "Roofing",
          "status": "Ready to Schedule",
          "subStatus": "",
          "days": 56.03,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00240153",
          "account": "Charleston Management",
          "branch": "Raleigh",
          "trade": "Roofing",
          "status": "Ready to Schedule",
          "subStatus": "",
          "days": 56.02,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        }
      ],
      "notStartedByStatus": [
        {
          "status": "Scheduled",
          "count": 333,
          "avgDays": 9.6,
          "maxDays": 88
        },
        {
          "status": "Ready to Schedule",
          "count": 172,
          "avgDays": 11.5,
          "maxDays": 201
        },
        {
          "status": "Pending Estimate Approval",
          "count": 86,
          "avgDays": 19.3,
          "maxDays": 94.7
        },
        {
          "status": "New",
          "count": 38,
          "avgDays": 0.2,
          "maxDays": 8.8
        },
        {
          "status": "On Hold",
          "count": 32,
          "avgDays": 30.6,
          "maxDays": 129.9
        },
        {
          "status": "Pending Insurance Claim",
          "count": 4,
          "avgDays": 321.4,
          "maxDays": 340.9
        }
      ],
      "notStartedTotal": 665,
      "multiTouch": [
        {
          "wo": "00220969",
          "account": "Associa - Community Management Corporation DC Market - Opp# 254255",
          "branch": "DC Metro",
          "tech": "(unassigned)",
          "appointments": 12,
          "hours": 62.5,
          "billHours": 31.5,
          "contract": 12452,
          "hoursPer100": 0.5,
          "oldest": "2026-07-27",
          "newest": "2026-07-29",
          "spanDays": 2
        },
        {
          "wo": "00233652",
          "account": "Abaris Realty, Inc.",
          "branch": "DC Metro",
          "tech": "Israel Velasquez",
          "appointments": 11,
          "hours": 82.9,
          "billHours": 63.5,
          "contract": 20000,
          "hoursPer100": 0.4,
          "oldest": "2026-09-17",
          "newest": "2026-11-10",
          "spanDays": 54
        },
        {
          "wo": "00236151",
          "account": "Chuck Thiemann",
          "branch": "Cincinnati",
          "tech": "Randy Pfeiffer",
          "appointments": 10,
          "hours": 13.5,
          "billHours": 0,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-09-30",
          "newest": "2026-11-19",
          "spanDays": 50
        },
        {
          "wo": "00240857",
          "account": "Towne Properties - East Cincinnati District Office",
          "branch": "Cincinnati",
          "tech": "Andrew Pruitt",
          "appointments": 7,
          "hours": 11.2,
          "billHours": 0,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-11-12",
          "newest": "2026-11-19",
          "spanDays": 7
        },
        {
          "wo": "00223483",
          "account": "Associated Property Management, LLC",
          "branch": "Cleveland",
          "tech": "Richard Hoffman",
          "appointments": 7,
          "hours": 29.6,
          "billHours": 0,
          "contract": 8500,
          "hoursPer100": 0.3,
          "oldest": "2026-07-02",
          "newest": "2026-09-08",
          "spanDays": 68
        },
        {
          "wo": "00222298",
          "account": "Patterson Merkle",
          "branch": "Columbus",
          "tech": "Leonardo Acosta",
          "appointments": 7,
          "hours": 10.1,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 2.9,
          "oldest": "2026-06-24",
          "newest": "2026-09-02",
          "spanDays": 70
        },
        {
          "wo": "00238386",
          "account": "Blanca Quezada",
          "branch": "DC Metro",
          "tech": "Santos Alfaro-Delcid",
          "appointments": 7,
          "hours": 23.8,
          "billHours": 0,
          "contract": 6012,
          "hoursPer100": 0.4,
          "oldest": "2026-10-14",
          "newest": "2026-11-06",
          "spanDays": 23
        },
        {
          "wo": "00199364",
          "account": "Fred Gartenlaub",
          "branch": "Cincinnati",
          "tech": "Andrew Pruitt",
          "appointments": 6,
          "hours": 15.8,
          "billHours": 35,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-02-03",
          "newest": "2026-03-20",
          "spanDays": 45
        },
        {
          "wo": "00199282",
          "account": "Associated Property Management, LLC",
          "branch": "Cleveland",
          "tech": "Richard Hoffman",
          "appointments": 6,
          "hours": 6.9,
          "billHours": 17,
          "contract": 1700,
          "hoursPer100": 0.4,
          "oldest": "2026-02-04",
          "newest": "2026-03-16",
          "spanDays": 40
        },
        {
          "wo": "00202821",
          "account": "Associated Property Management, LLC",
          "branch": "Cleveland",
          "tech": "Richard Hoffman",
          "appointments": 6,
          "hours": 0.8,
          "billHours": 4,
          "contract": 400,
          "hoursPer100": 0.2,
          "oldest": "2026-03-05",
          "newest": "2026-03-16",
          "spanDays": 11
        },
        {
          "wo": "00212471",
          "account": "Terese M Coon",
          "branch": "Cleveland",
          "tech": "Richard Hoffman",
          "appointments": 6,
          "hours": 5.1,
          "billHours": 0,
          "contract": 1001.63,
          "hoursPer100": 0.5,
          "oldest": "2026-04-30",
          "newest": "2026-08-19",
          "spanDays": 111
        },
        {
          "wo": "00231609",
          "account": "Towne Properties - Columbus",
          "branch": "Columbus",
          "tech": "Matt Large",
          "appointments": 6,
          "hours": 8.8,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 2.5,
          "oldest": "2026-08-22",
          "newest": "2026-09-16",
          "spanDays": 25
        },
        {
          "wo": "00213959",
          "account": "Roger West (AllClaims Pro)",
          "branch": "DC Metro",
          "tech": "Wilver Velasquez",
          "appointments": 6,
          "hours": 28.7,
          "billHours": 4,
          "contract": 2985,
          "hoursPer100": 1,
          "oldest": "2026-05-07",
          "newest": "2026-06-01",
          "spanDays": 25
        },
        {
          "wo": "00218367",
          "account": "Tanks Direct- John Massey",
          "branch": "DC Metro",
          "tech": "Wilver Velasquez",
          "appointments": 6,
          "hours": 7.7,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 2.2,
          "oldest": "2026-05-22",
          "newest": "2026-07-09",
          "spanDays": 48
        },
        {
          "wo": "00219852",
          "account": "Comsource Management, Inc.",
          "branch": "DC Metro",
          "tech": "Santos Alfaro-Delcid",
          "appointments": 6,
          "hours": 7.1,
          "billHours": 2,
          "contract": 350,
          "hoursPer100": 2,
          "oldest": "2026-06-15",
          "newest": "2026-07-02",
          "spanDays": 17
        },
        {
          "wo": "00198347",
          "account": "Benny Iaquinta",
          "branch": "Detroit",
          "tech": "Will Vickers",
          "appointments": 6,
          "hours": 10.9,
          "billHours": 26,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-01-13",
          "newest": "2026-03-19",
          "spanDays": 65
        },
        {
          "wo": "00234151",
          "account": "Claire Gellion",
          "branch": "Raleigh",
          "tech": "Nick Foster",
          "appointments": 6,
          "hours": 8.6,
          "billHours": 0,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-09-10",
          "newest": "2026-11-18",
          "spanDays": 69
        },
        {
          "wo": "00232132",
          "account": "Priestley Management Company",
          "branch": "Raleigh",
          "tech": "Nick Foster",
          "appointments": 6,
          "hours": 6.2,
          "billHours": 0,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-08-31",
          "newest": "2026-09-22",
          "spanDays": 22
        },
        {
          "wo": "00242044",
          "account": "Legere Connections",
          "branch": "Raleigh",
          "tech": "Nick Foster",
          "appointments": 6,
          "hours": 3.7,
          "billHours": 0,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-11-05",
          "newest": "2026-11-25",
          "spanDays": 20
        },
        {
          "wo": "00222675",
          "account": "Priestley Management Company",
          "branch": "Raleigh",
          "tech": "Chris Coyour",
          "appointments": 6,
          "hours": 1.8,
          "billHours": 0,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-06-25",
          "newest": "2026-08-13",
          "spanDays": 49
        },
        {
          "wo": "00221259",
          "account": "Tyrone Murray",
          "branch": "Richmond",
          "tech": "Israel Velasquez",
          "appointments": 6,
          "hours": 30.6,
          "billHours": 25.5,
          "contract": 2000,
          "hoursPer100": 1.5,
          "oldest": "2026-10-23",
          "newest": "2026-11-23",
          "spanDays": 31
        },
        {
          "wo": "00199830",
          "account": "James Langmeier",
          "branch": "Cincinnati",
          "tech": "Randy Pfeiffer",
          "appointments": 5,
          "hours": 15.9,
          "billHours": 24,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-02-02",
          "newest": "2026-03-10",
          "spanDays": 36
        },
        {
          "wo": "00235027",
          "account": "Daniel Giraldo",
          "branch": "Cincinnati",
          "tech": "Andrew Pruitt",
          "appointments": 5,
          "hours": 11.1,
          "billHours": 0,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-09-14",
          "newest": "2026-10-07",
          "spanDays": 23
        },
        {
          "wo": "00219825",
          "account": "Kare Condominium Management Company",
          "branch": "Cleveland",
          "tech": "David Frindt",
          "appointments": 5,
          "hours": 5.5,
          "billHours": 0,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-06-10",
          "newest": "2026-10-05",
          "spanDays": 117
        },
        {
          "wo": "00202635",
          "account": "Associated Property Management, LLC",
          "branch": "Cleveland",
          "tech": "David Frindt",
          "appointments": 5,
          "hours": 2.9,
          "billHours": 8,
          "contract": 800,
          "hoursPer100": 0.4,
          "oldest": "2026-03-05",
          "newest": "2026-03-16",
          "spanDays": 11
        }
      ],
      "disproportionate": [
        {
          "wo": "00237240",
          "account": "Associa HRW Inc",
          "branch": "Raleigh",
          "tech": "Daniel Brown",
          "appointments": 1,
          "hours": 649.7,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 185.6,
          "oldest": "2026-09-30",
          "newest": "2026-09-30",
          "spanDays": 0
        },
        {
          "wo": "00215308",
          "account": "Towne Properties - Columbus",
          "branch": "Columbus",
          "tech": "Matt Large",
          "appointments": 1,
          "hours": 504,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 144,
          "oldest": "2026-06-02",
          "newest": "2026-06-02",
          "spanDays": 0
        },
        {
          "wo": "00230675",
          "account": "Towne Properties - Columbus",
          "branch": "Columbus",
          "tech": "Wayne Young",
          "appointments": 1,
          "hours": 428.5,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 122.4,
          "oldest": "2026-09-11",
          "newest": "2026-09-11",
          "spanDays": 0
        },
        {
          "wo": "00229029",
          "account": "Redwood Living Inc.",
          "branch": "Detroit",
          "tech": "Ricardo Nunez",
          "appointments": 1,
          "hours": 456.7,
          "billHours": 0,
          "contract": 400,
          "hoursPer100": 114.2,
          "oldest": "2026-08-07",
          "newest": "2026-08-07",
          "spanDays": 0
        },
        {
          "wo": "00242888",
          "account": "Priestley Management Company",
          "branch": "Raleigh",
          "tech": "Daniel Brown",
          "appointments": 1,
          "hours": 342.7,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 97.9,
          "oldest": "2026-11-17",
          "newest": "2026-11-17",
          "spanDays": 0
        },
        {
          "wo": "00243111",
          "account": "Towne Properties - Raleigh District",
          "branch": "Raleigh",
          "tech": "Daniel Brown",
          "appointments": 1,
          "hours": 292.6,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 83.6,
          "oldest": "2026-11-19",
          "newest": "2026-11-19",
          "spanDays": 0
        },
        {
          "wo": "00232403",
          "account": "Towne Properties - Northern Kentucky",
          "branch": "Cincinnati",
          "tech": "G3 Construction",
          "appointments": 2,
          "hours": 241.2,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 68.9,
          "oldest": "2026-09-04",
          "newest": "2026-09-04",
          "spanDays": 0
        },
        {
          "wo": "00236008",
          "account": "Singh Management",
          "branch": "Detroit",
          "tech": "Ricardo Nunez",
          "appointments": 2,
          "hours": 258.2,
          "billHours": 0,
          "contract": 450,
          "hoursPer100": 57.4,
          "oldest": "2026-10-15",
          "newest": "2026-11-12",
          "spanDays": 28
        },
        {
          "wo": "00232420",
          "account": "Associa - Community Management Corporation DC Market - Opp# 254255",
          "branch": "DC Metro",
          "tech": "Santos Alfaro-Delcid",
          "appointments": 4,
          "hours": 291.5,
          "billHours": 5.5,
          "contract": 550,
          "hoursPer100": 53,
          "oldest": "2026-08-28",
          "newest": "2026-09-11",
          "spanDays": 14
        },
        {
          "wo": "00218599",
          "account": "Towne Properties - Columbus",
          "branch": "Columbus",
          "tech": "Matt Large",
          "appointments": 1,
          "hours": 160.6,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 45.9,
          "oldest": "2026-05-23",
          "newest": "2026-05-23",
          "spanDays": 0
        },
        {
          "wo": "00203680",
          "account": "Priestley Management Company",
          "branch": "Raleigh",
          "tech": "Chris Coyour",
          "appointments": 1,
          "hours": 142.6,
          "billHours": 1.5,
          "contract": 350,
          "hoursPer100": 40.8,
          "oldest": "2026-03-12",
          "newest": "2026-03-12",
          "spanDays": 0
        },
        {
          "wo": "00200002",
          "account": "Associated Property Management, LLC",
          "branch": "Cleveland",
          "tech": "Richard Hoffman",
          "appointments": 1,
          "hours": 138.3,
          "billHours": 2,
          "contract": 350,
          "hoursPer100": 39.5,
          "oldest": "2026-02-05",
          "newest": "2026-02-05",
          "spanDays": 0
        },
        {
          "wo": "00206365",
          "account": "Singh Management",
          "branch": "Detroit",
          "tech": "Ethan Epperson",
          "appointments": 1,
          "hours": 142.9,
          "billHours": 286,
          "contract": 400,
          "hoursPer100": 35.7,
          "oldest": "2026-03-27",
          "newest": "2026-03-27",
          "spanDays": 0
        },
        {
          "wo": "00206363",
          "account": "Singh Management",
          "branch": "Detroit",
          "tech": "Ethan Epperson",
          "appointments": 1,
          "hours": 138.8,
          "billHours": 278,
          "contract": 400,
          "hoursPer100": 34.7,
          "oldest": "2026-03-27",
          "newest": "2026-03-27",
          "spanDays": 0
        },
        {
          "wo": "00227468",
          "account": "Charleston Management",
          "branch": "Raleigh",
          "tech": "Daniel Brown",
          "appointments": 3,
          "hours": 382.7,
          "billHours": 0,
          "contract": 1390,
          "hoursPer100": 27.5,
          "oldest": "2026-07-31",
          "newest": "2026-08-24",
          "spanDays": 24
        },
        {
          "wo": "00231618",
          "account": "Capital Property Solutions",
          "branch": "Columbus",
          "tech": "Matt Large",
          "appointments": 1,
          "hours": 90.6,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 25.9,
          "oldest": "2026-09-04",
          "newest": "2026-09-04",
          "spanDays": 0
        },
        {
          "wo": "00231751",
          "account": "BH Management Services, LLC",
          "branch": "Cleveland",
          "tech": "David Frindt",
          "appointments": 1,
          "hours": 90.3,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 25.8,
          "oldest": "2026-08-22",
          "newest": "2026-08-22",
          "spanDays": 0
        },
        {
          "wo": "00200315",
          "account": "Kuester Management",
          "branch": "Raleigh",
          "tech": "Chris Coyour",
          "appointments": 1,
          "hours": 69.4,
          "billHours": 1.5,
          "contract": 300,
          "hoursPer100": 23.1,
          "oldest": "2026-02-06",
          "newest": "2026-02-06",
          "spanDays": 0
        },
        {
          "wo": "00230450",
          "account": "Capital Property Solutions",
          "branch": "Columbus",
          "tech": "Darren Vaught",
          "appointments": 2,
          "hours": 66,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 18.8,
          "oldest": "2026-08-12",
          "newest": "2026-08-21",
          "spanDays": 9
        },
        {
          "wo": "00229062",
          "account": "Singh Management",
          "branch": "Detroit",
          "tech": "Tristan Waters",
          "appointments": 2,
          "hours": 164.7,
          "billHours": 0,
          "contract": 875,
          "hoursPer100": 18.8,
          "oldest": "2026-08-19",
          "newest": "2026-08-19",
          "spanDays": 0
        },
        {
          "wo": "00238374",
          "account": "Towne Properties - East Cincinnati District Office",
          "branch": "Cincinnati",
          "tech": "Randy Pfeiffer",
          "appointments": 1,
          "hours": 65.1,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 18.6,
          "oldest": "2026-10-16",
          "newest": "2026-10-16",
          "spanDays": 0
        },
        {
          "wo": "00212709",
          "account": "Stewart Latwin",
          "branch": "DC Metro",
          "tech": "Santos Alfaro-Delcid",
          "appointments": 2,
          "hours": 486.2,
          "billHours": 18.5,
          "contract": 3071,
          "hoursPer100": 15.8,
          "oldest": "2026-05-12",
          "newest": "2026-05-12",
          "spanDays": 0
        },
        {
          "wo": "00204039",
          "account": "Lakewoode Parkhomes Condominium  Association",
          "branch": "Detroit",
          "tech": "Will Vickers",
          "appointments": 1,
          "hours": 44.9,
          "billHours": 90,
          "contract": 300,
          "hoursPer100": 15,
          "oldest": "2026-03-31",
          "newest": "2026-03-31",
          "spanDays": 0
        },
        {
          "wo": "00208777",
          "account": "Denise Muscatello",
          "branch": "DC Metro",
          "tech": "Israel Velasquez",
          "appointments": 1,
          "hours": 66.2,
          "billHours": 1.5,
          "contract": 450,
          "hoursPer100": 14.7,
          "oldest": "2026-04-03",
          "newest": "2026-04-03",
          "spanDays": 0
        },
        {
          "wo": "00198339",
          "account": "Capital Property Solutions",
          "branch": "Columbus",
          "tech": "Jose Cartagena",
          "appointments": 1,
          "hours": 65.9,
          "billHours": 132,
          "contract": 500,
          "hoursPer100": 13.2,
          "oldest": "2026-01-16",
          "newest": "2026-01-16",
          "spanDays": 0
        }
      ]
    },
    "longAppts": [
      {
        "apptNum": "",
        "wo": "00211054",
        "account": "Adam Sherman",
        "tech": "Richard Hoffman",
        "branch": "Cleveland",
        "hours": 960,
        "contract": 0,
        "laborers": 1,
        "start": "2026-04-22 08:56"
      },
      {
        "apptNum": "",
        "wo": "00237240",
        "account": "Associa HRW Inc",
        "tech": "Daniel Brown",
        "branch": "Raleigh",
        "hours": 649.7,
        "contract": 350,
        "laborers": 1,
        "start": "2026-09-30 10:39"
      },
      {
        "apptNum": "",
        "wo": "00215308",
        "account": "Towne Properties - Columbus",
        "tech": "Matt Large",
        "branch": "Columbus",
        "hours": 504,
        "contract": 350,
        "laborers": 1,
        "start": "2026-06-02 11:03"
      },
      {
        "apptNum": "",
        "wo": "00212709",
        "account": "Stewart Latwin",
        "tech": "Santos Alfaro-Delcid",
        "branch": "DC Metro",
        "hours": 480,
        "contract": 3071,
        "laborers": 2,
        "start": "2026-05-12 08:45"
      },
      {
        "apptNum": "",
        "wo": "00229029",
        "account": "Redwood Living Inc.",
        "tech": "Ricardo Nunez",
        "branch": "Detroit",
        "hours": 456.7,
        "contract": 400,
        "laborers": 1,
        "start": "2026-08-07 13:10"
      },
      {
        "apptNum": "",
        "wo": "00230675",
        "account": "Towne Properties - Columbus",
        "tech": "Wayne Young",
        "branch": "Columbus",
        "hours": 428.5,
        "contract": 350,
        "laborers": 1,
        "start": "2026-09-11 14:39"
      },
      {
        "apptNum": "",
        "wo": "00227468",
        "account": "Charleston Management",
        "tech": "Daniel Brown",
        "branch": "Raleigh",
        "hours": 379.9,
        "contract": 1390,
        "laborers": 1,
        "start": "2026-08-24 15:06"
      },
      {
        "apptNum": "",
        "wo": "00201063",
        "account": "Wanda Garnett",
        "tech": "Richard Hoffman",
        "branch": "Cleveland",
        "hours": 361.8,
        "contract": 0,
        "laborers": 2,
        "start": "2026-02-16 08:30"
      },
      {
        "apptNum": "",
        "wo": "00242888",
        "account": "Priestley Management Company",
        "tech": "Daniel Brown",
        "branch": "Raleigh",
        "hours": 342.7,
        "contract": 350,
        "laborers": 1,
        "start": "2026-11-17 08:54"
      },
      {
        "apptNum": "",
        "wo": "00243111",
        "account": "Towne Properties - Raleigh District",
        "tech": "Daniel Brown",
        "branch": "Raleigh",
        "hours": 292.6,
        "contract": 350,
        "laborers": 1,
        "start": "2026-11-19 10:59"
      },
      {
        "apptNum": "",
        "wo": "00232420",
        "account": "Associa - Community Management Corporation DC Market - Opp# 254255",
        "tech": "Santos Alfaro-Delcid",
        "branch": "DC Metro",
        "hours": 288,
        "contract": 550,
        "laborers": 1,
        "start": "2026-08-28 13:49"
      },
      {
        "apptNum": "",
        "wo": "00236008",
        "account": "Singh Management",
        "tech": "Tristan Waters",
        "branch": "Detroit",
        "hours": 257,
        "contract": 450,
        "laborers": 1,
        "start": "2026-10-15 13:46"
      },
      {
        "apptNum": "",
        "wo": "00232403",
        "account": "Towne Properties - Northern Kentucky",
        "tech": "Randy Pfeiffer",
        "branch": "Cincinnati",
        "hours": 241.2,
        "contract": 350,
        "laborers": 1,
        "start": "2026-09-04 13:10"
      },
      {
        "apptNum": "",
        "wo": "00223189",
        "account": "David Hughes",
        "tech": "Gavyn Stone",
        "branch": "Columbus",
        "hours": 213.4,
        "contract": 0,
        "laborers": 1,
        "start": "2026-09-02 10:38"
      },
      {
        "apptNum": "",
        "wo": "00228115",
        "account": "Julie Cushel",
        "tech": "Tristan Waters",
        "branch": "Detroit",
        "hours": 188.9,
        "contract": 0,
        "laborers": 1,
        "start": "2026-08-17 16:03"
      },
      {
        "apptNum": "",
        "wo": "00227462",
        "account": "Billy Pearce",
        "tech": "Daniel Brown",
        "branch": "Raleigh",
        "hours": 171.6,
        "contract": 0,
        "laborers": 1,
        "start": "2026-08-12 09:06"
      },
      {
        "apptNum": "",
        "wo": "00229062",
        "account": "Singh Management",
        "tech": "Ethan Epperson",
        "branch": "Detroit",
        "hours": 164.7,
        "contract": 875,
        "laborers": 1,
        "start": "2026-08-19 12:01"
      },
      {
        "apptNum": "",
        "wo": "00230158",
        "account": "Johnathan Doman",
        "tech": "Tristan Waters",
        "branch": "Detroit",
        "hours": 163.3,
        "contract": 0,
        "laborers": 1,
        "start": "2026-11-11 13:06"
      },
      {
        "apptNum": "",
        "wo": "00218599",
        "account": "Towne Properties - Columbus",
        "tech": "Matt Large",
        "branch": "Columbus",
        "hours": 160.6,
        "contract": 350,
        "laborers": 1,
        "start": "2026-05-23 17:56"
      },
      {
        "apptNum": "",
        "wo": "00206365",
        "account": "Singh Management",
        "tech": "Ethan Epperson",
        "branch": "Detroit",
        "hours": 142.9,
        "contract": 400,
        "laborers": 2,
        "start": "2026-03-27 13:17"
      },
      {
        "apptNum": "",
        "wo": "00203680",
        "account": "Priestley Management Company",
        "tech": "Chris Coyour",
        "branch": "Raleigh",
        "hours": 142.6,
        "contract": 350,
        "laborers": 1,
        "start": "2026-03-12 12:25"
      },
      {
        "apptNum": "",
        "wo": "00206363",
        "account": "Singh Management",
        "tech": "Ethan Epperson",
        "branch": "Detroit",
        "hours": 138.8,
        "contract": 400,
        "laborers": 2,
        "start": "2026-03-27 17:24"
      },
      {
        "apptNum": "",
        "wo": "00200002",
        "account": "Associated Property Management, LLC",
        "tech": "Richard Hoffman",
        "branch": "Cleveland",
        "hours": 138.3,
        "contract": 350,
        "laborers": 1,
        "start": "2026-02-05 13:52"
      },
      {
        "apptNum": "",
        "wo": "00238747",
        "account": "Christine Ann Sutcliffe",
        "tech": "David Frindt",
        "branch": "Cleveland",
        "hours": 118.7,
        "contract": 0,
        "laborers": 1,
        "start": "2026-10-16 10:30"
      },
      {
        "apptNum": "",
        "wo": "00234750",
        "account": "Professional Properties Management",
        "tech": "Kevin Green",
        "branch": "Raleigh",
        "hours": 93.6,
        "contract": 0,
        "laborers": 1,
        "start": "2026-09-11 11:30"
      }
    ],
    "buckets": {
      "<30m": 6624,
      "30-60m": 1991,
      "1-2h": 3663,
      "2-4h": 2147,
      "4-8h": 597,
      ">8h": 278
    },
    "findings": {
      "concerns": [
        "(unassigned) bills 1.00x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "Darren Vaught bills 1.20x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "Richard Hoffman bills 1.14x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "Will Vickers bills 1.21x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "Andrew Pruitt bills 0.92x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "Santos Alfaro-Delcid bills 0.83x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "G3 Construction bills 1.02x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "Nick Velazquez bills 1.42x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "Matt Velazquez bills 1.50x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "Jose Cartagena bills 1.85x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "Ethan Epperson bills 1.10x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "Jose Alberto-Amaya bills 0.99x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "Alonzie/Lonnie Wright bills 1.45x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "Ryan Brady bills 1.03x actual hours (network avg 0.57x). Review crew sizing or labor allocation.",
        "Richard Hoffman averages 256min per appointment vs network 154min. Heavy skew on this tech's book.",
        "Santos Alfaro-Delcid averages 347min per appointment vs network 154min. Heavy skew on this tech's book.",
        "Daniel Brown averages 2065min per appointment vs network 154min. Heavy skew on this tech's book."
      ],
      "watch": [
        "25 work orders are In Progress 14+ days. Oldest: WO 00237078 (73 days, Associated Property Management, LLC). Should be closed or escalated.",
        "665 Repair WOs are not yet started; the oldest has been in \"Pending Insurance Claim\" for 341 days (WO 00198032, Associa Tennessee). Slow-scheduling backlog.",
        "25 work orders are eating disproportionate hours vs their contract value. Top offender: WO 00237240 (649.7h on $350 contract).",
        "4713 appointments have no Actual End — either still in progress or never closed out. Likely a data hygiene problem in Salesforce."
      ],
      "positives": [
        "Darren Vaught runs 869 appointments at just 71min avg — efficient dispatch density.",
        "Nick Foster runs 780 appointments at just 95min avg — efficient dispatch density.",
        "Chris Coyour runs 741 appointments at just 115min avg — efficient dispatch density.",
        "Kevin Green runs 659 appointments at just 104min avg — efficient dispatch density.",
        "Wayne Young runs 559 appointments at just 99min avg — efficient dispatch density.",
        "Will Vickers runs 497 appointments at just 116min avg — efficient dispatch density.",
        "Maxwell Sousa runs 494 appointments at just 113min avg — efficient dispatch density.",
        "David Frindt runs 484 appointments at just 118min avg — efficient dispatch density.",
        "Edwin Irizarry-Vasquez runs 446 appointments at just 107min avg — efficient dispatch density.",
        "Wilver Velasquez runs 384 appointments at just 119min avg — efficient dispatch density.",
        "Andrii Shvets runs 357 appointments at just 101min avg — efficient dispatch density.",
        "Andrew Pruitt runs 346 appointments at just 75min avg — efficient dispatch density.",
        "G3 Construction runs 327 appointments at just 7min avg — efficient dispatch density.",
        "Nick Velazquez runs 247 appointments at just 91min avg — efficient dispatch density.",
        "Matt Velazquez runs 211 appointments at just 71min avg — efficient dispatch density.",
        "Gavyn Stone runs 203 appointments at just 111min avg — efficient dispatch density.",
        "Most service tickets close in a single visit (1.24 appointments per WO on average). Low return-trip rate."
      ]
    },
    "benchmarks": {
      "avgBillRatio": 0.5660000000000001,
      "avgMinPerAppt": 154
    },
    "tabs": [
      {
        "id": "index",
        "label": "Dashboard Home",
        "short": "Home"
      },
      {
        "id": "appointments",
        "label": "Service Appointments",
        "short": "Appointments"
      },
      {
        "id": "techs",
        "label": "Techs",
        "short": "Techs"
      },
      {
        "id": "branches",
        "label": "Branches",
        "short": "Branches"
      },
      {
        "id": "accounts",
        "label": "Accounts",
        "short": "Accounts"
      },
      {
        "id": "aging",
        "label": "Aging & Warnings",
        "short": "Aging"
      },
      {
        "id": "findings",
        "label": "Findings",
        "short": "Findings"
      }
    ]
  }
};
