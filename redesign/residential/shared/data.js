/* AUTO-GENERATED — do not edit. Generated 2026-11-30T14:16:38.499Z (residential) */
window.FZ = window.FZ || {};
window.FZ.data = {
  "_meta": {
    "builtAt": "2026-11-30T14:16:38.499Z",
    "pipelineVersion": "2.0.0",
    "lob": "residential",
    "lastBuiltProjects": [
      "sales-overview",
      "revenue-forecast",
      "backlog",
      "installs-ytd"
    ],
    "projects": [
      {
        "id": "installs-ytd",
        "version": "1.0-rules-encoded",
        "elapsedMs": 183,
        "builtAt": "2026-11-30T14:16:38.499Z"
      },
      {
        "id": "sales-overview",
        "version": "1.0-rules-encoded",
        "elapsedMs": 827,
        "builtAt": "2026-11-30T14:16:38.499Z"
      },
      {
        "id": "revenue-forecast",
        "version": "V5-baseline-2026-05-04-shell-1.1",
        "elapsedMs": 2592,
        "builtAt": "2026-11-30T14:16:38.499Z"
      },
      {
        "id": "backlog",
        "version": "1.0-rules-encoded",
        "elapsedMs": 24,
        "builtAt": "2026-11-30T14:16:38.499Z"
      }
    ]
  },
  "INSTALLS_YTD": {
    "_source": "calculator/installs-ytd.js v1.0-rules-encoded",
    "title": "Residential Installs YTD",
    "subtitle": "Invoiced Jobs - Jan 06, 2026 - Nov 25, 2026 - De-Duplicated at Job Level - 4,611 Jobs - 14 Markets - 35 PMs",
    "generated": "2026-11-30",
    "headerMeta": {
      "trueRevenue": 89798457.82,
      "uniqueJobs": 4611,
      "markets": 14,
      "pms": 35,
      "medianComplete": 28.4,
      "avgStart": 26.5,
      "multiTradeJobs": 1635,
      "singleTradeJobs": 2976,
      "multiTradePct": 35.5,
      "lastBuild": "2026-11-30T14:16:38.499Z"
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
        "value": "$89.80M",
        "sub": "4,611 unique jobs invoiced"
      },
      {
        "label": "Avg Contract Value",
        "value": "$19,475",
        "sub": "Per job (deduped)"
      },
      {
        "label": "Median Days to Complete",
        "value": "28.4d",
        "sub": "Job-level median"
      },
      {
        "label": "Avg Days to Start",
        "value": "26.5d",
        "sub": "Sale to crew on-site"
      },
      {
        "label": "Multi-Trade Jobs",
        "value": "1,635",
        "sub": "35.5% of book"
      },
      {
        "label": "Single-Trade Jobs",
        "value": "2,976",
        "sub": "64.5% of book"
      }
    ],
    "kpisMultiTrade": [
      {
        "label": "Multi-Trade Avg Contract",
        "value": "$24,361",
        "sub": "+45.1% vs single-trade"
      },
      {
        "label": "Single-Trade Avg Contract",
        "value": "$16,790",
        "sub": "Baseline ticket"
      },
      {
        "label": "Completion Time Gap",
        "value": "+20.8d",
        "sub": "MT 42.4d vs ST 21.6d"
      }
    ],
    "monthly": [
      {
        "m": "2026-01",
        "label": "January",
        "key": "2026-01",
        "rev": 3275604.18,
        "jobs": 147,
        "med": 46.6,
        "start": 25.2
      },
      {
        "m": "2026-02",
        "label": "February",
        "key": "2026-02",
        "rev": 2694605.54,
        "jobs": 139,
        "med": 32.5,
        "start": 32.9
      },
      {
        "m": "2026-03",
        "label": "March",
        "key": "2026-03",
        "rev": 5913056.86,
        "jobs": 335,
        "med": 23.5,
        "start": 34.1
      },
      {
        "m": "2026-04",
        "label": "April",
        "key": "2026-04",
        "rev": 7878201.39,
        "jobs": 442,
        "med": 17.6,
        "start": 25.6
      },
      {
        "m": "2026-05",
        "label": "May",
        "key": "2026-05",
        "rev": 8377996.95,
        "jobs": 459,
        "med": 21.7,
        "start": 22
      },
      {
        "m": "2026-06",
        "label": "June",
        "key": "2026-06",
        "rev": 11029046.94,
        "jobs": 556,
        "med": 28.5,
        "start": 24.4
      },
      {
        "m": "2026-07",
        "label": "July",
        "key": "2026-07",
        "rev": 10681299.57,
        "jobs": 536,
        "med": 30.5,
        "start": 26.8
      },
      {
        "m": "2026-08",
        "label": "August",
        "key": "2026-08",
        "rev": 9087763.55,
        "jobs": 451,
        "med": 29.5,
        "start": 27
      },
      {
        "m": "2026-09",
        "label": "September",
        "key": "2026-09",
        "rev": 9372427.08,
        "jobs": 484,
        "med": 28.7,
        "start": 26.1
      },
      {
        "m": "2026-10",
        "label": "October",
        "key": "2026-10",
        "rev": 12163438.13,
        "jobs": 619,
        "med": 32.5,
        "start": 27.1
      },
      {
        "m": "2026-11",
        "label": "November",
        "key": "2026-11",
        "rev": 9325017.63,
        "jobs": 443,
        "med": 32.6,
        "start": 27.3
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
              3275604.18,
              2694605.54,
              5913056.86,
              7878201.39,
              8377996.95,
              11029046.94,
              10681299.57,
              9087763.55,
              9372427.08,
              12163438.13,
              9325017.63
            ]
          },
          {
            "label": "Jobs",
            "data": [
              147,
              139,
              335,
              442,
              459,
              556,
              536,
              451,
              484,
              619,
              443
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
              46.6,
              32.5,
              23.5,
              17.6,
              21.7,
              28.5,
              30.5,
              29.5,
              28.7,
              32.5,
              32.6
            ]
          },
          {
            "label": "Avg Days to Start",
            "data": [
              25.2,
              32.9,
              34.1,
              25.6,
              22,
              24.4,
              26.8,
              27,
              26.1,
              27.1,
              27.3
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
              1635
            ]
          },
          {
            "label": "Single-Trade",
            "data": [
              2976
            ]
          }
        ]
      },
      {
        "id": "ch_combos",
        "labels": [
          "Gutters + Roofing",
          "Gutters + Roofing + Siding",
          "Gutters + Siding",
          "Roofing + Siding",
          "Masonry + Roofing",
          "Gutters + Masonry + Roofing",
          "Metal + Roofing",
          "Gutters + Metal + Roofing"
        ],
        "datasets": [
          {
            "label": "Jobs",
            "data": [
              1040,
              113,
              103,
              95,
              31,
              26,
              24,
              19
            ]
          }
        ]
      },
      {
        "id": "ch_mt_by_market",
        "labels": [
          "Columbus",
          "Detroit Metro",
          "Cleveland",
          "Nashville",
          "DC Metro",
          "Richmond",
          "Cincinnati",
          "Dayton",
          "Raleigh",
          "Knoxville",
          "Greenville",
          "NOVA",
          "Grand Rapids",
          "Greensboro"
        ],
        "datasets": [
          {
            "label": "MT %",
            "data": [
              36.7,
              31.1,
              47.1,
              31,
              38.4,
              39.4,
              28.4,
              30,
              21.5,
              32.3,
              42.5,
              40,
              41.7,
              100
            ]
          }
        ]
      },
      {
        "id": "ch_mt_vs_st",
        "labels": [
          "Columbus",
          "Detroit Metro",
          "Cleveland",
          "Nashville",
          "DC Metro",
          "Richmond",
          "Cincinnati",
          "Dayton",
          "Raleigh",
          "Knoxville",
          "Greenville",
          "NOVA",
          "Grand Rapids",
          "Greensboro"
        ],
        "datasets": [
          {
            "label": "MT Median",
            "data": [
              46.6,
              43.5,
              58.6,
              22.5,
              25.4,
              35.7,
              41.6,
              37.7,
              35.1,
              27.5,
              26.5,
              64.6,
              59.5,
              346.7
            ]
          },
          {
            "label": "ST Median",
            "data": [
              21.5,
              25.4,
              31.5,
              18.7,
              14.6,
              13.6,
              24.4,
              22.7,
              19.6,
              16.4,
              19.5,
              32.6,
              35.6,
              0
            ]
          }
        ]
      },
      {
        "id": "ch_mk_rev",
        "labels": [
          "Columbus",
          "Detroit Metro",
          "Cleveland",
          "Nashville",
          "DC Metro",
          "Richmond",
          "Cincinnati",
          "Dayton",
          "Raleigh",
          "Knoxville",
          "Greenville",
          "NOVA",
          "Grand Rapids",
          "Greensboro"
        ],
        "datasets": [
          {
            "label": "Revenue",
            "data": [
              34729233.83,
              12302411.48,
              7542736.51,
              6710521.27,
              5911115.07,
              4692363.12,
              4542204.44,
              4086688.85,
              3007530.85,
              2888759.2,
              2087019.64,
              633235.35,
              630943.8,
              33694.41
            ]
          }
        ]
      },
      {
        "id": "ch_mk_days",
        "labels": [
          "Columbus",
          "Detroit Metro",
          "Cleveland",
          "Nashville",
          "DC Metro",
          "Richmond",
          "Cincinnati",
          "Dayton",
          "Raleigh",
          "Knoxville",
          "Greenville",
          "NOVA",
          "Grand Rapids",
          "Greensboro"
        ],
        "datasets": [
          {
            "label": "Median Days",
            "data": [
              30.5,
              29.5,
              42.4,
              20.5,
              19.5,
              20.5,
              28.4,
              25.6,
              21.5,
              20.5,
              21.5,
              54,
              45.6,
              346.7
            ]
          }
        ]
      },
      {
        "id": "ch_pm_top",
        "labels": [
          "Mason Bryant",
          "Eric Isakov",
          "Richard Williams",
          "Landon Little",
          "Drew Bailey",
          "Brandon Skrzypek",
          "Joseph Yager",
          "Alex Dubanoski",
          "Shawn Oehlstrom",
          "Jason Andrews-INACTIVE",
          "Alejandro Alvarado",
          "Kaden Carter",
          "Brady Weingartner",
          "Galo Munive",
          "Malik Ford"
        ],
        "datasets": [
          {
            "label": "Fractional Revenue",
            "data": [
              7524958.44,
              7320519.11,
              6028595.27,
              5425544.01,
              4960610.26,
              4783808.65,
              4359566.54,
              4072788.13,
              3886566.37,
              3717747.3,
              3196925.47,
              3058060.39,
              2999113.41,
              2907011.03,
              2812554.11
            ]
          }
        ]
      },
      {
        "id": "ch_pm_scatter",
        "labels": [
          "Mason Bryant",
          "Eric Isakov",
          "Richard Williams",
          "Landon Little",
          "Drew Bailey",
          "Brandon Skrzypek",
          "Joseph Yager",
          "Alex Dubanoski",
          "Shawn Oehlstrom",
          "Jason Andrews-INACTIVE",
          "Alejandro Alvarado",
          "Kaden Carter",
          "Brady Weingartner",
          "Galo Munive",
          "Malik Ford",
          "Joseph Jones",
          "Joshua Collins",
          "Brandon Harter",
          "Abraham Santiago",
          "Daniel Galli",
          "Michael Blevins",
          "Adam Marrero-INACTIVE",
          "Levi Nieman - INACTIVE",
          "Austin Weingartner-INACTIVE",
          "Chad Williams",
          "(Unassigned)",
          "Michael McLaughlin",
          "Cody Mitchell-INACTIVE",
          "Nathaniel Pardes",
          "Mike Scott",
          "Neil Laux",
          "Justin Milliron",
          "Chris Atkins",
          "Spencer Boyette",
          "Richard Lenyk"
        ],
        "datasets": [
          {
            "label": "PMs",
            "data": [
              {
                "x": 32.5,
                "y": 7524958.44,
                "wos": 492,
                "name": "Mason Bryant"
              },
              {
                "x": 29.5,
                "y": 7320519.11,
                "wos": 459,
                "name": "Eric Isakov"
              },
              {
                "x": 33.1,
                "y": 6028595.27,
                "wos": 416,
                "name": "Richard Williams"
              },
              {
                "x": 32.6,
                "y": 5425544.01,
                "wos": 333,
                "name": "Landon Little"
              },
              {
                "x": 33.7,
                "y": 4960610.26,
                "wos": 563,
                "name": "Drew Bailey"
              },
              {
                "x": 32.6,
                "y": 4783808.65,
                "wos": 285,
                "name": "Brandon Skrzypek"
              },
              {
                "x": 30.5,
                "y": 4359566.54,
                "wos": 358,
                "name": "Joseph Yager"
              },
              {
                "x": 21.5,
                "y": 4072788.13,
                "wos": 297,
                "name": "Alex Dubanoski"
              },
              {
                "x": 45.7,
                "y": 3886566.37,
                "wos": 387,
                "name": "Shawn Oehlstrom"
              },
              {
                "x": 35.4,
                "y": 3717747.3,
                "wos": 362,
                "name": "Jason Andrews-INACTIVE"
              },
              {
                "x": 20.5,
                "y": 3196925.47,
                "wos": 228,
                "name": "Alejandro Alvarado"
              },
              {
                "x": 22.4,
                "y": 3058060.39,
                "wos": 230,
                "name": "Kaden Carter"
              },
              {
                "x": 27.1,
                "y": 2999113.41,
                "wos": 171,
                "name": "Brady Weingartner"
              },
              {
                "x": 20.1,
                "y": 2907011.03,
                "wos": 255,
                "name": "Galo Munive"
              },
              {
                "x": 27.5,
                "y": 2812554.11,
                "wos": 179,
                "name": "Malik Ford"
              },
              {
                "x": 20.5,
                "y": 2650934.11,
                "wos": 202,
                "name": "Joseph Jones"
              },
              {
                "x": 45.4,
                "y": 2535932.08,
                "wos": 186,
                "name": "Joshua Collins"
              },
              {
                "x": 23.5,
                "y": 2483522.89,
                "wos": 138,
                "name": "Brandon Harter"
              },
              {
                "x": 19,
                "y": 2417106.63,
                "wos": 129,
                "name": "Abraham Santiago"
              },
              {
                "x": 57.1,
                "y": 1887371.06,
                "wos": 170,
                "name": "Daniel Galli"
              },
              {
                "x": 21.5,
                "y": 1592765.09,
                "wos": 152,
                "name": "Michael Blevins"
              },
              {
                "x": 19.5,
                "y": 1522908.87,
                "wos": 110,
                "name": "Adam Marrero-INACTIVE"
              },
              {
                "x": 35.6,
                "y": 1163946.04,
                "wos": 72,
                "name": "Levi Nieman - INACTIVE"
              },
              {
                "x": 28.5,
                "y": 994104.98,
                "wos": 69,
                "name": "Austin Weingartner-INACTIVE"
              },
              {
                "x": 49.7,
                "y": 959868.78,
                "wos": 66,
                "name": "Chad Williams"
              },
              {
                "x": 42.5,
                "y": 771966.09,
                "wos": 82,
                "name": "(Unassigned)"
              },
              {
                "x": 99.1,
                "y": 559168.28,
                "wos": 48,
                "name": "Michael McLaughlin"
              },
              {
                "x": 25.4,
                "y": 535023.76,
                "wos": 24,
                "name": "Cody Mitchell-INACTIVE"
              },
              {
                "x": 21.5,
                "y": 488404.39,
                "wos": 23,
                "name": "Nathaniel Pardes"
              },
              {
                "x": 55.7,
                "y": 464003.13,
                "wos": 64,
                "name": "Mike Scott"
              },
              {
                "x": 33.5,
                "y": 425038.81,
                "wos": 25,
                "name": "Neil Laux"
              },
              {
                "x": 68.5,
                "y": 352866.21,
                "wos": 39,
                "name": "Justin Milliron"
              },
              {
                "x": 49.5,
                "y": 298026.82,
                "wos": 46,
                "name": "Chris Atkins"
              },
              {
                "x": 28.5,
                "y": 277109.74,
                "wos": 13,
                "name": "Spencer Boyette"
              },
              {
                "x": 26.6,
                "y": 64704.56,
                "wos": 5,
                "name": "Richard Lenyk"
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
          "Metal",
          "Masonry",
          "Windows",
          "Rack Mounted Solar",
          "Painting",
          "GAF Solar",
          "Flat Roof",
          "Carpentry",
          "Electrical",
          "Other",
          "Stucco",
          "Skylights",
          "Insulation",
          "Unspecified",
          "Door"
        ],
        "datasets": [
          {
            "label": "Revenue",
            "data": [
              63793552.57,
              15738585.19,
              5020450.34,
              1186423.82,
              976565.9,
              769465.21,
              469327.56,
              429225.18,
              406662.67,
              284395.1,
              272489.87,
              228408.39,
              82018.24,
              65825.03,
              57048.61,
              10924.5,
              4786.5,
              2303.15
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
          "Metal",
          "Masonry",
          "Windows",
          "Rack Mounted Solar",
          "Painting",
          "GAF Solar",
          "Flat Roof",
          "Carpentry",
          "Electrical",
          "Other",
          "Stucco",
          "Skylights",
          "Insulation",
          "Unspecified",
          "Door"
        ],
        "datasets": [
          {
            "label": "Median Days",
            "data": [
              27.7,
              36.5,
              53.5,
              70.4,
              55.5,
              66.6,
              70.6,
              47.4,
              77.1,
              41.5,
              49.5,
              43,
              73.6,
              31.5,
              50.4,
              39.5,
              84.4,
              67.5
            ]
          }
        ]
      },
      {
        "id": "ch_cb_vol",
        "labels": [
          "Brandon Vera",
          "David Schwan",
          "Amanda Wade - INACTIVE",
          "Allison Webb",
          "Ethan Wolfe",
          "Bradley Essex - INACTIVE",
          "Thomas Hayes",
          "Bruce Lemon Jr.",
          "Morgan Valois",
          "Brenda Dixon-INACTIVE",
          "Kayla Wright",
          "Jeff Craft",
          "Brandi Cordray"
        ],
        "datasets": [
          {
            "label": "Jobs",
            "data": [
              1405,
              1169,
              514,
              423,
              376,
              318,
              275,
              77,
              23,
              20,
              9,
              1,
              1
            ]
          }
        ]
      },
      {
        "id": "ch_cb_eff",
        "labels": [
          "Brandon Vera",
          "David Schwan",
          "Amanda Wade - INACTIVE",
          "Allison Webb",
          "Ethan Wolfe",
          "Bradley Essex - INACTIVE",
          "Thomas Hayes",
          "Bruce Lemon Jr.",
          "Morgan Valois",
          "Brenda Dixon-INACTIVE",
          "Kayla Wright",
          "Jeff Craft",
          "Brandi Cordray"
        ],
        "datasets": [
          {
            "label": "Median Complete",
            "data": [
              31.6,
              24.6,
              23.6,
              27.5,
              26.6,
              31.6,
              29.5,
              37.4,
              127.5,
              34,
              39.6,
              47.5,
              42.6
            ]
          }
        ]
      },
      {
        "id": "ch_cb_mt",
        "labels": [
          "Brandon Vera",
          "David Schwan",
          "Amanda Wade - INACTIVE",
          "Allison Webb",
          "Ethan Wolfe",
          "Bradley Essex - INACTIVE",
          "Thomas Hayes",
          "Bruce Lemon Jr.",
          "Morgan Valois",
          "Brenda Dixon-INACTIVE",
          "Kayla Wright",
          "Jeff Craft",
          "Brandi Cordray"
        ],
        "datasets": [
          {
            "label": "MT %",
            "data": [
              39.1,
              31.7,
              29.2,
              39.2,
              34.3,
              36.5,
              34.5,
              46.8,
              60.9,
              30,
              33.3,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "ch_cb_scatter",
        "labels": [
          "Brandon Vera",
          "David Schwan",
          "Amanda Wade - INACTIVE",
          "Allison Webb",
          "Ethan Wolfe",
          "Bradley Essex - INACTIVE",
          "Thomas Hayes",
          "Bruce Lemon Jr.",
          "Morgan Valois",
          "Brenda Dixon-INACTIVE",
          "Kayla Wright",
          "Jeff Craft",
          "Brandi Cordray"
        ],
        "datasets": [
          {
            "label": "Creators",
            "data": [
              {
                "x": 31.6,
                "y": 19858.89,
                "jobs": 1405,
                "name": "Brandon Vera"
              },
              {
                "x": 24.6,
                "y": 19820.52,
                "jobs": 1169,
                "name": "David Schwan"
              },
              {
                "x": 23.6,
                "y": 17088.59,
                "jobs": 514,
                "name": "Amanda Wade - INACTIVE"
              },
              {
                "x": 27.5,
                "y": 19701.39,
                "jobs": 423,
                "name": "Allison Webb"
              },
              {
                "x": 26.6,
                "y": 19414.03,
                "jobs": 376,
                "name": "Ethan Wolfe"
              },
              {
                "x": 31.6,
                "y": 18785.76,
                "jobs": 318,
                "name": "Bradley Essex - INACTIVE"
              },
              {
                "x": 29.5,
                "y": 19622.06,
                "jobs": 275,
                "name": "Thomas Hayes"
              },
              {
                "x": 37.4,
                "y": 18558.9,
                "jobs": 77,
                "name": "Bruce Lemon Jr."
              },
              {
                "x": 127.5,
                "y": 27851.14,
                "jobs": 23,
                "name": "Morgan Valois"
              },
              {
                "x": 34,
                "y": 30956.79,
                "jobs": 20,
                "name": "Brenda Dixon-INACTIVE"
              },
              {
                "x": 39.6,
                "y": 25382.56,
                "jobs": 9,
                "name": "Kayla Wright"
              },
              {
                "x": 47.5,
                "y": 16913.44,
                "jobs": 1,
                "name": "Jeff Craft"
              },
              {
                "x": 42.6,
                "y": 5600,
                "jobs": 1,
                "name": "Brandi Cordray"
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
            1733,
            34729233.83,
            20039.95,
            30.5,
            28.1,
            36.7,
            46.6,
            21.5
          ],
          [
            "Detroit Metro",
            649,
            12302411.48,
            18955.95,
            29.5,
            33.3,
            31.1,
            43.5,
            25.4
          ],
          [
            "Cleveland",
            416,
            7542736.51,
            18131.58,
            42.4,
            37.7,
            47.1,
            58.6,
            31.5
          ],
          [
            "Nashville",
            294,
            6710521.27,
            22824.9,
            20.5,
            20.1,
            31,
            22.5,
            18.7
          ],
          [
            "DC Metro",
            315,
            5911115.07,
            18765.44,
            19.5,
            19.8,
            38.4,
            25.4,
            14.6
          ],
          [
            "Richmond",
            221,
            4692363.12,
            21232.41,
            20.5,
            16.2,
            39.4,
            35.7,
            13.6
          ],
          [
            "Cincinnati",
            236,
            4542204.44,
            19246.63,
            28.4,
            24,
            28.4,
            41.6,
            24.4
          ],
          [
            "Dayton",
            223,
            4086688.85,
            18325.96,
            25.6,
            21.4,
            30,
            37.7,
            22.7
          ],
          [
            "Raleigh",
            177,
            3007530.85,
            16991.7,
            21.5,
            20.7,
            21.5,
            35.1,
            19.6
          ],
          [
            "Knoxville",
            167,
            2888759.2,
            17297.96,
            20.5,
            14.8,
            32.3,
            27.5,
            16.4
          ],
          [
            "Greenville",
            113,
            2087019.64,
            18469.2,
            21.5,
            17.1,
            42.5,
            26.5,
            19.5
          ],
          [
            "NOVA",
            30,
            633235.35,
            21107.85,
            54,
            31.2,
            40,
            64.6,
            32.6
          ],
          [
            "Grand Rapids",
            36,
            630943.8,
            17526.22,
            45.6,
            36.8,
            41.7,
            59.5,
            35.6
          ],
          [
            "Greensboro",
            1,
            33694.41,
            33694.41,
            346.7,
            38.6,
            100,
            346.7,
            0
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
            "Mason Bryant",
            492,
            421,
            7524958.44,
            15294.63,
            32.5,
            24.4
          ],
          [
            "Eric Isakov",
            459,
            375,
            7320519.11,
            15948.84,
            29.5,
            25
          ],
          [
            "Richard Williams",
            416,
            372,
            6028595.27,
            14491.82,
            33.1,
            28.6
          ],
          [
            "Landon Little",
            333,
            299,
            5425544.01,
            16292.92,
            32.6,
            27.8
          ],
          [
            "Drew Bailey",
            563,
            505,
            4960610.26,
            8811.03,
            33.7,
            25.6
          ],
          [
            "Brandon Skrzypek",
            285,
            276,
            4783808.65,
            16785.29,
            32.6,
            31.9
          ],
          [
            "Joseph Yager",
            358,
            281,
            4359566.54,
            12177.56,
            30.5,
            22.5
          ],
          [
            "Alex Dubanoski",
            297,
            216,
            4072788.13,
            13713.09,
            21.5,
            16.6
          ],
          [
            "Shawn Oehlstrom",
            387,
            289,
            3886566.37,
            10042.81,
            45.7,
            39.3
          ],
          [
            "Jason Andrews-INACTIVE",
            362,
            303,
            3717747.3,
            10270.02,
            35.4,
            36
          ],
          [
            "Alejandro Alvarado",
            228,
            170,
            3196925.47,
            14021.6,
            20.5,
            18
          ],
          [
            "Kaden Carter",
            230,
            183,
            3058060.39,
            13295.91,
            22.4,
            21
          ],
          [
            "Brady Weingartner",
            171,
            158,
            2999113.41,
            17538.67,
            27.1,
            23.9
          ],
          [
            "Galo Munive",
            255,
            198,
            2907011.03,
            11400.04,
            20.1,
            22.5
          ],
          [
            "Malik Ford",
            179,
            171,
            2812554.11,
            15712.59,
            27.5,
            28.9
          ],
          [
            "Joseph Jones",
            202,
            158,
            2650934.11,
            13123.44,
            20.5,
            14.6
          ],
          [
            "Joshua Collins",
            186,
            183,
            2535932.08,
            13634.04,
            45.4,
            31.8
          ],
          [
            "Brandon Harter",
            138,
            108,
            2483522.89,
            17996.54,
            23.5,
            20.4
          ],
          [
            "Abraham Santiago",
            129,
            106,
            2417106.63,
            18737.26,
            19,
            19.3
          ],
          [
            "Daniel Galli",
            170,
            134,
            1887371.06,
            11102.18,
            57.1,
            42.7
          ],
          [
            "Michael Blevins",
            152,
            100,
            1592765.09,
            10478.72,
            21.5,
            17.3
          ],
          [
            "Adam Marrero-INACTIVE",
            110,
            90,
            1522908.87,
            13844.63,
            19.5,
            19.5
          ],
          [
            "Levi Nieman - INACTIVE",
            72,
            71,
            1163946.04,
            16165.92,
            35.6,
            40.6
          ],
          [
            "Austin Weingartner-INACTIVE",
            69,
            66,
            994104.98,
            14407.32,
            28.5,
            22.5
          ],
          [
            "Chad Williams",
            66,
            47,
            959868.78,
            14543.47,
            49.7,
            20.2
          ],
          [
            "(Unassigned)",
            82,
            75,
            771966.09,
            9414.22,
            42.5,
            35.9
          ],
          [
            "Michael McLaughlin",
            48,
            48,
            559168.28,
            11649.34,
            99.1,
            63.5
          ],
          [
            "Cody Mitchell-INACTIVE",
            24,
            21,
            535023.76,
            22292.66,
            25.4,
            21.2
          ],
          [
            "Nathaniel Pardes",
            23,
            19,
            488404.39,
            21234.97,
            21.5,
            23.8
          ],
          [
            "Mike Scott",
            64,
            63,
            464003.13,
            7250.05,
            55.7,
            32
          ],
          [
            "Neil Laux",
            25,
            22,
            425038.81,
            17001.55,
            33.5,
            27.8
          ],
          [
            "Justin Milliron",
            39,
            35,
            352866.21,
            9047.85,
            68.5,
            49.4
          ],
          [
            "Chris Atkins",
            46,
            41,
            298026.82,
            6478.84,
            49.5,
            47.6
          ],
          [
            "Spencer Boyette",
            13,
            13,
            277109.74,
            21316.13,
            28.5,
            24.8
          ],
          [
            "Richard Lenyk",
            5,
            5,
            64704.56,
            12940.91,
            26.6,
            15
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
            4138,
            63793552.57,
            15416.52,
            27.7
          ],
          [
            "Gutters",
            1655,
            15738585.19,
            9509.72,
            36.5
          ],
          [
            "Siding",
            515,
            5020450.34,
            9748.45,
            53.5
          ],
          [
            "Metal",
            67,
            1186423.82,
            17707.82,
            70.4
          ],
          [
            "Masonry",
            87,
            976565.9,
            11224.9,
            55.5
          ],
          [
            "Windows",
            72,
            769465.21,
            10687.02,
            66.6
          ],
          [
            "Rack Mounted Solar",
            39,
            469327.56,
            12034.04,
            70.6
          ],
          [
            "Painting",
            33,
            429225.18,
            13006.82,
            47.4
          ],
          [
            "GAF Solar",
            6,
            406662.67,
            67777.11,
            77.1
          ],
          [
            "Flat Roof",
            29,
            284395.1,
            9806.73,
            41.5
          ],
          [
            "Carpentry",
            15,
            272489.87,
            18165.99,
            49.5
          ],
          [
            "Electrical",
            20,
            228408.39,
            11420.42,
            43
          ],
          [
            "Other",
            10,
            82018.24,
            8201.82,
            73.6
          ],
          [
            "Stucco",
            7,
            65825.03,
            9403.58,
            31.5
          ],
          [
            "Skylights",
            7,
            57048.61,
            8149.8,
            50.4
          ],
          [
            "Insulation",
            1,
            10924.5,
            10924.5,
            39.5
          ],
          [
            "Unspecified",
            1,
            4786.5,
            4786.5,
            84.4
          ],
          [
            "Door",
            1,
            2303.15,
            2303.15,
            67.5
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
            "Brandon Vera",
            1405,
            27901738.75,
            19858.89,
            "31.6d",
            "27.7d",
            39.1,
            19858.89
          ],
          [
            "David Schwan",
            1169,
            23170182.67,
            19820.52,
            "24.6d",
            "24.1d",
            31.7,
            19820.52
          ],
          [
            "Amanda Wade - INACTIVE",
            514,
            8783535.87,
            17088.59,
            "23.6d",
            "29d",
            29.2,
            17088.59
          ],
          [
            "Allison Webb",
            423,
            8333686.13,
            19701.39,
            "27.5d",
            "21.1d",
            39.2,
            19701.39
          ],
          [
            "Ethan Wolfe",
            376,
            7299673.75,
            19414.03,
            "26.6d",
            "21.1d",
            34.3,
            19414.03
          ],
          [
            "Bradley Essex - INACTIVE",
            318,
            5973870.79,
            18785.76,
            "31.6d",
            "31.3d",
            36.5,
            18785.76
          ],
          [
            "Thomas Hayes",
            275,
            5396066.33,
            19622.06,
            "29.5d",
            "30.6d",
            34.5,
            19622.06
          ],
          [
            "Bruce Lemon Jr.",
            77,
            1429034.98,
            18558.9,
            "37.4d",
            "29.2d",
            46.8,
            18558.9
          ],
          [
            "Morgan Valois",
            23,
            640576.32,
            27851.14,
            "127.5d",
            "103.6d",
            60.9,
            27851.14
          ],
          [
            "Brenda Dixon-INACTIVE",
            20,
            619135.73,
            30956.79,
            "34d",
            "31.3d",
            30,
            30956.79
          ],
          [
            "Kayla Wright",
            9,
            228443.06,
            25382.56,
            "39.6d",
            "15d",
            33.3,
            25382.56
          ],
          [
            "Jeff Craft",
            1,
            16913.44,
            16913.44,
            "47.5d",
            "45.3d",
            0,
            16913.44
          ],
          [
            "Brandi Cordray",
            1,
            5600,
            5600,
            "42.6d",
            "26.4d",
            0,
            5600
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
          "Grand Rapids",
          "Greensboro",
          "Greenville",
          "Knoxville",
          "NOVA",
          "Nashville",
          "Raleigh",
          "Richmond",
          "Total"
        ],
        "rows": [
          [
            "Allison Webb",
            68,
            31,
            266,
            13,
            32,
            8,
            0,
            0,
            1,
            0,
            0,
            0,
            1,
            3,
            423
          ],
          [
            "Amanda Wade - INACTIVE",
            0,
            1,
            377,
            0,
            2,
            1,
            0,
            0,
            54,
            0,
            0,
            1,
            78,
            0,
            514
          ],
          [
            "Bradley Essex - INACTIVE",
            70,
            147,
            2,
            0,
            85,
            14,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            318
          ],
          [
            "Brandi Cordray",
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
            0,
            0,
            0,
            0,
            1
          ],
          [
            "Brandon Vera",
            74,
            156,
            345,
            294,
            98,
            159,
            20,
            0,
            7,
            0,
            30,
            0,
            15,
            207,
            1405
          ],
          [
            "Brenda Dixon-INACTIVE",
            0,
            2,
            17,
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
            20
          ],
          [
            "Bruce Lemon Jr.",
            0,
            24,
            33,
            5,
            1,
            5,
            1,
            0,
            2,
            0,
            0,
            2,
            0,
            4,
            77
          ],
          [
            "David Schwan",
            15,
            20,
            437,
            3,
            0,
            96,
            3,
            0,
            49,
            167,
            0,
            291,
            82,
            6,
            1169
          ],
          [
            "Ethan Wolfe",
            4,
            22,
            185,
            0,
            2,
            159,
            4,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            376
          ],
          [
            "Jeff Craft",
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
            0,
            0,
            0,
            1
          ],
          [
            "Kayla Wright",
            0,
            0,
            7,
            0,
            0,
            0,
            0,
            1,
            0,
            0,
            0,
            0,
            1,
            0,
            9
          ],
          [
            "Morgan Valois",
            0,
            2,
            0,
            0,
            0,
            21,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            23
          ],
          [
            "Thomas Hayes",
            5,
            10,
            63,
            0,
            3,
            185,
            8,
            0,
            0,
            0,
            0,
            0,
            0,
            1,
            275
          ],
          [
            "Total",
            236,
            416,
            1733,
            315,
            223,
            649,
            36,
            1,
            113,
            167,
            30,
            294,
            177,
            221,
            4611
          ]
        ]
      }
    ],
    "commentary": {
      "areasOfConcern": [
        "Michael McLaughlin: 48 WOs, $559K revenue, 99.1-day median complete, top-volume PM with the slowest cycle in the network.",
        "Multi-trade penalty is severe in 1 markets: NOVA MT 64.6d vs ST 32.6d.",
        "Days to Start averages 26.5 days company-wide and 37.7 days in Cleveland (a sold job sits weeks before a crew touches it)."
      ],
      "watchList": [
        "Gutters-only work runs at 36.5-day median complete versus 27.7 days for roofing, 32% slower cycle on the lowest-priced trade."
      ],
      "positivesToBuildOn": [
        "October delivered $12.16M across 619 invoiced jobs at 32.5-day median complete, the highest revenue month and one of the fastest cycles of the year.",
        "DC Metro hits 19.5-day median complete and a $18,765 average contract on 315 jobs.",
        "Multi-trade jobs carry a $24,361 average contract versus $16,790 for single-trade, a 45% revenue lift per job.",
        "Nashville is the best-balanced market: 20.5-day median complete, 31.0% multi-trade attach, $22,825 average contract on 294 jobs."
      ]
    }
  },
  "SALES_OVERVIEW": {
    "_source": "calculator/sales-overview.js v1.0-rules-encoded",
    "title": "Residential Sales Overview",
    "subtitle": "YTD 2026",
    "lastSigned": "2026-12-08",
    "ytdDays": 333,
    "rowCount": 5845,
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
        "value": "$100.90M",
        "sub": "5,845 signed contracts across 13 markets"
      },
      {
        "label": "Sold",
        "value": "$99.10M",
        "sub": "5,751 deals | 98.4% of signed contracts"
      },
      {
        "label": "Production Review",
        "value": "$1.21M",
        "sub": "65 deals | Ops Review, PM Review, Contracted"
      },
      {
        "label": "Kicked Back",
        "value": "$516K",
        "sub": "24 deals | 0.4% of signed contracts",
        "trend": "negative"
      },
      {
        "label": "Sales Action",
        "value": "$15K",
        "sub": "1 deals requiring sales follow-up",
        "trend": "neutral"
      },
      {
        "label": "Avg Deal Size",
        "value": "$17,262",
        "sub": "Median: $16,007 | Install avg: $19,678"
      },
      {
        "label": "Organization",
        "value": "187 Reps",
        "sub": "13 active markets"
      },
      {
        "label": "Annualized Sales Rate",
        "value": "~$110.59M",
        "sub": "Based on 333 days YTD"
      },
      {
        "label": "Install vs Repair",
        "value": "86.0% / 13.9%",
        "sub": "5,024 installs | 815 repairs"
      }
    ],
    "pipelineBuckets": [
      {
        "label": "Sold",
        "count": 5751,
        "amount": 99102582.95
      },
      {
        "label": "Production Review",
        "count": 65,
        "amount": 1208026.39
      },
      {
        "label": "Kicked Back",
        "count": 24,
        "amount": 515995.55
      },
      {
        "label": "Sales Action",
        "count": 1,
        "amount": 15000
      },
      {
        "label": "Other",
        "count": 4,
        "amount": 55675.06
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
        "count": 182,
        "amount": 3263898.78,
        "installs": 163,
        "repairs": 19,
        "avgDeal": 17934,
        "repairPct": 10.4,
        "installAvg": 19894,
        "repairAvg": 1113
      },
      {
        "key": "2026-02",
        "label": "February",
        "count": 232,
        "amount": 4089185.27,
        "installs": 196,
        "repairs": 36,
        "avgDeal": 17626,
        "repairPct": 15.5,
        "installAvg": 20594,
        "repairAvg": 1464
      },
      {
        "key": "2026-03",
        "label": "March",
        "count": 497,
        "amount": 6907385.18,
        "installs": 386,
        "repairs": 111,
        "avgDeal": 13898,
        "repairPct": 22.3,
        "installAvg": 17349,
        "repairAvg": 1897
      },
      {
        "key": "2026-04",
        "label": "April",
        "count": 784,
        "amount": 12586489.17,
        "installs": 680,
        "repairs": 104,
        "avgDeal": 16054,
        "repairPct": 13.3,
        "installAvg": 18258,
        "repairAvg": 1643
      },
      {
        "key": "2026-05",
        "label": "May",
        "count": 627,
        "amount": 11465193.01,
        "installs": 564,
        "repairs": 63,
        "avgDeal": 18286,
        "repairPct": 10,
        "installAvg": 20068,
        "repairAvg": 2329
      },
      {
        "key": "2026-06",
        "label": "June",
        "count": 629,
        "amount": 11080780.65,
        "installs": 552,
        "repairs": 77,
        "avgDeal": 17617,
        "repairPct": 12.2,
        "installAvg": 19745,
        "repairAvg": 2357
      },
      {
        "key": "2026-07",
        "label": "July",
        "count": 605,
        "amount": 11267364.01,
        "installs": 519,
        "repairs": 86,
        "avgDeal": 18624,
        "repairPct": 14.2,
        "installAvg": 21241,
        "repairAvg": 2832
      },
      {
        "key": "2026-08",
        "label": "August",
        "count": 624,
        "amount": 11103439.45,
        "installs": 543,
        "repairs": 81,
        "avgDeal": 17794,
        "repairPct": 13,
        "installAvg": 19985,
        "repairAvg": 3106
      },
      {
        "key": "2026-09",
        "label": "September",
        "count": 667,
        "amount": 11371681.31,
        "installs": 577,
        "repairs": 90,
        "avgDeal": 17049,
        "repairPct": 13.5,
        "installAvg": 19344,
        "repairAvg": 2335
      },
      {
        "key": "2026-10",
        "label": "October",
        "count": 626,
        "amount": 11404988.3,
        "installs": 531,
        "repairs": 94,
        "avgDeal": 18219,
        "repairPct": 15,
        "installAvg": 20828,
        "repairAvg": 3404
      },
      {
        "key": "2026-11",
        "label": "November",
        "count": 371,
        "amount": 6353462.82,
        "installs": 313,
        "repairs": 53,
        "avgDeal": 17125,
        "repairPct": 14.3,
        "installAvg": 19661,
        "repairAvg": 1820
      },
      {
        "key": "2026-12",
        "label": "December",
        "count": 1,
        "amount": 3412,
        "installs": 0,
        "repairs": 1,
        "avgDeal": 3412,
        "repairPct": 100,
        "installAvg": 0,
        "repairAvg": 3412
      }
    ],
    "jobTypeMixByMonth": {
      "Retail-No Financing": {
        "2026-01": 1339788.72,
        "2026-02": 1793288.6,
        "2026-03": 2950169.7,
        "2026-04": 4946562.91,
        "2026-05": 4246843.79,
        "2026-06": 4233213.92,
        "2026-07": 4799315.11,
        "2026-08": 4803321.2,
        "2026-09": 4454811.08,
        "2026-10": 4270383.62,
        "2026-11": 2146695.98,
        "2026-12": 3412
      },
      "Insurance": {
        "2026-01": 1437020.6,
        "2026-02": 1686849.5,
        "2026-03": 2811664.92,
        "2026-04": 6323664.43,
        "2026-05": 6209669.79,
        "2026-06": 5839036.3,
        "2026-07": 4990961.88,
        "2026-08": 4512423.02,
        "2026-09": 4823468.3,
        "2026-10": 5324992.77,
        "2026-11": 1998305.71,
        "2026-12": 0
      },
      "Retail-Financing": {
        "2026-01": 487089.46,
        "2026-02": 609047.17,
        "2026-03": 1105473.56,
        "2026-04": 1316261.83,
        "2026-05": 992342.98,
        "2026-06": 994530.43,
        "2026-07": 1381591.63,
        "2026-08": 1752357.96,
        "2026-09": 1920264.53,
        "2026-10": 1704788.34,
        "2026-11": 1033269.29,
        "2026-12": 0
      }
    },
    "jobTypeTotals": [
      {
        "jobType": "Insurance",
        "count": 2208,
        "amount": 45958057.22,
        "avg": 20814
      },
      {
        "jobType": "Retail-No Financing",
        "count": 2927,
        "amount": 39987806.63,
        "avg": 13662
      },
      {
        "jobType": "Retail-Financing",
        "count": 623,
        "amount": 13297017.18,
        "avg": 21344
      }
    ],
    "weeklyTrend": [
      {
        "w": 1,
        "count": 7,
        "amount": 173909.56
      },
      {
        "w": 2,
        "count": 44,
        "amount": 683781.14
      },
      {
        "w": 3,
        "count": 44,
        "amount": 757883.56
      },
      {
        "w": 4,
        "count": 52,
        "amount": 1036145.12
      },
      {
        "w": 5,
        "count": 35,
        "amount": 612179.4
      },
      {
        "w": 6,
        "count": 54,
        "amount": 598392.06
      },
      {
        "w": 7,
        "count": 51,
        "amount": 834901.83
      },
      {
        "w": 8,
        "count": 46,
        "amount": 749744.52
      },
      {
        "w": 9,
        "count": 81,
        "amount": 1906146.86
      },
      {
        "w": 10,
        "count": 73,
        "amount": 1106739.53
      },
      {
        "w": 11,
        "count": 79,
        "amount": 1155084.3
      },
      {
        "w": 12,
        "count": 140,
        "amount": 1585808.99
      },
      {
        "w": 13,
        "count": 152,
        "amount": 2403039.03
      },
      {
        "w": 14,
        "count": 151,
        "amount": 2185854.8
      },
      {
        "w": 15,
        "count": 174,
        "amount": 2697733.46
      },
      {
        "w": 16,
        "count": 186,
        "amount": 3100710.24
      },
      {
        "w": 17,
        "count": 203,
        "amount": 3342258.07
      },
      {
        "w": 18,
        "count": 163,
        "amount": 2514449.85
      },
      {
        "w": 19,
        "count": 144,
        "amount": 2642864.13
      },
      {
        "w": 20,
        "count": 153,
        "amount": 2647634.97
      },
      {
        "w": 21,
        "count": 144,
        "amount": 2634532.35
      },
      {
        "w": 22,
        "count": 144,
        "amount": 2888619.58
      },
      {
        "w": 23,
        "count": 167,
        "amount": 3201451.35
      },
      {
        "w": 24,
        "count": 147,
        "amount": 2642736.14
      },
      {
        "w": 25,
        "count": 113,
        "amount": 1834605.73
      },
      {
        "w": 26,
        "count": 146,
        "amount": 2580559.16
      },
      {
        "w": 27,
        "count": 128,
        "amount": 2078510.32
      },
      {
        "w": 28,
        "count": 140,
        "amount": 2285703.03
      },
      {
        "w": 29,
        "count": 138,
        "amount": 2362044.03
      },
      {
        "w": 30,
        "count": 139,
        "amount": 2737264.61
      },
      {
        "w": 31,
        "count": 128,
        "amount": 2878486.42
      },
      {
        "w": 32,
        "count": 127,
        "amount": 2115802.39
      },
      {
        "w": 33,
        "count": 151,
        "amount": 2822358.34
      },
      {
        "w": 34,
        "count": 157,
        "amount": 2696615.73
      },
      {
        "w": 35,
        "count": 142,
        "amount": 2569832.21
      },
      {
        "w": 36,
        "count": 153,
        "amount": 2765673.17
      },
      {
        "w": 37,
        "count": 140,
        "amount": 2230500.09
      },
      {
        "w": 38,
        "count": 147,
        "amount": 2592395.86
      },
      {
        "w": 39,
        "count": 159,
        "amount": 2704834.69
      },
      {
        "w": 40,
        "count": 196,
        "amount": 3433619.36
      },
      {
        "w": 41,
        "count": 140,
        "amount": 2492459.29
      },
      {
        "w": 42,
        "count": 142,
        "amount": 2533636.93
      },
      {
        "w": 43,
        "count": 141,
        "amount": 2621473.19
      },
      {
        "w": 44,
        "count": 112,
        "amount": 2101429.74
      },
      {
        "w": 45,
        "count": 135,
        "amount": 2424381.67
      },
      {
        "w": 46,
        "count": 96,
        "amount": 1399986.79
      },
      {
        "w": 47,
        "count": 107,
        "amount": 1967958.3
      },
      {
        "w": 48,
        "count": 33,
        "amount": 561136.06
      },
      {
        "w": 50,
        "count": 1,
        "amount": 3412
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
          39674041.14,
          2170,
          18283,
          1865,
          299,
          13.8,
          11
        ],
        [
          "Detroit Metro",
          13894597.76,
          863,
          16100,
          715,
          148,
          17.1,
          5
        ],
        [
          "Cleveland",
          11220355.38,
          673,
          16672,
          582,
          91,
          13.5,
          15
        ],
        [
          "Nashville",
          6872160.85,
          378,
          18180,
          297,
          81,
          21.4,
          5
        ],
        [
          "DC Metro",
          6080989.76,
          415,
          14653,
          322,
          93,
          22.4,
          9
        ],
        [
          "Richmond",
          5466857.43,
          248,
          22044,
          237,
          11,
          4.4,
          26
        ],
        [
          "Cincinnati",
          5035315.97,
          304,
          16564,
          270,
          34,
          11.2,
          6
        ],
        [
          "Dayton",
          4304224.61,
          259,
          16619,
          229,
          30,
          11.6,
          14
        ],
        [
          "Knoxville",
          2894533.59,
          174,
          16635,
          173,
          1,
          0.6,
          13
        ],
        [
          "Raleigh",
          2720704.24,
          200,
          13604,
          179,
          21,
          10.5,
          6
        ],
        [
          "Greenville",
          1780017.86,
          103,
          17282,
          102,
          1,
          1,
          4
        ],
        [
          "Grand Rapids",
          718265.1,
          43,
          16704,
          40,
          3,
          7,
          33
        ],
        [
          "NOVA",
          235216.26,
          15,
          15681,
          13,
          2,
          13.3,
          18
        ]
      ]
    },
    "closingByBranch": {
      "headers": [
        "Branch",
        "Sum of Sold Deals",
        "Closing Percent",
        "NSLI",
        "Record Count"
      ],
      "rows": [
        {
          "branch": "Columbus",
          "opps": 3656,
          "soldAmt": 22405393.41,
          "closePct": 42,
          "nsli": 6128
        },
        {
          "branch": "Detroit",
          "opps": 1629,
          "soldAmt": 10570877.25,
          "closePct": 43.7,
          "nsli": 6489
        },
        {
          "branch": "Cleveland",
          "opps": 1251,
          "soldAmt": 6778186.01,
          "closePct": 35.9,
          "nsli": 5418
        },
        {
          "branch": "DC Metro",
          "opps": 1016,
          "soldAmt": 4025398.04,
          "closePct": 32.2,
          "nsli": 3962
        },
        {
          "branch": "Cincinnati",
          "opps": 824,
          "soldAmt": 3858685.27,
          "closePct": 31.7,
          "nsli": 4683
        },
        {
          "branch": "Nashville",
          "opps": 583,
          "soldAmt": 3746712.85,
          "closePct": 42.9,
          "nsli": 6427
        },
        {
          "branch": "Dayton",
          "opps": 482,
          "soldAmt": 2239925.36,
          "closePct": 31.7,
          "nsli": 4647
        },
        {
          "branch": "Raleigh",
          "opps": 442,
          "soldAmt": 1740174,
          "closePct": 33.3,
          "nsli": 3937
        },
        {
          "branch": "Richmond",
          "opps": 185,
          "soldAmt": 1431035.94,
          "closePct": 42.2,
          "nsli": 7735
        },
        {
          "branch": "Greenville",
          "opps": 223,
          "soldAmt": 1296749.7,
          "closePct": 37.7,
          "nsli": 5815
        },
        {
          "branch": "Knoxville",
          "opps": 149,
          "soldAmt": 973276.27,
          "closePct": 43.6,
          "nsli": 6532
        },
        {
          "branch": "Grand Rapids",
          "opps": 110,
          "soldAmt": 391221.74,
          "closePct": 24.5,
          "nsli": 3557
        }
      ],
      "totals": {
        "opps": 10555,
        "soldAmt": 59457635.84,
        "closePct": 38.7,
        "nsli": 5633
      },
      "source": "Closing Percent By Branch-2026-11-30-09-01-47.xlsx",
      "format": "per-opportunity"
    },
    "marketKickbacks": [
      {
        "market": "Cleveland",
        "kicked": 8,
        "kickedAmount": 187592.01
      },
      {
        "market": "Columbus",
        "kicked": 7,
        "kickedAmount": 172599.46
      },
      {
        "market": "Dayton",
        "kicked": 3,
        "kickedAmount": 50683.24
      },
      {
        "market": "Raleigh",
        "kicked": 2,
        "kickedAmount": 11673.48
      },
      {
        "market": "Cincinnati",
        "kicked": 1,
        "kickedAmount": 19067.66
      },
      {
        "market": "Richmond",
        "kicked": 1,
        "kickedAmount": 9259.32
      }
    ],
    "marketJobTypeChart": {
      "_description": "Stacked horizontal bar; sales-by-job-type per branch.",
      "branches": [
        "Columbus",
        "Detroit Metro",
        "Cleveland",
        "Nashville",
        "DC Metro",
        "Richmond",
        "Cincinnati",
        "Dayton",
        "Knoxville",
        "Raleigh",
        "Greenville",
        "Grand Rapids",
        "NOVA"
      ]
    },
    "topPeople": [
      {
        "name": "Storm Drumm",
        "amount": 2559987.84,
        "count": 164,
        "avg": 15610,
        "medDays": 3,
        "jt": {
          "Retail-Financing": 28,
          "Retail-No Financing": 95,
          "Insurance": 39
        },
        "installs": 150,
        "repairs": 14
      },
      {
        "name": "Kevin Ditty",
        "amount": 2542250.12,
        "count": 126,
        "avg": 20177,
        "medDays": 3,
        "jt": {
          "Insurance": 17,
          "Retail-No Financing": 74,
          "Retail-Financing": 35
        },
        "installs": 104,
        "repairs": 22
      },
      {
        "name": "Brian Ogrin",
        "amount": 2362587.81,
        "count": 84,
        "avg": 28126,
        "medDays": 62,
        "jt": {
          "Insurance": 58,
          "Retail-No Financing": 24,
          "Retail-Financing": 1
        },
        "installs": 77,
        "repairs": 6
      },
      {
        "name": "Robert Beck",
        "amount": 2153315.09,
        "count": 77,
        "avg": 27965,
        "medDays": 34,
        "jt": {
          "Insurance": 58,
          "Retail-No Financing": 17,
          "Retail-Financing": 1
        },
        "installs": 72,
        "repairs": 5
      },
      {
        "name": "Stephen Harmon",
        "amount": 2135989.63,
        "count": 108,
        "avg": 19778,
        "medDays": 10,
        "jt": {
          "Retail-No Financing": 100,
          "Insurance": 4,
          "Retail-Financing": 4
        },
        "installs": 97,
        "repairs": 11
      },
      {
        "name": "Sam Scorziell",
        "amount": 2104751.45,
        "count": 91,
        "avg": 23129,
        "medDays": 25,
        "jt": {
          "Insurance": 68,
          "Retail-No Financing": 20,
          "Retail-Financing": 1
        },
        "installs": 87,
        "repairs": 4
      },
      {
        "name": "Bill Applegate",
        "amount": 2004865.8,
        "count": 96,
        "avg": 20884,
        "medDays": 39,
        "jt": {
          "Insurance": 61,
          "Retail-No Financing": 28,
          "Retail-Financing": 1
        },
        "installs": 78,
        "repairs": 14
      },
      {
        "name": "Frank Drummond",
        "amount": 1988153.47,
        "count": 154,
        "avg": 12910,
        "medDays": 6,
        "jt": {
          "Retail-No Financing": 90,
          "Insurance": 57,
          "Retail-Financing": 6
        },
        "installs": 111,
        "repairs": 43
      },
      {
        "name": "Caleb Severance",
        "amount": 1828029.53,
        "count": 84,
        "avg": 21762,
        "medDays": 2,
        "jt": {
          "Retail-No Financing": 57,
          "Retail-Financing": 24,
          "Insurance": 2
        },
        "installs": 74,
        "repairs": 10
      },
      {
        "name": "Dave Norris",
        "amount": 1767206.73,
        "count": 129,
        "avg": 13699,
        "medDays": 14,
        "jt": {
          "Retail-No Financing": 79,
          "Retail-Financing": 2,
          "Insurance": 46
        },
        "installs": 92,
        "repairs": 37
      },
      {
        "name": "Clay Hastings",
        "amount": 1760507.12,
        "count": 94,
        "avg": 18729,
        "medDays": 7,
        "jt": {
          "Retail-No Financing": 31,
          "Insurance": 33,
          "Retail-Financing": 28
        },
        "installs": 86,
        "repairs": 8
      },
      {
        "name": "Cole Burgess",
        "amount": 1724366.84,
        "count": 93,
        "avg": 18542,
        "medDays": 3,
        "jt": {
          "Retail-No Financing": 67,
          "Retail-Financing": 16,
          "Insurance": 7
        },
        "installs": 83,
        "repairs": 10
      },
      {
        "name": "Matthew Ross",
        "amount": 1666926.39,
        "count": 98,
        "avg": 17009,
        "medDays": 3,
        "jt": {
          "Retail-No Financing": 73,
          "Insurance": 4,
          "Retail-Financing": 21
        },
        "installs": 85,
        "repairs": 13
      },
      {
        "name": "Derrick Sieber",
        "amount": 1648693.04,
        "count": 113,
        "avg": 14590,
        "medDays": 10,
        "jt": {
          "Retail-No Financing": 72,
          "Retail-Financing": 4,
          "Insurance": 37
        },
        "installs": 79,
        "repairs": 34
      },
      {
        "name": "Nick Junker",
        "amount": 1633390.06,
        "count": 79,
        "avg": 20676,
        "medDays": 33,
        "jt": {
          "Insurance": 46,
          "Retail-No Financing": 32,
          "Retail-Financing": 1
        },
        "installs": 74,
        "repairs": 5
      },
      {
        "name": "Matt Busch",
        "amount": 1582960,
        "count": 96,
        "avg": 16489,
        "medDays": 4,
        "jt": {
          "Retail-No Financing": 63,
          "Retail-Financing": 13,
          "Insurance": 16
        },
        "installs": 79,
        "repairs": 17
      },
      {
        "name": "Michael Conley-INACTIVE",
        "amount": 1575836.27,
        "count": 92,
        "avg": 17129,
        "medDays": 15,
        "jt": {
          "Insurance": 48,
          "Retail-No Financing": 34,
          "Retail-Financing": 9
        },
        "installs": 86,
        "repairs": 6
      },
      {
        "name": "Mark Daggett",
        "amount": 1538789.09,
        "count": 93,
        "avg": 16546,
        "medDays": 5,
        "jt": {
          "Retail-No Financing": 60,
          "Insurance": 26,
          "Retail-Financing": 7
        },
        "installs": 82,
        "repairs": 11
      },
      {
        "name": "Austin Mitchell",
        "amount": 1502260.08,
        "count": 56,
        "avg": 26826,
        "medDays": 18,
        "jt": {
          "Insurance": 47,
          "Retail-No Financing": 7,
          "Retail-Financing": 2
        },
        "installs": 54,
        "repairs": 2
      },
      {
        "name": "Frank Butts",
        "amount": 1496441.5,
        "count": 110,
        "avg": 13604,
        "medDays": 10,
        "jt": {
          "Retail-No Financing": 50,
          "Insurance": 58,
          "Retail-Financing": 2
        },
        "installs": 99,
        "repairs": 11
      }
    ],
    "speedSellers": [
      {
        "name": "Adam Petulla",
        "medDays": 1
      },
      {
        "name": "Derik Heinz",
        "medDays": 2
      },
      {
        "name": "Scott Scaperato-INACTIVE",
        "medDays": 2
      },
      {
        "name": "Caleb Severance",
        "medDays": 2
      },
      {
        "name": "David Brumfield",
        "medDays": 2
      },
      {
        "name": "Alec Arehart",
        "medDays": 2
      },
      {
        "name": "Seth Seigler",
        "medDays": 2
      },
      {
        "name": "Storm Drumm",
        "medDays": 3
      }
    ],
    "repairHeavy": [
      {
        "name": "Ryan Johnson-INACTIVE",
        "repairs": 18,
        "deals": 33,
        "pct": 54.5
      },
      {
        "name": "Dan Haske",
        "repairs": 33,
        "deals": 84,
        "pct": 39.3
      },
      {
        "name": "Darrell Philipps",
        "repairs": 13,
        "deals": 38,
        "pct": 34.2
      }
    ],
    "salesCycle": {
      "kpis": [
        {
          "label": "Overall Median",
          "value": "8 days",
          "sub": "Mean: 37 days (skewed by insurance)"
        },
        {
          "label": "Retail",
          "value": "4 days",
          "sub": "All retail job types"
        },
        {
          "label": "Insurance",
          "value": "27 days",
          "sub": "Median | Mean: 63 days"
        },
        {
          "label": "Repair",
          "value": "3 days",
          "sub": "Fast turn, low value"
        }
      ],
      "byJobType": [
        {
          "label": "Retail-No Fin",
          "median": 5,
          "mean": 22,
          "count": 2735
        },
        {
          "label": "Retail-Fin",
          "median": 3,
          "mean": 17,
          "count": 608
        },
        {
          "label": "Insurance",
          "median": 27,
          "mean": 63,
          "count": 2064
        },
        {
          "label": "Repair",
          "median": 3,
          "mean": 15,
          "count": 753
        },
        {
          "label": "Install",
          "median": 10,
          "mean": 41,
          "count": 4730
        }
      ],
      "byMarket": [
        {
          "market": "Greenville",
          "median": 4,
          "mean": 6,
          "count": 100
        },
        {
          "market": "Nashville",
          "median": 5,
          "mean": 21,
          "count": 361
        },
        {
          "market": "Detroit Metro",
          "median": 5,
          "mean": 23,
          "count": 821
        },
        {
          "market": "Cincinnati",
          "median": 6,
          "mean": 29,
          "count": 301
        },
        {
          "market": "Raleigh",
          "median": 6,
          "mean": 45,
          "count": 194
        },
        {
          "market": "DC Metro",
          "median": 9,
          "mean": 42,
          "count": 395
        },
        {
          "market": "Columbus",
          "median": 11,
          "mean": 39,
          "count": 1992
        },
        {
          "market": "Knoxville",
          "median": 13,
          "mean": 45,
          "count": 171
        },
        {
          "market": "Dayton",
          "median": 14,
          "mean": 42,
          "count": 250
        },
        {
          "market": "Cleveland",
          "median": 15,
          "mean": 41,
          "count": 612
        },
        {
          "market": "NOVA",
          "median": 18,
          "mean": 63,
          "count": 15
        },
        {
          "market": "Richmond",
          "median": 26,
          "mean": 82,
          "count": 235
        },
        {
          "market": "Grand Rapids",
          "median": 33,
          "mean": 53,
          "count": 40
        }
      ],
      "starInsuranceClosers": [
        {
          "name": "Nelson Sutton",
          "medDays": 1,
          "count": 3
        },
        {
          "name": "Jacob Perry",
          "medDays": 2,
          "count": 8
        },
        {
          "name": "Tyler Mentges-INACTIVE",
          "medDays": 3,
          "count": 3
        },
        {
          "name": "Scott Scaperato-INACTIVE",
          "medDays": 4,
          "count": 12
        },
        {
          "name": "Matt Williams",
          "medDays": 4,
          "count": 10
        }
      ]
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
      "avgWeeklyNeed": 3750862,
      "byJobType": [
        {
          "type": "Insurance",
          "perWeek": 1772478,
          "mix": 47.3
        },
        {
          "type": "Retail-No Financing",
          "perWeek": 1504981,
          "mix": 40.1
        },
        {
          "type": "Retail-Financing",
          "perWeek": 473403,
          "mix": 12.6
        }
      ],
      "byTrade": [
        {
          "trade": "Roofing",
          "perWeek": 2116563,
          "mix": 56.4
        },
        {
          "trade": "Gutters",
          "perWeek": 1374143,
          "mix": 36.6
        },
        {
          "trade": "Siding",
          "perWeek": 88960,
          "mix": 2.4
        },
        {
          "trade": "Metal",
          "perWeek": 38467,
          "mix": 1
        },
        {
          "trade": "GAF Solar",
          "perWeek": 32232,
          "mix": 0.9
        },
        {
          "trade": "Masonry",
          "perWeek": 22382,
          "mix": 0.6
        },
        {
          "trade": "Rack Mounted Solar",
          "perWeek": 20468,
          "mix": 0.5
        },
        {
          "trade": "Flat Roof",
          "perWeek": 20078,
          "mix": 0.5
        }
      ],
      "byMarket": [
        {
          "market": "Columbus",
          "total": 1457677,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0
        },
        {
          "market": "Detroit Metro",
          "total": 491497,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0
        },
        {
          "market": "Cleveland",
          "total": 403255,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0
        },
        {
          "market": "Nashville",
          "total": 282268,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0
        },
        {
          "market": "DC Metro",
          "total": 255859,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0
        },
        {
          "market": "Dayton",
          "total": 183531,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0
        },
        {
          "market": "Richmond",
          "total": 183405,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0
        },
        {
          "market": "Cincinnati",
          "total": 176440,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0
        },
        {
          "market": "Knoxville",
          "total": 105940,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0
        },
        {
          "market": "Raleigh",
          "total": 101987,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0
        },
        {
          "market": "Greenville",
          "total": 75588,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0
        },
        {
          "market": "Grand Rapids",
          "total": 33417,
          "retNoFin": 0,
          "ins": 0,
          "retFin": 0,
          "deals": 0
        }
      ],
      "weekSchedule": [
        {
          "wk": "09/20/2026",
          "mo": "Sep",
          "target": 5370235
        },
        {
          "wk": "09/27/2026",
          "mo": "Sep",
          "target": 4918471
        },
        {
          "wk": "10/04/2026",
          "mo": "Oct",
          "target": 4316118
        },
        {
          "wk": "10/11/2026",
          "mo": "Oct",
          "target": 4316118
        },
        {
          "wk": "10/18/2026",
          "mo": "Oct",
          "target": 4316118
        },
        {
          "wk": "10/25/2026",
          "mo": "Oct",
          "target": 4316118
        },
        {
          "wk": "11/01/2026",
          "mo": "Nov",
          "target": 3839885
        },
        {
          "wk": "11/08/2026",
          "mo": "Nov",
          "target": 3839885
        },
        {
          "wk": "11/15/2026",
          "mo": "Nov",
          "target": 3839885
        },
        {
          "wk": "11/22/2026",
          "mo": "Nov",
          "target": 3839885
        },
        {
          "wk": "11/29/2026",
          "mo": "Nov",
          "target": 3073417
        },
        {
          "wk": "12/06/2026",
          "mo": "Dec",
          "target": 2766829
        },
        {
          "wk": "12/13/2026",
          "mo": "Dec",
          "target": 2766829
        },
        {
          "wk": "12/20/2026",
          "mo": "Dec",
          "target": 2766829
        },
        {
          "wk": "12/27/2026",
          "mo": "Dec",
          "target": 1976307
        }
      ],
      "recent4WkAvg": 983123.29
    },
    "budgetRecovery": {
      "fullYearBudget": 125890005,
      "totalToRecover": 15524395,
      "upliftPct": 41.9,
      "q1Budget": 75227639,
      "q1Actual": 60283910,
      "q1Shortfall": 14943729,
      "aprilGap": 580666,
      "aprilBudget": 14242103,
      "aprilFcst": 13661437,
      "adjWeeklySalesAvg": 3750862,
      "origWeeklySalesAvg": 2643333,
      "salesDeltaPerWeek": 1107529,
      "adjWeeklyProdAvg": 3796923,
      "origWeeklyProdAvg": 2776158,
      "prodDeltaPerWeek": 1020766,
      "monthlyBridge": [
        {
          "mo": "Jan 2026",
          "origBudget": 3233666,
          "fcst": 3055453,
          "recovTarget": 3312733,
          "catchUp": 0,
          "status": "Actual"
        },
        {
          "mo": "Feb 2026",
          "origBudget": 2775688,
          "fcst": 3079743,
          "recovTarget": 2855781,
          "catchUp": 0,
          "status": "Actual"
        },
        {
          "mo": "Mar 2026",
          "origBudget": 6149893,
          "fcst": 4485790,
          "recovTarget": 6228299,
          "catchUp": 0,
          "status": "Actual"
        },
        {
          "mo": "Apr 2026",
          "origBudget": 10011012,
          "fcst": 7570070,
          "recovTarget": 8405960,
          "catchUp": 0,
          "status": "Actual"
        },
        {
          "mo": "May 2026",
          "origBudget": 14218608,
          "fcst": 9940046,
          "recovTarget": 8564976,
          "catchUp": 0,
          "status": "Actual",
          "liveActual": 11465193.01
        },
        {
          "mo": "Jun 2026",
          "origBudget": 14192413,
          "fcst": 11025767,
          "recovTarget": 11088423,
          "catchUp": 0,
          "status": "Actual"
        },
        {
          "mo": "Jul 2026",
          "origBudget": 13850809,
          "fcst": 11392414,
          "recovTarget": 10676121,
          "catchUp": 0,
          "status": "Actual"
        },
        {
          "mo": "Aug 2026",
          "origBudget": 10795551,
          "fcst": 10864774,
          "recovTarget": 9151616,
          "catchUp": 0,
          "status": "Actual"
        },
        {
          "mo": "Sep 2026",
          "origBudget": 14242103,
          "fcst": 13661437,
          "recovTarget": 13661437,
          "catchUp": 0,
          "status": "Forecast"
        },
        {
          "mo": "Oct 2026",
          "origBudget": 13564662,
          "fcst": 13722435,
          "recovTarget": 19346695,
          "catchUp": 5782033,
          "status": "Recovery"
        },
        {
          "mo": "Nov 2026",
          "origBudget": 12787289,
          "fcst": 12538533,
          "recovTarget": 18237961,
          "catchUp": 5450672,
          "status": "Recovery"
        },
        {
          "mo": "Dec 2026",
          "origBudget": 10068313,
          "fcst": 10345830,
          "recovTarget": 14360002,
          "catchUp": 4291689,
          "status": "Recovery"
        }
      ],
      "adjSalesByMarket": [
        {
          "market": "Columbus",
          "recovTarget": 1457677,
          "original": 1027264,
          "delta": 430413
        },
        {
          "market": "Detroit Metro",
          "recovTarget": 491497,
          "original": 346371,
          "delta": 145126
        },
        {
          "market": "Cleveland",
          "recovTarget": 403255,
          "original": 284184,
          "delta": 119070
        },
        {
          "market": "Nashville",
          "recovTarget": 282268,
          "original": 198922,
          "delta": 83346
        },
        {
          "market": "DC Metro",
          "recovTarget": 255859,
          "original": 180311,
          "delta": 75548
        },
        {
          "market": "Dayton",
          "recovTarget": 183531,
          "original": 129339,
          "delta": 54192
        },
        {
          "market": "Richmond",
          "recovTarget": 183405,
          "original": 129250,
          "delta": 54154
        },
        {
          "market": "Cincinnati",
          "recovTarget": 176440,
          "original": 124342,
          "delta": 52098
        },
        {
          "market": "Knoxville",
          "recovTarget": 105940,
          "original": 74659,
          "delta": 31281
        },
        {
          "market": "Raleigh",
          "recovTarget": 101987,
          "original": 71873,
          "delta": 30114
        },
        {
          "market": "Greenville",
          "recovTarget": 75588,
          "original": 53269,
          "delta": 22319
        },
        {
          "market": "Grand Rapids",
          "recovTarget": 33417,
          "original": 23550,
          "delta": 9867
        }
      ],
      "adjProdByMarket": [
        {
          "market": "Columbus",
          "recovTarget": 1144004,
          "pct": 30.1
        },
        {
          "market": "Detroit Metro",
          "recovTarget": 592499,
          "pct": 15.6
        },
        {
          "market": "DC Metro",
          "recovTarget": 423908,
          "pct": 11.2
        },
        {
          "market": "Nashville",
          "recovTarget": 354983,
          "pct": 9.3
        },
        {
          "market": "Cincinnati",
          "recovTarget": 273691,
          "pct": 7.2
        },
        {
          "market": "Richmond",
          "recovTarget": 243127,
          "pct": 6.4
        },
        {
          "market": "Cleveland",
          "recovTarget": 198381,
          "pct": 5.2
        },
        {
          "market": "Dayton",
          "recovTarget": 175824,
          "pct": 4.6
        },
        {
          "market": "Raleigh",
          "recovTarget": 142053,
          "pct": 3.7
        },
        {
          "market": "Knoxville",
          "recovTarget": 125627,
          "pct": 3.3
        },
        {
          "market": "Greenville",
          "recovTarget": 62348,
          "pct": 1.6
        },
        {
          "market": "Grand Rapids",
          "recovTarget": 40910,
          "pct": 1.1
        },
        {
          "market": "Indianapolis",
          "recovTarget": 16240,
          "pct": 0.4
        },
        {
          "market": "Greensboro",
          "recovTarget": 3327,
          "pct": 0.1
        }
      ]
    },
    "pathToPlan": {
      "_comment": "Generated by build-path-to-plan.py from live V5 output. Conversion rates are survivorship-biased optimistic; see the module docstring. V5 remains the forecast of record.",
      "generatedAt": "2026-11-25T09:04:26-05:00",
      "modelRunDate": "2026-11-24",
      "fiscalYear": 2026,
      "gap": {
        "fullYearBudget": 123956895,
        "invoicedYtd": 90463025,
        "stillToInvoice": 33493870,
        "daysRemaining": 37,
        "weeksRemaining": 6
      },
      "bridge": {
        "rows": [
          {
            "label": "In Progress",
            "amount": 7460290,
            "convertPct": 83.7,
            "lands": 6242818,
            "note": "Already installing. Needs completion and billing only."
          },
          {
            "label": "Not Started",
            "amount": 8686664,
            "convertPct": 62.4,
            "lands": 5417898,
            "note": "Sold and processed, awaiting schedule. Throughput decides this."
          },
          {
            "label": "Sold Not Processed",
            "amount": 1708412,
            "convertPct": 62.4,
            "lands": 1065542,
            "note": "Signed but not yet a job. Processing delay is pure lost time."
          }
        ],
        "alreadySoldLands": 12726259,
        "mustBeNewlySoldNet": 20767611,
        "mustBeNewlySoldGross": 68277077,
        "meanCapturePct": 30.4
      },
      "sellingWindow": {
        "weeks": [
          {
            "weekStart": "11/24/2026",
            "daysToYearEnd": 37,
            "capturePct": 62.4,
            "valueOfOneMillion": 623703
          },
          {
            "weekStart": "12/01/2026",
            "daysToYearEnd": 30,
            "capturePct": 52.2,
            "valueOfOneMillion": 521559
          },
          {
            "weekStart": "12/08/2026",
            "daysToYearEnd": 23,
            "capturePct": 38.2,
            "valueOfOneMillion": 382061
          },
          {
            "weekStart": "12/15/2026",
            "daysToYearEnd": 16,
            "capturePct": 22.1,
            "valueOfOneMillion": 221121
          },
          {
            "weekStart": "12/22/2026",
            "daysToYearEnd": 9,
            "capturePct": 7.2,
            "valueOfOneMillion": 71939
          },
          {
            "weekStart": "12/29/2026",
            "daysToYearEnd": 2,
            "capturePct": 0.4,
            "valueOfOneMillion": 3920
          }
        ],
        "belowThreeQuartersFrom": "11/24/2026",
        "belowHalfFrom": "12/08/2026"
      },
      "pullForward": {
        "backlogTotal": 17855366,
        "perDay": 137145,
        "perWeek": 1005272,
        "leverageCurve": [
          {
            "daysBeforeYearEnd": 37,
            "onDate": "11/24/2026",
            "worthPerDay": 137145
          },
          {
            "daysBeforeYearEnd": 30,
            "onDate": "12/01/2026",
            "worthPerDay": 180734
          },
          {
            "daysBeforeYearEnd": 21,
            "onDate": "12/10/2026",
            "worthPerDay": 331610
          },
          {
            "daysBeforeYearEnd": 14,
            "onDate": "12/17/2026",
            "worthPerDay": 400994
          },
          {
            "daysBeforeYearEnd": 7,
            "onDate": "12/24/2026",
            "worthPerDay": 485362
          }
        ],
        "strandedBacklog": 5129108,
        "completedAwaitingInvoice": {
          "total": 2020234,
          "jobs": 85,
          "medianAgeDays": 7,
          "agingBuckets": [
            {
              "bucket": "0-15 days",
              "jobs": 49,
              "amount": 1077103
            },
            {
              "bucket": "15-30 days",
              "jobs": 16,
              "amount": 510836
            },
            {
              "bucket": "30-60 days",
              "jobs": 7,
              "amount": 193839
            },
            {
              "bucket": "60-90 days",
              "jobs": 3,
              "amount": 77686
            },
            {
              "bucket": "over 90 days",
              "jobs": 3,
              "amount": 64266
            }
          ],
          "byReason": [
            {
              "reason": "Pending Supplement",
              "jobs": 29,
              "amount": 892270
            },
            {
              "reason": "Ready to Invoice",
              "jobs": 39,
              "amount": 869316
            },
            {
              "reason": "Accounting Kickback",
              "jobs": 12,
              "amount": 221742
            },
            {
              "reason": "Unspecified",
              "jobs": 5,
              "amount": 36906
            }
          ],
          "note": "Work finished but not invoiced. No selling and no scheduling required, only the blocking process cleared."
        },
        "note": "Revenue moved into 2026 by finishing and billing existing work sooner. Requires no new selling."
      },
      "capacity": {
        "requiredPerWeek": 11379513,
        "demonstratedPerWeek": 1959616,
        "liftRequiredPct": 480.7,
        "trendPerWeek": -200901
      },
      "scenarios": [
        {
          "name": "Hold current pace",
          "weeklySales": 1959616,
          "newSalesRevenue": 3576299,
          "landsAt": 106765583,
          "note": "Trailing 4-week average, carried flat."
        },
        {
          "name": "Stretch +15%",
          "weeklySales": 2253558,
          "newSalesRevenue": 4112744,
          "landsAt": 107302028,
          "note": "Ambitious but inside what the team has produced before."
        },
        {
          "name": "Required to hit plan",
          "weeklySales": 11379513,
          "newSalesRevenue": 20767611,
          "landsAt": 123956895,
          "note": "What closing the full gap by selling alone would take."
        }
      ],
      "modelComparison": {
        "v5FullYear": 92275646,
        "paceLandingZone": 106765583,
        "note": "V5 is the forecast of record. The pace landing zone runs higher because these conversion rates are drawn from jobs that did invoice and because V5 also carries a declining sales trend."
      },
      "verdict": {
        "band": "not-reachable",
        "headline": "Plan is not reachable by selling alone. Closing the gap needs a production pull-forward, a budget reset, or both.",
        "reasons": [
          "Required $11,379,513/wk against a demonstrated $1,959,616/wk, a 481% lift.",
          "Sales are trending down $200,901 per week, not flat.",
          "After 11/24/2026, under 75% of what is sold still invoices this year.",
          "$12,726,259 of the gap is already sold and needs production, not selling."
        ]
      }
    },
    "commentary": {
      "whatsWorking": [
        "Sales Trajectory: Monthly sales moved from January $3.26M to December $3K (-100%). Annualized run rate: $110.59M.",
        "Premium Deal Types: Insurance averages $20,814 per deal. Retail-Financing averages $21,344 (highest per-deal value). Retail-No Financing averages $13,662 (the volume engine).",
        "Sold Conversion: 5,751 of 5,845 signed contracts (98.4%) have made it to Sold status for $99.10M in confirmed sales."
      ],
      "whatNeedsAttention": [
        "Kickback Concentration: Cleveland has the most kickbacks (8, $188K). Total company kickbacks: 24 worth $516K.",
        "Production Review Queue: 65 deals worth $1.21M sitting in Production Review. Watch for backlog growth, it delays revenue recognition."
      ],
      "criticalRisks": [
        "Cleveland Kickback Concentration drives the company's largest single-market rework volume.",
        "Pipeline kickbacks company-wide: 24 kickbacks totaling $516K.",
        "Production Review backlog: 65 deals ($1.21M)."
      ],
      "strengthsToAmplify": [
        "Retail Velocity: 4d median close on 3,343 retail deals.",
        "Insurance Density: $20,814 avg on 2,208 deals = $45.96M; +20% lift = ~$9.19M.",
        "Financing Lifts Ticket: Retail-Financing averages $21,344, highest per-deal value."
      ],
      "fixList": [
        "Cleveland Pipeline Kickback Intervention, pull every kickback and categorize root cause.",
        "Production Review Bottleneck, 65 deals; add temporary PM capacity.",
        "Financing Push, 623 financing deals YTD (10.7%) at $21,344 avg. Target 15% mix."
      ],
      "actionPlan": {
        "thisWeek": [
          "Cleveland Pipeline Kickback Review, meet with branch leadership.",
          "Production Review Surge Plan, 65 deals ($1.21M) in queue."
        ],
        "thisMonth": [
          "Supplement Escalation SOP, 7/14/30 day cadence with carrier escalation.",
          "Completed-to-Billing SLA, 100% invoiced within 21 days.",
          "Repair Triage Pilot in markets where repair rate exceeds 25%.",
          "Financing Training, peer training led by top financing reps. Target 15% mix."
        ],
        "thisQuarter": [
          "Add Kickback Reason field to accounting workflow.",
          "Repair Business Decision, 815 repairs YTD at ~$2,342 avg.",
          "Ops Capacity Planning, December hit 1 deals; summer typically exceeds spring."
        ]
      }
    }
  },
  "REVENUE_FORECAST": {
    "title": "Residential Revenue Forecast",
    "subtitle": "V5 Model with Job Type Analysis · Data as of November 25, 2026",
    "runDate": "November 25, 2026",
    "tabs": [
      {
        "id": "executive",
        "label": "Executive Summary"
      },
      {
        "id": "projection",
        "label": "Sales Projection"
      },
      {
        "id": "monthly",
        "label": "Monthly Forecast"
      },
      {
        "id": "budget",
        "label": "Budget Requirements"
      },
      {
        "id": "job-types",
        "label": "Job Type Analysis"
      },
      {
        "id": "pipeline",
        "label": "Pipeline & Branch"
      },
      {
        "id": "cycle",
        "label": "Cycle Times"
      },
      {
        "id": "weekly-targets",
        "label": "Weekly Sales Targets"
      },
      {
        "id": "production",
        "label": "Production Metrics"
      },
      {
        "id": "profitability",
        "label": "Profitability"
      },
      {
        "id": "budget-recovery",
        "label": "Budget Recovery"
      },
      {
        "id": "recommendations",
        "label": "Strategic Recommendations"
      }
    ],
    "kpis": [
      {
        "label": "YTD Sales (Created)",
        "value": "$99.1M",
        "sub": "Jobs processed into system"
      },
      {
        "label": "Invoiced YTD",
        "value": "$91.23M",
        "sub": "NetSuite AR · 5103 invoices booked"
      },
      {
        "label": "4-Week Avg Weekly Sales",
        "value": "$2M",
        "sub": "Trend: -192,768/week"
      },
      {
        "label": "Current Week (Projected)",
        "value": "$1.6M",
        "sub": "WTD: $530K"
      },
      {
        "label": "Annual Forecast",
        "value": "$107.6M",
        "sub": "Model invoiced revenue"
      },
      {
        "label": "Annual Budget",
        "value": "$125.9M",
        "sub": "Board plan · full year"
      },
      {
        "label": "Forecast vs Budget",
        "value": "-$18.3M",
        "sub": "14.5% under plan"
      },
      {
        "label": "Active Pipeline",
        "value": "$17.3M",
        "sub": "Backlog + IP + SNP"
      }
    ],
    "execSummary": {
      "budget": 125890005.2103,
      "modelAnnualInvoiced": 107634520.3746,
      "gap": 18255484.8357,
      "narrative": "The V5 model projects $107.6M in annual invoiced revenue against a $125.9M plan. The challenge is timing, not volume: Q1 ramped slowly so Q2 invoicing will lag. If the current weekly pace of $2M holds, H2 should catch up as earlier sales convert to invoiced revenue."
    },
    "monthRevenue": {
      "april": {
        "invoiced": 8405959.810000002,
        "wipChange": -9104314.09,
        "netRevenue": -698354.2799999975,
        "beginningWip": 9104314.09,
        "endingWip": 0,
        "materialCost": 4581043.6967,
        "laborCost": 2776063.0388,
        "grossProfit": -4188154.1555,
        "grossMarginPct": -132.1621
      },
      "may": {
        "invoiced": 8564976.120000001,
        "wipChange": 0,
        "netRevenue": 8564976.120000001,
        "beginningWip": 0,
        "endingWip": 0,
        "materialCost": 3040984.9815,
        "laborCost": 1842804.0786,
        "grossProfit": 7384150.3358,
        "grossMarginPct": 60.1906
      }
    },
    "weeklyTargetsHeader": {
      "avgWeeklyNeed": 2067416.3374,
      "recent4WkAvg": 1974702.46,
      "gap": 92713.8774,
      "productionAvgWeeklyNeed": 2317416.5713,
      "productionCycleStart": 14,
      "productionCycleComplete": 7,
      "productionTotalCycle": 21
    },
    "budgetRecoveryHeader": {
      "fullYearBudget": 125890005.2103,
      "gap": 21042814.1342,
      "upliftPct": 1.3,
      "aprilGap": 494862.6809,
      "q1OriginalBudget": 103034403.7434,
      "q1Actual": 82486452.29,
      "q1Shortfall": 20547951.4534,
      "recoveryRatio": 2.9893
    },
    "profitabilitySummary": {
      "combinedGP": 64943850.96,
      "combinedGP_pct": 39.8191,
      "combinedRevenue": 163097286.24,
      "y2025_GP_pct": 41.5376,
      "y2025_revenue": 73942457.17,
      "y2025_jobs": 3481,
      "y2026_GP_pct": 38.3938,
      "y2026_revenue": 89154829.07,
      "y2026_jobs": 4561,
      "materialCost": 60878786.57,
      "laborCost": 36891887.62,
      "commissions": 13790281.65,
      "materialPctContract": 37.3267,
      "laborPctContract": 22.6196,
      "commissionPctContract": 8.4552
    },
    "pipelineSnapshot": {
      "stages": [
        {
          "label": "New Sales",
          "subtitle": "76 jobs · 5d avg",
          "value": 1400342.8,
          "jobs": 76,
          "color": "#3b82f6",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 40,
              "value": 776279.03
            },
            {
              "market": "Cleveland",
              "jobs": 12,
              "value": 271744.63
            },
            {
              "market": "Detroit Metro",
              "jobs": 11,
              "value": 179665
            },
            {
              "market": "Nashville",
              "jobs": 2,
              "value": 59469.38
            },
            {
              "market": "Dayton",
              "jobs": 3,
              "value": 50683.24
            },
            {
              "market": "Cincinnati",
              "jobs": 3,
              "value": 22636.72
            },
            {
              "market": "DC Metro",
              "jobs": 2,
              "value": 18932
            },
            {
              "market": "Raleigh",
              "jobs": 2,
              "value": 11673.48
            },
            {
              "market": "Richmond",
              "jobs": 1,
              "value": 9259.32
            }
          ],
          "avgDays": 4.8,
          "medianDays": 5
        },
        {
          "label": "Backlog",
          "subtitle": "399 jobs · 33d avg",
          "value": 8857528.29,
          "jobs": 399,
          "color": "#f97316",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 147,
              "value": 3422058.79
            },
            {
              "market": "Cleveland",
              "jobs": 88,
              "value": 1876728.38
            },
            {
              "market": "Detroit Metro",
              "jobs": 60,
              "value": 1456888.28
            },
            {
              "market": "Cincinnati",
              "jobs": 24,
              "value": 492738
            },
            {
              "market": "Nashville",
              "jobs": 16,
              "value": 395117.97
            },
            {
              "market": "DC Metro",
              "jobs": 20,
              "value": 349156.72
            },
            {
              "market": "Richmond",
              "jobs": 11,
              "value": 290314.02
            },
            {
              "market": "Knoxville",
              "jobs": 12,
              "value": 209230.35
            },
            {
              "market": "Raleigh",
              "jobs": 11,
              "value": 195668.05
            },
            {
              "market": "Dayton",
              "jobs": 8,
              "value": 146068.35
            },
            {
              "market": "Greenville",
              "jobs": 2,
              "value": 23559.38
            }
          ],
          "avgDays": 32.7,
          "medianDays": 25
        },
        {
          "label": "In Progress",
          "subtitle": "229 jobs",
          "value": 7053731.06,
          "jobs": 229,
          "color": "#22c55e",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 95,
              "value": 2999875.49
            },
            {
              "market": "Cleveland",
              "jobs": 57,
              "value": 1519126.11
            },
            {
              "market": "Nashville",
              "jobs": 6,
              "value": 665795.88
            },
            {
              "market": "Detroit Metro",
              "jobs": 19,
              "value": 482947.32
            },
            {
              "market": "Richmond",
              "jobs": 12,
              "value": 422391.06
            },
            {
              "market": "Cincinnati",
              "jobs": 19,
              "value": 392131.23
            },
            {
              "market": "DC Metro",
              "jobs": 8,
              "value": 276758.75
            },
            {
              "market": "Dayton",
              "jobs": 7,
              "value": 200247
            },
            {
              "market": "Raleigh",
              "jobs": 3,
              "value": 49327.59
            },
            {
              "market": "Grand Rapids",
              "jobs": 2,
              "value": 34676.1
            },
            {
              "market": "Knoxville",
              "jobs": 1,
              "value": 10454.53
            }
          ],
          "avgDays": null,
          "medianDays": null
        },
        {
          "label": "Completed",
          "subtitle": "93 jobs",
          "value": 2000687.23,
          "jobs": 93,
          "color": "#a855f7",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 38,
              "value": 765227.82
            },
            {
              "market": "Richmond",
              "jobs": 14,
              "value": 412989.19
            },
            {
              "market": "Cleveland",
              "jobs": 18,
              "value": 324958.82
            },
            {
              "market": "Detroit Metro",
              "jobs": 6,
              "value": 114881.99
            },
            {
              "market": "DC Metro",
              "jobs": 5,
              "value": 104508.97
            },
            {
              "market": "Grand Rapids",
              "jobs": 2,
              "value": 75352.93
            },
            {
              "market": "Raleigh",
              "jobs": 2,
              "value": 71961
            },
            {
              "market": "Dayton",
              "jobs": 2,
              "value": 49728.87
            },
            {
              "market": "Knoxville",
              "jobs": 2,
              "value": 41893.58
            },
            {
              "market": "Nashville",
              "jobs": 1,
              "value": 20637
            },
            {
              "market": "Cincinnati",
              "jobs": 2,
              "value": 17944
            },
            {
              "market": "Greenville",
              "jobs": 1,
              "value": 603.06
            }
          ],
          "avgDays": null,
          "medianDays": null
        }
      ],
      "totalJobs": 797,
      "totalValue": 19312289.38
    },
    "commentary": {
      "actionableRecommendations": [
        "Hold weekly sales pace at or above $2.1M to defend the May invoicing target.",
        "Prioritize Retail-No Financing and Insurance work in Columbus and Detroit Metro — they carry the highest revenue-per-day.",
        "Clear the Completed-pending-invoice queue inside seven days to keep April WIP realistic.",
        "Audit Sold-Not-Processed dollars older than 14 days; they delay April-May conversion."
      ],
      "strategyHighlights": [
        "V5 cycle-time hierarchy locked: Job Type + Trade Count is the strongest predictor.",
        "NOVA reporting now consolidated under DC Metro for cleaner branch math.",
        "Recovery plan reallocates the YTD shortfall as a uniform uplift across May-Dec rather than a one-month spike.",
        "WIP bridge uses the validated wip_reference.pkl baseline so April net revenue is defensible."
      ]
    },
    "tables": [
      {
        "id": "monthlyForecast",
        "title": "Monthly Forecast (Apr-Dec)",
        "headers": [
          "Month",
          "Budget Net Revenue",
          "Forecast Backlog",
          "Required Sales",
          "Forecast Net Revenue",
          "Variance"
        ],
        "rows": [
          [
            "Apr 2026",
            8201725.06,
            19312289.38,
            10113960.9,
            7282778.6564,
            -918946.4036
          ],
          [
            "May 2026",
            14117621.6688,
            19312289.38,
            11714245.78,
            9758084.3392,
            -4359537.3296
          ],
          [
            "Jun 2026",
            14800571.2162,
            19312289.38,
            11845208.49,
            11600631.4512,
            -3199939.7649
          ],
          [
            "Jul 2026",
            11641331.0926,
            19312289.38,
            11754306.81,
            9187749.3525,
            -2453581.7401
          ],
          [
            "Aug 2026",
            12738223.8858,
            19312289.38,
            10162305.12,
            12678899.1355,
            -59324.7502
          ],
          [
            "Sep 2026",
            13673037.2551,
            19312289.38,
            12444816.71,
            10996537.973,
            -2676499.2821
          ],
          [
            "Oct 2026",
            13483638.9808,
            19312289.38,
            12825882.54,
            3163455.5503,
            -10320183.4305
          ],
          [
            "Nov 2026",
            12392297.9669,
            19312289.38,
            12265929.6548,
            12292425.9468,
            -99872.0201
          ],
          [
            "Dec 2026",
            7988852.274,
            19364299.3744,
            8724719.1278,
            8327907.9237,
            339055.6497
          ]
        ]
      },
      {
        "id": "forecastBacklog",
        "title": "Forecasted Backlog vs Required Sales",
        "headers": [
          "Month",
          "Forecasted Backlog",
          "Revenue From Backlog",
          "Revenue Gap",
          "Total Sales Needed"
        ],
        "rows": [
          [
            "Apr 2026",
            19312289.38,
            7487013.4064,
            918946.4036,
            10113960.9
          ],
          [
            "May 2026",
            19312289.38,
            9859070.9559,
            0,
            11714245.78
          ],
          [
            "Jun 2026",
            19312289.38,
            10992473.2089,
            95950.1011,
            11845208.49
          ],
          [
            "Jul 2026",
            19312289.38,
            11397226.9649,
            0,
            11754306.81
          ],
          [
            "Aug 2026",
            19312289.38,
            10736225.8323,
            0,
            10162305.12
          ],
          [
            "Sep 2026",
            19312289.38,
            11565603.5414,
            0,
            12444816.71
          ],
          [
            "Oct 2026",
            19312289.38,
            12267769.6403,
            5497.0297,
            12825882.54
          ],
          [
            "Nov 2026",
            19312289.38,
            5886947.3364,
            6900341.2912,
            12265929.6548
          ],
          [
            "Dec 2026",
            19364299.3744,
            2401202.381,
            7667110.4582,
            8724719.1278
          ]
        ]
      },
      {
        "id": "trendBasedAnnual",
        "title": "Trend-Based Annual Sales Projection",
        "headers": [
          "Month",
          "2025 Seasonal %",
          "YTD Actual",
          "Budget Path",
          "Forecast Path"
        ],
        "rows": [
          [
            "Jan 2026 [Actual]",
            0.2137,
            3257140.76,
            3257140.76,
            3257140.76
          ],
          [
            "Feb 2026 [Actual]",
            1.306,
            3101368.34,
            3101368.34,
            3101368.34
          ],
          [
            "Mar 2026 [Actual]",
            2.5944,
            5679200.03,
            5679200.03,
            5679200.03
          ],
          [
            "Apr 2026 [Actual]",
            9.1978,
            10113960.9,
            10113960.9,
            10113960.9
          ],
          [
            "May 2026 [Actual]",
            13.4728,
            11714245.78,
            11714245.78,
            11714245.78
          ],
          [
            "Jun 2026 [Actual]",
            12.2508,
            11845208.49,
            11845208.49,
            11845208.49
          ],
          [
            "Jul 2026 [Actual]",
            13.5957,
            11754306.81,
            11754306.81,
            11754306.81
          ],
          [
            "Aug 2026 [Actual]",
            13.4655,
            10162305.12,
            10162305.12,
            10162305.12
          ],
          [
            "Sep 2026 [Actual]",
            12.0941,
            12444816.71,
            12444816.71,
            12444816.71
          ],
          [
            "Oct 2026 [Actual]",
            11.3619,
            12825882.54,
            12825882.54,
            12825882.54
          ],
          [
            "Nov 2026",
            7.6701,
            0,
            13629860.7181,
            15410724.6589
          ],
          [
            "Dec 2026",
            2.7772,
            0,
            4935107.875,
            5579924.1237
          ]
        ]
      },
      {
        "id": "adjustedWeeklyRunRate",
        "title": "Adjusted Weekly Run Rate (Recovery)",
        "headers": [
          "Week",
          "Adjusted Target",
          "Original Target",
          "Delta"
        ],
        "rows": [
          [
            "Wk 11/22",
            8555631.4176,
            2862050.2528,
            5693581.1648
          ],
          [
            "Wk 11/29",
            6651098.6586,
            2224941.4062,
            4426157.2524
          ],
          [
            "Wk 12/06",
            5889285.555,
            1970097.8676,
            3919187.6875
          ],
          [
            "Wk 12/13",
            5889285.555,
            1970097.8676,
            3919187.6875
          ],
          [
            "Wk 12/20",
            5889285.555,
            1970097.8676,
            3919187.6875
          ],
          [
            "Wk 12/27",
            4206632.5393,
            1407212.7625,
            2799419.7768
          ]
        ]
      },
      {
        "id": "jobTypeImpact",
        "title": "Job Type Impact on Revenue",
        "headers": [
          "Job Type",
          "Avg Job $",
          "Cycle Days",
          "Rev/Day",
          "Same-Mo Conv %",
          "Historical Revenue"
        ],
        "rows": [
          [
            "Insurance",
            23800.5675,
            18,
            1322.2537,
            40.2084,
            43507437.36
          ],
          [
            "Retail-Financing",
            22325.1197,
            18,
            1240.2844,
            60.989,
            12189515.36
          ],
          [
            "Retail-No Financing",
            19271.5882,
            18,
            1070.6438,
            60.7912,
            38543176.37
          ]
        ]
      },
      {
        "id": "cycleByJobType",
        "title": "Cycle Times by Job Type",
        "headers": [
          "Job Type",
          "Created -> IP",
          "IP -> Complete",
          "Total Days",
          "Job Count",
          "Avg Job $"
        ],
        "rows": [
          [
            "Insurance",
            13,
            4,
            18,
            1828,
            23800.5675
          ],
          [
            "Retail-Financing",
            13,
            5,
            18,
            546,
            22325.1197
          ],
          [
            "Retail-No Financing",
            13,
            5,
            18,
            2000,
            19271.5882
          ],
          [
            "Repair",
            0,
            0,
            0,
            0,
            0
          ]
        ]
      },
      {
        "id": "backlogByMarket",
        "title": "Backlog by Market",
        "headers": [
          "Market",
          "Jobs",
          "Value"
        ],
        "rows": [
          [
            "Columbus",
            147,
            3422058.79
          ],
          [
            "Cleveland",
            88,
            1876728.38
          ],
          [
            "Detroit Metro",
            60,
            1456888.28
          ],
          [
            "Cincinnati",
            24,
            492738
          ],
          [
            "Nashville",
            16,
            395117.97
          ],
          [
            "DC Metro",
            20,
            349156.72
          ],
          [
            "Richmond",
            11,
            290314.02
          ],
          [
            "Knoxville",
            12,
            209230.35
          ],
          [
            "Raleigh",
            11,
            195668.05
          ],
          [
            "Dayton",
            8,
            146068.35
          ],
          [
            "Greenville",
            2,
            23559.38
          ]
        ]
      },
      {
        "id": "inProgressByMarket",
        "title": "In Progress by Market",
        "headers": [
          "Market",
          "Jobs",
          "Value"
        ],
        "rows": [
          [
            "Columbus",
            95,
            2999875.49
          ],
          [
            "Cleveland",
            57,
            1519126.11
          ],
          [
            "Nashville",
            6,
            665795.88
          ],
          [
            "Detroit Metro",
            19,
            482947.32
          ],
          [
            "Richmond",
            12,
            422391.06
          ],
          [
            "Cincinnati",
            19,
            392131.23
          ],
          [
            "DC Metro",
            8,
            276758.75
          ],
          [
            "Dayton",
            7,
            200247
          ],
          [
            "Raleigh",
            3,
            49327.59
          ],
          [
            "Grand Rapids",
            2,
            34676.1
          ],
          [
            "Knoxville",
            1,
            10454.53
          ]
        ]
      },
      {
        "id": "newSalesByMarket",
        "title": "New Sales (SNP) by Market",
        "headers": [
          "Market",
          "Jobs",
          "Value"
        ],
        "rows": [
          [
            "Columbus",
            40,
            776279.03
          ],
          [
            "Cleveland",
            12,
            271744.63
          ],
          [
            "Detroit Metro",
            11,
            179665
          ],
          [
            "Nashville",
            2,
            59469.38
          ],
          [
            "Dayton",
            3,
            50683.24
          ],
          [
            "Cincinnati",
            3,
            22636.72
          ],
          [
            "DC Metro",
            2,
            18932
          ],
          [
            "Raleigh",
            2,
            11673.48
          ],
          [
            "Richmond",
            1,
            9259.32
          ]
        ]
      },
      {
        "id": "completedByMarket",
        "title": "Completed Awaiting Invoice by Market",
        "headers": [
          "Market",
          "Jobs",
          "Value"
        ],
        "rows": [
          [
            "Columbus",
            38,
            765227.82
          ],
          [
            "Richmond",
            14,
            412989.19
          ],
          [
            "Cleveland",
            18,
            324958.82
          ],
          [
            "Detroit Metro",
            6,
            114881.99
          ],
          [
            "DC Metro",
            5,
            104508.97
          ],
          [
            "Grand Rapids",
            2,
            75352.93
          ],
          [
            "Raleigh",
            2,
            71961
          ],
          [
            "Dayton",
            2,
            49728.87
          ],
          [
            "Knoxville",
            2,
            41893.58
          ],
          [
            "Nashville",
            1,
            20637
          ],
          [
            "Cincinnati",
            2,
            17944
          ],
          [
            "Greenville",
            1,
            603.06
          ]
        ]
      },
      {
        "id": "weeklyTargetsByJobType",
        "title": "Weekly Sales Targets by Job Type",
        "headers": [
          "Job Type",
          "Weekly Target",
          "Mix %"
        ],
        "rows": [
          [
            "Insurance",
            971085.8343,
            46.971
          ],
          [
            "Retail-No Financing",
            816179.4318,
            39.4782
          ],
          [
            "Retail-Financing",
            280151.0712,
            13.5508
          ]
        ]
      },
      {
        "id": "weeklyTargetsByTrade",
        "title": "Weekly Sales Targets by Trade",
        "headers": [
          "Trade",
          "Weekly Target",
          "Mix %"
        ],
        "rows": [
          [
            "Roofing",
            1098951.7795,
            53.1558
          ],
          [
            "Gutters",
            800970.3658,
            38.7426
          ],
          [
            "Siding",
            48391.4975,
            2.3407
          ],
          [
            "Rack Mounted Solar",
            21966.5421,
            1.0625
          ],
          [
            "Metal",
            18647.6149,
            0.902
          ],
          [
            "Flat Roof",
            16973.848,
            0.821
          ],
          [
            "GAF Solar",
            13968.3679,
            0.6756
          ],
          [
            "Masonry",
            13624.1132,
            0.659
          ],
          [
            "Carpentry",
            13337.9518,
            0.6452
          ],
          [
            "Painting",
            9009.7104,
            0.4358
          ]
        ]
      },
      {
        "id": "weeklyScheduleNext",
        "title": "Weekly Schedule (Next 16 Weeks)",
        "headers": [
          "Week",
          "Month",
          "Target"
        ],
        "rows": [
          [
            "Wk 11/22",
            "Nov",
            2862050.2528
          ],
          [
            "Wk 11/29",
            "Nov",
            2224941.4062
          ],
          [
            "Wk 12/06",
            "Dec",
            1970097.8676
          ],
          [
            "Wk 12/13",
            "Dec",
            1970097.8676
          ],
          [
            "Wk 12/20",
            "Dec",
            1970097.8676
          ],
          [
            "Wk 12/27",
            "Dec",
            1407212.7625
          ]
        ]
      },
      {
        "id": "budgetRecoveryMonthlyBridge",
        "title": "Recovery Plan Monthly Bridge",
        "headers": [
          "Month",
          "Original Budget",
          "Forecast",
          "Recovery Target",
          "Catch-Up",
          "Status"
        ],
        "rows": [],
        "_stub": true,
        "_note": "Not yet emitted by V5; render skips empty body. Wire real rows when ready."
      },
      {
        "id": "productionByJobType",
        "title": "Production by Job Type",
        "headers": [
          "Job Type",
          "WOs",
          "Median Days",
          "Avg Days",
          "Volume",
          "Revenue"
        ],
        "rows": [],
        "_stub": true,
        "_note": "Not yet emitted by V5; render skips empty body. Wire real rows when ready."
      },
      {
        "id": "productionByMarketJobType",
        "title": "Production by Market & Job Type",
        "headers": [
          "Market",
          "Insurance",
          "Retail-Fin",
          "Retail-No-Fin",
          "Repair",
          "Total"
        ],
        "rows": [],
        "_stub": true,
        "_note": "Not yet emitted by V5; render skips empty body. Wire real rows when ready."
      },
      {
        "id": "productionByTrade",
        "title": "Production by Trade",
        "headers": [
          "Trade",
          "WOs",
          "Median Days",
          "Avg Days",
          "Revenue",
          "Share"
        ],
        "rows": [],
        "_stub": true,
        "_note": "Not yet emitted by V5; render skips empty body. Wire real rows when ready."
      },
      {
        "id": "profitabilityByJobType2025",
        "title": "Profitability by Job Type (2025)",
        "headers": [
          "Job Type",
          "Jobs",
          "Revenue",
          "Material",
          "Labor",
          "GP",
          "GP %"
        ],
        "rows": [],
        "_stub": true,
        "_note": "Not yet emitted by V5; render skips empty body. Wire real rows when ready."
      },
      {
        "id": "profitabilityByJobType2026",
        "title": "Profitability by Job Type (2026 YTD)",
        "headers": [
          "Job Type",
          "Jobs",
          "Revenue",
          "Material",
          "Labor",
          "GP",
          "GP %"
        ],
        "rows": [],
        "_stub": true,
        "_note": "Not yet emitted by V5; render skips empty body. Wire real rows when ready."
      },
      {
        "id": "profitabilityByMarket2026",
        "title": "Profitability by Market (2026 YTD)",
        "headers": [
          "Market",
          "Jobs",
          "Revenue",
          "GP",
          "GP %"
        ],
        "rows": [],
        "_stub": true,
        "_note": "Not yet emitted by V5; render skips empty body. Wire real rows when ready."
      },
      {
        "id": "strategicBestMarketsRevEff",
        "title": "Strategic: Best Markets by Revenue Efficiency",
        "headers": [
          "Market",
          "Jobs",
          "Revenue",
          "Median Days",
          "$ / Day"
        ],
        "rows": [],
        "_stub": true,
        "_note": "Not yet emitted by V5; render skips empty body. Wire real rows when ready."
      },
      {
        "id": "weeklyTargetByMarketJobType",
        "title": "Weekly Target by Market & Job Type",
        "headers": [
          "Market",
          "Total / Wk",
          "Retail-No Fin",
          "Insurance",
          "Retail-Fin",
          "Deals / Wk"
        ],
        "rows": [],
        "_stub": true,
        "_note": "Not yet emitted by V5; render skips empty body. Wire real rows when ready."
      }
    ],
    "charts": [
      {
        "id": "salesChart",
        "labels": [
          "2026-01-05",
          "2026-01-12",
          "2026-01-19",
          "2026-01-26",
          "2026-02-02",
          "2026-02-09",
          "2026-02-16",
          "2026-02-23",
          "2026-03-02",
          "2026-03-09",
          "2026-03-16",
          "2026-03-23",
          "2026-03-30",
          "2026-04-06",
          "2026-04-13",
          "2026-04-20",
          "2026-04-27",
          "2026-05-04",
          "2026-05-11",
          "2026-05-18",
          "2026-05-25",
          "2026-06-01",
          "2026-06-08",
          "2026-06-15",
          "2026-06-22",
          "2026-06-29",
          "2026-07-06",
          "2026-07-13",
          "2026-07-20",
          "2026-07-27",
          "2026-08-03",
          "2026-08-10",
          "2026-08-17",
          "2026-08-24",
          "2026-08-31",
          "2026-09-07",
          "2026-09-14",
          "2026-09-21",
          "2026-09-28",
          "2026-10-05",
          "2026-10-12",
          "2026-10-19",
          "2026-10-26",
          "2026-11-02",
          "2026-11-09",
          "2026-11-16",
          "2026-11-23",
          "2026-11-30",
          "2026-12-07",
          "2026-12-14",
          "2026-12-21",
          "2026-12-28"
        ],
        "datasets": [
          {
            "label": "Weekly Sales",
            "data": [
              705682.14,
              716982.56,
              1008803.46,
              595579.4,
              644915.24,
              790460.13,
              798618.29,
              1859215.02,
              1140284.5,
              1210146.75,
              1589852.56,
              2360846.42,
              2209259.5,
              2709223.35,
              3056922.73,
              3334263.04,
              2530755.7,
              2597274.24,
              2644989.19,
              2584908.65,
              2817386.78,
              3246224.14,
              2633254.36,
              1840276.51,
              2591050.5,
              2026821.08,
              2242046.93,
              2382232.65,
              2748894.66,
              2870631.8,
              2023323.96,
              2784658.62,
              2733100.57,
              2560842.35,
              2712342.75,
              2651578.08,
              2603274.12,
              2595405.12,
              3404569.95,
              2475707,
              2500953.93,
              2571229.15,
              2139661.48,
              2361540.74,
              1457724.63,
              1939882.99,
              1555874.8356,
              1296183.6986,
              1103415.5104,
              910647.3221,
              717879.1339,
              525110.9457
            ]
          }
        ]
      },
      {
        "id": "monthlyChart",
        "labels": [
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
            "label": "Budget Net Revenue",
            "data": [
              8201725.06,
              14117621.6688,
              14800571.2162,
              11641331.0926,
              12738223.8858,
              13673037.2551,
              13483638.9808,
              12392297.9669,
              7988852.274
            ]
          },
          {
            "label": "Forecast Net Revenue",
            "data": [
              7282778.6564,
              9758084.3392,
              11600631.4512,
              9187749.3525,
              12678899.1355,
              10996537.973,
              3163455.5503,
              12292425.9468,
              8327907.9237
            ]
          }
        ]
      },
      {
        "id": "budgetSalesChart",
        "labels": [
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
            "label": "Required Sales",
            "data": [
              10113960.9,
              11714245.78,
              11845208.49,
              11754306.81,
              10162305.12,
              12444816.71,
              12825882.54,
              12265929.6548,
              8724719.1278
            ]
          }
        ]
      },
      {
        "id": "execChart",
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
            "label": "Budget",
            "data": [
              3233665.53,
              2775688,
              6149893,
              10011011.6094,
              14218608.2854,
              14192412.9738,
              13850808.7049,
              10795550.5826,
              14242102.8235,
              13564662.2337,
              12787288.6277,
              10068312.8393
            ]
          },
          {
            "label": "Model Revenue",
            "data": [
              3080445.7224,
              3093557.5925,
              4455339.0738,
              7487013.4064,
              9859070.9559,
              10992473.2089,
              11397226.9649,
              10736225.8323,
              11565603.5414,
              12267769.6403,
              12292425.9468,
              10407368.489
            ]
          },
          {
            "label": "From Known Sales",
            "data": [
              3080445.7224,
              3093557.5925,
              4455339.0738,
              7487013.4064,
              9859070.9559,
              10992473.2089,
              11397226.9649,
              10736225.8323,
              11565603.5414,
              12267769.6403,
              5886947.3364,
              2401202.381
            ]
          }
        ]
      },
      {
        "id": "branchChart",
        "labels": [
          "Columbus",
          "Detroit Metro",
          "Cleveland",
          "Nashville",
          "DC Metro",
          "Richmond",
          "Cincinnati",
          "Dayton",
          "Knoxville",
          "Raleigh"
        ],
        "datasets": [
          {
            "label": "Mix %",
            "data": [
              39.6349,
              13.4578,
              10.9677,
              6.8199,
              6.3806,
              5.2601,
              4.9619,
              4.237,
              2.8905,
              2.7566
            ]
          }
        ]
      },
      {
        "id": "convChart",
        "labels": [
          "M+0",
          "M+1",
          "M+2",
          "M+3",
          "M+4",
          "M+5"
        ],
        "datasets": [
          {
            "label": "Insurance",
            "data": [
              40.2084,
              31.0477,
              16.2918,
              6.9117,
              2.7427,
              1.4262
            ]
          },
          {
            "label": "Retail-Financing",
            "data": [
              60.989,
              27.1062,
              8.2418,
              1.0989,
              1.0989,
              0.3663
            ]
          },
          {
            "label": "Retail-No Financing",
            "data": [
              60.7912,
              25.7386,
              7.5113,
              2.9044,
              1.4021,
              0.9014
            ]
          }
        ]
      },
      {
        "id": "cycleChart",
        "labels": [
          "Insurance",
          "Retail-Financing",
          "Retail-No Financing"
        ],
        "datasets": [
          {
            "label": "Created -> In Progress",
            "data": [
              13,
              13,
              13
            ]
          },
          {
            "label": "In Progress -> Complete",
            "data": [
              4,
              5,
              5
            ]
          }
        ]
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
      3233665.53,
      2775688,
      6149893,
      10011011.6094,
      14218608.2854,
      14192412.9738,
      13850808.7049,
      10795550.5826,
      14242102.8235,
      13564662.2337,
      12787288.6277,
      10068312.8393
    ],
    "budgetSolveInv": [
      3312733.06,
      2855781.11,
      6228299.34,
      8405959.81,
      8564976.12,
      11088423.31,
      10676120.9,
      9151616.35,
      9929275.62,
      12273266.67,
      12787288.6277,
      10068312.8393
    ],
    "revModel": [
      3312733.0599999987,
      2855781.11,
      6228299.340000002,
      8405959.810000002,
      8564976.120000001,
      11088423.309999999,
      10676120.900000002,
      9151616.350000001,
      9929275.619999997,
      12273266.67,
      12292425.9468,
      10407368.489
    ],
    "revFromKnown": [
      3312733.0599999987,
      2855781.11,
      6228299.340000002,
      8405959.810000002,
      8564976.120000001,
      11088423.309999999,
      10676120.900000002,
      9151616.350000001,
      9929275.619999997,
      12273266.67,
      5886947.3364,
      2401202.381
    ],
    "requiredSales": [
      3257140.76,
      3101368.34,
      5679200.03,
      10113960.9,
      11714245.78,
      11845208.49,
      11754306.81,
      10162305.12,
      12444816.71,
      12825882.54,
      12265929.6548,
      8724719.1278
    ],
    "backlogData": [
      {
        "month": "Jan 2026",
        "total_backlog": 19312289.38,
        "wip_est": 9054418.29,
        "not_started": 10257871.09,
        "budget_rev": 3312733.06,
        "pipeline_backlog": 19312289.38,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 3080445.7224,
        "revenue_gap": 232287.3376,
        "adjusted_required_sales": 3257140.76,
        "backlog_surplus": 16055148.62
      },
      {
        "month": "Feb 2026",
        "total_backlog": 19312289.38,
        "wip_est": 9054418.29,
        "not_started": 10257871.09,
        "budget_rev": 2855781.11,
        "pipeline_backlog": 19312289.38,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 3093557.5925,
        "revenue_gap": 0,
        "adjusted_required_sales": 3101368.34,
        "backlog_surplus": 16210921.04
      },
      {
        "month": "Mar 2026",
        "total_backlog": 19312289.38,
        "wip_est": 9054418.29,
        "not_started": 10257871.09,
        "budget_rev": 6228299.34,
        "pipeline_backlog": 19312289.38,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 4455339.0738,
        "revenue_gap": 1772960.2662,
        "adjusted_required_sales": 5679200.03,
        "backlog_surplus": 13633089.35
      },
      {
        "month": "Apr 2026",
        "total_backlog": 19312289.38,
        "wip_est": 9054418.29,
        "not_started": 10257871.09,
        "budget_rev": 8405959.81,
        "pipeline_backlog": 19312289.38,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 7487013.4064,
        "revenue_gap": 918946.4036,
        "adjusted_required_sales": 10113960.9,
        "backlog_surplus": 9198328.48
      },
      {
        "month": "May 2026",
        "total_backlog": 19312289.38,
        "wip_est": 11587373.628,
        "not_started": 7724915.752,
        "budget_rev": 8564976.12,
        "pipeline_backlog": 19312289.38,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 9859070.9559,
        "revenue_gap": 0,
        "adjusted_required_sales": 11714245.78,
        "backlog_surplus": 7598043.6
      },
      {
        "month": "Jun 2026",
        "total_backlog": 19312289.38,
        "wip_est": 11587373.628,
        "not_started": 7724915.752,
        "budget_rev": 11088423.31,
        "pipeline_backlog": 19312289.38,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10992473.2089,
        "revenue_gap": 95950.1011,
        "adjusted_required_sales": 11845208.49,
        "backlog_surplus": 7467080.89
      },
      {
        "month": "Jul 2026",
        "total_backlog": 19312289.38,
        "wip_est": 11587373.628,
        "not_started": 7724915.752,
        "budget_rev": 10676120.9,
        "pipeline_backlog": 19312289.38,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11397226.9649,
        "revenue_gap": 0,
        "adjusted_required_sales": 11754306.81,
        "backlog_surplus": 7557982.57
      },
      {
        "month": "Aug 2026",
        "total_backlog": 19312289.38,
        "wip_est": 11587373.628,
        "not_started": 7724915.752,
        "budget_rev": 9151616.35,
        "pipeline_backlog": 19312289.38,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10736225.8323,
        "revenue_gap": 0,
        "adjusted_required_sales": 10162305.12,
        "backlog_surplus": 9149984.26
      },
      {
        "month": "Sep 2026",
        "total_backlog": 19312289.38,
        "wip_est": 11587373.628,
        "not_started": 7724915.752,
        "budget_rev": 9929275.62,
        "pipeline_backlog": 19312289.38,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11565603.5414,
        "revenue_gap": 0,
        "adjusted_required_sales": 12444816.71,
        "backlog_surplus": 6867472.67
      },
      {
        "month": "Oct 2026",
        "total_backlog": 19312289.38,
        "wip_est": 11587373.628,
        "not_started": 7724915.752,
        "budget_rev": 12273266.67,
        "pipeline_backlog": 19312289.38,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 12267769.6403,
        "revenue_gap": 5497.0297,
        "adjusted_required_sales": 12825882.54,
        "backlog_surplus": 6486406.84
      },
      {
        "month": "Nov 2026",
        "total_backlog": 19312289.38,
        "wip_est": 11587373.628,
        "not_started": 7724915.752,
        "budget_rev": 12787288.6277,
        "pipeline_backlog": 19312289.38,
        "new_sales_backlog": 0,
        "pipe_invoicing": 5808441.05,
        "future_invoicing": 0,
        "rev_from_backlog": 5886947.3364,
        "revenue_gap": 6900341.2912,
        "adjusted_required_sales": 12265929.6548,
        "backlog_surplus": 7046359.7252
      },
      {
        "month": "Dec 2026",
        "total_backlog": 19364299.3744,
        "wip_est": 11618579.6246,
        "not_started": 7745719.7498,
        "budget_rev": 10068312.8393,
        "pipeline_backlog": 13503848.33,
        "new_sales_backlog": 5860451.0444,
        "pipe_invoicing": 13258368.81,
        "future_invoicing": 3159523.98,
        "rev_from_backlog": 2401202.381,
        "revenue_gap": 7667110.4582,
        "adjusted_required_sales": 8724719.1278,
        "backlog_surplus": 10639580.2466
      }
    ],
    "methodologyLock": {
      "version": "V5",
      "lockedOn": "2026-04-19",
      "items": [
        "WIP constants (PCT_NEW=0.75, PCT_PRIOR=0.90, MARGIN=0.40)",
        "Cycle hierarchy (JT+TC, JT+Branch, JT, TC, Overall)",
        "Same-month conversion rates per job type",
        "Material mark-up assumptions (35% material, 22% labor of new IP)"
      ]
    },
    "_source": "calculator/revenue-forecast.js V5-baseline-2026-05-04-shell-1.1",
    "netsuiteInvoiced": {
      "source": "ResInvoicedYTDResults-2026-11-30.csv",
      "format": "per-invoice",
      "aggregatedOnly": false,
      "totalInvoiced": 91227198.11000004,
      "invoiceCount": 5103,
      "monthly": [
        3312733.0599999987,
        2855781.11,
        6228299.340000002,
        8405959.810000002,
        8564976.120000001,
        11088423.309999999,
        10676120.900000002,
        9151616.350000001,
        9929275.619999997,
        12273266.67,
        8740745.819999997,
        0
      ],
      "byBranch": {
        "Greenville": {
          "invoiced": 2075174.9499999997,
          "count": 170
        },
        "Richmond": {
          "invoiced": 4760818.910000002,
          "count": 265
        },
        "DC Metro": {
          "invoiced": 6637808.47,
          "count": 374
        },
        "Cleveland": {
          "invoiced": 7644976.110000001,
          "count": 481
        },
        "Nashville": {
          "invoiced": 6832818.880000003,
          "count": 321
        },
        "Columbus": {
          "invoiced": 35444026.99000002,
          "count": 1866
        },
        "Dayton": {
          "invoiced": 4233857.17,
          "count": 256
        },
        "Cincinnati": {
          "invoiced": 4588844.870000001,
          "count": 266
        },
        "Detroit": {
          "invoiced": 12282501.129999999,
          "count": 656
        },
        "Raleigh": {
          "invoiced": 3096064.8999999994,
          "count": 223
        },
        "Knoxville": {
          "invoiced": 2977558.719999999,
          "count": 185
        },
        "Charlotte": {
          "invoiced": 33694.41,
          "count": 1
        },
        "Grand Rapids": {
          "invoiced": 619052.6000000001,
          "count": 39
        }
      },
      "monthsWithData": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10
      ],
      "latestInvoiceDate": "2026-11-25",
      "actualMonths": [
        {
          "monthIdx": 0,
          "short": "Jan 2026",
          "long": "January 2026",
          "invoiced": 3312733.0599999987,
          "source": "NetSuite (locked)",
          "locked": true
        },
        {
          "monthIdx": 1,
          "short": "Feb 2026",
          "long": "February 2026",
          "invoiced": 2855781.11,
          "source": "NetSuite (locked)",
          "locked": true
        },
        {
          "monthIdx": 2,
          "short": "Mar 2026",
          "long": "March 2026",
          "invoiced": 6228299.340000002,
          "source": "NetSuite (locked)",
          "locked": true
        },
        {
          "monthIdx": 3,
          "short": "Apr 2026",
          "long": "April 2026",
          "invoiced": 8405959.810000002,
          "source": "NetSuite (locked)",
          "locked": true
        },
        {
          "monthIdx": 4,
          "short": "May 2026",
          "long": "May 2026",
          "invoiced": 8564976.120000001,
          "source": "NetSuite (locked)",
          "locked": true
        },
        {
          "monthIdx": 5,
          "short": "Jun 2026",
          "long": "June 2026",
          "invoiced": 11088423.309999999,
          "source": "NetSuite (locked)",
          "locked": true
        },
        {
          "monthIdx": 6,
          "short": "Jul 2026",
          "long": "July 2026",
          "invoiced": 10676120.900000002,
          "source": "NetSuite (locked)",
          "locked": true
        },
        {
          "monthIdx": 7,
          "short": "Aug 2026",
          "long": "August 2026",
          "invoiced": 9151616.350000001,
          "source": "NetSuite (locked)",
          "locked": true
        },
        {
          "monthIdx": 8,
          "short": "Sep 2026",
          "long": "September 2026",
          "invoiced": 9929275.619999997,
          "source": "NetSuite (locked)",
          "locked": true
        },
        {
          "monthIdx": 9,
          "short": "Oct 2026",
          "long": "October 2026",
          "invoiced": 12273266.67,
          "source": "NetSuite (locked)",
          "locked": true
        }
      ]
    }
  },
  "BACKLOG": {
    "_source": "calculator/backlog.js v1.0-rules-encoded",
    "title": "Job Backlog & Production",
    "subtitle": "Live job-level backlog",
    "headerMeta": {
      "totalJobs": 609,
      "totalWOs": 874,
      "portfolioValue": 15539530.77,
      "avgDaysInStatus": 24,
      "lastBuild": "2026-11-30T14:16:38.315Z"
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
        "value": "609",
        "sub": "874 work orders",
        "tone": "info"
      },
      {
        "label": "In Progress",
        "value": "219",
        "sub": "36.0% of book",
        "tone": "info"
      },
      {
        "label": "Not Started",
        "value": "390",
        "sub": "64.0% of book",
        "tone": "info"
      },
      {
        "label": "Partially Complete",
        "value": "38",
        "sub": "17.4% of In Progress",
        "tone": "crit"
      },
      {
        "label": "Avg Days in Status",
        "value": "24",
        "sub": "Job-level average",
        "tone": "warn"
      },
      {
        "label": "Total Portfolio Value",
        "value": "$15.54M",
        "sub": "Sum of signed contracts in book",
        "tone": "good"
      }
    ],
    "kpisRiskOpportunity": [
      {
        "label": "Revenue at Risk",
        "value": "$5.00M",
        "sub": "Jobs with WOs >30 days in status",
        "tone": "crit"
      },
      {
        "label": "Immediate Throughput Opportunity",
        "value": "$1.15M",
        "sub": "Partial-job value waiting on trailing trades",
        "tone": "good"
      }
    ],
    "kpisPartial": [
      {
        "label": "Partial Jobs",
        "value": "38",
        "sub": "17.4% of In Progress",
        "tone": "warn"
      },
      {
        "label": "Trapped Value",
        "value": "$1.15M",
        "sub": "Recoverable contract value",
        "tone": "good"
      },
      {
        "label": "Open WOs on Partials",
        "value": "49",
        "sub": "Across 38 jobs",
        "tone": "info"
      },
      {
        "label": "RTS Ready Today",
        "value": "20",
        "sub": "No blocker, dispatch now",
        "tone": "good"
      },
      {
        "label": "Top Trailing Trade",
        "value": "Gutters",
        "sub": "28 open WOs / 28 jobs",
        "tone": "warn"
      }
    ],
    "kpisHolds": [
      {
        "label": "Total Holds",
        "value": "272",
        "sub": "WOs in On Hold status",
        "tone": "crit"
      },
      {
        "label": "Pending Permit",
        "value": "103",
        "sub": "37.9% of all holds",
        "tone": "warn"
      },
      {
        "label": "Pending Sales",
        "value": "27",
        "sub": "Awaiting sales disposition",
        "tone": "warn"
      },
      {
        "label": "Avg Hold Age",
        "value": "32d",
        "sub": "Mean days in hold across all sub-statuses",
        "tone": "info"
      }
    ],
    "kpisSales": [
      {
        "label": "Active Reps",
        "value": "104",
        "sub": "Reps with at least one open WO",
        "tone": "info"
      },
      {
        "label": "Stuck Value >30d",
        "value": "$5.00M",
        "sub": "Sum of stale value across all reps",
        "tone": "crit"
      },
      {
        "label": "Reps with Stuck Work",
        "value": "69",
        "sub": "Reps carrying any >30d WO",
        "tone": "warn"
      },
      {
        "label": "Top Stuck Rep",
        "value": "$438K",
        "sub": "Highest single-rep stuck value",
        "tone": "warn"
      }
    ],
    "kpisBacklog": [
      {
        "label": "Not Started Jobs",
        "value": "390",
        "sub": "64.0% of book",
        "tone": "info"
      },
      {
        "label": "Not Started Value",
        "value": "$8.74M",
        "sub": "Signed and waiting",
        "tone": "good"
      },
      {
        "label": "Oldest Not Started",
        "value": "167d",
        "sub": "Days in status, oldest job",
        "tone": "crit"
      },
      {
        "label": "Top Branch Concentration",
        "value": "Columbus",
        "sub": "140 jobs (35.9% of backlog)",
        "tone": "warn"
      }
    ],
    "charts": [
      {
        "id": "ch-wo-status",
        "labels": [
          "Ready to Schedule",
          "On Hold",
          "Scheduled",
          "Completed",
          "Requires Additional Service",
          "In Progress"
        ],
        "datasets": [
          {
            "label": "Work Orders",
            "data": [
              283,
              272,
              218,
              48,
              32,
              21
            ]
          }
        ]
      },
      {
        "id": "ch-branch",
        "labels": [
          "Columbus",
          "Cleveland",
          "Detroit Metro",
          "Cincinnati",
          "DC Metro",
          "Nashville",
          "Richmond",
          "Dayton",
          "Raleigh",
          "Knoxville",
          "Greenville",
          "Grand Rapids"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              12,
              25,
              2,
              1,
              1,
              2,
              1,
              4,
              0,
              0,
              0,
              0
            ]
          },
          {
            "label": "Open",
            "data": [
              27,
              4,
              4,
              5,
              2,
              3,
              3,
              2,
              1,
              1,
              0,
              1
            ]
          },
          {
            "label": "On Hold",
            "data": [
              121,
              73,
              21,
              16,
              19,
              6,
              8,
              4,
              2,
              1,
              1,
              0
            ]
          },
          {
            "label": "RTS",
            "data": [
              66,
              103,
              46,
              18,
              4,
              8,
              10,
              10,
              7,
              6,
              3,
              2
            ]
          },
          {
            "label": "Scheduled",
            "data": [
              105,
              26,
              27,
              14,
              11,
              11,
              7,
              4,
              6,
              7,
              0,
              0
            ]
          }
        ]
      },
      {
        "id": "ch-wo-aging",
        "labels": [
          "Completed",
          "On Hold",
          "Requires Additional Service",
          "Ready to Schedule",
          "Scheduled",
          "In Progress"
        ],
        "datasets": [
          {
            "label": "Avg Days",
            "data": [
              80,
              32,
              27,
              20,
              13,
              6
            ]
          },
          {
            "label": "Max Days",
            "data": [
              266,
              362,
              103,
              119,
              81,
              35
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
          "Rack Mounted Solar",
          "Windows",
          "Skylights",
          "Metal",
          "Flat Roof",
          "Carpentry",
          "GAF Solar",
          "Other",
          "Stucco",
          "Masonry",
          "Painting"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              43,
              2,
              3,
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
            ]
          },
          {
            "label": "Open",
            "data": [
              320,
              293,
              124,
              30,
              17,
              13,
              9,
              6,
              4,
              4,
              2,
              2,
              1,
              1
            ]
          }
        ]
      },
      {
        "id": "ch-incomplete-status",
        "labels": [
          "On Hold",
          "Ready to Schedule",
          "Scheduled",
          "Requires Additional Service"
        ],
        "datasets": [
          {
            "label": "WOs",
            "data": [
              21,
              20,
              6,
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
              9,
              5,
              7,
              6,
              10,
              12
            ]
          }
        ]
      },
      {
        "id": "ch-backlog",
        "labels": [
          "Columbus",
          "Cleveland",
          "Detroit Metro",
          "Cincinnati",
          "DC Metro",
          "Nashville",
          "Knoxville",
          "Dayton",
          "Raleigh",
          "Richmond",
          "Greenville"
        ],
        "datasets": [
          {
            "label": "Jobs",
            "data": [
              140,
              86,
              60,
              25,
              20,
              15,
              12,
              10,
              10,
              10,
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
            "Columbus",
            331,
            12,
            121,
            66,
            105,
            12,
            15,
            37,
            232,
            6234131.45
          ],
          [
            "Cleveland",
            231,
            25,
            73,
            103,
            26,
            1,
            3,
            25,
            142,
            3366359.5
          ],
          [
            "Detroit Metro",
            100,
            2,
            21,
            46,
            27,
            3,
            1,
            13,
            75,
            1876563.66
          ],
          [
            "Cincinnati",
            54,
            1,
            16,
            18,
            14,
            1,
            4,
            8,
            44,
            906875.23
          ],
          [
            "DC Metro",
            37,
            1,
            19,
            4,
            11,
            0,
            2,
            12,
            29,
            638715.47
          ],
          [
            "Nashville",
            30,
            2,
            6,
            8,
            11,
            1,
            2,
            1,
            21,
            1060413.85
          ],
          [
            "Richmond",
            29,
            1,
            8,
            10,
            7,
            0,
            3,
            1,
            18,
            608564.84
          ],
          [
            "Dayton",
            24,
            4,
            4,
            10,
            4,
            1,
            1,
            3,
            18,
            341012.63
          ],
          [
            "Raleigh",
            16,
            0,
            2,
            7,
            6,
            1,
            0,
            0,
            13,
            228973.78
          ],
          [
            "Knoxville",
            15,
            0,
            1,
            6,
            7,
            1,
            0,
            2,
            13,
            219684.88
          ],
          [
            "Greenville",
            4,
            0,
            1,
            3,
            0,
            0,
            0,
            1,
            2,
            23559.38
          ],
          [
            "Grand Rapids",
            3,
            0,
            0,
            2,
            0,
            0,
            1,
            0,
            2,
            34676.1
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
            "Pending Material",
            101,
            36,
            134
          ],
          [
            "Pending Permit",
            101,
            22,
            362
          ],
          [
            "Pending Sales",
            27,
            45,
            138
          ],
          [
            "Spring Hold",
            22,
            22,
            167
          ],
          [
            "Homeowner Request",
            17,
            62,
            186
          ],
          [
            "Pending HOA",
            4,
            16,
            35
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
            "Gutters",
            28,
            28,
            737450.26
          ],
          [
            "Siding",
            13,
            13,
            430565.03
          ],
          [
            "Windows",
            2,
            2,
            21571.16
          ],
          [
            "Metal",
            2,
            2,
            148482.44
          ],
          [
            "Roofing",
            2,
            2,
            47251.77
          ],
          [
            "Other",
            1,
            1,
            85489
          ],
          [
            "Rack Mounted Solar",
            1,
            1,
            64593.25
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
            "Ready to Schedule",
            126
          ],
          [
            "Scheduled",
            87
          ],
          [
            "On Hold",
            78
          ],
          [
            "Requires Additional Service",
            2
          ],
          [
            "Completed",
            2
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
            363,
            43,
            320,
            360,
            9908758.34
          ],
          [
            "Gutters",
            295,
            2,
            293,
            295,
            7267325.72
          ],
          [
            "Siding",
            127,
            3,
            124,
            127,
            2850041.78
          ],
          [
            "Rack Mounted Solar",
            30,
            0,
            30,
            25,
            903625.75
          ],
          [
            "Windows",
            17,
            0,
            17,
            17,
            180265.78
          ],
          [
            "Skylights",
            13,
            0,
            13,
            13,
            288766.06
          ],
          [
            "Metal",
            9,
            0,
            9,
            9,
            444652.09
          ],
          [
            "Flat Roof",
            6,
            0,
            6,
            6,
            154631.68
          ],
          [
            "Carpentry",
            4,
            0,
            4,
            4,
            214014.29
          ],
          [
            "GAF Solar",
            4,
            0,
            4,
            3,
            298150.92
          ],
          [
            "Other",
            2,
            0,
            2,
            2,
            88527
          ],
          [
            "Stucco",
            2,
            0,
            2,
            2,
            29810.32
          ],
          [
            "Masonry",
            1,
            0,
            1,
            1,
            42567.36
          ],
          [
            "Painting",
            1,
            0,
            1,
            1,
            99000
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
            9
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
            "Gabe Baker",
            2,
            2,
            438186.2,
            1,
            1
          ],
          [
            "Rob Blackmore-INACTIVE",
            34,
            15,
            332328.19,
            29,
            2
          ],
          [
            "Mark Younce",
            10,
            8,
            274373.24,
            6,
            3
          ],
          [
            "Tyler Sponseller",
            37,
            25,
            220778.95,
            11,
            1
          ],
          [
            "Frank Drummond",
            24,
            18,
            216085.16,
            11,
            1
          ],
          [
            "Gary Benedict Jr",
            6,
            6,
            204874.42,
            2,
            1
          ],
          [
            "Bill Applegate",
            24,
            19,
            198488.84,
            6,
            1
          ],
          [
            "Derrick Sieber",
            11,
            8,
            188822,
            4,
            1
          ],
          [
            "Brian Ogrin",
            15,
            10,
            162117.64,
            5,
            1
          ],
          [
            "Frank Butts",
            26,
            16,
            147345.36,
            7,
            1
          ],
          [
            "Derik Heinz",
            24,
            14,
            131738.33,
            6,
            1
          ],
          [
            "Robert Beck",
            15,
            11,
            109665.72,
            4,
            1
          ],
          [
            "Sam Scorziell",
            9,
            5,
            106894.8,
            6,
            1
          ],
          [
            "Jake Caldwell",
            11,
            8,
            106416.32,
            6,
            1
          ],
          [
            "Caleb Severance",
            14,
            8,
            97845.83,
            7,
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
            140,
            3304407.69,
            157
          ],
          [
            "Cleveland",
            86,
            1872833.38,
            130
          ],
          [
            "Detroit Metro",
            60,
            1466988.34,
            41
          ],
          [
            "Cincinnati",
            25,
            514744,
            61
          ],
          [
            "DC Metro",
            20,
            349156.72,
            167
          ],
          [
            "Nashville",
            15,
            394617.97,
            80
          ],
          [
            "Knoxville",
            12,
            209230.35,
            32
          ],
          [
            "Dayton",
            10,
            137963.21,
            62
          ],
          [
            "Raleigh",
            10,
            179646.19,
            26
          ],
          [
            "Richmond",
            10,
            290313.02,
            49
          ],
          [
            "Greenville",
            2,
            23559.38,
            21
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
            "Job-115035",
            "Erik Steensen",
            "DC Metro",
            "GAF Solar",
            "Spring Hold",
            "Derrick Sieber",
            167,
            59822
          ],
          [
            "Job-112457",
            "Michelle  Pullens",
            "Columbus",
            "Siding",
            "Homeowner Request",
            "Mark Daggett",
            157,
            27000
          ],
          [
            "Job-117302",
            "Marcia Williams",
            "Cleveland",
            "Siding",
            "Pending Material",
            "Jake Ross",
            130,
            19654.5
          ],
          [
            "Job-118348",
            "Angie & MIke Fleshman",
            "Columbus",
            "Siding",
            "Pending Sales",
            "Frank Drummond",
            112,
            2608
          ],
          [
            "Job-118731",
            "Kaitlyn Valis",
            "DC Metro",
            "Roofing",
            "Homeowner Request",
            "David Poole",
            103,
            9833
          ],
          [
            "Job-116547",
            "Brandi J Jacobs",
            "Nashville",
            "Roofing",
            "Homeowner Request",
            "Jeff Camp",
            80,
            21659.5
          ],
          [
            "Job-121089",
            "Lisa Churella’miller",
            "Columbus",
            "Siding",
            "Pending Sales",
            "Yosef Kumnegere",
            73,
            21664.28
          ],
          [
            "Job-121175",
            "Jon Fromm",
            "Columbus",
            "Roofing",
            "Pending Material",
            "Bill Applegate",
            70,
            4000
          ],
          [
            "Job-121195",
            "Miguel Torres",
            "Cleveland",
            "Siding",
            "Pending Material",
            "Tyler Sponseller",
            70,
            22336.47
          ],
          [
            "Job-121001",
            "Maureen Campion",
            "Columbus",
            "Roofing",
            "Homeowner Request",
            "Frank Drummond",
            69,
            20336.04
          ],
          [
            "Job-121437",
            "Janean Chambers",
            "DC Metro",
            "Gutters",
            "Homeowner Request",
            "David Poole",
            67,
            23150
          ],
          [
            "Job-121637",
            "Tyrone Knolton",
            "Dayton",
            "Roofing",
            "Pending Permit",
            "Alec Arehart",
            62,
            24816
          ],
          [
            "Job-121746",
            "Brian Bolan",
            "Cincinnati",
            "Rack Mounted Solar",
            "Pending Material",
            "Mark Younce",
            61,
            49896
          ],
          [
            "Job-122031",
            "Mark Anderson",
            "DC Metro",
            "Roofing",
            "Pending Permit",
            "Michael Lyons-INACTIVE",
            55,
            5800
          ],
          [
            "Job-122059",
            "Mary Beth Tighe",
            "Columbus",
            "Windows",
            "Pending Material",
            "Jean Poirier",
            55,
            6780
          ]
        ]
      }
    ],
    "computedExtras": {
      "permitsByBranch": [
        {
          "branch": "Columbus",
          "permits": 37
        },
        {
          "branch": "Cleveland",
          "permits": 25
        },
        {
          "branch": "Detroit Metro",
          "permits": 13
        },
        {
          "branch": "DC Metro",
          "permits": 12
        },
        {
          "branch": "Cincinnati",
          "permits": 8
        },
        {
          "branch": "Dayton",
          "permits": 3
        },
        {
          "branch": "Knoxville",
          "permits": 2
        },
        {
          "branch": "Nashville",
          "permits": 1
        },
        {
          "branch": "Richmond",
          "permits": 1
        },
        {
          "branch": "Greenville",
          "permits": 1
        }
      ]
    },
    "actionPlan": {
      "strategicGoal": "Convert $1.15M of trapped partial-job revenue into billable revenue, reduce $5.00M of at-risk contract value, and clear the not-started backlog without adding headcount.",
      "immediate": [
        "Dispatch the 20 RTS WOs sitting on partial jobs. No blocker, no hold, just dispatch.",
        "Re-dispatch the 32 RAS WOs (oldest at 103 days). These are pure re-work fastballs.",
        "Gutters sweep: 28 open WOs across 28 partial jobs blocking $737K. Highest single-trade leverage in the book.",
        "Columbus permit sweep: 37 pending-permit WOs concentrated at one branch. AHJ-relations problem, not a company-wide one.",
        "Close out the 7 zombie jobs (all WOs Completed, parent still In Progress). Pure paperwork."
      ],
      "structural": [
        "Stand up a partial-job dispatch SLA: any job that crosses 14 days with at least one Completed WO and at least one open WO triggers a daily stand-up review.",
        "Add a Permit Aging escalation path: any pending-permit WO over 14 days routes to the branch GM with a daily AHJ touchpoint requirement.",
        "Trade-specific dispatch surge for the dominant trailing trade (currently Gutters): evaluate whether sub-fleet expansion or schedule re-balance moves the number faster than headcount.",
        "Pending Sales disposition cadence: weekly meeting with the top stuck reps to triage. Most are dispositions, not deals to lose.",
        "Not-Started intake review: 390 jobs ($8.74M) sit waiting. Audit the dispatch trigger so jobs do not languish post-signature."
      ],
      "cadence": [
        "Weekly Monday Action Plan refresh: re-baseline the Immediate list every 7 days.",
        "Daily branch standup includes the Permit Aging report and any RAS WO over 30 days.",
        "Bi-weekly partial-job review: walk the trailing-trades table with the production scheduler.",
        "Monthly Salesperson View read: surface the top stuck reps to sales leadership for joint disposition.",
        "Quarterly Trade Analysis read: validate that Roofing-to-Gutters cadence still matches install volume."
      ],
      "bottomLine": "The book is healthy in volume terms. The drag is in the middle of the funnel: partial jobs trap $1.15M, holds are concentrated in permits, and the not-started cohort needs an intake audit. The fix list is operational, not strategic. The top three workstreams (RTS dispatch, RAS re-dispatch, permit sweep) move the number without adding headcount."
    }
  }
};
