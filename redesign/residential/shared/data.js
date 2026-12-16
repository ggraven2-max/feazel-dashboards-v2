/* AUTO-GENERATED — do not edit. Generated 2026-12-16T14:04:31.794Z (residential) */
window.FZ = window.FZ || {};
window.FZ.data = {
  "_meta": {
    "builtAt": "2026-12-16T14:04:31.794Z",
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
        "elapsedMs": 210,
        "builtAt": "2026-12-16T14:04:31.794Z"
      },
      {
        "id": "sales-overview",
        "version": "1.0-rules-encoded",
        "elapsedMs": 840,
        "builtAt": "2026-12-16T14:04:31.794Z"
      },
      {
        "id": "revenue-forecast",
        "version": "V5-baseline-2026-05-04-shell-1.1",
        "elapsedMs": 2730,
        "builtAt": "2026-12-16T14:04:31.794Z"
      },
      {
        "id": "backlog",
        "version": "1.0-rules-encoded",
        "elapsedMs": 31,
        "builtAt": "2026-12-16T14:04:31.794Z"
      }
    ]
  },
  "INSTALLS_YTD": {
    "_source": "calculator/installs-ytd.js v1.0-rules-encoded",
    "title": "Residential Installs YTD",
    "subtitle": "Invoiced Jobs - Jan 06, 2026 - Dec 15, 2026 - De-Duplicated at Job Level - 4,918 Jobs - 14 Markets - 35 PMs",
    "generated": "2026-12-16",
    "headerMeta": {
      "trueRevenue": 96040660.37,
      "uniqueJobs": 4918,
      "markets": 14,
      "pms": 35,
      "medianComplete": 28.5,
      "avgStart": 26.8,
      "multiTradeJobs": 1774,
      "singleTradeJobs": 3144,
      "multiTradePct": 36.1,
      "lastBuild": "2026-12-16T14:04:31.794Z"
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
        "value": "$96.04M",
        "sub": "4,918 unique jobs invoiced"
      },
      {
        "label": "Avg Contract Value",
        "value": "$19,528",
        "sub": "Per job (deduped)"
      },
      {
        "label": "Median Days to Complete",
        "value": "28.5d",
        "sub": "Job-level median"
      },
      {
        "label": "Avg Days to Start",
        "value": "26.8d",
        "sub": "Sale to crew on-site"
      },
      {
        "label": "Multi-Trade Jobs",
        "value": "1,774",
        "sub": "36.1% of book"
      },
      {
        "label": "Single-Trade Jobs",
        "value": "3,144",
        "sub": "63.9% of book"
      }
    ],
    "kpisMultiTrade": [
      {
        "label": "Multi-Trade Avg Contract",
        "value": "$24,249",
        "sub": "+43.8% vs single-trade"
      },
      {
        "label": "Single-Trade Avg Contract",
        "value": "$16,865",
        "sub": "Baseline ticket"
      },
      {
        "label": "Completion Time Gap",
        "value": "+20.2d",
        "sub": "MT 42.7d vs ST 22.4d"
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
        "rev": 10122157.24,
        "jobs": 482,
        "med": 33.5,
        "start": 27.9
      },
      {
        "m": "2026-12",
        "label": "December",
        "key": "2026-12",
        "rev": 5445062.94,
        "jobs": 268,
        "med": 39,
        "start": 30.3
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
              10122157.24,
              5445062.94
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
              482,
              268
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
              33.5,
              39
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
              27.9,
              30.3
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
              1774
            ]
          },
          {
            "label": "Single-Trade",
            "data": [
              3144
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
              1119,
              130,
              116,
              103,
              31,
              27,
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
          "Grand Rapids",
          "NOVA",
          "Greensboro"
        ],
        "datasets": [
          {
            "label": "MT %",
            "data": [
              37.6,
              31.1,
              48.1,
              31.3,
              38.5,
              41.4,
              29,
              31.2,
              21.5,
              30.5,
              42.6,
              40.5,
              40,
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
          "Grand Rapids",
          "NOVA",
          "Greensboro"
        ],
        "datasets": [
          {
            "label": "MT Median",
            "data": [
              47.5,
              44.5,
              65.6,
              22.1,
              25.6,
              35.7,
              42.4,
              41,
              35.1,
              27.5,
              25.5,
              59.5,
              64.6,
              346.7
            ]
          },
          {
            "label": "ST Median",
            "data": [
              21.6,
              25.7,
              33.6,
              18.7,
              15.4,
              13.6,
              25.1,
              22.7,
              19.7,
              16.7,
              18.1,
              37.1,
              32.6,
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
          "Grand Rapids",
          "NOVA",
          "Greensboro"
        ],
        "datasets": [
          {
            "label": "Revenue",
            "data": [
              37161868.99,
              13080117.47,
              8507361.78,
              6975993.94,
              6177922.54,
              5246252.37,
              4971131.5,
              4246049.72,
              3173674.5,
              3044859.59,
              2114003.41,
              674494.8,
              633235.35,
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
          "Grand Rapids",
          "NOVA",
          "Greensboro"
        ],
        "datasets": [
          {
            "label": "Median Days",
            "data": [
              30.7,
              30.5,
              43.5,
              20.4,
              20.1,
              21.5,
              28.5,
              26.5,
              22,
              20.5,
              21.5,
              45.6,
              54,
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
          "Brady Weingartner",
          "Alejandro Alvarado",
          "Kaden Carter",
          "Malik Ford",
          "Galo Munive"
        ],
        "datasets": [
          {
            "label": "Fractional Revenue",
            "data": [
              7790808.39,
              7645218.18,
              6340724.44,
              5730845.78,
              5699911.75,
              5148115.69,
              4604913.24,
              4557366.23,
              4195299.31,
              3744507.6,
              3340535.64,
              3330994.44,
              3219892.04,
              3175432.44,
              3039749.53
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
          "Brady Weingartner",
          "Alejandro Alvarado",
          "Kaden Carter",
          "Malik Ford",
          "Galo Munive",
          "Joshua Collins",
          "Joseph Jones",
          "Brandon Harter",
          "Abraham Santiago-INACTIVE",
          "Daniel Galli",
          "Michael Blevins",
          "Adam Marrero-INACTIVE",
          "Levi Nieman - INACTIVE",
          "Chad Williams",
          "Austin Weingartner-INACTIVE",
          "(Unassigned)",
          "Michael McLaughlin",
          "Nathaniel Pardes",
          "Cody Mitchell-INACTIVE",
          "Mike Scott",
          "Justin Milliron",
          "Spencer Boyette",
          "Neil Laux",
          "Chris Atkins",
          "Richard Lenyk"
        ],
        "datasets": [
          {
            "label": "PMs",
            "data": [
              {
                "x": 32.5,
                "y": 7790808.39,
                "wos": 510,
                "name": "Mason Bryant"
              },
              {
                "x": 29.6,
                "y": 7645218.18,
                "wos": 486,
                "name": "Eric Isakov"
              },
              {
                "x": 33.5,
                "y": 6340724.44,
                "wos": 442,
                "name": "Richard Williams"
              },
              {
                "x": 33.5,
                "y": 5730845.78,
                "wos": 349,
                "name": "Landon Little"
              },
              {
                "x": 34.7,
                "y": 5699911.75,
                "wos": 629,
                "name": "Drew Bailey"
              },
              {
                "x": 34.5,
                "y": 5148115.69,
                "wos": 316,
                "name": "Brandon Skrzypek"
              },
              {
                "x": 30.7,
                "y": 4604913.24,
                "wos": 386,
                "name": "Joseph Yager"
              },
              {
                "x": 21.6,
                "y": 4557366.23,
                "wos": 325,
                "name": "Alex Dubanoski"
              },
              {
                "x": 47,
                "y": 4195299.31,
                "wos": 414,
                "name": "Shawn Oehlstrom"
              },
              {
                "x": 35.5,
                "y": 3744507.6,
                "wos": 364,
                "name": "Jason Andrews-INACTIVE"
              },
              {
                "x": 27.5,
                "y": 3340535.64,
                "wos": 191,
                "name": "Brady Weingartner"
              },
              {
                "x": 21.1,
                "y": 3330994.44,
                "wos": 239,
                "name": "Alejandro Alvarado"
              },
              {
                "x": 22.4,
                "y": 3219892.04,
                "wos": 241,
                "name": "Kaden Carter"
              },
              {
                "x": 29.5,
                "y": 3175432.44,
                "wos": 203,
                "name": "Malik Ford"
              },
              {
                "x": 21,
                "y": 3039749.53,
                "wos": 268,
                "name": "Galo Munive"
              },
              {
                "x": 46.4,
                "y": 2939235.54,
                "wos": 210,
                "name": "Joshua Collins"
              },
              {
                "x": 20.5,
                "y": 2807034.5,
                "wos": 212,
                "name": "Joseph Jones"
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
                "name": "Abraham Santiago-INACTIVE"
              },
              {
                "x": 59,
                "y": 2046419.17,
                "wos": 184,
                "name": "Daniel Galli"
              },
              {
                "x": 21.5,
                "y": 1619748.86,
                "wos": 156,
                "name": "Michael Blevins"
              },
              {
                "x": 19.5,
                "y": 1523624.65,
                "wos": 111,
                "name": "Adam Marrero-INACTIVE"
              },
              {
                "x": 35.6,
                "y": 1163946.04,
                "wos": 72,
                "name": "Levi Nieman - INACTIVE"
              },
              {
                "x": 52.1,
                "y": 1013382.86,
                "wos": 71,
                "name": "Chad Williams"
              },
              {
                "x": 28.5,
                "y": 994104.98,
                "wos": 69,
                "name": "Austin Weingartner-INACTIVE"
              },
              {
                "x": 46.4,
                "y": 820459.14,
                "wos": 88,
                "name": "(Unassigned)"
              },
              {
                "x": 98.7,
                "y": 753123.14,
                "wos": 67,
                "name": "Michael McLaughlin"
              },
              {
                "x": 21.5,
                "y": 709566.54,
                "wos": 37,
                "name": "Nathaniel Pardes"
              },
              {
                "x": 25.4,
                "y": 535023.76,
                "wos": 24,
                "name": "Cody Mitchell-INACTIVE"
              },
              {
                "x": 57.5,
                "y": 525848.72,
                "wos": 78,
                "name": "Mike Scott"
              },
              {
                "x": 62.6,
                "y": 472533.93,
                "wos": 50,
                "name": "Justin Milliron"
              },
              {
                "x": 32.2,
                "y": 456002.09,
                "wos": 27,
                "name": "Spencer Boyette"
              },
              {
                "x": 33.5,
                "y": 425038.81,
                "wos": 25,
                "name": "Neil Laux"
              },
              {
                "x": 52.5,
                "y": 354838.15,
                "wos": 55,
                "name": "Chris Atkins"
              },
              {
                "x": 19.5,
                "y": 108299.31,
                "wos": 9,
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
              67866520.69,
              17081530.14,
              5610804.93,
              1186423.82,
              993763.24,
              815599.62,
              559618.17,
              429225.18,
              406662.67,
              316635.66,
              284441.8,
              238217.2,
              86137.24,
              76654.19,
              70411.69,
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
              28.5,
              37.4,
              55.5,
              70.4,
              55.5,
              66.6,
              70.6,
              47.4,
              77.1,
              42,
              49.5,
              45.6,
              70.5,
              36.6,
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
          "Allison Webb",
          "Ethan Wolfe",
          "Amanda Wade - INACTIVE",
          "Thomas Hayes",
          "Bradley Essex - INACTIVE",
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
              1456,
              1215,
              510,
              456,
              514,
              311,
              319,
              81,
              24,
              20,
              10,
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
          "Allison Webb",
          "Ethan Wolfe",
          "Amanda Wade - INACTIVE",
          "Thomas Hayes",
          "Bradley Essex - INACTIVE",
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
              32.4,
              24.5,
              28.5,
              29.5,
              23.6,
              30.6,
              31.7,
              38.5,
              127.1,
              34,
              29.5,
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
          "Allison Webb",
          "Ethan Wolfe",
          "Amanda Wade - INACTIVE",
          "Thomas Hayes",
          "Bradley Essex - INACTIVE",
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
              39.7,
              31.7,
              41.6,
              35.1,
              29.2,
              35.4,
              37,
              46.9,
              58.3,
              30,
              30,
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
          "Allison Webb",
          "Ethan Wolfe",
          "Amanda Wade - INACTIVE",
          "Thomas Hayes",
          "Bradley Essex - INACTIVE",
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
                "x": 32.4,
                "y": 20008.31,
                "jobs": 1456,
                "name": "Brandon Vera"
              },
              {
                "x": 24.5,
                "y": 19752.38,
                "jobs": 1215,
                "name": "David Schwan"
              },
              {
                "x": 28.5,
                "y": 19660.34,
                "jobs": 510,
                "name": "Allison Webb"
              },
              {
                "x": 29.5,
                "y": 19315.51,
                "jobs": 456,
                "name": "Ethan Wolfe"
              },
              {
                "x": 23.6,
                "y": 17088.59,
                "jobs": 514,
                "name": "Amanda Wade - INACTIVE"
              },
              {
                "x": 30.6,
                "y": 20028.52,
                "jobs": 311,
                "name": "Thomas Hayes"
              },
              {
                "x": 31.7,
                "y": 18871.81,
                "jobs": 319,
                "name": "Bradley Essex - INACTIVE"
              },
              {
                "x": 38.5,
                "y": 18657.52,
                "jobs": 81,
                "name": "Bruce Lemon Jr."
              },
              {
                "x": 127.1,
                "y": 26736.51,
                "jobs": 24,
                "name": "Morgan Valois"
              },
              {
                "x": 34,
                "y": 30956.79,
                "jobs": 20,
                "name": "Brenda Dixon-INACTIVE"
              },
              {
                "x": 29.5,
                "y": 24768,
                "jobs": 10,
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
            1855,
            37161868.99,
            20033.35,
            30.7,
            27.9,
            37.6,
            47.5,
            21.6
          ],
          [
            "Detroit Metro",
            692,
            13080117.47,
            18901.9,
            30.5,
            33.5,
            31.1,
            44.5,
            25.7
          ],
          [
            "Cleveland",
            459,
            8507361.78,
            18534.56,
            43.5,
            39,
            48.1,
            65.6,
            33.6
          ],
          [
            "Nashville",
            307,
            6975993.94,
            22723.11,
            20.4,
            19.9,
            31.3,
            22.1,
            18.7
          ],
          [
            "DC Metro",
            330,
            6177922.54,
            18720.98,
            20.1,
            20.4,
            38.5,
            25.6,
            15.4
          ],
          [
            "Richmond",
            239,
            5246252.37,
            21950.85,
            21.5,
            16.7,
            41.4,
            35.7,
            13.6
          ],
          [
            "Cincinnati",
            259,
            4971131.5,
            19193.56,
            28.5,
            24.5,
            29,
            42.4,
            25.1
          ],
          [
            "Dayton",
            231,
            4246049.72,
            18381.17,
            26.5,
            21.7,
            31.2,
            41,
            22.7
          ],
          [
            "Raleigh",
            186,
            3173674.5,
            17062.77,
            22,
            20.8,
            21.5,
            35.1,
            19.7
          ],
          [
            "Knoxville",
            177,
            3044859.59,
            17202.6,
            20.5,
            15.2,
            30.5,
            27.5,
            16.7
          ],
          [
            "Greenville",
            115,
            2114003.41,
            18382.64,
            21.5,
            17,
            42.6,
            25.5,
            18.1
          ],
          [
            "Grand Rapids",
            37,
            674494.8,
            18229.59,
            45.6,
            38.6,
            40.5,
            59.5,
            37.1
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
            510,
            438,
            7790808.39,
            15276.09,
            32.5,
            24
          ],
          [
            "Eric Isakov",
            486,
            399,
            7645218.18,
            15730.9,
            29.6,
            24.9
          ],
          [
            "Richard Williams",
            442,
            396,
            6340724.44,
            14345.53,
            33.5,
            27.6
          ],
          [
            "Landon Little",
            349,
            314,
            5730845.78,
            16420.76,
            33.5,
            28
          ],
          [
            "Drew Bailey",
            629,
            561,
            5699911.75,
            9061.86,
            34.7,
            25.9
          ],
          [
            "Brandon Skrzypek",
            316,
            300,
            5148115.69,
            16291.51,
            34.5,
            31.7
          ],
          [
            "Joseph Yager",
            386,
            299,
            4604913.24,
            11929.83,
            30.7,
            23
          ],
          [
            "Alex Dubanoski",
            325,
            234,
            4557366.23,
            14022.67,
            21.6,
            17.1
          ],
          [
            "Shawn Oehlstrom",
            414,
            314,
            4195299.31,
            10133.57,
            47,
            41
          ],
          [
            "Jason Andrews-INACTIVE",
            364,
            305,
            3744507.6,
            10287.11,
            35.5,
            36
          ],
          [
            "Brady Weingartner",
            191,
            176,
            3340535.64,
            17489.72,
            27.5,
            24.4
          ],
          [
            "Alejandro Alvarado",
            239,
            178,
            3330994.44,
            13937.22,
            21.1,
            18.6
          ],
          [
            "Kaden Carter",
            241,
            191,
            3219892.04,
            13360.55,
            22.4,
            21.1
          ],
          [
            "Malik Ford",
            203,
            194,
            3175432.44,
            15642.52,
            29.5,
            30.7
          ],
          [
            "Galo Munive",
            268,
            208,
            3039749.53,
            11342.35,
            21,
            22.9
          ],
          [
            "Joshua Collins",
            210,
            207,
            2939235.54,
            13996.36,
            46.4,
            31.7
          ],
          [
            "Joseph Jones",
            212,
            168,
            2807034.5,
            13240.73,
            20.5,
            15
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
            "Abraham Santiago-INACTIVE",
            129,
            106,
            2417106.63,
            18737.26,
            19,
            19.3
          ],
          [
            "Daniel Galli",
            184,
            146,
            2046419.17,
            11121.84,
            59,
            42.9
          ],
          [
            "Michael Blevins",
            156,
            102,
            1619748.86,
            10383.01,
            21.5,
            17.1
          ],
          [
            "Adam Marrero-INACTIVE",
            111,
            91,
            1523624.65,
            13726.35,
            19.5,
            19.3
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
            "Chad Williams",
            71,
            52,
            1013382.86,
            14273,
            52.1,
            20.3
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
            "(Unassigned)",
            88,
            81,
            820459.14,
            9323.4,
            46.4,
            35.5
          ],
          [
            "Michael McLaughlin",
            67,
            67,
            753123.14,
            11240.64,
            98.7,
            65.6
          ],
          [
            "Nathaniel Pardes",
            37,
            29,
            709566.54,
            19177.47,
            21.5,
            20.4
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
            "Mike Scott",
            78,
            76,
            525848.72,
            6741.65,
            57.5,
            31.9
          ],
          [
            "Justin Milliron",
            50,
            45,
            472533.93,
            9450.68,
            62.6,
            44.6
          ],
          [
            "Spencer Boyette",
            27,
            26,
            456002.09,
            16888.97,
            32.2,
            24.4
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
            "Chris Atkins",
            55,
            50,
            354838.15,
            6451.6,
            52.5,
            44.3
          ],
          [
            "Richard Lenyk",
            9,
            9,
            108299.31,
            12033.26,
            19.5,
            17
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
            4403,
            67866520.69,
            15413.7,
            28.5
          ],
          [
            "Gutters",
            1797,
            17081530.14,
            9505.58,
            37.4
          ],
          [
            "Siding",
            580,
            5610804.93,
            9673.8,
            55.5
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
            88,
            993763.24,
            11292.76,
            55.5
          ],
          [
            "Windows",
            79,
            815599.62,
            10324.05,
            66.6
          ],
          [
            "Rack Mounted Solar",
            47,
            559618.17,
            11906.77,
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
            32,
            316635.66,
            9894.86,
            42
          ],
          [
            "Carpentry",
            17,
            284441.8,
            16731.87,
            49.5
          ],
          [
            "Electrical",
            21,
            238217.2,
            11343.68,
            45.6
          ],
          [
            "Other",
            12,
            86137.24,
            7178.1,
            70.5
          ],
          [
            "Stucco",
            8,
            76654.19,
            9581.77,
            36.6
          ],
          [
            "Skylights",
            9,
            70411.69,
            7823.52,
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
            1456,
            29132094.26,
            20008.31,
            "32.4d",
            "28d",
            39.7,
            20008.31
          ],
          [
            "David Schwan",
            1215,
            23999143.96,
            19752.38,
            "24.5d",
            "24d",
            31.7,
            19752.38
          ],
          [
            "Allison Webb",
            510,
            10026775.36,
            19660.34,
            "28.5d",
            "22.4d",
            41.6,
            19660.34
          ],
          [
            "Ethan Wolfe",
            456,
            8807870.29,
            19315.51,
            "29.5d",
            "23.3d",
            35.1,
            19315.51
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
            "Thomas Hayes",
            311,
            6228868.67,
            20028.52,
            "30.6d",
            "30.6d",
            35.4,
            20028.52
          ],
          [
            "Bradley Essex - INACTIVE",
            319,
            6020107.69,
            18871.81,
            "31.7d",
            "31.3d",
            37,
            18871.81
          ],
          [
            "Bruce Lemon Jr.",
            81,
            1511258.74,
            18657.52,
            "38.5d",
            "31.9d",
            46.9,
            18657.52
          ],
          [
            "Morgan Valois",
            24,
            641676.32,
            26736.51,
            "127.1d",
            "99d",
            58.3,
            26736.51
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
            10,
            247680.04,
            24768,
            "29.5d",
            "14.1d",
            30,
            24768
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
            89,
            38,
            318,
            13,
            39,
            8,
            0,
            0,
            1,
            0,
            0,
            0,
            1,
            3,
            510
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
            148,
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
            319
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
            75,
            166,
            349,
            309,
            99,
            160,
            21,
            0,
            7,
            0,
            30,
            0,
            15,
            225,
            1456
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
            26,
            35,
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
            81
          ],
          [
            "David Schwan",
            16,
            22,
            445,
            3,
            0,
            97,
            3,
            0,
            51,
            177,
            0,
            304,
            91,
            6,
            1215
          ],
          [
            "Ethan Wolfe",
            4,
            43,
            206,
            0,
            2,
            197,
            4,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            456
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
            8,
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
            10
          ],
          [
            "Morgan Valois",
            0,
            2,
            0,
            0,
            0,
            22,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            24
          ],
          [
            "Thomas Hayes",
            5,
            10,
            97,
            0,
            3,
            187,
            8,
            0,
            0,
            0,
            0,
            0,
            0,
            1,
            311
          ],
          [
            "Total",
            259,
            459,
            1855,
            330,
            231,
            692,
            37,
            1,
            115,
            177,
            30,
            307,
            186,
            239,
            4918
          ]
        ]
      }
    ],
    "commentary": {
      "areasOfConcern": [
        "Michael McLaughlin: 67 WOs, $753K revenue, 98.7-day median complete, top-volume PM with the slowest cycle in the network.",
        "Multi-trade penalty is severe in 2 markets: NOVA MT 64.6d vs ST 32.6d, Cleveland MT 65.6d vs ST 33.6d.",
        "Days to Start averages 26.8 days company-wide and 39.0 days in Cleveland (a sold job sits weeks before a crew touches it)."
      ],
      "watchList": [
        "Gutters-only work runs at 37.4-day median complete versus 28.5 days for roofing, 31% slower cycle on the lowest-priced trade."
      ],
      "positivesToBuildOn": [
        "October delivered $12.16M across 619 invoiced jobs at 32.5-day median complete, the highest revenue month and one of the fastest cycles of the year.",
        "DC Metro hits 20.1-day median complete and a $18,721 average contract on 330 jobs.",
        "Multi-trade jobs carry a $24,249 average contract versus $16,865 for single-trade, a 44% revenue lift per job.",
        "Nashville is the best-balanced market: 20.4-day median complete, 31.3% multi-trade attach, $22,723 average contract on 307 jobs."
      ]
    }
  },
  "SALES_OVERVIEW": {
    "_source": "calculator/sales-overview.js v1.0-rules-encoded",
    "title": "Residential Sales Overview",
    "subtitle": "YTD 2026",
    "lastSigned": "2026-12-15",
    "ytdDays": 349,
    "rowCount": 6078,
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
        "value": "$104.41M",
        "sub": "6,078 signed contracts across 13 markets"
      },
      {
        "label": "Sold",
        "value": "$102.64M",
        "sub": "5,990 deals | 98.6% of signed contracts"
      },
      {
        "label": "Production Review",
        "value": "$1.21M",
        "sub": "60 deals | Ops Review, PM Review, Contracted"
      },
      {
        "label": "Kicked Back",
        "value": "$476K",
        "sub": "22 deals | 0.4% of signed contracts",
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
        "value": "$17,179",
        "sub": "Median: $15,999 | Install avg: $19,621"
      },
      {
        "label": "Organization",
        "value": "193 Reps",
        "sub": "13 active markets"
      },
      {
        "label": "Annualized Sales Rate",
        "value": "~$109.20M",
        "sub": "Based on 349 days YTD"
      },
      {
        "label": "Install vs Repair",
        "value": "85.7% / 14.3%",
        "sub": "5,209 installs | 867 repairs"
      }
    ],
    "pipelineBuckets": [
      {
        "label": "Sold",
        "count": 5990,
        "amount": 102644395.18
      },
      {
        "label": "Production Review",
        "count": 60,
        "amount": 1212965.94
      },
      {
        "label": "Kicked Back",
        "count": 22,
        "amount": 475511.71
      },
      {
        "label": "Sales Action",
        "count": 1,
        "amount": 15000
      },
      {
        "label": "Other",
        "count": 5,
        "amount": 63773.06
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
        "count": 604,
        "amount": 11268527.92,
        "installs": 519,
        "repairs": 85,
        "avgDeal": 18657,
        "repairPct": 14.1,
        "installAvg": 21241,
        "repairAvg": 2879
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
        "count": 663,
        "amount": 11296137.94,
        "installs": 574,
        "repairs": 89,
        "avgDeal": 17038,
        "repairPct": 13.4,
        "installAvg": 19315,
        "repairAvg": 2350
      },
      {
        "key": "2026-10",
        "label": "October",
        "count": 627,
        "amount": 11460445.89,
        "installs": 533,
        "repairs": 94,
        "avgDeal": 18278,
        "repairPct": 15,
        "installAvg": 20905,
        "repairAvg": 3383
      },
      {
        "key": "2026-11",
        "label": "November",
        "count": 420,
        "amount": 7123819.15,
        "installs": 355,
        "repairs": 64,
        "avgDeal": 16961,
        "repairPct": 15.2,
        "installAvg": 19615,
        "repairAvg": 2014
      },
      {
        "key": "2026-12",
        "label": "December",
        "count": 189,
        "amount": 2766343.48,
        "installs": 144,
        "repairs": 44,
        "avgDeal": 14637,
        "repairPct": 23.3,
        "installAvg": 17539,
        "repairAvg": 4955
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
        "2026-07": 4797813.29,
        "2026-08": 4803321.2,
        "2026-09": 4453811.08,
        "2026-10": 4255801.62,
        "2026-11": 2580694.97,
        "2026-12": 792354.74
      },
      "Insurance": {
        "2026-01": 1437020.6,
        "2026-02": 1686849.5,
        "2026-03": 2811664.92,
        "2026-04": 6323664.43,
        "2026-05": 6209669.79,
        "2026-06": 5839036.3,
        "2026-07": 4993627.61,
        "2026-08": 4512423.02,
        "2026-09": 4818499.93,
        "2026-10": 5437227.93,
        "2026-11": 2956488.39,
        "2026-12": 661327.98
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
        "2026-10": 1736490.34,
        "2026-11": 1223455.29,
        "2026-12": 303210.88
      }
    },
    "jobTypeTotals": [
      {
        "jobType": "Insurance",
        "count": 2298,
        "amount": 47687500.4,
        "avg": 20752
      },
      {
        "jobType": "Retail-No Financing",
        "count": 3044,
        "amount": 41193664.54,
        "avg": 13533
      },
      {
        "jobType": "Retail-Financing",
        "count": 651,
        "amount": 13822116.06,
        "avg": 21232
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
        "count": 137,
        "amount": 2360542.21
      },
      {
        "w": 30,
        "count": 139,
        "amount": 2737264.61
      },
      {
        "w": 31,
        "count": 128,
        "amount": 2881152.15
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
        "count": 139,
        "amount": 2229500.09
      },
      {
        "w": 38,
        "count": 147,
        "amount": 2592395.86
      },
      {
        "w": 39,
        "count": 157,
        "amount": 2649866.32
      },
      {
        "w": 40,
        "count": 195,
        "amount": 3417132.56
      },
      {
        "w": 41,
        "count": 140,
        "amount": 2498434.58
      },
      {
        "w": 42,
        "count": 142,
        "amount": 2538925.08
      },
      {
        "w": 43,
        "count": 141,
        "amount": 2622555.71
      },
      {
        "w": 44,
        "count": 113,
        "amount": 2141453.17
      },
      {
        "w": 45,
        "count": 137,
        "amount": 2498910.54
      },
      {
        "w": 46,
        "count": 101,
        "amount": 1484734.05
      },
      {
        "w": 47,
        "count": 114,
        "amount": 1989933.93
      },
      {
        "w": 48,
        "count": 54,
        "amount": 959415.52
      },
      {
        "w": 49,
        "count": 95,
        "amount": 1271316.17
      },
      {
        "w": 50,
        "count": 88,
        "amount": 1280946.19
      },
      {
        "w": 51,
        "count": 20,
        "amount": 404906.23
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
          41217259.55,
          2249,
          18327,
          1942,
          306,
          13.6,
          11
        ],
        [
          "Detroit Metro",
          14301049.95,
          895,
          15979,
          733,
          162,
          18.1,
          5
        ],
        [
          "Cleveland",
          11724748.71,
          700,
          16750,
          605,
          94,
          13.4,
          16
        ],
        [
          "Nashville",
          6987216.86,
          387,
          18055,
          302,
          85,
          22,
          5
        ],
        [
          "DC Metro",
          6295369.93,
          441,
          14275,
          338,
          103,
          23.4,
          9
        ],
        [
          "Richmond",
          5724867.38,
          261,
          21934,
          248,
          13,
          5,
          26
        ],
        [
          "Cincinnati",
          5158336.85,
          321,
          16070,
          281,
          40,
          12.5,
          5
        ],
        [
          "Dayton",
          4374170.61,
          267,
          16383,
          234,
          33,
          12.4,
          13
        ],
        [
          "Knoxville",
          2995695.31,
          180,
          16643,
          179,
          1,
          0.6,
          14
        ],
        [
          "Raleigh",
          2864056.15,
          213,
          13446,
          189,
          24,
          11.3,
          6
        ],
        [
          "Greenville",
          1815393.23,
          106,
          17126,
          105,
          1,
          0.9,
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
          "opps": 3753,
          "soldAmt": 23182352.38,
          "closePct": 42.4,
          "nsli": 6177
        },
        {
          "branch": "Detroit",
          "opps": 1679,
          "soldAmt": 10948675.44,
          "closePct": 44.3,
          "nsli": 6521
        },
        {
          "branch": "Cleveland",
          "opps": 1287,
          "soldAmt": 7167585.63,
          "closePct": 36.6,
          "nsli": 5569
        },
        {
          "branch": "DC Metro",
          "opps": 1117,
          "soldAmt": 4183906.24,
          "closePct": 31.1,
          "nsli": 3746
        },
        {
          "branch": "Cincinnati",
          "opps": 865,
          "soldAmt": 3979757.15,
          "closePct": 31.8,
          "nsli": 4601
        },
        {
          "branch": "Nashville",
          "opps": 593,
          "soldAmt": 3819622.86,
          "closePct": 43.3,
          "nsli": 6441
        },
        {
          "branch": "Dayton",
          "opps": 499,
          "soldAmt": 2243550.36,
          "closePct": 31.3,
          "nsli": 4496
        },
        {
          "branch": "Raleigh",
          "opps": 462,
          "soldAmt": 1830333.59,
          "closePct": 33.1,
          "nsli": 3962
        },
        {
          "branch": "Richmond",
          "opps": 207,
          "soldAmt": 1462502.68,
          "closePct": 39.6,
          "nsli": 7065
        },
        {
          "branch": "Greenville",
          "opps": 235,
          "soldAmt": 1352672.34,
          "closePct": 37.9,
          "nsli": 5756
        },
        {
          "branch": "Knoxville",
          "opps": 152,
          "soldAmt": 991076.27,
          "closePct": 44.1,
          "nsli": 6520
        },
        {
          "branch": "Grand Rapids",
          "opps": 109,
          "soldAmt": 391221.74,
          "closePct": 24.8,
          "nsli": 3589
        }
      ],
      "totals": {
        "opps": 10963,
        "soldAmt": 61553256.68,
        "closePct": 38.9,
        "nsli": 5615
      },
      "source": "Closing Percent By Branch-2026-12-16-09-00-06.xlsx",
      "format": "per-opportunity"
    },
    "marketKickbacks": [
      {
        "market": "Richmond",
        "kicked": 3,
        "kickedAmount": 58227.32
      },
      {
        "market": "Columbus",
        "kicked": 3,
        "kickedAmount": 83551.92
      },
      {
        "market": "Nashville",
        "kicked": 3,
        "kickedAmount": 70075.39
      },
      {
        "market": "Cleveland",
        "kicked": 3,
        "kickedAmount": 101319.69
      },
      {
        "market": "Dayton",
        "kicked": 3,
        "kickedAmount": 30594.24
      },
      {
        "market": "Cincinnati",
        "kicked": 2,
        "kickedAmount": 32876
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
        "amount": 2712670.14,
        "count": 172,
        "avg": 15771,
        "medDays": 3,
        "jt": {
          "Retail-No Financing": 98,
          "Retail-Financing": 29,
          "Insurance": 43
        },
        "installs": 158,
        "repairs": 14
      },
      {
        "name": "Kevin Ditty",
        "amount": 2584246.12,
        "count": 128,
        "avg": 20189,
        "medDays": 3,
        "jt": {
          "Retail-No Financing": 74,
          "Insurance": 17,
          "Retail-Financing": 35
        },
        "installs": 106,
        "repairs": 22
      },
      {
        "name": "Brian Ogrin",
        "amount": 2385360.84,
        "count": 85,
        "avg": 28063,
        "medDays": 62,
        "jt": {
          "Insurance": 59,
          "Retail-No Financing": 24,
          "Retail-Financing": 1
        },
        "installs": 78,
        "repairs": 6
      },
      {
        "name": "Robert Beck",
        "amount": 2308721.46,
        "count": 80,
        "avg": 28859,
        "medDays": 36,
        "jt": {
          "Retail-No Financing": 18,
          "Insurance": 59,
          "Retail-Financing": 1
        },
        "installs": 75,
        "repairs": 5
      },
      {
        "name": "Stephen Harmon",
        "amount": 2198326.63,
        "count": 113,
        "avg": 19454,
        "medDays": 9,
        "jt": {
          "Insurance": 4,
          "Retail-No Financing": 103,
          "Retail-Financing": 5
        },
        "installs": 100,
        "repairs": 13
      },
      {
        "name": "Sam Scorziell",
        "amount": 2188591.39,
        "count": 92,
        "avg": 23789,
        "medDays": 24,
        "jt": {
          "Insurance": 68,
          "Retail-No Financing": 20,
          "Retail-Financing": 1
        },
        "installs": 88,
        "repairs": 4
      },
      {
        "name": "Bill Applegate",
        "amount": 2054851.29,
        "count": 98,
        "avg": 20968,
        "medDays": 37,
        "jt": {
          "Insurance": 69,
          "Retail-No Financing": 28,
          "Retail-Financing": 1
        },
        "installs": 84,
        "repairs": 14
      },
      {
        "name": "Frank Drummond",
        "amount": 2046283.06,
        "count": 159,
        "avg": 12870,
        "medDays": 6,
        "jt": {
          "Insurance": 58,
          "Retail-No Financing": 94,
          "Retail-Financing": 6
        },
        "installs": 115,
        "repairs": 44
      },
      {
        "name": "Caleb Severance",
        "amount": 1885006.53,
        "count": 88,
        "avg": 21421,
        "medDays": 2,
        "jt": {
          "Retail-No Financing": 60,
          "Retail-Financing": 25,
          "Insurance": 2
        },
        "installs": 78,
        "repairs": 10
      },
      {
        "name": "Dave Norris",
        "amount": 1841787.75,
        "count": 136,
        "avg": 13543,
        "medDays": 14,
        "jt": {
          "Insurance": 50,
          "Retail-No Financing": 83,
          "Retail-Financing": 2
        },
        "installs": 97,
        "repairs": 39
      },
      {
        "name": "Clay Hastings",
        "amount": 1793168.54,
        "count": 98,
        "avg": 18298,
        "medDays": 7,
        "jt": {
          "Insurance": 34,
          "Retail-No Financing": 33,
          "Retail-Financing": 30
        },
        "installs": 90,
        "repairs": 8
      },
      {
        "name": "Cole Burgess",
        "amount": 1754366.84,
        "count": 94,
        "avg": 18663,
        "medDays": 3,
        "jt": {
          "Retail-Financing": 17,
          "Retail-No Financing": 69,
          "Insurance": 7
        },
        "installs": 83,
        "repairs": 11
      },
      {
        "name": "Matthew Ross",
        "amount": 1733105.39,
        "count": 104,
        "avg": 16664,
        "medDays": 3,
        "jt": {
          "Retail-No Financing": 77,
          "Insurance": 4,
          "Retail-Financing": 23
        },
        "installs": 90,
        "repairs": 14
      },
      {
        "name": "Derrick Sieber",
        "amount": 1687053.86,
        "count": 121,
        "avg": 13943,
        "medDays": 10,
        "jt": {
          "Insurance": 39,
          "Retail-No Financing": 76,
          "Retail-Financing": 4
        },
        "installs": 83,
        "repairs": 38
      },
      {
        "name": "Nick Junker",
        "amount": 1680190.06,
        "count": 81,
        "avg": 20743,
        "medDays": 34,
        "jt": {
          "Insurance": 46,
          "Retail-No Financing": 33,
          "Retail-Financing": 1
        },
        "installs": 76,
        "repairs": 5
      },
      {
        "name": "Matt Busch",
        "amount": 1652310,
        "count": 101,
        "avg": 16360,
        "medDays": 4,
        "jt": {
          "Insurance": 16,
          "Retail-No Financing": 68,
          "Retail-Financing": 13
        },
        "installs": 81,
        "repairs": 20
      },
      {
        "name": "Michael Conley-INACTIVE",
        "amount": 1575836.27,
        "count": 92,
        "avg": 17129,
        "medDays": 15,
        "jt": {
          "Insurance": 48,
          "Retail-Financing": 9,
          "Retail-No Financing": 34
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
          "Insurance": 26,
          "Retail-No Financing": 60,
          "Retail-Financing": 7
        },
        "installs": 82,
        "repairs": 11
      },
      {
        "name": "Austin Mitchell",
        "amount": 1529411.52,
        "count": 56,
        "avg": 27311,
        "medDays": 16,
        "jt": {
          "Insurance": 46,
          "Retail-Financing": 2,
          "Retail-No Financing": 7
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
        "name": "Derik Heinz",
        "medDays": 2
      },
      {
        "name": "Caleb Severance",
        "medDays": 2
      },
      {
        "name": "Scott Scaperato-INACTIVE",
        "medDays": 2
      },
      {
        "name": "Adam Petulla",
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
        "repairs": 34,
        "deals": 87,
        "pct": 39.1
      },
      {
        "name": "Darrell Philipps",
        "repairs": 15,
        "deals": 41,
        "pct": 36.6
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
          "sub": "Median | Mean: 62 days"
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
          "median": 4,
          "mean": 23,
          "count": 2837
        },
        {
          "label": "Retail-Fin",
          "median": 3,
          "mean": 17,
          "count": 636
        },
        {
          "label": "Insurance",
          "median": 27,
          "mean": 62,
          "count": 2146
        },
        {
          "label": "Repair",
          "median": 3,
          "mean": 15,
          "count": 798
        },
        {
          "label": "Install",
          "median": 10,
          "mean": 41,
          "count": 4898
        }
      ],
      "byMarket": [
        {
          "market": "Greenville",
          "median": 4,
          "mean": 6,
          "count": 103
        },
        {
          "market": "Detroit Metro",
          "median": 5,
          "mean": 23,
          "count": 849
        },
        {
          "market": "Cincinnati",
          "median": 5,
          "mean": 28,
          "count": 318
        },
        {
          "market": "Nashville",
          "median": 5,
          "mean": 21,
          "count": 370
        },
        {
          "market": "Raleigh",
          "median": 6,
          "mean": 43,
          "count": 207
        },
        {
          "market": "DC Metro",
          "median": 9,
          "mean": 41,
          "count": 420
        },
        {
          "market": "Columbus",
          "median": 11,
          "mean": 39,
          "count": 2062
        },
        {
          "market": "Dayton",
          "median": 13,
          "mean": 42,
          "count": 257
        },
        {
          "market": "Knoxville",
          "median": 14,
          "mean": 44,
          "count": 177
        },
        {
          "market": "Cleveland",
          "median": 16,
          "mean": 40,
          "count": 633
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
          "count": 247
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
          "name": "Jacob Perry-INACTIVE",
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
          "name": "Matt Williams-INACTIVE",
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
      "recent4WkAvg": 979146.03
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
      "generatedAt": "2026-12-15T09:04:27-05:00",
      "modelRunDate": "2026-12-14",
      "fiscalYear": 2026,
      "gap": {
        "fullYearBudget": 123956895,
        "invoicedYtd": 97357820,
        "stillToInvoice": 26599075,
        "daysRemaining": 17,
        "weeksRemaining": 3
      },
      "bridge": {
        "rows": [
          {
            "label": "In Progress",
            "amount": 6232992,
            "convertPct": 64.8,
            "lands": 4040961,
            "note": "Already installing. Needs completion and billing only."
          },
          {
            "label": "Not Started",
            "amount": 7389433,
            "convertPct": 23.4,
            "lands": 1731202,
            "note": "Sold and processed, awaiting schedule. Throughput decides this."
          },
          {
            "label": "Sold Not Processed",
            "amount": 1519066,
            "convertPct": 23.4,
            "lands": 355888,
            "note": "Signed but not yet a job. Processing delay is pure lost time."
          }
        ],
        "alreadySoldLands": 6128051,
        "mustBeNewlySoldNet": 20471023,
        "mustBeNewlySoldGross": 190133344,
        "meanCapturePct": 10.8
      },
      "sellingWindow": {
        "weeks": [
          {
            "weekStart": "12/14/2026",
            "daysToYearEnd": 17,
            "capturePct": 23.4,
            "valueOfOneMillion": 234281
          },
          {
            "weekStart": "12/21/2026",
            "daysToYearEnd": 10,
            "capturePct": 8.3,
            "valueOfOneMillion": 82903
          },
          {
            "weekStart": "12/28/2026",
            "daysToYearEnd": 3,
            "capturePct": 0.6,
            "valueOfOneMillion": 5814
          }
        ],
        "belowThreeQuartersFrom": "12/14/2026",
        "belowHalfFrom": "12/14/2026"
      },
      "pullForward": {
        "backlogTotal": 15141491,
        "perDay": 266094,
        "perWeek": 1934001,
        "leverageCurve": [
          {
            "daysBeforeYearEnd": 17,
            "onDate": "12/14/2026",
            "worthPerDay": 266094
          },
          {
            "daysBeforeYearEnd": 14,
            "onDate": "12/17/2026",
            "worthPerDay": 333608
          },
          {
            "daysBeforeYearEnd": 7,
            "onDate": "12/24/2026",
            "worthPerDay": 406081
          }
        ],
        "strandedBacklog": 9013440,
        "completedAwaitingInvoice": {
          "total": 1238854,
          "jobs": 58,
          "medianAgeDays": 13,
          "agingBuckets": [
            {
              "bucket": "0-15 days",
              "jobs": 30,
              "amount": 589507
            },
            {
              "bucket": "15-30 days",
              "jobs": 11,
              "amount": 207049
            },
            {
              "bucket": "30-60 days",
              "jobs": 10,
              "amount": 346170
            },
            {
              "bucket": "60-90 days",
              "jobs": 2,
              "amount": 45744
            },
            {
              "bucket": "over 90 days",
              "jobs": 1,
              "amount": 200
            }
          ],
          "byReason": [
            {
              "reason": "Pending Supplement",
              "jobs": 29,
              "amount": 726952
            },
            {
              "reason": "Accounting Kickback",
              "jobs": 13,
              "amount": 279565
            },
            {
              "reason": "Ready to Invoice",
              "jobs": 10,
              "amount": 153670
            },
            {
              "reason": "Unspecified",
              "jobs": 5,
              "amount": 39359
            },
            {
              "reason": "Requires Additional Service",
              "jobs": 1,
              "amount": 39308
            }
          ],
          "note": "Work finished but not invoiced. No selling and no scheduling required, only the blocking process cleared."
        },
        "note": "Revenue moved into 2026 by finishing and billing existing work sooner. Requires no new selling."
      },
      "capacity": {
        "requiredPerWeek": 63377781,
        "demonstratedPerWeek": 1338687,
        "liftRequiredPct": 4634.3,
        "trendPerWeek": -216442
      },
      "scenarios": [
        {
          "name": "Hold current pace",
          "weeklySales": 1338687,
          "newSalesRevenue": 432396,
          "landsAt": 103918267,
          "note": "Trailing 4-week average, carried flat."
        },
        {
          "name": "Stretch +15%",
          "weeklySales": 1539490,
          "newSalesRevenue": 497255,
          "landsAt": 103983127,
          "note": "Ambitious but inside what the team has produced before."
        },
        {
          "name": "Required to hit plan",
          "weeklySales": 63377781,
          "newSalesRevenue": 20471023,
          "landsAt": 123956895,
          "note": "What closing the full gap by selling alone would take."
        }
      ],
      "modelComparison": {
        "v5FullYear": 92958230,
        "paceLandingZone": 103918267,
        "note": "V5 is the forecast of record. The pace landing zone runs higher because these conversion rates are drawn from jobs that did invoice and because V5 also carries a declining sales trend."
      },
      "verdict": {
        "band": "not-reachable",
        "headline": "Plan is not reachable by selling alone. Closing the gap needs a production pull-forward, a budget reset, or both.",
        "reasons": [
          "Required $63,377,781/wk against a demonstrated $1,338,687/wk, a 4634% lift.",
          "Sales are trending down $216,442 per week, not flat.",
          "After 12/14/2026, under 75% of what is sold still invoices this year.",
          "$6,128,051 of the gap is already sold and needs production, not selling."
        ]
      }
    },
    "commentary": {
      "whatsWorking": [
        "Sales Trajectory: Monthly sales moved from January $3.26M to December $2.77M (-15%). Annualized run rate: $109.20M.",
        "Premium Deal Types: Insurance averages $20,752 per deal. Retail-Financing averages $21,232 (highest per-deal value). Retail-No Financing averages $13,533 (the volume engine).",
        "Sold Conversion: 5,990 of 6,078 signed contracts (98.6%) have made it to Sold status for $102.64M in confirmed sales."
      ],
      "whatNeedsAttention": [
        "Kickback Concentration: Richmond has the most kickbacks (3, $58K). Total company kickbacks: 22 worth $476K.",
        "Production Review Queue: 60 deals worth $1.21M sitting in Production Review. Watch for backlog growth, it delays revenue recognition."
      ],
      "criticalRisks": [
        "Richmond Kickback Concentration drives the company's largest single-market rework volume.",
        "Pipeline kickbacks company-wide: 22 kickbacks totaling $476K.",
        "Production Review backlog: 60 deals ($1.21M)."
      ],
      "strengthsToAmplify": [
        "Retail Velocity: 4d median close on 3,473 retail deals.",
        "Insurance Density: $20,752 avg on 2,298 deals = $47.69M; +20% lift = ~$9.54M.",
        "Financing Lifts Ticket: Retail-Financing averages $21,232, highest per-deal value."
      ],
      "fixList": [
        "Richmond Pipeline Kickback Intervention, pull every kickback and categorize root cause.",
        "Production Review Bottleneck, 60 deals; add temporary PM capacity.",
        "Financing Push, 651 financing deals YTD (10.7%) at $21,232 avg. Target 15% mix."
      ],
      "actionPlan": {
        "thisWeek": [
          "Richmond Pipeline Kickback Review, meet with branch leadership.",
          "Production Review Surge Plan, 60 deals ($1.21M) in queue."
        ],
        "thisMonth": [
          "Supplement Escalation SOP, 7/14/30 day cadence with carrier escalation.",
          "Completed-to-Billing SLA, 100% invoiced within 21 days.",
          "Repair Triage Pilot in markets where repair rate exceeds 25%.",
          "Financing Training, peer training led by top financing reps. Target 15% mix."
        ],
        "thisQuarter": [
          "Add Kickback Reason field to accounting workflow.",
          "Repair Business Decision, 867 repairs YTD at ~$2,484 avg.",
          "Ops Capacity Planning, December hit 189 deals; summer typically exceeds spring."
        ]
      }
    }
  },
  "REVENUE_FORECAST": {
    "title": "Residential Revenue Forecast",
    "subtitle": "V5 Model with Job Type Analysis · Data as of December 15, 2026",
    "runDate": "December 15, 2026",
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
        "value": "$102.5M",
        "sub": "Jobs processed into system"
      },
      {
        "label": "Invoiced YTD",
        "value": "$97.5M",
        "sub": "NetSuite AR · 5447 invoices booked"
      },
      {
        "label": "4-Week Avg Weekly Sales",
        "value": "$1.3M",
        "sub": "Trend: -216,089/week"
      },
      {
        "label": "Current Week (Projected)",
        "value": "$1.8M",
        "sub": "WTD: $407K"
      },
      {
        "label": "Annual Forecast",
        "value": "$104.5M",
        "sub": "Model invoiced revenue"
      },
      {
        "label": "Annual Budget",
        "value": "$125.9M",
        "sub": "Board plan · full year"
      },
      {
        "label": "Forecast vs Budget",
        "value": "-$21.4M",
        "sub": "17.0% under plan"
      },
      {
        "label": "Active Pipeline",
        "value": "$14.9M",
        "sub": "Backlog + IP + SNP"
      }
    ],
    "execSummary": {
      "budget": 125890005.2103,
      "modelAnnualInvoiced": 104457464.1026,
      "gap": 21432541.1077,
      "narrative": "The V5 model projects $104.5M in annual invoiced revenue against a $125.9M plan. The challenge is timing, not volume: Q1 ramped slowly so Q2 invoicing will lag. If the current weekly pace of $1.3M holds, H2 should catch up as earlier sales convert to invoiced revenue."
    },
    "monthRevenue": {
      "april": {
        "invoiced": 8405959.810000002,
        "wipChange": -9546827.73,
        "netRevenue": -1140867.919999998,
        "beginningWip": 9546827.73,
        "endingWip": 0,
        "materialCost": 3169462.998,
        "laborCost": 1935861.2599,
        "grossProfit": -4616271.1579,
        "grossMarginPct": -943.9202
      },
      "may": {
        "invoiced": 8564976.120000001,
        "wipChange": 0,
        "netRevenue": 8564976.120000001,
        "beginningWip": 0,
        "endingWip": 0,
        "materialCost": 3400399.3618,
        "laborCost": 2076913.7853,
        "grossProfit": 5936823.5364,
        "grossMarginPct": 52.0129
      }
    },
    "weeklyTargetsHeader": {
      "avgWeeklyNeed": 2029006.6222,
      "recent4WkAvg": 1337717.715,
      "gap": 691288.9072,
      "productionAvgWeeklyNeed": 2056967.1392,
      "productionCycleStart": 14,
      "productionCycleComplete": 7,
      "productionTotalCycle": 21
    },
    "budgetRecoveryHeader": {
      "fullYearBudget": 125890005.2103,
      "gap": 23333943.4558,
      "upliftPct": -21.2,
      "aprilGap": 34584.2047,
      "q1OriginalBudget": 115821692.371,
      "q1Actual": 92522333.12,
      "q1Shortfall": 23299359.251,
      "recoveryRatio": 1
    },
    "profitabilitySummary": {
      "combinedGP": 66807665.62,
      "combinedGP_pct": 39.4653,
      "combinedRevenue": 169281922.07,
      "y2025_GP_pct": 41.5225,
      "y2025_revenue": 73918841.17,
      "y2025_jobs": 3480,
      "y2026_GP_pct": 37.8707,
      "y2026_revenue": 95363080.9,
      "y2026_jobs": 4867,
      "materialCost": 63350073.95,
      "laborCost": 38693290.96,
      "commissions": 14606489.71,
      "materialPctContract": 37.4228,
      "laborPctContract": 22.8573,
      "commissionPctContract": 8.6285
    },
    "pipelineSnapshot": {
      "stages": [
        {
          "label": "New Sales",
          "subtitle": "65 jobs · 3d avg",
          "value": 1345329.3,
          "jobs": 65,
          "color": "#3b82f6",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 17,
              "value": 509152.46
            },
            {
              "market": "Richmond",
              "jobs": 8,
              "value": 192098.3
            },
            {
              "market": "Detroit Metro",
              "jobs": 9,
              "value": 154677
            },
            {
              "market": "Raleigh",
              "jobs": 4,
              "value": 106758
            },
            {
              "market": "Cleveland",
              "jobs": 3,
              "value": 101319.69
            },
            {
              "market": "Nashville",
              "jobs": 4,
              "value": 92176.39
            },
            {
              "market": "DC Metro",
              "jobs": 9,
              "value": 75502.22
            },
            {
              "market": "Cincinnati",
              "jobs": 6,
              "value": 61386
            },
            {
              "market": "Dayton",
              "jobs": 5,
              "value": 52259.24
            }
          ],
          "avgDays": 2.7,
          "medianDays": 1
        },
        {
          "label": "Backlog",
          "subtitle": "359 jobs · 33d avg",
          "value": 7292806.43,
          "jobs": 359,
          "color": "#f97316",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 149,
              "value": 3267004.24
            },
            {
              "market": "Cleveland",
              "jobs": 90,
              "value": 1839383.77
            },
            {
              "market": "Detroit Metro",
              "jobs": 46,
              "value": 961989.02
            },
            {
              "market": "DC Metro",
              "jobs": 18,
              "value": 269937.63
            },
            {
              "market": "Cincinnati",
              "jobs": 16,
              "value": 236594.54
            },
            {
              "market": "Nashville",
              "jobs": 7,
              "value": 206352.48
            },
            {
              "market": "Dayton",
              "jobs": 9,
              "value": 168117.35
            },
            {
              "market": "Richmond",
              "jobs": 5,
              "value": 123419.27
            },
            {
              "market": "Knoxville",
              "jobs": 5,
              "value": 83834.33
            },
            {
              "market": "Raleigh",
              "jobs": 9,
              "value": 83675.55
            },
            {
              "market": "Greenville",
              "jobs": 5,
              "value": 52498.25
            }
          ],
          "avgDays": 32.9,
          "medianDays": 23
        },
        {
          "label": "In Progress",
          "subtitle": "182 jobs",
          "value": 6217765.68,
          "jobs": 182,
          "color": "#22c55e",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 75,
              "value": 2547974.67
            },
            {
              "market": "Cleveland",
              "jobs": 44,
              "value": 1176296.34
            },
            {
              "market": "Nashville",
              "jobs": 6,
              "value": 692709.64
            },
            {
              "market": "Detroit Metro",
              "jobs": 15,
              "value": 648714.87
            },
            {
              "market": "DC Metro",
              "jobs": 12,
              "value": 364020.66
            },
            {
              "market": "Cincinnati",
              "jobs": 14,
              "value": 309292.32
            },
            {
              "market": "Richmond",
              "jobs": 7,
              "value": 245013.81
            },
            {
              "market": "Dayton",
              "jobs": 4,
              "value": 95701
            },
            {
              "market": "Raleigh",
              "jobs": 2,
              "value": 61538.7
            },
            {
              "market": "Knoxville",
              "jobs": 1,
              "value": 41827.57
            },
            {
              "market": "Grand Rapids",
              "jobs": 2,
              "value": 34676.1
            }
          ],
          "avgDays": null,
          "medianDays": null
        },
        {
          "label": "Completed",
          "subtitle": "69 jobs",
          "value": 1577441.55,
          "jobs": 69,
          "color": "#a855f7",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 28,
              "value": 660742.86
            },
            {
              "market": "Cleveland",
              "jobs": 16,
              "value": 379526.2
            },
            {
              "market": "Richmond",
              "jobs": 10,
              "value": 286763.7
            },
            {
              "market": "Knoxville",
              "jobs": 5,
              "value": 83097.89
            },
            {
              "market": "Detroit Metro",
              "jobs": 3,
              "value": 55166
            },
            {
              "market": "Dayton",
              "jobs": 2,
              "value": 49430
            },
            {
              "market": "Grand Rapids",
              "jobs": 1,
              "value": 31801.93
            },
            {
              "market": "Cincinnati",
              "jobs": 2,
              "value": 30308.91
            },
            {
              "market": "Greenville",
              "jobs": 1,
              "value": 603.06
            },
            {
              "market": "DC Metro",
              "jobs": 1,
              "value": 1
            }
          ],
          "avgDays": null,
          "medianDays": null
        }
      ],
      "totalJobs": 675,
      "totalValue": 16433342.96
    },
    "commentary": {
      "actionableRecommendations": [
        "Hold weekly sales pace at or above $2M to defend the May invoicing target.",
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
            16433342.96,
            10113960.9,
            7221319.4821,
            -980405.5779
          ],
          [
            "May 2026",
            14117621.6688,
            16433342.96,
            11714245.78,
            9708507.8775,
            -4409113.7913
          ],
          [
            "Jun 2026",
            14800571.2162,
            16433342.96,
            11845208.49,
            11574012.5175,
            -3226558.6986
          ],
          [
            "Jul 2026",
            11641331.0926,
            16433342.96,
            11767106.81,
            9186336.0643,
            -2454995.0283
          ],
          [
            "Aug 2026",
            12738223.8858,
            16433342.96,
            10162305.12,
            12700237.676,
            -37986.2097
          ],
          [
            "Sep 2026",
            13673037.2551,
            16433342.96,
            12424870.99,
            10976377.1234,
            -2696660.1317
          ],
          [
            "Oct 2026",
            13483638.9808,
            16433342.96,
            11478961.68,
            11481645.651,
            -2001993.3298
          ],
          [
            "Nov 2026",
            12392297.9669,
            16433342.96,
            9223119.81,
            798612.2061,
            -11593685.7609
          ],
          [
            "Dec 2026",
            7988852.274,
            16433342.96,
            9931453.4666,
            10033728.6345,
            2044876.3605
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
            16433342.96,
            7425554.2321,
            980405.5779,
            10113960.9
          ],
          [
            "May 2026",
            16433342.96,
            9809494.4941,
            0,
            11714245.78
          ],
          [
            "Jun 2026",
            16433342.96,
            10965854.2752,
            122569.0348,
            11845208.49
          ],
          [
            "Jul 2026",
            16433342.96,
            11395813.6766,
            0,
            11767106.81
          ],
          [
            "Aug 2026",
            16433342.96,
            10757564.3728,
            0,
            10162305.12
          ],
          [
            "Sep 2026",
            16433342.96,
            11545442.6917,
            0,
            12424870.99
          ],
          [
            "Oct 2026",
            16433342.96,
            11562668.904,
            710597.766,
            11478961.68
          ],
          [
            "Nov 2026",
            16433342.96,
            10345439.9361,
            0,
            9223119.81
          ],
          [
            "Dec 2026",
            16433342.96,
            4948448.7211,
            5119864.1182,
            9931453.4666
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
            3101443.34,
            3101443.34,
            3101443.34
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
            11767106.81,
            11767106.81,
            11767106.81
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
            12424870.99,
            12424870.99,
            12424870.99
          ],
          [
            "Oct 2026 [Actual]",
            11.3619,
            11478961.68,
            11478961.68,
            11478961.68
          ],
          [
            "Nov 2026 [Actual]",
            7.6701,
            9223119.81,
            9223119.81,
            9223119.81
          ],
          [
            "Dec 2026",
            2.7772,
            0,
            7953089.0147,
            9931453.4666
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
            "Wk 12/13",
            2242586.2666,
            2242586.2666,
            0
          ],
          [
            "Wk 12/20",
            2242586.2666,
            2242586.2666,
            0
          ],
          [
            "Wk 12/27",
            1601847.3333,
            1601847.3333,
            0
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
            23784.8996,
            18,
            1321.3833,
            39.3846,
            46499478.81
          ],
          [
            "Retail-Financing",
            22393.2837,
            18,
            1244.0713,
            60.0677,
            13234430.68
          ],
          [
            "Retail-No Financing",
            19195.0101,
            18,
            1066.3894,
            59.64,
            40578251.29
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
            1955,
            23784.8996
          ],
          [
            "Retail-Financing",
            13,
            5,
            18,
            591,
            22393.2837
          ],
          [
            "Retail-No Financing",
            13,
            5,
            18,
            2114,
            19195.0101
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
            149,
            3267004.24
          ],
          [
            "Cleveland",
            90,
            1839383.77
          ],
          [
            "Detroit Metro",
            46,
            961989.02
          ],
          [
            "DC Metro",
            18,
            269937.63
          ],
          [
            "Cincinnati",
            16,
            236594.54
          ],
          [
            "Nashville",
            7,
            206352.48
          ],
          [
            "Dayton",
            9,
            168117.35
          ],
          [
            "Richmond",
            5,
            123419.27
          ],
          [
            "Knoxville",
            5,
            83834.33
          ],
          [
            "Raleigh",
            9,
            83675.55
          ],
          [
            "Greenville",
            5,
            52498.25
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
            75,
            2547974.67
          ],
          [
            "Cleveland",
            44,
            1176296.34
          ],
          [
            "Nashville",
            6,
            692709.64
          ],
          [
            "Detroit Metro",
            15,
            648714.87
          ],
          [
            "DC Metro",
            12,
            364020.66
          ],
          [
            "Cincinnati",
            14,
            309292.32
          ],
          [
            "Richmond",
            7,
            245013.81
          ],
          [
            "Dayton",
            4,
            95701
          ],
          [
            "Raleigh",
            2,
            61538.7
          ],
          [
            "Knoxville",
            1,
            41827.57
          ],
          [
            "Grand Rapids",
            2,
            34676.1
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
            17,
            509152.46
          ],
          [
            "Richmond",
            8,
            192098.3
          ],
          [
            "Detroit Metro",
            9,
            154677
          ],
          [
            "Raleigh",
            4,
            106758
          ],
          [
            "Cleveland",
            3,
            101319.69
          ],
          [
            "Nashville",
            4,
            92176.39
          ],
          [
            "DC Metro",
            9,
            75502.22
          ],
          [
            "Cincinnati",
            6,
            61386
          ],
          [
            "Dayton",
            5,
            52259.24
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
            28,
            660742.86
          ],
          [
            "Cleveland",
            16,
            379526.2
          ],
          [
            "Richmond",
            10,
            286763.7
          ],
          [
            "Knoxville",
            5,
            83097.89
          ],
          [
            "Detroit Metro",
            3,
            55166
          ],
          [
            "Dayton",
            2,
            49430
          ],
          [
            "Grand Rapids",
            1,
            31801.93
          ],
          [
            "Cincinnati",
            2,
            30308.91
          ],
          [
            "Greenville",
            1,
            603.06
          ],
          [
            "DC Metro",
            1,
            1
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
            957229.2523,
            47.1772
          ],
          [
            "Retail-No Financing",
            795849.1946,
            39.2236
          ],
          [
            "Retail-Financing",
            275928.1753,
            13.5992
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
            1078535.328,
            53.1558
          ],
          [
            "Gutters",
            784922.917,
            38.6851
          ],
          [
            "Siding",
            48015.6338,
            2.3665
          ],
          [
            "Rack Mounted Solar",
            22391.2686,
            1.1036
          ],
          [
            "Metal",
            17692.4229,
            0.872
          ],
          [
            "Flat Roof",
            17086.2879,
            0.8421
          ],
          [
            "Carpentry",
            14371.3012,
            0.7083
          ],
          [
            "GAF Solar",
            13252.8623,
            0.6532
          ],
          [
            "Masonry",
            12926.2414,
            0.6371
          ],
          [
            "Painting",
            8548.2035,
            0.4213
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
            "Wk 12/13",
            "Dec",
            2242586.2666
          ],
          [
            "Wk 12/20",
            "Dec",
            2242586.2666
          ],
          [
            "Wk 12/27",
            "Dec",
            1601847.3333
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
              2380730.83,
              2748894.66,
              2873297.53,
              2023323.96,
              2787193.62,
              2733100.57,
              2560842.35,
              2693909.28,
              2648778.08,
              2614044.12,
              2590436.75,
              3438584.15,
              2480203.47,
              2506242.08,
              2572311.67,
              2183084.91,
              2436169.61,
              1505858.71,
              1939450.48,
              901918.5,
              1313592.3,
              1195909.58,
              1752087.8214,
              567549.8769,
              351461.3145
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
              7221319.4821,
              9708507.8775,
              11574012.5175,
              9186336.0643,
              12700237.676,
              10976377.1234,
              11481645.651,
              798612.2061,
              10033728.6345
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
              11767106.81,
              10162305.12,
              12424870.99,
              11478961.68,
              9223119.81,
              9931453.4666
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
              3083140.9556,
              3102035.6637,
              4430726.266,
              7425554.2321,
              9809494.4941,
              10965854.2752,
              11395813.6766,
              10757564.3728,
              11545442.6917,
              11562668.904,
              10345439.9361,
              10033728.6345
            ]
          },
          {
            "label": "From Known Sales",
            "data": [
              3083140.9556,
              3102035.6637,
              4430726.266,
              7425554.2321,
              9809494.4941,
              10965854.2752,
              11395813.6766,
              10757564.3728,
              11545442.6917,
              11562668.904,
              10345439.9361,
              4948448.7211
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
              39.9958,
              13.3896,
              11.2263,
              6.6741,
              6.3346,
              5.1665,
              4.8966,
              4.1619,
              2.8951,
              2.6594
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
              39.3846,
              31.2821,
              16.3077,
              7.2308,
              3.0256,
              1.4872
            ]
          },
          {
            "label": "Retail-Financing",
            "data": [
              60.0677,
              27.242,
              8.4602,
              1.692,
              1.1844,
              0.3384
            ]
          },
          {
            "label": "Retail-No Financing",
            "data": [
              59.64,
              26.4803,
              7.9583,
              2.8896,
              1.4211,
              0.8527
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
      10035880.83,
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
      10035880.829999993,
      10033728.6345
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
      10035880.829999993,
      4948448.7211
    ],
    "requiredSales": [
      3257140.76,
      3101443.34,
      5679200.03,
      10113960.9,
      11714245.78,
      11845208.49,
      11767106.81,
      10162305.12,
      12424870.99,
      11478961.68,
      9223119.81,
      9931453.4666
    ],
    "backlogData": [
      {
        "month": "Jan 2026",
        "total_backlog": 16433342.96,
        "wip_est": 7795207.23,
        "not_started": 8638135.73,
        "budget_rev": 3312733.06,
        "pipeline_backlog": 16433342.96,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 3083140.9556,
        "revenue_gap": 229592.1044,
        "adjusted_required_sales": 3257140.76,
        "backlog_surplus": 13176202.2
      },
      {
        "month": "Feb 2026",
        "total_backlog": 16433342.96,
        "wip_est": 7795207.23,
        "not_started": 8638135.73,
        "budget_rev": 2855781.11,
        "pipeline_backlog": 16433342.96,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 3102035.6637,
        "revenue_gap": 0,
        "adjusted_required_sales": 3101443.34,
        "backlog_surplus": 13331899.62
      },
      {
        "month": "Mar 2026",
        "total_backlog": 16433342.96,
        "wip_est": 7795207.23,
        "not_started": 8638135.73,
        "budget_rev": 6228299.34,
        "pipeline_backlog": 16433342.96,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 4430726.266,
        "revenue_gap": 1797573.074,
        "adjusted_required_sales": 5679200.03,
        "backlog_surplus": 10754142.93
      },
      {
        "month": "Apr 2026",
        "total_backlog": 16433342.96,
        "wip_est": 7795207.23,
        "not_started": 8638135.73,
        "budget_rev": 8405959.81,
        "pipeline_backlog": 16433342.96,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 7425554.2321,
        "revenue_gap": 980405.5779,
        "adjusted_required_sales": 10113960.9,
        "backlog_surplus": 6319382.06
      },
      {
        "month": "May 2026",
        "total_backlog": 16433342.96,
        "wip_est": 9860005.776,
        "not_started": 6573337.184,
        "budget_rev": 8564976.12,
        "pipeline_backlog": 16433342.96,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 9809494.4941,
        "revenue_gap": 0,
        "adjusted_required_sales": 11714245.78,
        "backlog_surplus": 4719097.18
      },
      {
        "month": "Jun 2026",
        "total_backlog": 16433342.96,
        "wip_est": 9860005.776,
        "not_started": 6573337.184,
        "budget_rev": 11088423.31,
        "pipeline_backlog": 16433342.96,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10965854.2752,
        "revenue_gap": 122569.0348,
        "adjusted_required_sales": 11845208.49,
        "backlog_surplus": 4588134.47
      },
      {
        "month": "Jul 2026",
        "total_backlog": 16433342.96,
        "wip_est": 9860005.776,
        "not_started": 6573337.184,
        "budget_rev": 10676120.9,
        "pipeline_backlog": 16433342.96,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11395813.6766,
        "revenue_gap": 0,
        "adjusted_required_sales": 11767106.81,
        "backlog_surplus": 4666236.15
      },
      {
        "month": "Aug 2026",
        "total_backlog": 16433342.96,
        "wip_est": 9860005.776,
        "not_started": 6573337.184,
        "budget_rev": 9151616.35,
        "pipeline_backlog": 16433342.96,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10757564.3728,
        "revenue_gap": 0,
        "adjusted_required_sales": 10162305.12,
        "backlog_surplus": 6271037.84
      },
      {
        "month": "Sep 2026",
        "total_backlog": 16433342.96,
        "wip_est": 9860005.776,
        "not_started": 6573337.184,
        "budget_rev": 9929275.62,
        "pipeline_backlog": 16433342.96,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11545442.6917,
        "revenue_gap": 0,
        "adjusted_required_sales": 12424870.99,
        "backlog_surplus": 4008471.97
      },
      {
        "month": "Oct 2026",
        "total_backlog": 16433342.96,
        "wip_est": 9860005.776,
        "not_started": 6573337.184,
        "budget_rev": 12273266.67,
        "pipeline_backlog": 16433342.96,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11562668.904,
        "revenue_gap": 710597.766,
        "adjusted_required_sales": 11478961.68,
        "backlog_surplus": 4954381.28
      },
      {
        "month": "Nov 2026",
        "total_backlog": 16433342.96,
        "wip_est": 9860005.776,
        "not_started": 6573337.184,
        "budget_rev": 10035880.83,
        "pipeline_backlog": 16433342.96,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10345439.9361,
        "revenue_gap": 0,
        "adjusted_required_sales": 9223119.81,
        "backlog_surplus": 7210223.15
      },
      {
        "month": "Dec 2026",
        "total_backlog": 16433342.96,
        "wip_est": 9860005.776,
        "not_started": 6573337.184,
        "budget_rev": 10068312.8393,
        "pipeline_backlog": 16433342.96,
        "new_sales_backlog": 0,
        "pipe_invoicing": 10785371.84,
        "future_invoicing": 0,
        "rev_from_backlog": 4948448.7211,
        "revenue_gap": 5119864.1182,
        "adjusted_required_sales": 9931453.4666,
        "backlog_surplus": 6501889.4934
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
      "source": "ResInvoicedYTDResults-2026-12-16.csv",
      "format": "per-invoice",
      "aggregatedOnly": false,
      "totalInvoiced": 97500098.70000006,
      "invoiceCount": 5447,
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
        10035880.829999993,
        4977765.579999998
      ],
      "byBranch": {
        "Greenville": {
          "invoiced": 2101123.7699999996,
          "count": 176
        },
        "Richmond": {
          "invoiced": 5335172.400000001,
          "count": 290
        },
        "DC Metro": {
          "invoiced": 6895207.94,
          "count": 388
        },
        "Cleveland": {
          "invoiced": 8610371.100000001,
          "count": 529
        },
        "Nashville-Music City": {
          "invoiced": 7057587.050000004,
          "count": 334
        },
        "Columbus": {
          "invoiced": 37871766.47000004,
          "count": 1998
        },
        "Dayton": {
          "invoiced": 4390299.93,
          "count": 265
        },
        "Cincinnati": {
          "invoiced": 5014890.680000001,
          "count": 293
        },
        "Detroit": {
          "invoiced": 13102049.969999997,
          "count": 703
        },
        "Raleigh": {
          "invoiced": 3262253.249999999,
          "count": 234
        },
        "Knoxville": {
          "invoiced": 3133068.129999999,
          "count": 195
        },
        "Charlotte": {
          "invoiced": 33694.41,
          "count": 1
        },
        "Grand Rapids": {
          "invoiced": 652163.6000000001,
          "count": 40
        },
        "Nashville-Feazel": {
          "invoiced": 40450,
          "count": 1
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
        10,
        11
      ],
      "latestInvoiceDate": "2026-12-15",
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
        },
        {
          "monthIdx": 10,
          "short": "Nov 2026",
          "long": "November 2026",
          "invoiced": 10035880.829999993,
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
      "totalJobs": 531,
      "totalWOs": 770,
      "portfolioValue": 13025259.71,
      "avgDaysInStatus": 20,
      "lastBuild": "2026-12-16T14:04:31.583Z"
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
        "value": "531",
        "sub": "770 work orders",
        "tone": "info"
      },
      {
        "label": "In Progress",
        "value": "172",
        "sub": "32.4% of book",
        "tone": "info"
      },
      {
        "label": "Not Started",
        "value": "359",
        "sub": "67.6% of book",
        "tone": "info"
      },
      {
        "label": "Partially Complete",
        "value": "26",
        "sub": "15.1% of In Progress",
        "tone": "crit"
      },
      {
        "label": "Avg Days in Status",
        "value": "20",
        "sub": "Job-level average",
        "tone": "warn"
      },
      {
        "label": "Total Portfolio Value",
        "value": "$13.03M",
        "sub": "Sum of signed contracts in book",
        "tone": "good"
      }
    ],
    "kpisRiskOpportunity": [
      {
        "label": "Revenue at Risk",
        "value": "$4.03M",
        "sub": "Jobs with WOs >30 days in status",
        "tone": "crit"
      },
      {
        "label": "Immediate Throughput Opportunity",
        "value": "$888K",
        "sub": "Partial-job value waiting on trailing trades",
        "tone": "good"
      }
    ],
    "kpisPartial": [
      {
        "label": "Partial Jobs",
        "value": "26",
        "sub": "15.1% of In Progress",
        "tone": "warn"
      },
      {
        "label": "Trapped Value",
        "value": "$888K",
        "sub": "Recoverable contract value",
        "tone": "good"
      },
      {
        "label": "Open WOs on Partials",
        "value": "37",
        "sub": "Across 26 jobs",
        "tone": "info"
      },
      {
        "label": "RTS Ready Today",
        "value": "9",
        "sub": "No blocker, dispatch now",
        "tone": "good"
      },
      {
        "label": "Top Trailing Trade",
        "value": "Gutters",
        "sub": "16 open WOs / 16 jobs",
        "tone": "warn"
      }
    ],
    "kpisHolds": [
      {
        "label": "Total Holds",
        "value": "245",
        "sub": "WOs in On Hold status",
        "tone": "crit"
      },
      {
        "label": "Pending Permit",
        "value": "80",
        "sub": "32.7% of all holds",
        "tone": "warn"
      },
      {
        "label": "Pending Sales",
        "value": "26",
        "sub": "Awaiting sales disposition",
        "tone": "warn"
      },
      {
        "label": "Avg Hold Age",
        "value": "27d",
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
        "value": "$4.03M",
        "sub": "Sum of stale value across all reps",
        "tone": "crit"
      },
      {
        "label": "Reps with Stuck Work",
        "value": "58",
        "sub": "Reps carrying any >30d WO",
        "tone": "warn"
      },
      {
        "label": "Top Stuck Rep",
        "value": "$552K",
        "sub": "Highest single-rep stuck value",
        "tone": "warn"
      }
    ],
    "kpisBacklog": [
      {
        "label": "Not Started Jobs",
        "value": "359",
        "sub": "67.6% of book",
        "tone": "info"
      },
      {
        "label": "Not Started Value",
        "value": "$7.27M",
        "sub": "Signed and waiting",
        "tone": "good"
      },
      {
        "label": "Oldest Not Started",
        "value": "173d",
        "sub": "Days in status, oldest job",
        "tone": "crit"
      },
      {
        "label": "Top Branch Concentration",
        "value": "Columbus",
        "sub": "144 jobs (40.1% of backlog)",
        "tone": "warn"
      }
    ],
    "charts": [
      {
        "id": "ch-wo-status",
        "labels": [
          "On Hold",
          "Ready to Schedule",
          "Scheduled",
          "Completed",
          "Requires Additional Service",
          "In Progress"
        ],
        "datasets": [
          {
            "label": "Work Orders",
            "data": [
              245,
              241,
              199,
              33,
              27,
              25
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
          "Dayton",
          "Nashville",
          "Richmond",
          "Raleigh",
          "Knoxville",
          "Greenville",
          "Grand Rapids"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              7,
              19,
              1,
              0,
              1,
              3,
              2,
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
              19,
              5,
              3,
              4,
              6,
              3,
              4,
              4,
              2,
              1,
              0,
              1
            ]
          },
          {
            "label": "On Hold",
            "data": [
              124,
              60,
              22,
              8,
              11,
              2,
              4,
              5,
              5,
              1,
              3,
              0
            ]
          },
          {
            "label": "RTS",
            "data": [
              81,
              102,
              38,
              6,
              2,
              7,
              2,
              3,
              0,
              0,
              0,
              0
            ]
          },
          {
            "label": "Scheduled",
            "data": [
              85,
              29,
              17,
              19,
              17,
              8,
              6,
              3,
              6,
              5,
              3,
              1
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
              100,
              27,
              23,
              18,
              9,
              5
            ]
          },
          {
            "label": "Max Days",
            "data": [
              282,
              378,
              97,
              135,
              97,
              51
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
          "Flat Roof",
          "Metal",
          "Carpentry",
          "Masonry",
          "GAF Solar",
          "Other",
          "Stucco",
          "Painting"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              28,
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
              299,
              241,
              108,
              36,
              14,
              12,
              7,
              7,
              4,
              3,
              3,
              1,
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
              22,
              9,
              3,
              3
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
              10,
              2,
              3,
              8,
              3,
              11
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
          "DC Metro",
          "Cincinnati",
          "Dayton",
          "Raleigh",
          "Nashville",
          "Greenville",
          "Knoxville",
          "Richmond"
        ],
        "datasets": [
          {
            "label": "Jobs",
            "data": [
              144,
              89,
              53,
              18,
              16,
              10,
              8,
              7,
              5,
              5,
              4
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
            316,
            7,
            124,
            81,
            85,
            9,
            10,
            29,
            215,
            5649352.25
          ],
          [
            "Cleveland",
            215,
            19,
            60,
            102,
            29,
            2,
            3,
            30,
            132,
            2973519.71
          ],
          [
            "Detroit Metro",
            81,
            1,
            22,
            38,
            17,
            2,
            1,
            11,
            64,
            1434040.95
          ],
          [
            "Cincinnati",
            37,
            0,
            8,
            6,
            19,
            1,
            3,
            2,
            30,
            545886.86
          ],
          [
            "DC Metro",
            37,
            1,
            11,
            2,
            17,
            4,
            2,
            2,
            29,
            622185.79
          ],
          [
            "Dayton",
            23,
            3,
            2,
            7,
            8,
            1,
            2,
            1,
            16,
            258515.63
          ],
          [
            "Nashville",
            18,
            2,
            4,
            2,
            6,
            2,
            2,
            1,
            13,
            899062.12
          ],
          [
            "Richmond",
            15,
            0,
            5,
            3,
            3,
            1,
            3,
            1,
            9,
            300667.76
          ],
          [
            "Raleigh",
            13,
            0,
            5,
            0,
            6,
            2,
            0,
            0,
            10,
            129192.39
          ],
          [
            "Knoxville",
            7,
            0,
            1,
            0,
            5,
            1,
            0,
            1,
            6,
            125661.9
          ],
          [
            "Greenville",
            6,
            0,
            3,
            0,
            3,
            0,
            0,
            2,
            5,
            52498.25
          ],
          [
            "Grand Rapids",
            2,
            0,
            0,
            0,
            1,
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
            "Pending Permit",
            78,
            16,
            378
          ],
          [
            "Pending Material",
            62,
            31,
            154
          ],
          [
            "Spring Hold",
            50,
            18,
            70
          ],
          [
            "Pending Sales",
            26,
            58,
            150
          ],
          [
            "Homeowner Request",
            24,
            43,
            173
          ],
          [
            "Pending HOA",
            5,
            18,
            40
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
            16,
            16,
            455425.71
          ],
          [
            "Siding",
            14,
            14,
            466279.86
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
          ],
          [
            "Roofing",
            1,
            1,
            30370.53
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
            106
          ],
          [
            "Scheduled",
            72
          ],
          [
            "On Hold",
            58
          ],
          [
            "In Progress",
            3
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
            327,
            28,
            299,
            327,
            8641544.11
          ],
          [
            "Gutters",
            243,
            2,
            241,
            243,
            5703788.71
          ],
          [
            "Siding",
            111,
            3,
            108,
            111,
            2392535.76
          ],
          [
            "Rack Mounted Solar",
            36,
            0,
            36,
            23,
            828137.27
          ],
          [
            "Windows",
            14,
            0,
            14,
            14,
            152265.68
          ],
          [
            "Skylights",
            12,
            0,
            12,
            12,
            265539.9
          ],
          [
            "Flat Roof",
            7,
            0,
            7,
            7,
            154050.56
          ],
          [
            "Metal",
            7,
            0,
            7,
            7,
            370253.44
          ],
          [
            "Carpentry",
            4,
            0,
            4,
            4,
            124634.87
          ],
          [
            "Masonry",
            3,
            0,
            3,
            3,
            81628.4
          ],
          [
            "GAF Solar",
            3,
            0,
            3,
            2,
            118151.92
          ],
          [
            "Other",
            1,
            0,
            1,
            1,
            85489
          ],
          [
            "Stucco",
            1,
            0,
            1,
            1,
            8152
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
            7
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
            "Nick Milliken",
            1,
            1,
            552024.2,
            1,
            1
          ],
          [
            "Gabe Baker",
            3,
            3,
            438186.2,
            1,
            1
          ],
          [
            "Mark Younce",
            10,
            7,
            242968,
            4,
            3
          ],
          [
            "Gary Benedict Jr",
            10,
            9,
            204874.42,
            2,
            1
          ],
          [
            "Rob Blackmore-INACTIVE",
            26,
            10,
            204743.9,
            24,
            2
          ],
          [
            "Frank Butts",
            17,
            10,
            175746.51,
            6,
            1
          ],
          [
            "Frank Drummond",
            22,
            15,
            135801.41,
            11,
            1
          ],
          [
            "Brian Ogrin",
            12,
            8,
            116577.27,
            3,
            1
          ],
          [
            "Justin Koenig",
            9,
            5,
            116518.6,
            4,
            1
          ],
          [
            "Morgan King",
            17,
            9,
            111116.43,
            8,
            2
          ],
          [
            "Tyler Sponseller",
            41,
            27,
            103609.39,
            5,
            1
          ],
          [
            "Tony Seagraves",
            17,
            13,
            87862,
            2,
            1
          ],
          [
            "Luke Allberry",
            9,
            4,
            85489,
            1,
            1
          ],
          [
            "Austin Mitchell",
            10,
            5,
            76275.88,
            5,
            1
          ],
          [
            "Caleb Severance",
            17,
            7,
            74720.83,
            3,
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
            144,
            3197872.17,
            173
          ],
          [
            "Cleveland",
            89,
            1837988.77,
            49
          ],
          [
            "Detroit Metro",
            53,
            1037497.08,
            48
          ],
          [
            "DC Metro",
            18,
            269937.63,
            119
          ],
          [
            "Cincinnati",
            16,
            236594.54,
            77
          ],
          [
            "Dayton",
            10,
            157355.35,
            65
          ],
          [
            "Raleigh",
            8,
            67653.69,
            97
          ],
          [
            "Nashville",
            7,
            206352.48,
            96
          ],
          [
            "Greenville",
            5,
            52498.25,
            9
          ],
          [
            "Knoxville",
            5,
            83834.33,
            15
          ],
          [
            "Richmond",
            4,
            123418.27,
            35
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
            "Job-112457",
            "Michelle  Pullens",
            "Columbus",
            "Siding",
            "Homeowner Request",
            "Mark Daggett",
            173,
            27000
          ],
          [
            "Job-118348",
            "Angie & MIke Fleshman",
            "Columbus",
            "Siding",
            "Pending Sales",
            "Frank Drummond",
            128,
            5273.73
          ],
          [
            "Job-118731",
            "Kaitlyn Valis",
            "DC Metro",
            "Roofing",
            "Homeowner Request",
            "David Poole",
            119,
            9833
          ],
          [
            "Job-116908",
            "Corey and Shemika Hamilton",
            "Raleigh",
            "Roofing",
            "",
            "Trevor Frazier",
            97,
            11805.8
          ],
          [
            "Job-116547",
            "Brandi J Jacobs",
            "Nashville",
            "Roofing",
            "Homeowner Request",
            "Jeff Camp",
            96,
            21659.5
          ],
          [
            "Job-121089",
            "Lisa Churella’miller",
            "Columbus",
            "Gutters",
            "Pending Material",
            "Yosef Kumnegere",
            89,
            21664.28
          ],
          [
            "Job-121746",
            "Brian Bolan",
            "Cincinnati",
            "Rack Mounted Solar",
            "Pending Material",
            "Mark Younce",
            77,
            49896
          ],
          [
            "Job-121961",
            "Karen Davis",
            "Columbus",
            "Rack Mounted Solar",
            "",
            "Sam Scorziell",
            72,
            22398.39
          ],
          [
            "Job-122059",
            "Mary Beth Tighe",
            "Columbus",
            "Windows",
            "Pending Material",
            "Jean Poirier",
            71,
            6780
          ],
          [
            "Job-118674",
            "Bruce Berry",
            "Columbus",
            "Siding",
            "Spring Hold",
            "Brian Ogrin",
            70,
            4950
          ],
          [
            "Job-118872",
            "Tony Fenno",
            "Cincinnati",
            "Gutters",
            "",
            "Alec Arehart",
            70,
            1124
          ],
          [
            "Job-122081",
            "John Niebuhr",
            "Dayton",
            "Roofing",
            "",
            "Darrell Philipps",
            65,
            1350
          ],
          [
            "Job-122490",
            "Adam Huelskamp",
            "Columbus",
            "Skylights",
            "Pending Material",
            "Adam Petulla",
            62,
            45170
          ],
          [
            "Job-122601",
            "Stefan Schochat",
            "Columbus",
            "Rack Mounted Solar",
            "Pending Permit",
            "Mark Younce",
            58,
            63504
          ],
          [
            "Job-122650",
            "Jason Link",
            "Columbus",
            "Rack Mounted Solar",
            "",
            "Mark Younce",
            58,
            85720
          ]
        ]
      }
    ],
    "computedExtras": {
      "permitsByBranch": [
        {
          "branch": "Cleveland",
          "permits": 30
        },
        {
          "branch": "Columbus",
          "permits": 29
        },
        {
          "branch": "Detroit Metro",
          "permits": 11
        },
        {
          "branch": "Cincinnati",
          "permits": 2
        },
        {
          "branch": "DC Metro",
          "permits": 2
        },
        {
          "branch": "Greenville",
          "permits": 2
        },
        {
          "branch": "Dayton",
          "permits": 1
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
          "branch": "Knoxville",
          "permits": 1
        }
      ]
    },
    "actionPlan": {
      "strategicGoal": "Convert $888K of trapped partial-job revenue into billable revenue, reduce $4.03M of at-risk contract value, and clear the not-started backlog without adding headcount.",
      "immediate": [
        "Dispatch the 9 RTS WOs sitting on partial jobs. No blocker, no hold, just dispatch.",
        "Re-dispatch the 27 RAS WOs (oldest at 97 days). These are pure re-work fastballs.",
        "Gutters sweep: 16 open WOs across 16 partial jobs blocking $455K. Highest single-trade leverage in the book.",
        "Cleveland permit sweep: 30 pending-permit WOs concentrated at one branch. AHJ-relations problem, not a company-wide one.",
        "Close out the 4 zombie jobs (all WOs Completed, parent still In Progress). Pure paperwork."
      ],
      "structural": [
        "Stand up a partial-job dispatch SLA: any job that crosses 14 days with at least one Completed WO and at least one open WO triggers a daily stand-up review.",
        "Add a Permit Aging escalation path: any pending-permit WO over 14 days routes to the branch GM with a daily AHJ touchpoint requirement.",
        "Trade-specific dispatch surge for the dominant trailing trade (currently Gutters): evaluate whether sub-fleet expansion or schedule re-balance moves the number faster than headcount.",
        "Pending Sales disposition cadence: weekly meeting with the top stuck reps to triage. Most are dispositions, not deals to lose.",
        "Not-Started intake review: 359 jobs ($7.27M) sit waiting. Audit the dispatch trigger so jobs do not languish post-signature."
      ],
      "cadence": [
        "Weekly Monday Action Plan refresh: re-baseline the Immediate list every 7 days.",
        "Daily branch standup includes the Permit Aging report and any RAS WO over 30 days.",
        "Bi-weekly partial-job review: walk the trailing-trades table with the production scheduler.",
        "Monthly Salesperson View read: surface the top stuck reps to sales leadership for joint disposition.",
        "Quarterly Trade Analysis read: validate that Roofing-to-Gutters cadence still matches install volume."
      ],
      "bottomLine": "The book is healthy in volume terms. The drag is in the middle of the funnel: partial jobs trap $888K, holds are concentrated in permits, and the not-started cohort needs an intake audit. The fix list is operational, not strategic. The top three workstreams (RTS dispatch, RAS re-dispatch, permit sweep) move the number without adding headcount."
    }
  }
};
