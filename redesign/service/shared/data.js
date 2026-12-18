/* AUTO-GENERATED — do not edit. Generated 2026-12-18T14:47:08.824Z (service) */
window.FZ = window.FZ || {};
window.FZ.data = {
  "_meta": {
    "builtAt": "2026-12-18T14:47:08.824Z",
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
        "elapsedMs": 681,
        "builtAt": "2026-12-18T14:47:08.824Z"
      },
      {
        "id": "service-calls",
        "version": "Service-Calls-v1.1-2026-05-07",
        "elapsedMs": 1049,
        "builtAt": "2026-12-18T14:47:08.824Z"
      }
    ]
  },
  "REVENUE_FORECAST": {
    "_source": "calculator/revenue-forecast-service.js Service-v1.0-2026-05-06",
    "title": "Service Revenue Forecast",
    "subtitle": "Service-v1 · Budget-anchored forecast · Data through 2026-12-17",
    "runDate": "2026-12-18",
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
        "value": "$7.11M",
        "sub": "12 months elapsed · 6971 invoices"
      },
      {
        "label": "YTD vs Plan",
        "value": "+$163K",
        "sub": "Plan YTD: $6.94M",
        "trend": "positive"
      },
      {
        "label": "Annualized Pace",
        "value": "$7.11M",
        "sub": "YTD × 12/12",
        "trend": "positive"
      },
      {
        "label": "Plan-Rest Forecast",
        "value": "$7.11M",
        "sub": "YTD actual + remaining-month plan"
      },
      {
        "label": "Annual Budget",
        "value": "$6.8M",
        "sub": "2026 Service plan"
      },
      {
        "label": "Forecast vs Budget",
        "value": "+$305K",
        "sub": "0.0% uplift needed",
        "trend": "positive"
      },
      {
        "label": "Last Month Revenue",
        "value": "$528K",
        "sub": "December 2026"
      },
      {
        "label": "Last Month vs Plan",
        "value": "+$104K",
        "sub": "Plan: $424K"
      }
    ],
    "execSummary": {
      "budget": 6800179.48,
      "modelAnnualInvoiced": 7105066.740000026,
      "gap": 304887.26000002585,
      "narrative": "12 months of FY2026 Service activity reported, $7.11M invoiced YTD. Run-rate annualizes to $7.11M against the $6.8M plan, a $305K lead."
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
        "invoiced": 527818.96,
        "budget": 424311.64,
        "gap": 103507.31999999995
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
      "combinedGP": 1145441.4900000014,
      "combinedGP_pct": 50.20445675301749,
      "combinedRevenue": 2281553.4000000027,
      "y2025_GP_pct": 0,
      "y2025_revenue": 0,
      "y2025_jobs": 0,
      "y2026_GP_pct": 50.20445675301749,
      "y2026_revenue": 2281553.4000000027,
      "y2026_jobs": 1330,
      "materialCost": 365281.60000000085,
      "laborCost": 739244.8799999998,
      "otherCost": 28594.80999999999,
      "commissions": 66169.79000000001,
      "materialPctContract": 16.01021479488494,
      "laborPctContract": 32.40094577668,
      "otherPctContract": 1.2533044372312283,
      "commissionPctContract": 2.9002078145530117,
      "sourceFile": "GregProfitabilityServiceResults-2026-12-18.csv",
      "jobsParsed": 1330
    },
    "profitabilityByJobType": [
      {
        "key": "Repair",
        "jobs": 625,
        "revenue": 1630916.950000001,
        "expenses": 845120.7099999998,
        "gross_profit": 785796.2400000001,
        "material": 290976.02999999985,
        "labor": 533676.4,
        "other": 19615.889999999996,
        "commission": 65477.63000000002,
        "contract": 1644410.5600000005,
        "gp_pct": 48.18125410984291
      },
      {
        "key": "T&M",
        "jobs": 690,
        "revenue": 626811.45,
        "expenses": 274087.45999999996,
        "gross_profit": 352723.9899999996,
        "material": 67645.88999999996,
        "labor": 195348.72,
        "other": 8978.92,
        "commission": 0,
        "contract": 620920.45,
        "gp_pct": 56.27274198644579
      },
      {
        "key": "Warranty",
        "jobs": 15,
        "revenue": 23825,
        "expenses": 16903.74,
        "gross_profit": 6921.2599999999975,
        "material": 6659.68,
        "labor": 10219.76,
        "other": 0,
        "commission": 692.16,
        "contract": 23475,
        "gp_pct": 29.050409233997893
      }
    ],
    "profitabilityByMarket": [
      {
        "key": "Columbus",
        "jobs": 511,
        "revenue": 881783.5100000001,
        "expenses": 450496.63000000024,
        "gross_profit": 431286.8800000001,
        "material": 156614.69999999987,
        "labor": 281311.82000000007,
        "other": 9248.51,
        "commission": 35802.72,
        "contract": 886425.4600000001,
        "gp_pct": 48.910744543181586
      },
      {
        "key": "Detroit Metro",
        "jobs": 161,
        "revenue": 550067.97,
        "expenses": 278235.90000000014,
        "gross_profit": 271832.06999999983,
        "material": 68049.38,
        "labor": 195464.93,
        "other": 14726.39,
        "commission": 10974.060000000001,
        "contract": 560669.97,
        "gp_pct": 49.41790557265129
      },
      {
        "key": "Cincinnati",
        "jobs": 253,
        "revenue": 250660.1,
        "expenses": 154874.92999999996,
        "gross_profit": 95785.17000000003,
        "material": 44412.950000000026,
        "labor": 110921.53,
        "other": 0,
        "commission": 1987.43,
        "contract": 248762.1,
        "gp_pct": 38.213169946074395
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
        "commission": 6828.2699999999995,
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
        "commission": 2643.34,
        "contract": 65787.33,
        "gp_pct": 37.89758605494401
      },
      {
        "key": "Cleveland",
        "jobs": 30,
        "revenue": 60598.23,
        "expenses": 24462.429999999997,
        "gross_profit": 36135.80000000001,
        "material": 15160.179999999997,
        "labor": 9254.92,
        "other": 226.39000000000001,
        "commission": 1588.98,
        "contract": 60730.09,
        "gp_pct": 59.631774723453155
      },
      {
        "key": "Nashville-Music City",
        "jobs": 47,
        "revenue": 53822.409999999996,
        "expenses": 14662.329999999996,
        "gross_profit": 39160.079999999994,
        "material": 7331.390000000001,
        "labor": 7361,
        "other": 100,
        "commission": 3935.17,
        "contract": 53868.62,
        "gp_pct": 72.75794599312813
      },
      {
        "key": "Richmond",
        "jobs": 24,
        "revenue": 50791.39,
        "expenses": 28909.999999999996,
        "gross_profit": 21881.390000000003,
        "material": 11013.289999999997,
        "labor": 17780,
        "other": 41.05,
        "commission": 178.5,
        "contract": 50791.39,
        "gp_pct": 43.080904066614444
      },
      {
        "key": "Nashville-Feazel",
        "jobs": 3,
        "revenue": 5250,
        "expenses": 1609.71,
        "gross_profit": 3640.29,
        "material": 309.71,
        "labor": 1300,
        "other": 0,
        "commission": 0,
        "contract": 850,
        "gp_pct": 69.33885714285715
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
        "key": "Knoxville",
        "jobs": 3,
        "revenue": 4200,
        "expenses": 2688.77,
        "gross_profit": 1511.23,
        "material": 763.77,
        "labor": 1925,
        "other": 0,
        "commission": 96,
        "contract": 4200,
        "gp_pct": 35.98166666666667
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
      }
    ],
    "profitabilityByJobType2025": [],
    "profitabilityByMarket2025": [],
    "profitabilityByTrade": [
      {
        "key": "Roofing",
        "jobs": 1039,
        "revenue": 1795803.8400000015,
        "expenses": 867734.25,
        "gross_profit": 928069.5900000001,
        "material": 301625.1900000002,
        "labor": 551716.79,
        "other": 12014.73,
        "commission": 59978.360000000015,
        "contract": 1792670.3100000015,
        "gp_pct": 51.67989784452178
      },
      {
        "key": "Siding",
        "jobs": 120,
        "revenue": 212455.52000000005,
        "expenses": 116392.62999999995,
        "gross_profit": 96062.89000000004,
        "material": 24859.98,
        "labor": 77906.56,
        "other": 13600.269999999999,
        "commission": 1219.1399999999999,
        "contract": 222560.85000000003,
        "gp_pct": 45.21553029076394
      },
      {
        "key": "Gutters",
        "jobs": 133,
        "revenue": 177093.30000000002,
        "expenses": 99154.67,
        "gross_profit": 77938.63,
        "material": 19350.579999999998,
        "labor": 76428.43,
        "other": 2772.76,
        "commission": 1124,
        "contract": 176148.30000000002,
        "gp_pct": 44.009925841350295
      },
      {
        "key": "(unassigned)",
        "jobs": 23,
        "revenue": 56292.96,
        "expenses": 36356.319999999985,
        "gross_profit": 19936.64,
        "material": 16203.109999999999,
        "labor": 19972.3,
        "other": 207.05,
        "commission": 1985.74,
        "contract": 57118.77,
        "gp_pct": 35.415867277187054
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
        "Service tracking ahead of plan by $305K. Hold pace."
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
            "$528K",
            "$424K",
            "+$104K",
            396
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
            "$2.26M",
            2206
          ],
          [
            "Detroit",
            "$1.8M",
            1203
          ],
          [
            "Raleigh",
            "$945K",
            1189
          ],
          [
            "Cincinnati",
            "$647K",
            955
          ],
          [
            "DC Metro",
            "$574K",
            348
          ],
          [
            "Cleveland",
            "$327K",
            462
          ],
          [
            "Nashville-Music City",
            "$200K",
            224
          ],
          [
            "Richmond",
            "$158K",
            142
          ],
          [
            "Dayton",
            "$142K",
            174
          ],
          [
            "Indianapolis",
            "$35K",
            46
          ],
          [
            "Nashville-Feazel",
            "$8K",
            7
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
            "$3K",
            8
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
              527818.96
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
                  527818.96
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
      527818.96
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
      527818.96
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
      "source": "ServiceInvoicedYTDResults-2026-12-18.csv",
      "format": "per-invoice",
      "totalInvoiced": 7105066.740000026,
      "invoiceCount": 6971,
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
        527818.96
      ],
      "byBranch": {
        "Cincinnati": {
          "invoiced": 646845.17,
          "count": 955
        },
        "Raleigh": {
          "invoiced": 944903.8900000043,
          "count": 1189
        },
        "DC Metro": {
          "invoiced": 574400.61,
          "count": 348
        },
        "Dayton": {
          "invoiced": 142118.14,
          "count": 174
        },
        "Detroit": {
          "invoiced": 1800870.6099999999,
          "count": 1203
        },
        "Columbus": {
          "invoiced": 2255265.71,
          "count": 2206
        },
        "Richmond": {
          "invoiced": 158323.44,
          "count": 142
        },
        "Nashville-Music City": {
          "invoiced": 199867.24,
          "count": 224
        },
        "Indianapolis": {
          "invoiced": 35145,
          "count": 46
        },
        "Cleveland": {
          "invoiced": 326718.04999999993,
          "count": 462
        },
        "Knoxville": {
          "invoiced": 3000,
          "count": 8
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
          "invoiced": 8150,
          "count": 7
        }
      },
      "latestInvoiceDate": "2026-12-17"
    },
    "installServiceOverlap": {
      "sourceFile": "All Jobs with WOs and SAs-2026-12-18-09-00-19.xlsx",
      "rowCount": 25181,
      "totals": {
        "installJobs": 5753,
        "installJobsWithSvc": 860,
        "installAccounts": 5227,
        "installAccountsWithSvc": 585,
        "repairWOsAtInstallAccts": 8306,
        "hoursAtInstallAccts": 0,
        "avgHoursPerWO": 0,
        "repairAmtAtInstallAccts": 5985840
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
          "installJobs": 2130,
          "installJobsWithSvc": 349,
          "repairWOs": 2401,
          "hours": 0,
          "repairAmt": 1410266.920000002
        },
        {
          "branch": "Detroit",
          "installJobs": 797,
          "installJobsWithSvc": 104,
          "repairWOs": 1380,
          "hours": 0,
          "repairAmt": 1423067.0899999999
        },
        {
          "branch": "Cleveland",
          "installJobs": 695,
          "installJobsWithSvc": 93,
          "repairWOs": 573,
          "hours": 0,
          "repairAmt": 658987.1699999998
        },
        {
          "branch": "Raleigh",
          "installJobs": 254,
          "installJobsWithSvc": 68,
          "repairWOs": 2026,
          "hours": 0,
          "repairAmt": 1077711.84
        },
        {
          "branch": "Cincinnati",
          "installJobs": 320,
          "installJobsWithSvc": 61,
          "repairWOs": 1155,
          "hours": 0,
          "repairAmt": 385019.13
        },
        {
          "branch": "DC Metro",
          "installJobs": 374,
          "installJobsWithSvc": 50,
          "repairWOs": 285,
          "hours": 0,
          "repairAmt": 670123
        },
        {
          "branch": "Nashville",
          "installJobs": 321,
          "installJobsWithSvc": 46,
          "repairWOs": 91,
          "hours": 0,
          "repairAmt": 35674
        },
        {
          "branch": "Dayton",
          "installJobs": 245,
          "installJobsWithSvc": 33,
          "repairWOs": 214,
          "hours": 0,
          "repairAmt": 69935
        },
        {
          "branch": "Richmond",
          "installJobs": 265,
          "installJobsWithSvc": 31,
          "repairWOs": 119,
          "hours": 0,
          "repairAmt": 220526.25
        },
        {
          "branch": "Knoxville",
          "installJobs": 188,
          "installJobsWithSvc": 13,
          "repairWOs": 11,
          "hours": 0,
          "repairAmt": 6450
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
          "installJobs": 115,
          "installJobsWithSvc": 3,
          "repairWOs": 3,
          "hours": 0,
          "repairAmt": 0
        }
      ],
      "tradeRows": [
        {
          "trade": "Roofing",
          "installJobs": 3966,
          "installJobsWithSvc": 600,
          "repairWOs": 7049,
          "hours": 0,
          "repairAmt": 4989631.810000002
        },
        {
          "trade": "Gutters",
          "installJobs": 1118,
          "installJobsWithSvc": 149,
          "repairWOs": 619,
          "hours": 0,
          "repairAmt": 438041.55999999994
        },
        {
          "trade": "Siding",
          "installJobs": 437,
          "installJobsWithSvc": 73,
          "repairWOs": 477,
          "hours": 0,
          "repairAmt": 441844.79
        },
        {
          "trade": "Windows",
          "installJobs": 52,
          "installJobsWithSvc": 7,
          "repairWOs": 88,
          "hours": 0,
          "repairAmt": 58580.23999999999
        },
        {
          "trade": "Masonry",
          "installJobs": 39,
          "installJobsWithSvc": 7,
          "repairWOs": 20,
          "hours": 0,
          "repairAmt": 24835
        },
        {
          "trade": "Other",
          "installJobs": 9,
          "installJobsWithSvc": 5,
          "repairWOs": 38,
          "hours": 0,
          "repairAmt": 20775
        },
        {
          "trade": "Rack Mounted Solar",
          "installJobs": 37,
          "installJobsWithSvc": 5,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "trade": "Flat Roof",
          "installJobs": 17,
          "installJobsWithSvc": 5,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "trade": "Metal",
          "installJobs": 28,
          "installJobsWithSvc": 2,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "trade": "Painting",
          "installJobs": 12,
          "installJobsWithSvc": 2,
          "repairWOs": 4,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "trade": "Carpentry",
          "installJobs": 8,
          "installJobsWithSvc": 2,
          "repairWOs": 9,
          "hours": 0,
          "repairAmt": 6450
        },
        {
          "trade": "Skylights",
          "installJobs": 13,
          "installJobsWithSvc": 2,
          "repairWOs": 1,
          "hours": 0,
          "repairAmt": 4400
        },
        {
          "trade": "Door",
          "installJobs": 1,
          "installJobsWithSvc": 1,
          "repairWOs": 1,
          "hours": 0,
          "repairAmt": 1282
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
          "trade": "Stucco",
          "installJobs": 6,
          "installJobsWithSvc": 0,
          "repairWOs": 0,
          "hours": 0,
          "repairAmt": 0
        },
        {
          "trade": "Electrical",
          "installJobs": 3,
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
          "repairWOs": 83,
          "hours": 0,
          "repairAmt": 26695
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
          "repairAmt": 14550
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
          "repairWOs": 83,
          "hours": 0,
          "repairAmt": 37275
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
          "repairWOs": 306,
          "hours": 0,
          "repairAmt": 93300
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
          "acctRepairWOs": 83,
          "acctHours": 0,
          "acctRepairAmt": 26695
        },
        {
          "jobNumber": "Job-106353",
          "account": "Towne Properties - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Siding",
          "salesperson": "Mark Leedy",
          "installAmt": 42560,
          "acctRepairWOs": 83,
          "acctHours": 0,
          "acctRepairAmt": 26695
        },
        {
          "jobNumber": "Job-109960",
          "account": "Towne Properties - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Gutters",
          "salesperson": "Mark Leedy",
          "installAmt": 10847,
          "acctRepairWOs": 83,
          "acctHours": 0,
          "acctRepairAmt": 26695
        },
        {
          "jobNumber": "Job-117667",
          "account": "Towne Properties - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 69490,
          "acctRepairWOs": 83,
          "acctHours": 0,
          "acctRepairAmt": 26695
        },
        {
          "jobNumber": "Job-124012",
          "account": "Towne Properties - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 40924,
          "acctRepairWOs": 83,
          "acctHours": 0,
          "acctRepairAmt": 26695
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
          "acctRepairAmt": 14550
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
          "acctRepairAmt": 14550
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
          "acctRepairAmt": 14550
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
          "trade": "Roofing",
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
          "acctRepairWOs": 83,
          "acctHours": 0,
          "acctRepairAmt": 37275
        },
        {
          "jobNumber": "Job-112100",
          "account": "Stonegate Property Management - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 178585,
          "acctRepairWOs": 83,
          "acctHours": 0,
          "acctRepairAmt": 37275
        },
        {
          "jobNumber": "Job-112101",
          "account": "Stonegate Property Management - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Gutters",
          "salesperson": "Mark Leedy",
          "installAmt": 40232,
          "acctRepairWOs": 83,
          "acctHours": 0,
          "acctRepairAmt": 37275
        },
        {
          "jobNumber": "Job-112103",
          "account": "Stonegate Property Management - Northern Kentucky",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 90763,
          "acctRepairWOs": 83,
          "acctHours": 0,
          "acctRepairAmt": 37275
        },
        {
          "jobNumber": "Job-108318",
          "account": "Towne Properties - Cincinnati West District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 30745.4,
          "acctRepairWOs": 306,
          "acctHours": 0,
          "acctRepairAmt": 93300
        },
        {
          "jobNumber": "Job-108754",
          "account": "Towne Properties - Cincinnati West District Office",
          "branch": "Cincinnati",
          "trade": "Siding",
          "salesperson": "Mark Leedy",
          "installAmt": 4500,
          "acctRepairWOs": 306,
          "acctHours": 0,
          "acctRepairAmt": 93300
        },
        {
          "jobNumber": "Job-122168",
          "account": "Towne Properties - Cincinnati West District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 62372.39,
          "acctRepairWOs": 306,
          "acctHours": 0,
          "acctRepairAmt": 93300
        },
        {
          "jobNumber": "Job-122190",
          "account": "Towne Properties - Cincinnati West District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 65438,
          "acctRepairWOs": 306,
          "acctHours": 0,
          "acctRepairAmt": 93300
        },
        {
          "jobNumber": "Job-122773",
          "account": "Towne Properties - Cincinnati West District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 114155,
          "acctRepairWOs": 306,
          "acctHours": 0,
          "acctRepairAmt": 93300
        },
        {
          "jobNumber": "Job-108416",
          "account": "Towne Properties - East Cincinnati District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 56812.3,
          "acctRepairWOs": 428,
          "acctHours": 0,
          "acctRepairAmt": 148355
        },
        {
          "jobNumber": "Job-108707",
          "account": "Towne Properties - East Cincinnati District Office",
          "branch": "Cincinnati",
          "trade": "Gutters",
          "salesperson": "Mark Leedy",
          "installAmt": 7074,
          "acctRepairWOs": 428,
          "acctHours": 0,
          "acctRepairAmt": 148355
        },
        {
          "jobNumber": "Job-112768",
          "account": "Towne Properties - East Cincinnati District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 129146.36,
          "acctRepairWOs": 428,
          "acctHours": 0,
          "acctRepairAmt": 148355
        },
        {
          "jobNumber": "Job-115219",
          "account": "Towne Properties - East Cincinnati District Office",
          "branch": "Cincinnati",
          "trade": "Gutters",
          "salesperson": "Mark Leedy",
          "installAmt": 98128,
          "acctRepairWOs": 428,
          "acctHours": 0,
          "acctRepairAmt": 148355
        },
        {
          "jobNumber": "Job-116644",
          "account": "Towne Properties - East Cincinnati District Office",
          "branch": "Cincinnati",
          "trade": "Roofing",
          "salesperson": "Mark Leedy",
          "installAmt": 107499.01,
          "acctRepairWOs": 428,
          "acctHours": 0,
          "acctRepairAmt": 148355
        }
      ]
    },
    "tabs": []
  },
  "SERVICE_CALLS": {
    "_source": "calculator/service-calls.js Service-Calls-v1.1-2026-05-07",
    "title": "Service Calls YTD",
    "subtitle": "Service Appointments · 15,642 calls across 105 techs · 2026-01 through 2026-12",
    "sourceFile": "Service Appointments YTD-2026-12-18-09-00-19.xlsx",
    "headerMeta": {
      "totalAppts": 15642,
      "uniqTechs": 105,
      "uniqWOs": 12600,
      "uniqAccounts": 4384,
      "uniqJobs": 11954,
      "totalHours": 28910.9,
      "totalBillable": 16141,
      "networkBillRatio": 0.5579999999999999,
      "totalContract": 11819257.02,
      "avgMinPerAppt": 111,
      "aptsCompleted": 10804,
      "aptsOpen": 4838,
      "monthsCovered": 12
    },
    "kpis": [
      {
        "label": "Appointments YTD",
        "value": "15,642",
        "sub": "12 months · 12,600 work orders",
        "tone": "info"
      },
      {
        "label": "Service Techs",
        "value": "105",
        "sub": "distinct primary resources",
        "tone": "info"
      },
      {
        "label": "Total Hours",
        "value": "28,910.9 h",
        "sub": "avg 111 min/appt",
        "tone": "info"
      },
      {
        "label": "Billable Man-Hours",
        "value": "16,141 h",
        "sub": "0.60x actual (laborers × time)",
        "tone": "info"
      },
      {
        "label": "Contract $ on Calls",
        "value": "$11.82M",
        "sub": "4,384 unique accounts",
        "tone": "good"
      },
      {
        "label": "Open Appointments",
        "value": "4,838",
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
        "count": 1037,
        "hours": 2541.2,
        "billable": 3907,
        "contract": 449992.68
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
        "contract": 634490.04
      },
      {
        "key": "2026-09",
        "label": "2026-09",
        "count": 988,
        "hours": 3670.4,
        "billable": 242,
        "contract": 606896.87
      },
      {
        "key": "2026-10",
        "label": "2026-10",
        "count": 999,
        "hours": 2560,
        "billable": 286,
        "contract": 732853.5
      },
      {
        "key": "2026-11",
        "label": "2026-11",
        "count": 787,
        "hours": 2403.6,
        "billable": 472.5,
        "contract": 665866.37
      },
      {
        "key": "2026-12",
        "label": "2026-12",
        "count": 707,
        "hours": 1354,
        "billable": 122,
        "contract": 370920.18
      }
    ],
    "techRows": [
      {
        "tech": "(unassigned)",
        "count": 2108,
        "hours": 18.5,
        "billHours": 18.5,
        "billRatio": 1,
        "avgMinPerAppt": 1,
        "contract": 1371476.51,
        "avgContract": 651,
        "jobs": 2058,
        "accounts": 1409,
        "branches": "Cincinnati, Cleveland, Columbus, DC Metro, Dayton, Detroit, Grand Rapids, Greenville, Indianapolis, Knoxville, Nashville, Raleigh, Richmond"
      },
      {
        "tech": "Matt Large",
        "count": 897,
        "hours": 2104.7,
        "billHours": 606.5,
        "billRatio": 0.28800000000000003,
        "avgMinPerAppt": 141,
        "contract": 414201.86,
        "avgContract": 462,
        "jobs": 783,
        "accounts": 328,
        "branches": "Columbus, Dayton, Raleigh"
      },
      {
        "tech": "Darren Vaught",
        "count": 875,
        "hours": 1041.6,
        "billHours": 1228.5,
        "billRatio": 1.179,
        "avgMinPerAppt": 71,
        "contract": 317727.59,
        "avgContract": 363,
        "jobs": 796,
        "accounts": 347,
        "branches": "Columbus"
      },
      {
        "tech": "Nick Foster",
        "count": 783,
        "hours": 1231.9,
        "billHours": 492.5,
        "billRatio": 0.4,
        "avgMinPerAppt": 94,
        "contract": 375234.3,
        "avgContract": 479,
        "jobs": 739,
        "accounts": 147,
        "branches": "Raleigh"
      },
      {
        "tech": "Chris Coyour",
        "count": 751,
        "hours": 1504.7,
        "billHours": 622.5,
        "billRatio": 0.414,
        "avgMinPerAppt": 120,
        "contract": 401699.76,
        "avgContract": 535,
        "jobs": 673,
        "accounts": 143,
        "branches": "Greenville, Raleigh"
      },
      {
        "tech": "Kevin Green",
        "count": 689,
        "hours": 1182.7,
        "billHours": 382.5,
        "billRatio": 0.32299999999999995,
        "avgMinPerAppt": 103,
        "contract": 261064.4,
        "avgContract": 379,
        "jobs": 645,
        "accounts": 127,
        "branches": "Raleigh"
      },
      {
        "tech": "Randy Pfeiffer",
        "count": 661,
        "hours": 1460.3,
        "billHours": 837,
        "billRatio": 0.573,
        "avgMinPerAppt": 133,
        "contract": 178910.53,
        "avgContract": 271,
        "jobs": 555,
        "accounts": 248,
        "branches": "Cincinnati, Columbus, Dayton, Detroit, Indianapolis"
      },
      {
        "tech": "Wayne Young",
        "count": 573,
        "hours": 940.5,
        "billHours": 394,
        "billRatio": 0.419,
        "avgMinPerAppt": 98,
        "contract": 227407.67,
        "avgContract": 397,
        "jobs": 507,
        "accounts": 243,
        "branches": "Columbus"
      },
      {
        "tech": "Richard Hoffman",
        "count": 532,
        "hours": 2226.5,
        "billHours": 2527,
        "billRatio": 1.135,
        "avgMinPerAppt": 251,
        "contract": 522729.65,
        "avgContract": 983,
        "jobs": 468,
        "accounts": 213,
        "branches": "Cincinnati, Cleveland, Columbus, Detroit"
      },
      {
        "tech": "Will Vickers",
        "count": 508,
        "hours": 973.2,
        "billHours": 1159,
        "billRatio": 1.1909999999999998,
        "avgMinPerAppt": 115,
        "contract": 369620.5,
        "avgContract": 728,
        "jobs": 434,
        "accounts": 145,
        "branches": "Cleveland, Detroit, Grand Rapids"
      },
      {
        "tech": "Maxwell Sousa",
        "count": 506,
        "hours": 1005.8,
        "billHours": 3,
        "billRatio": 0.003,
        "avgMinPerAppt": 119,
        "contract": 254120.39,
        "avgContract": 502,
        "jobs": 433,
        "accounts": 114,
        "branches": "Cincinnati, Dayton, Raleigh"
      },
      {
        "tech": "David Frindt",
        "count": 495,
        "hours": 956.1,
        "billHours": 399.5,
        "billRatio": 0.418,
        "avgMinPerAppt": 116,
        "contract": 421251.96,
        "avgContract": 851,
        "jobs": 417,
        "accounts": 195,
        "branches": "Cleveland, Columbus"
      },
      {
        "tech": "Ricardo Nunez",
        "count": 441,
        "hours": 1399.8,
        "billHours": 650,
        "billRatio": 0.46399999999999997,
        "avgMinPerAppt": 190,
        "contract": 357065,
        "avgContract": 810,
        "jobs": 402,
        "accounts": 162,
        "branches": "Detroit, Grand Rapids"
      },
      {
        "tech": "Edwin Irizarry-Vasquez",
        "count": 440,
        "hours": 812.4,
        "billHours": 502.5,
        "billRatio": 0.619,
        "avgMinPerAppt": 111,
        "contract": 368305.7,
        "avgContract": 837,
        "jobs": 390,
        "accounts": 152,
        "branches": "Detroit, Grand Rapids"
      },
      {
        "tech": "Rene Alvarado",
        "count": 389,
        "hours": 993.4,
        "billHours": 278.5,
        "billRatio": 0.28,
        "avgMinPerAppt": 153,
        "contract": 181906.44,
        "avgContract": 468,
        "jobs": 323,
        "accounts": 174,
        "branches": "Cincinnati, Knoxville, Nashville"
      },
      {
        "tech": "Wilver Velasquez",
        "count": 385,
        "hours": 759.8,
        "billHours": 247.5,
        "billRatio": 0.326,
        "avgMinPerAppt": 118,
        "contract": 468810.97,
        "avgContract": 1218,
        "jobs": 346,
        "accounts": 186,
        "branches": "Columbus, DC Metro, Detroit, Richmond"
      },
      {
        "tech": "Andrew Pruitt",
        "count": 369,
        "hours": 445.7,
        "billHours": 401.5,
        "billRatio": 0.9009999999999999,
        "avgMinPerAppt": 72,
        "contract": 97372.78,
        "avgContract": 264,
        "jobs": 342,
        "accounts": 104,
        "branches": "Cincinnati, Columbus, Dayton, Indianapolis"
      },
      {
        "tech": "Andrii Shvets",
        "count": 358,
        "hours": 611.8,
        "billHours": 408.5,
        "billRatio": 0.6679999999999999,
        "avgMinPerAppt": 103,
        "contract": 93581.33,
        "avgContract": 261,
        "jobs": 317,
        "accounts": 125,
        "branches": "Cincinnati, Columbus, Dayton, Detroit, Indianapolis"
      },
      {
        "tech": "Santos Alfaro-Delcid",
        "count": 358,
        "hours": 1975.3,
        "billHours": 1639,
        "billRatio": 0.83,
        "avgMinPerAppt": 331,
        "contract": 450222.69,
        "avgContract": 1258,
        "jobs": 292,
        "accounts": 191,
        "branches": "DC Metro, Nashville, Richmond"
      },
      {
        "tech": "G3 Construction",
        "count": 330,
        "hours": 37.3,
        "billHours": 38,
        "billRatio": 1.02,
        "avgMinPerAppt": 7,
        "contract": 145031.63,
        "avgContract": 439,
        "jobs": 321,
        "accounts": 68,
        "branches": "Cincinnati, Dayton"
      },
      {
        "tech": "Israel Velasquez",
        "count": 310,
        "hours": 934.7,
        "billHours": 336,
        "billRatio": 0.359,
        "avgMinPerAppt": 181,
        "contract": 464536.59,
        "avgContract": 1499,
        "jobs": 255,
        "accounts": 172,
        "branches": "DC Metro, Nashville, Richmond"
      },
      {
        "tech": "Tristan Waters",
        "count": 258,
        "hours": 922.7,
        "billHours": 4.5,
        "billRatio": 0.005,
        "avgMinPerAppt": 215,
        "contract": 323266.7,
        "avgContract": 1253,
        "jobs": 231,
        "accounts": 101,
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
        "count": 224,
        "hours": 0,
        "billHours": 1,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 554843.25,
        "avgContract": 2477,
        "jobs": 212,
        "accounts": 151,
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
        "tech": "Ethan Epperson",
        "count": 202,
        "hours": 746.5,
        "billHours": 815.5,
        "billRatio": 1.092,
        "avgMinPerAppt": 222,
        "contract": 249516.97,
        "avgContract": 1235,
        "jobs": 189,
        "accounts": 84,
        "branches": "Columbus, Detroit, Grand Rapids"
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
        "tech": "Daniel Brown",
        "count": 67,
        "hours": 2203,
        "billHours": 73.5,
        "billRatio": 0.033,
        "avgMinPerAppt": 1973,
        "contract": 84615.01,
        "avgContract": 1263,
        "jobs": 64,
        "accounts": 34,
        "branches": "Raleigh"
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
        "tech": "Above All Exteriors LLC",
        "count": 58,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 254095.25,
        "avgContract": 4381,
        "jobs": 58,
        "accounts": 21,
        "branches": "Detroit"
      },
      {
        "tech": "ASM Construction",
        "count": 53,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 145396.15,
        "avgContract": 2743,
        "jobs": 53,
        "accounts": 20,
        "branches": "Detroit"
      },
      {
        "tech": "M&K Repairs",
        "count": 44,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 392232.62,
        "avgContract": 8914,
        "jobs": 36,
        "accounts": 20,
        "branches": "Detroit"
      },
      {
        "tech": "Anthony Berry",
        "count": 40,
        "hours": 17,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 26,
        "contract": 16766.63,
        "avgContract": 419,
        "jobs": 40,
        "accounts": 29,
        "branches": "Columbus"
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
        "tech": "Jonnell Morgan",
        "count": 10,
        "hours": 14.3,
        "billHours": 11.5,
        "billRatio": 0.807,
        "avgMinPerAppt": 86,
        "contract": 6713,
        "avgContract": 671,
        "jobs": 10,
        "accounts": 10,
        "branches": "Cincinnati, Dayton"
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
        "tech": "Chris Atkins",
        "count": 8,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 5074,
        "avgContract": 634,
        "jobs": 7,
        "accounts": 6,
        "branches": "Detroit"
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
        "tech": "Roofs by Chavez",
        "count": 3,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 50338,
        "avgContract": 16779,
        "jobs": 3,
        "accounts": 3,
        "branches": "Detroit"
      },
      {
        "tech": "Brittian Construction LLC",
        "count": 3,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 138198,
        "avgContract": 46066,
        "jobs": 2,
        "accounts": 2,
        "branches": "Detroit"
      },
      {
        "tech": "Reyes Construction",
        "count": 3,
        "hours": 0,
        "billHours": 0,
        "billRatio": 0,
        "avgMinPerAppt": 0,
        "contract": 52481,
        "avgContract": 17494,
        "jobs": 3,
        "accounts": 3,
        "branches": "Detroit"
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
        "tech": "Emilson Zavala Dominguez",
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
        "count": 4959,
        "techs": 49,
        "accounts": 1709,
        "hours": 6025.9,
        "billHours": 3948.5,
        "contract": 3003520.95,
        "avgMinPerAppt": 73
      },
      {
        "branch": "Raleigh",
        "count": 2853,
        "techs": 9,
        "accounts": 349,
        "hours": 7121.9,
        "billHours": 1579,
        "contract": 1422252.44,
        "avgMinPerAppt": 150
      },
      {
        "branch": "Detroit",
        "count": 2467,
        "techs": 24,
        "accounts": 628,
        "hours": 4891.7,
        "billHours": 3175.5,
        "contract": 3393354.61,
        "avgMinPerAppt": 119
      },
      {
        "branch": "Cincinnati",
        "count": 1815,
        "techs": 21,
        "accounts": 407,
        "hours": 2262.7,
        "billHours": 886.5,
        "contract": 670074.53,
        "avgMinPerAppt": 75
      },
      {
        "branch": "Cleveland",
        "count": 1122,
        "techs": 10,
        "accounts": 359,
        "hours": 3178.8,
        "billHours": 2918.5,
        "contract": 1008896.43,
        "avgMinPerAppt": 170
      },
      {
        "branch": "DC Metro",
        "count": 981,
        "techs": 11,
        "accounts": 399,
        "hours": 3370.7,
        "billHours": 2141,
        "contract": 1403645.05,
        "avgMinPerAppt": 206
      },
      {
        "branch": "Nashville",
        "count": 581,
        "techs": 7,
        "accounts": 262,
        "hours": 1253,
        "billHours": 535.5,
        "contract": 275480.16,
        "avgMinPerAppt": 129
      },
      {
        "branch": "Dayton",
        "count": 479,
        "techs": 17,
        "accounts": 194,
        "hours": 575.5,
        "billHours": 784,
        "contract": 285381.75,
        "avgMinPerAppt": 72
      },
      {
        "branch": "Richmond",
        "count": 258,
        "techs": 8,
        "accounts": 102,
        "hours": 86.5,
        "billHours": 71.5,
        "contract": 304082.82,
        "avgMinPerAppt": 20
      },
      {
        "branch": "Indianapolis",
        "count": 91,
        "techs": 8,
        "accounts": 29,
        "hours": 115.8,
        "billHours": 73.5,
        "contract": 26130,
        "avgMinPerAppt": 76
      },
      {
        "branch": "Knoxville",
        "count": 17,
        "techs": 3,
        "accounts": 11,
        "hours": 9.6,
        "billHours": 10.5,
        "contract": 7750,
        "avgMinPerAppt": 34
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
        "count": 6,
        "techs": 2,
        "accounts": 6,
        "hours": 1,
        "billHours": 0,
        "contract": 4557.18,
        "avgMinPerAppt": 10
      }
    ],
    "accountRows": [
      {
        "account": "Towne Properties - Columbus",
        "count": 573,
        "jobs": 449,
        "hours": 1616.6,
        "billHours": 385.5,
        "contract": 343998.28,
        "branches": "Columbus"
      },
      {
        "account": "Priestley Management Company",
        "count": 503,
        "jobs": 364,
        "hours": 1328.8,
        "billHours": 334,
        "contract": 368258,
        "branches": "Raleigh"
      },
      {
        "account": "Charleston Management",
        "count": 457,
        "jobs": 335,
        "hours": 1005.1,
        "billHours": 148,
        "contract": 236260,
        "branches": "Raleigh"
      },
      {
        "account": "Towne Properties - East Cincinnati District Office",
        "count": 428,
        "jobs": 371,
        "hours": 503.4,
        "billHours": 227.5,
        "contract": 148355,
        "branches": "Cincinnati"
      },
      {
        "account": "Capital Property Solutions",
        "count": 424,
        "jobs": 320,
        "hours": 563,
        "billHours": 408.5,
        "contract": 232504.3,
        "branches": "Columbus"
      },
      {
        "account": "Condo Management of Columbus",
        "count": 311,
        "jobs": 239,
        "hours": 321,
        "billHours": 172,
        "contract": 209137.92,
        "branches": "Cincinnati, Columbus"
      },
      {
        "account": "Towne Properties - Cincinnati West District Office",
        "count": 306,
        "jobs": 270,
        "hours": 277.3,
        "billHours": 127,
        "contract": 93300,
        "branches": "Cincinnati, Dayton"
      },
      {
        "account": "Towne Properties - Raleigh District",
        "count": 304,
        "jobs": 227,
        "hours": 904.3,
        "billHours": 166.5,
        "contract": 123735,
        "branches": "Raleigh"
      },
      {
        "account": "Professional Properties Management",
        "count": 295,
        "jobs": 222,
        "hours": 602.6,
        "billHours": 151.5,
        "contract": 156249,
        "branches": "Raleigh"
      },
      {
        "account": "KS Management",
        "count": 266,
        "jobs": 204,
        "hours": 311.2,
        "billHours": 177.5,
        "contract": 174602.94,
        "branches": "DC Metro, Detroit, Grand Rapids"
      },
      {
        "account": "Associated Property Management, LLC",
        "count": 261,
        "jobs": 199,
        "hours": 484.5,
        "billHours": 205,
        "contract": 200775.28,
        "branches": "Cincinnati, Cleveland, Columbus, Dayton"
      },
      {
        "account": "Compass Management Professionals",
        "count": 251,
        "jobs": 191,
        "hours": 300.5,
        "billHours": 250.5,
        "contract": 225865.44,
        "branches": "Detroit"
      },
      {
        "account": "Singh Management",
        "count": 245,
        "jobs": 187,
        "hours": 943.9,
        "billHours": 828.5,
        "contract": 321772.8,
        "branches": "Detroit"
      },
      {
        "account": "Solomon Organization, LLC",
        "count": 215,
        "jobs": 160,
        "hours": 345.2,
        "billHours": 421,
        "contract": 250754,
        "branches": "Cincinnati, Cleveland, Columbus, Detroit, Grand Rapids"
      },
      {
        "account": "Towne Properties - Dayton",
        "count": 168,
        "jobs": 138,
        "hours": 155.3,
        "billHours": 118,
        "contract": 62440,
        "branches": "Cincinnati, Dayton"
      },
      {
        "account": "Associa On Call",
        "count": 161,
        "jobs": 123,
        "hours": 145.9,
        "billHours": 67.5,
        "contract": 78667.94,
        "branches": "Cincinnati, Columbus, Dayton"
      },
      {
        "account": "RowCal Construction & Maintenance TN, LLC",
        "count": 137,
        "jobs": 113,
        "hours": 277.8,
        "billHours": 119.5,
        "contract": 48350,
        "branches": "Cincinnati, Nashville, Knoxville"
      },
      {
        "account": "Kare Condominium Management Company",
        "count": 133,
        "jobs": 107,
        "hours": 176.1,
        "billHours": 60.5,
        "contract": 69034.61,
        "branches": "Cincinnati, Cleveland"
      },
      {
        "account": "Link Real Estate Group",
        "count": 107,
        "jobs": 72,
        "hours": 85.4,
        "billHours": 44,
        "contract": 54889.8,
        "branches": "Cincinnati, Columbus"
      },
      {
        "account": "In Rhodes Management, Inc",
        "count": 98,
        "jobs": 70,
        "hours": 199.9,
        "billHours": 479,
        "contract": 246170,
        "branches": "Detroit"
      },
      {
        "account": "Sentry Management - Columbus",
        "count": 86,
        "jobs": 72,
        "hours": 72.4,
        "billHours": 52,
        "contract": 38987.82,
        "branches": "Columbus"
      },
      {
        "account": "Towne Properties - Northern Kentucky",
        "count": 83,
        "jobs": 65,
        "hours": 307.2,
        "billHours": 25.5,
        "contract": 26695,
        "branches": "Cincinnati"
      },
      {
        "account": "Stonegate Property Management - Northern Kentucky",
        "count": 83,
        "jobs": 67,
        "hours": 55.6,
        "billHours": 26,
        "contract": 37275,
        "branches": "Cincinnati"
      },
      {
        "account": "Greystar Real Estate Management - NC",
        "count": 75,
        "jobs": 48,
        "hours": 161.2,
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
          "tech": "Tristan Waters",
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
          "tech": "David Frindt",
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
          "wo": "00224554",
          "account": "EJF Real Estate",
          "branch": "DC Metro",
          "tech": "Israel Velasquez",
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
          "tech": "Ethan Epperson",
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
          "days": 77.07,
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
          "days": 73.8,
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
          "days": 72.89,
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
          "days": 72.78,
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
          "days": 66.86,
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
          "days": 45.94,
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
          "days": 35.94,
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
          "days": 35.08,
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
          "days": 28.99,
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
          "days": 28.96,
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
          "days": 28.95,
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
          "days": 28.91,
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
          "days": 27.82,
          "contract": 500,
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
          "days": 23.83,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00242417",
          "account": "Robin Zaas",
          "branch": "Columbus",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 17.88,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00243864",
          "account": "RPM Living",
          "branch": "Nashville",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Return Trip Required",
          "days": 17.88,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00238615",
          "account": "Hamilton Pointe Investment",
          "branch": "Columbus",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 17.86,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00244666",
          "account": "Stephanie Howard",
          "branch": "Columbus",
          "trade": "Gutters",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 17.8,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00240975",
          "account": "Kramer Triad Management - Ann Arbor",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 17.79,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00243642",
          "account": "Singh Management",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 16.81,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00244719",
          "account": "Associated Property Management, LLC",
          "branch": "Cleveland",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 16.72,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00243658",
          "account": "Singh Management",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 15.98,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00241061",
          "account": "Kathy Cochran",
          "branch": "Columbus",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 15.07,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00243209",
          "account": "Associated Property Management, LLC",
          "branch": "Cleveland",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 15,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00243394",
          "account": "Lucile Battle",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 14.98,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00244369",
          "account": "KS Management",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 14.89,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00245445",
          "account": "Marcia Choughari",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Quote Required",
          "days": 14.81,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00243894",
          "account": "Princeton Management",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Return Trip Required",
          "days": 14.78,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00245465",
          "account": "Charleston Management",
          "branch": "Raleigh",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Work Completed",
          "days": 14.74,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00246160",
          "account": "Singh Management",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "In Progress",
          "subStatus": "Return Trip Required",
          "days": 14.02,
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
          "days": 344.91,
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
          "days": 335.98,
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
          "days": 332.85,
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
          "days": 287.93,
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
          "days": 205,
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
          "days": 143.85,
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
          "days": 133.95,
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
          "days": 129.75,
          "contract": 5273.73,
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
          "days": 98.75,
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
          "days": 92.6,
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
          "days": 91.98,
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
          "days": 91.93,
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
          "days": 87.68,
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
          "days": 86.89,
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
          "days": 76.88,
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
          "days": 73.07,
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
          "days": 70.85,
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
          "days": 66.89,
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
          "days": 66.86,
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
          "days": 63.8,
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
          "days": 60.06,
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
          "days": 60.05,
          "contract": 0,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00239073",
          "account": "Priestley Management Company",
          "branch": "Raleigh",
          "trade": "Roofing",
          "status": "Pending Estimate Approval",
          "subStatus": "",
          "days": 58.76,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00239051",
          "account": "Priestley Management Company",
          "branch": "Raleigh",
          "trade": "Roofing",
          "status": "Pending Estimate Approval",
          "subStatus": "",
          "days": 57.7,
          "contract": 350,
          "contractSigned": null,
          "hasSA": false
        },
        {
          "wo": "00240774",
          "account": "Dwayne & Mary Benson",
          "branch": "Detroit",
          "trade": "Roofing",
          "status": "Scheduled",
          "subStatus": "",
          "days": 52.06,
          "contract": 2590,
          "contractSigned": null,
          "hasSA": false
        }
      ],
      "notStartedByStatus": [
        {
          "status": "Scheduled",
          "count": 357,
          "avgDays": 8,
          "maxDays": 92
        },
        {
          "status": "Ready to Schedule",
          "count": 197,
          "avgDays": 9.6,
          "maxDays": 205
        },
        {
          "status": "Pending Estimate Approval",
          "count": 94,
          "avgDays": 19.5,
          "maxDays": 98.8
        },
        {
          "status": "New",
          "count": 49,
          "avgDays": 0.4,
          "maxDays": 12.8
        },
        {
          "status": "On Hold",
          "count": 37,
          "avgDays": 26.9,
          "maxDays": 134
        },
        {
          "status": "Pending Insurance Claim",
          "count": 4,
          "avgDays": 325.4,
          "maxDays": 344.9
        }
      ],
      "notStartedTotal": 738,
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
          "tech": "David Frindt",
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
          "wo": "00246353",
          "account": "Avenue5",
          "branch": "DC Metro",
          "tech": "Wilver Velasquez",
          "appointments": 7,
          "hours": 0,
          "billHours": 0,
          "contract": 0,
          "hoursPer100": 0,
          "oldest": "2026-12-11",
          "newest": "2026-12-11",
          "spanDays": 0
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
          "wo": "00212471",
          "account": "Terese M Coon",
          "branch": "Cleveland",
          "tech": "David Frindt",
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
          "wo": "00231609",
          "account": "Towne Properties - Columbus",
          "branch": "Columbus",
          "tech": "Darren Vaught",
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
          "tech": "Kevin Green",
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
          "tech": "Tristan Waters",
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
          "wo": "00247203",
          "account": "Towne Properties - Raleigh District",
          "branch": "Raleigh",
          "tech": "Chris Coyour",
          "appointments": 2,
          "hours": 65.9,
          "billHours": 0,
          "contract": 350,
          "hoursPer100": 18.8,
          "oldest": "2026-12-11",
          "newest": "2026-12-11",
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
      "<30m": 6790,
      "30-60m": 2037,
      "1-2h": 3750,
      "2-4h": 2173,
      "4-8h": 607,
      ">8h": 285
    },
    "findings": {
      "concerns": [
        "(unassigned) bills 1.00x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "Darren Vaught bills 1.18x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "Richard Hoffman bills 1.14x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "Will Vickers bills 1.19x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "Andrew Pruitt bills 0.90x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "Santos Alfaro-Delcid bills 0.83x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "G3 Construction bills 1.02x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "Nick Velazquez bills 1.42x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "Matt Velazquez bills 1.50x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "Ethan Epperson bills 1.09x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "Jose Cartagena bills 1.85x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "Jose Alberto-Amaya bills 0.99x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "Alonzie/Lonnie Wright bills 1.45x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "Ryan Brady bills 1.03x actual hours (network avg 0.55x). Review crew sizing or labor allocation.",
        "Richard Hoffman averages 251min per appointment vs network 147min. Heavy skew on this tech's book.",
        "Santos Alfaro-Delcid averages 331min per appointment vs network 147min. Heavy skew on this tech's book.",
        "Ethan Epperson averages 222min per appointment vs network 147min. Heavy skew on this tech's book.",
        "Daniel Brown averages 1973min per appointment vs network 147min. Heavy skew on this tech's book."
      ],
      "watch": [
        "30 work orders are In Progress 14+ days. Oldest: WO 00237078 (77 days, Associated Property Management, LLC). Should be closed or escalated.",
        "738 Repair WOs are not yet started; the oldest has been in \"Pending Insurance Claim\" for 345 days (WO 00198032, Associa Tennessee). Slow-scheduling backlog.",
        "25 work orders are eating disproportionate hours vs their contract value. Top offender: WO 00237240 (649.7h on $350 contract).",
        "4838 appointments have no Actual End — either still in progress or never closed out. Likely a data hygiene problem in Salesforce."
      ],
      "positives": [
        "(unassigned) runs 2108 appointments at just 1min avg — efficient dispatch density.",
        "Darren Vaught runs 875 appointments at just 71min avg — efficient dispatch density.",
        "Nick Foster runs 783 appointments at just 94min avg — efficient dispatch density.",
        "Chris Coyour runs 751 appointments at just 120min avg — efficient dispatch density.",
        "Kevin Green runs 689 appointments at just 103min avg — efficient dispatch density.",
        "Wayne Young runs 573 appointments at just 98min avg — efficient dispatch density.",
        "Will Vickers runs 508 appointments at just 115min avg — efficient dispatch density.",
        "Maxwell Sousa runs 506 appointments at just 119min avg — efficient dispatch density.",
        "David Frindt runs 495 appointments at just 116min avg — efficient dispatch density.",
        "Edwin Irizarry-Vasquez runs 440 appointments at just 111min avg — efficient dispatch density.",
        "Wilver Velasquez runs 385 appointments at just 118min avg — efficient dispatch density.",
        "Andrew Pruitt runs 369 appointments at just 72min avg — efficient dispatch density.",
        "Andrii Shvets runs 358 appointments at just 103min avg — efficient dispatch density.",
        "G3 Construction runs 330 appointments at just 7min avg — efficient dispatch density.",
        "Nick Velazquez runs 247 appointments at just 91min avg — efficient dispatch density.",
        "Matt Velazquez runs 211 appointments at just 71min avg — efficient dispatch density.",
        "Gavyn Stone runs 203 appointments at just 111min avg — efficient dispatch density.",
        "Most service tickets close in a single visit (1.24 appointments per WO on average). Low return-trip rate."
      ]
    },
    "benchmarks": {
      "avgBillRatio": 0.5479999999999999,
      "avgMinPerAppt": 147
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
