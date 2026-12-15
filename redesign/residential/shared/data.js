/* AUTO-GENERATED — do not edit. Generated 2026-12-15T14:04:28.042Z (residential) */
window.FZ = window.FZ || {};
window.FZ.data = {
  "_meta": {
    "builtAt": "2026-12-15T14:04:28.042Z",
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
        "elapsedMs": 170,
        "builtAt": "2026-12-15T14:04:28.042Z"
      },
      {
        "id": "sales-overview",
        "version": "1.0-rules-encoded",
        "elapsedMs": 727,
        "builtAt": "2026-12-15T14:04:28.042Z"
      },
      {
        "id": "revenue-forecast",
        "version": "V5-baseline-2026-05-04-shell-1.1",
        "elapsedMs": 2340,
        "builtAt": "2026-12-15T14:04:28.042Z"
      },
      {
        "id": "backlog",
        "version": "1.0-rules-encoded",
        "elapsedMs": 21,
        "builtAt": "2026-12-15T14:04:28.042Z"
      }
    ]
  },
  "INSTALLS_YTD": {
    "_source": "calculator/installs-ytd.js v1.0-rules-encoded",
    "title": "Residential Installs YTD",
    "subtitle": "Invoiced Jobs - Jan 06, 2026 - Dec 14, 2026 - De-Duplicated at Job Level - 4,909 Jobs - 14 Markets - 35 PMs",
    "generated": "2026-12-15",
    "headerMeta": {
      "trueRevenue": 95903246.07,
      "uniqueJobs": 4909,
      "markets": 14,
      "pms": 35,
      "medianComplete": 28.5,
      "avgStart": 26.8,
      "multiTradeJobs": 1771,
      "singleTradeJobs": 3138,
      "multiTradePct": 36.1,
      "lastBuild": "2026-12-15T14:04:28.042Z"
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
        "value": "$95.90M",
        "sub": "4,909 unique jobs invoiced"
      },
      {
        "label": "Avg Contract Value",
        "value": "$19,536",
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
        "value": "1,771",
        "sub": "36.1% of book"
      },
      {
        "label": "Single-Trade Jobs",
        "value": "3,138",
        "sub": "63.9% of book"
      }
    ],
    "kpisMultiTrade": [
      {
        "label": "Multi-Trade Avg Contract",
        "value": "$24,245",
        "sub": "+43.6% vs single-trade"
      },
      {
        "label": "Single-Trade Avg Contract",
        "value": "$16,879",
        "sub": "Baseline ticket"
      },
      {
        "label": "Completion Time Gap",
        "value": "+20.2d",
        "sub": "MT 42.6d vs ST 22.4d"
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
        "rev": 5307648.64,
        "jobs": 259,
        "med": 38.6,
        "start": 30.2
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
              5307648.64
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
              259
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
              38.6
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
              30.2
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
              1771
            ]
          },
          {
            "label": "Single-Trade",
            "data": [
              3138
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
              1117,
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
              31,
              48.1,
              31.3,
              38.6,
              41.2,
              29.2,
              31.2,
              21.6,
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
              47.4,
              44.5,
              65.6,
              22.1,
              25.6,
              35.6,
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
              15,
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
              37129928.6,
              13029842.87,
              8507361.78,
              6975993.94,
              6171690.04,
              5205397.1,
              4966318.44,
              4246049.72,
              3170376.02,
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
              19.7,
              21.5,
              28.5,
              26.5,
              22.4,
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
              7797918.07,
              7630839.42,
              6323322.21,
              5730845.78,
              5692642.67,
              5110628.09,
              4603019.24,
              4536938.59,
              4195299.31,
              3744507.6,
              3337616.58,
              3330994.44,
              3216593.56,
              3162645.44,
              3033517.03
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
          "Austin Weingartner-INACTIVE",
          "Chad Williams",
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
                "y": 7797918.07,
                "wos": 511,
                "name": "Mason Bryant"
              },
              {
                "x": 29.6,
                "y": 7630839.42,
                "wos": 484,
                "name": "Eric Isakov"
              },
              {
                "x": 33.5,
                "y": 6323322.21,
                "wos": 441,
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
                "y": 5692642.67,
                "wos": 628,
                "name": "Drew Bailey"
              },
              {
                "x": 34,
                "y": 5110628.09,
                "wos": 314,
                "name": "Brandon Skrzypek"
              },
              {
                "x": 30.7,
                "y": 4603019.24,
                "wos": 385,
                "name": "Joseph Yager"
              },
              {
                "x": 21.6,
                "y": 4536938.59,
                "wos": 324,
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
                "y": 3337616.58,
                "wos": 190,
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
                "y": 3216593.56,
                "wos": 240,
                "name": "Kaden Carter"
              },
              {
                "x": 29.5,
                "y": 3162645.44,
                "wos": 202,
                "name": "Malik Ford"
              },
              {
                "x": 20.7,
                "y": 3033517.03,
                "wos": 267,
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
                "x": 28.5,
                "y": 994104.98,
                "wos": 69,
                "name": "Austin Weingartner-INACTIVE"
              },
              {
                "x": 49.7,
                "y": 992955.23,
                "wos": 70,
                "name": "Chad Williams"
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
              67771484.1,
              17048315.5,
              5608910.93,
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
              63142.61,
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
              49.5,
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
          "Amanda Wade - INACTIVE",
          "Ethan Wolfe",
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
              1454,
              1214,
              508,
              514,
              454,
              309,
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
          "Amanda Wade - INACTIVE",
          "Ethan Wolfe",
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
              32.1,
              24.5,
              28.5,
              23.6,
              29.5,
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
          "Amanda Wade - INACTIVE",
          "Ethan Wolfe",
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
              41.7,
              29.2,
              35,
              35.3,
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
          "Amanda Wade - INACTIVE",
          "Ethan Wolfe",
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
                "x": 32.1,
                "y": 20003.44,
                "jobs": 1454,
                "name": "Brandon Vera"
              },
              {
                "x": 24.5,
                "y": 19765.94,
                "jobs": 1214,
                "name": "David Schwan"
              },
              {
                "x": 28.5,
                "y": 19728.27,
                "jobs": 508,
                "name": "Allison Webb"
              },
              {
                "x": 23.6,
                "y": 17088.59,
                "jobs": 514,
                "name": "Amanda Wade - INACTIVE"
              },
              {
                "x": 29.5,
                "y": 19289.86,
                "jobs": 454,
                "name": "Ethan Wolfe"
              },
              {
                "x": 30.6,
                "y": 20054.78,
                "jobs": 309,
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
            1853,
            37129928.6,
            20037.74,
            30.7,
            27.9,
            37.6,
            47.4,
            21.6
          ],
          [
            "Detroit Metro",
            690,
            13029842.87,
            18883.83,
            30.5,
            33.5,
            31,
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
            329,
            6171690.04,
            18758.94,
            19.7,
            20.2,
            38.6,
            25.6,
            15
          ],
          [
            "Richmond",
            238,
            5205397.1,
            21871.42,
            21.5,
            16.7,
            41.2,
            35.6,
            13.6
          ],
          [
            "Cincinnati",
            257,
            4966318.44,
            19324.2,
            28.5,
            24.4,
            29.2,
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
            185,
            3170376.02,
            17137.17,
            22.4,
            20.9,
            21.6,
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
            511,
            439,
            7797918.07,
            15260.11,
            32.5,
            24.2
          ],
          [
            "Eric Isakov",
            484,
            397,
            7630839.42,
            15766.2,
            29.6,
            24.6
          ],
          [
            "Richard Williams",
            441,
            395,
            6323322.21,
            14338.6,
            33.5,
            27.7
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
            628,
            560,
            5692642.67,
            9064.72,
            34.7,
            25.8
          ],
          [
            "Brandon Skrzypek",
            314,
            298,
            5110628.09,
            16275.89,
            34,
            31.7
          ],
          [
            "Joseph Yager",
            385,
            298,
            4603019.24,
            11955.89,
            30.7,
            22.9
          ],
          [
            "Alex Dubanoski",
            324,
            233,
            4536938.59,
            14002.9,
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
            190,
            175,
            3337616.58,
            17566.4,
            27.5,
            24.5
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
            240,
            190,
            3216593.56,
            13402.47,
            22.4,
            21.1
          ],
          [
            "Malik Ford",
            202,
            193,
            3162645.44,
            15656.66,
            29.5,
            30.7
          ],
          [
            "Galo Munive",
            267,
            207,
            3033517.03,
            11361.49,
            20.7,
            22.7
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
            70,
            51,
            992955.23,
            14185.07,
            49.7,
            20.4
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
            4395,
            67771484.1,
            15420.13,
            28.5
          ],
          [
            "Gutters",
            1795,
            17048315.5,
            9497.67,
            37.4
          ],
          [
            "Siding",
            579,
            5608910.93,
            9687.24,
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
            8,
            63142.61,
            7892.83,
            49.5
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
            1454,
            29085006.49,
            20003.44,
            "32.1d",
            "28d",
            39.7,
            20003.44
          ],
          [
            "David Schwan",
            1214,
            23995845.48,
            19765.94,
            "24.5d",
            "24d",
            31.7,
            19765.94
          ],
          [
            "Allison Webb",
            508,
            10021962.3,
            19728.27,
            "28.5d",
            "22.4d",
            41.7,
            19728.27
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
            "Ethan Wolfe",
            454,
            8757595.69,
            19289.86,
            "29.5d",
            "23.2d",
            35,
            19289.86
          ],
          [
            "Thomas Hayes",
            309,
            6196928.28,
            20054.78,
            "30.6d",
            "30.6d",
            35.3,
            20054.78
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
            87,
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
            508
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
            308,
            99,
            160,
            21,
            0,
            7,
            0,
            30,
            0,
            15,
            224,
            1454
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
            90,
            6,
            1214
          ],
          [
            "Ethan Wolfe",
            4,
            43,
            206,
            0,
            2,
            195,
            4,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            454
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
            95,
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
            309
          ],
          [
            "Total",
            257,
            459,
            1853,
            329,
            231,
            690,
            37,
            1,
            115,
            177,
            30,
            307,
            185,
            238,
            4909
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
        "DC Metro hits 19.7-day median complete and a $18,759 average contract on 329 jobs.",
        "Multi-trade jobs carry a $24,245 average contract versus $16,879 for single-trade, a 44% revenue lift per job.",
        "Nashville is the best-balanced market: 20.4-day median complete, 31.3% multi-trade attach, $22,723 average contract on 307 jobs."
      ]
    }
  },
  "SALES_OVERVIEW": {
    "_source": "calculator/sales-overview.js v1.0-rules-encoded",
    "title": "Residential Sales Overview",
    "subtitle": "YTD 2026",
    "lastSigned": "2026-12-14",
    "ytdDays": 348,
    "rowCount": 6066,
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
        "value": "$104.19M",
        "sub": "6,066 signed contracts across 13 markets"
      },
      {
        "label": "Sold",
        "value": "$102.24M",
        "sub": "5,958 deals | 98.2% of signed contracts"
      },
      {
        "label": "Production Review",
        "value": "$1.58M",
        "sub": "85 deals | Ops Review, PM Review, Contracted"
      },
      {
        "label": "Kicked Back",
        "value": "$286K",
        "sub": "17 deals | 0.3% of signed contracts",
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
        "value": "$17,176",
        "sub": "Median: $15,997 | Install avg: $19,616"
      },
      {
        "label": "Organization",
        "value": "193 Reps",
        "sub": "13 active markets"
      },
      {
        "label": "Annualized Sales Rate",
        "value": "~$109.28M",
        "sub": "Based on 348 days YTD"
      },
      {
        "label": "Install vs Repair",
        "value": "85.7% / 14.2%",
        "sub": "5,201 installs | 862 repairs"
      }
    ],
    "pipelineBuckets": [
      {
        "label": "Sold",
        "count": 5958,
        "amount": 102244266.48
      },
      {
        "label": "Production Review",
        "count": 85,
        "amount": 1583269.02
      },
      {
        "label": "Kicked Back",
        "count": 17,
        "amount": 285572.57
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
        "amount": 11265862.19,
        "installs": 519,
        "repairs": 85,
        "avgDeal": 18652,
        "repairPct": 14.1,
        "installAvg": 21241,
        "repairAvg": 2847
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
        "count": 419,
        "amount": 7123519.15,
        "installs": 355,
        "repairs": 63,
        "avgDeal": 17001,
        "repairPct": 15,
        "installAvg": 19620,
        "repairAvg": 2015
      },
      {
        "key": "2026-12",
        "label": "December",
        "count": 178,
        "amount": 2549544.45,
        "installs": 136,
        "repairs": 40,
        "avgDeal": 14323,
        "repairPct": 22.5,
        "installAvg": 17230,
        "repairAvg": 4440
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
        "2026-11": 2567812.24,
        "2026-12": 616231.43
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
        "2026-09": 4818499.93,
        "2026-10": 5432391.73,
        "2026-11": 2956488.39,
        "2026-12": 471248.25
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
        "2026-12": 289669.88
      }
    },
    "jobTypeTotals": [
      {
        "jobType": "Insurance",
        "count": 2286,
        "amount": 47489918.74,
        "avg": 20774
      },
      {
        "jobType": "Retail-No Financing",
        "count": 3026,
        "amount": 41004658.5,
        "avg": 13551
      },
      {
        "jobType": "Retail-Financing",
        "count": 649,
        "amount": 13808575.06,
        "avg": 21277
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
        "count": 100,
        "amount": 1484434.05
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
        "amount": 1299882.17
      },
      {
        "w": 50,
        "count": 88,
        "amount": 1266296.19
      },
      {
        "w": 51,
        "count": 9,
        "amount": 174191.2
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
          41096905.79,
          2243,
          18322,
          1937,
          305,
          13.6,
          11
        ],
        [
          "Detroit Metro",
          14301049.95,
          895,
          15979,
          731,
          164,
          18.3,
          5
        ],
        [
          "Cleveland",
          11724748.71,
          700,
          16750,
          605,
          93,
          13.3,
          16
        ],
        [
          "Nashville",
          6965115.86,
          386,
          18044,
          302,
          84,
          21.8,
          5
        ],
        [
          "DC Metro",
          6295069.93,
          440,
          14307,
          337,
          103,
          23.4,
          8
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
          5153024.85,
          320,
          16103,
          281,
          39,
          12.2,
          5
        ],
        [
          "Dayton",
          4363670.61,
          266,
          16405,
          234,
          32,
          12,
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
          2802858.15,
          211,
          13284,
          189,
          22,
          10.4,
          5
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
          "opps": 3747,
          "soldAmt": 23075782.25,
          "closePct": 42.2,
          "nsli": 6158
        },
        {
          "branch": "Detroit",
          "opps": 1679,
          "soldAmt": 10907084.44,
          "closePct": 44.1,
          "nsli": 6496
        },
        {
          "branch": "Cleveland",
          "opps": 1285,
          "soldAmt": 7048089.03,
          "closePct": 36,
          "nsli": 5485
        },
        {
          "branch": "DC Metro",
          "opps": 1109,
          "soldAmt": 4183135.86,
          "closePct": 31.2,
          "nsli": 3772
        },
        {
          "branch": "Cincinnati",
          "opps": 862,
          "soldAmt": 3979757.15,
          "closePct": 31.9,
          "nsli": 4617
        },
        {
          "branch": "Nashville",
          "opps": 596,
          "soldAmt": 3819622.86,
          "closePct": 43.1,
          "nsli": 6409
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
          "opps": 458,
          "soldAmt": 1800899.59,
          "closePct": 33.2,
          "nsli": 3932
        },
        {
          "branch": "Richmond",
          "opps": 206,
          "soldAmt": 1462502.68,
          "closePct": 39.8,
          "nsli": 7100
        },
        {
          "branch": "Greenville",
          "opps": 234,
          "soldAmt": 1352672.34,
          "closePct": 38,
          "nsli": 5781
        },
        {
          "branch": "Knoxville",
          "opps": 151,
          "soldAmt": 991076.27,
          "closePct": 44.4,
          "nsli": 6563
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
        "opps": 10940,
        "soldAmt": 61255394.57,
        "closePct": 38.7,
        "nsli": 5599
      },
      "source": "Closing Percent By Branch-2026-12-15-09-00-06.xlsx",
      "format": "per-opportunity"
    },
    "marketKickbacks": [
      {
        "market": "Cleveland",
        "kicked": 4,
        "kickedAmount": 91853.36
      },
      {
        "market": "Nashville",
        "kicked": 3,
        "kickedAmount": 70075.39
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
      },
      {
        "market": "Detroit Metro",
        "kicked": 2,
        "kickedAmount": 46547
      },
      {
        "market": "Columbus",
        "kicked": 1,
        "kickedAmount": 0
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
        "amount": 2690060.14,
        "count": 171,
        "avg": 15731,
        "medDays": 3,
        "jt": {
          "Retail-No Financing": 98,
          "Retail-Financing": 28,
          "Insurance": 43
        },
        "installs": 157,
        "repairs": 14
      },
      {
        "name": "Kevin Ditty",
        "amount": 2562145.12,
        "count": 127,
        "avg": 20174,
        "medDays": 3,
        "jt": {
          "Retail-No Financing": 74,
          "Insurance": 17,
          "Retail-Financing": 35
        },
        "installs": 105,
        "repairs": 22
      },
      {
        "name": "Brian Ogrin",
        "amount": 2362587.81,
        "count": 84,
        "avg": 28126,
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
        "amount": 2043617.33,
        "count": 159,
        "avg": 12853,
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
        "amount": 1871494.53,
        "count": 87,
        "avg": 21511,
        "medDays": 2,
        "jt": {
          "Retail-No Financing": 59,
          "Retail-Financing": 25,
          "Insurance": 2
        },
        "installs": 77,
        "repairs": 10
      },
      {
        "name": "Dave Norris",
        "amount": 1841787.75,
        "count": 136,
        "avg": 13543,
        "medDays": 14,
        "jt": {
          "Insurance": 49,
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
          "Retail-Financing": 22
        },
        "installs": 89,
        "repairs": 15
      },
      {
        "name": "Derrick Sieber",
        "amount": 1686753.86,
        "count": 120,
        "avg": 14056,
        "medDays": 9,
        "jt": {
          "Insurance": 39,
          "Retail-No Financing": 76,
          "Retail-Financing": 4
        },
        "installs": 82,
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
        "name": "Mina Khalil",
        "medDays": 2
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
          "count": 2823
        },
        {
          "label": "Retail-Fin",
          "median": 3,
          "mean": 17,
          "count": 634
        },
        {
          "label": "Insurance",
          "median": 27,
          "mean": 62,
          "count": 2134
        },
        {
          "label": "Repair",
          "median": 3,
          "mean": 15,
          "count": 794
        },
        {
          "label": "Install",
          "median": 10,
          "mean": 41,
          "count": 4889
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
          "market": "Raleigh",
          "median": 5,
          "mean": 43,
          "count": 205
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
          "count": 317
        },
        {
          "market": "Nashville",
          "median": 5,
          "mean": 22,
          "count": 369
        },
        {
          "market": "DC Metro",
          "median": 8,
          "mean": 41,
          "count": 419
        },
        {
          "market": "Columbus",
          "median": 11,
          "mean": 39,
          "count": 2056
        },
        {
          "market": "Dayton",
          "median": 13,
          "mean": 42,
          "count": 256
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
      "recent4WkAvg": 924946.27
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
      "generatedAt": "2026-12-14T09:04:23-05:00",
      "modelRunDate": "2026-12-11",
      "fiscalYear": 2026,
      "gap": {
        "fullYearBudget": 123956895,
        "invoicedYtd": 96376591,
        "stillToInvoice": 27580304,
        "daysRemaining": 20,
        "weeksRemaining": 3
      },
      "bridge": {
        "rows": [
          {
            "label": "In Progress",
            "amount": 6685278,
            "convertPct": 69.7,
            "lands": 4658320,
            "note": "Already installing. Needs completion and billing only."
          },
          {
            "label": "Not Started",
            "amount": 7408417,
            "convertPct": 30.7,
            "lands": 2275178,
            "note": "Sold and processed, awaiting schedule. Throughput decides this."
          },
          {
            "label": "Sold Not Processed",
            "amount": 983217,
            "convertPct": 30.7,
            "lands": 301953,
            "note": "Signed but not yet a job. Processing delay is pure lost time."
          }
        ],
        "alreadySoldLands": 7235451,
        "mustBeNewlySoldNet": 20344853,
        "mustBeNewlySoldGross": 127420794,
        "meanCapturePct": 16
      },
      "sellingWindow": {
        "weeks": [
          {
            "weekStart": "12/11/2026",
            "daysToYearEnd": 20,
            "capturePct": 30.7,
            "valueOfOneMillion": 307107
          },
          {
            "weekStart": "12/18/2026",
            "daysToYearEnd": 13,
            "capturePct": 14.8,
            "valueOfOneMillion": 148446
          },
          {
            "weekStart": "12/25/2026",
            "daysToYearEnd": 6,
            "capturePct": 2.4,
            "valueOfOneMillion": 23691
          }
        ],
        "belowThreeQuartersFrom": "12/11/2026",
        "belowHalfFrom": "12/11/2026"
      },
      "pullForward": {
        "backlogTotal": 15076913,
        "perDay": 369626,
        "perWeek": 1705317,
        "leverageCurve": [
          {
            "daysBeforeYearEnd": 20,
            "onDate": "12/11/2026",
            "worthPerDay": 369626
          },
          {
            "daysBeforeYearEnd": 14,
            "onDate": "12/17/2026",
            "worthPerDay": 332100
          },
          {
            "daysBeforeYearEnd": 7,
            "onDate": "12/24/2026",
            "worthPerDay": 415378
          }
        ],
        "strandedBacklog": 7841462,
        "completedAwaitingInvoice": {
          "total": 1634208,
          "jobs": 77,
          "medianAgeDays": 5,
          "agingBuckets": [
            {
              "bucket": "0-15 days",
              "jobs": 52,
              "amount": 1027494
            },
            {
              "bucket": "15-30 days",
              "jobs": 8,
              "amount": 166197
            },
            {
              "bucket": "30-60 days",
              "jobs": 10,
              "amount": 344389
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
              "jobs": 24,
              "amount": 631970
            },
            {
              "reason": "Ready to Invoice",
              "jobs": 34,
              "amount": 622307
            },
            {
              "reason": "Accounting Kickback",
              "jobs": 12,
              "amount": 273065
            },
            {
              "reason": "Unspecified",
              "jobs": 6,
              "amount": 67559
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
        "requiredPerWeek": 42473598,
        "demonstratedPerWeek": 1371804,
        "liftRequiredPct": 2996.2,
        "trendPerWeek": -226219
      },
      "scenarios": [
        {
          "name": "Hold current pace",
          "weeklySales": 1371804,
          "newSalesRevenue": 657094,
          "landsAt": 104269135,
          "note": "Trailing 4-week average, carried flat."
        },
        {
          "name": "Stretch +15%",
          "weeklySales": 1577575,
          "newSalesRevenue": 755658,
          "landsAt": 104367699,
          "note": "Ambitious but inside what the team has produced before."
        },
        {
          "name": "Required to hit plan",
          "weeklySales": 42473598,
          "newSalesRevenue": 20344853,
          "landsAt": 123956895,
          "note": "What closing the full gap by selling alone would take."
        }
      ],
      "modelComparison": {
        "v5FullYear": 93007274,
        "paceLandingZone": 104269135,
        "note": "V5 is the forecast of record. The pace landing zone runs higher because these conversion rates are drawn from jobs that did invoice and because V5 also carries a declining sales trend."
      },
      "verdict": {
        "band": "not-reachable",
        "headline": "Plan is not reachable by selling alone. Closing the gap needs a production pull-forward, a budget reset, or both.",
        "reasons": [
          "Required $42,473,598/wk against a demonstrated $1,371,804/wk, a 2996% lift.",
          "Sales are trending down $226,219 per week, not flat.",
          "After 12/11/2026, under 75% of what is sold still invoices this year.",
          "$7,235,451 of the gap is already sold and needs production, not selling."
        ]
      }
    },
    "commentary": {
      "whatsWorking": [
        "Sales Trajectory: Monthly sales moved from January $3.26M to December $2.55M (-22%). Annualized run rate: $109.28M.",
        "Premium Deal Types: Insurance averages $20,774 per deal. Retail-Financing averages $21,277 (highest per-deal value). Retail-No Financing averages $13,551 (the volume engine).",
        "Sold Conversion: 5,958 of 6,066 signed contracts (98.2%) have made it to Sold status for $102.24M in confirmed sales."
      ],
      "whatNeedsAttention": [
        "Kickback Concentration: Cleveland has the most kickbacks (4, $92K). Total company kickbacks: 17 worth $286K.",
        "Production Review Queue: 85 deals worth $1.58M sitting in Production Review. Watch for backlog growth, it delays revenue recognition."
      ],
      "criticalRisks": [
        "Cleveland Kickback Concentration drives the company's largest single-market rework volume.",
        "Pipeline kickbacks company-wide: 17 kickbacks totaling $286K.",
        "Production Review backlog: 85 deals ($1.58M)."
      ],
      "strengthsToAmplify": [
        "Retail Velocity: 4d median close on 3,457 retail deals.",
        "Insurance Density: $20,774 avg on 2,286 deals = $47.49M; +20% lift = ~$9.50M.",
        "Financing Lifts Ticket: Retail-Financing averages $21,277, highest per-deal value."
      ],
      "fixList": [
        "Cleveland Pipeline Kickback Intervention, pull every kickback and categorize root cause.",
        "Production Review Bottleneck, 85 deals; add temporary PM capacity.",
        "Financing Push, 649 financing deals YTD (10.7%) at $21,277 avg. Target 15% mix."
      ],
      "actionPlan": {
        "thisWeek": [
          "Cleveland Pipeline Kickback Review, meet with branch leadership.",
          "Production Review Surge Plan, 85 deals ($1.58M) in queue."
        ],
        "thisMonth": [
          "Supplement Escalation SOP, 7/14/30 day cadence with carrier escalation.",
          "Completed-to-Billing SLA, 100% invoiced within 21 days.",
          "Repair Triage Pilot in markets where repair rate exceeds 25%.",
          "Financing Training, peer training led by top financing reps. Target 15% mix."
        ],
        "thisQuarter": [
          "Add Kickback Reason field to accounting workflow.",
          "Repair Business Decision, 862 repairs YTD at ~$2,447 avg.",
          "Ops Capacity Planning, December hit 178 deals; summer typically exceeds spring."
        ]
      }
    }
  },
  "REVENUE_FORECAST": {
    "title": "Residential Revenue Forecast",
    "subtitle": "V5 Model with Job Type Analysis · Data as of December 14, 2026",
    "runDate": "December 14, 2026",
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
        "value": "$102.1M",
        "sub": "Jobs processed into system"
      },
      {
        "label": "Invoiced YTD",
        "value": "$97.36M",
        "sub": "NetSuite AR · 5437 invoices booked"
      },
      {
        "label": "4-Week Avg Weekly Sales",
        "value": "$1.3M",
        "sub": "Trend: -216,442/week"
      },
      {
        "label": "Current Week (Projected)",
        "value": "$1.1M",
        "sub": "WTD: $180K"
      },
      {
        "label": "Annual Forecast",
        "value": "$104.6M",
        "sub": "Model invoiced revenue"
      },
      {
        "label": "Annual Budget",
        "value": "$125.9M",
        "sub": "Board plan · full year"
      },
      {
        "label": "Forecast vs Budget",
        "value": "-$21.3M",
        "sub": "16.9% under plan"
      },
      {
        "label": "Active Pipeline",
        "value": "$15.1M",
        "sub": "Backlog + IP + SNP"
      }
    ],
    "execSummary": {
      "budget": 125890005.2103,
      "modelAnnualInvoiced": 104557853.5217,
      "gap": 21332151.6886,
      "narrative": "The V5 model projects $104.6M in annual invoiced revenue against a $125.9M plan. The challenge is timing, not volume: Q1 ramped slowly so Q2 invoicing will lag. If the current weekly pace of $1.3M holds, H2 should catch up as earlier sales convert to invoiced revenue."
    },
    "monthRevenue": {
      "april": {
        "invoiced": 8405959.810000002,
        "wipChange": -9546827.73,
        "netRevenue": -1140867.919999998,
        "beginningWip": 9546827.73,
        "endingWip": 0,
        "materialCost": 3168312.4003,
        "laborCost": 1928800.0564,
        "grossProfit": -4608059.3567,
        "grossMarginPct": -942.2411
      },
      "may": {
        "invoiced": 8564976.120000001,
        "wipChange": 0,
        "netRevenue": 8564976.120000001,
        "beginningWip": 0,
        "endingWip": 0,
        "materialCost": 3377754.8323,
        "laborCost": 2056304.0786,
        "grossProfit": 6083290.2509,
        "grossMarginPct": 52.8185
      }
    },
    "weeklyTargetsHeader": {
      "avgWeeklyNeed": 2014064.4879,
      "recent4WkAvg": 1338686.965,
      "gap": 675377.5229,
      "productionAvgWeeklyNeed": 2056967.1392,
      "productionCycleStart": 14,
      "productionCycleComplete": 7,
      "productionTotalCycle": 21
    },
    "budgetRecoveryHeader": {
      "fullYearBudget": 125890005.2103,
      "gap": 23321879.5199,
      "upliftPct": -21.2,
      "aprilGap": 22520.2688,
      "q1OriginalBudget": 115821692.371,
      "q1Actual": 92522333.12,
      "q1Shortfall": 23299359.251,
      "recoveryRatio": 1
    },
    "profitabilitySummary": {
      "combinedGP": 66917378.1,
      "combinedGP_pct": 39.5623,
      "combinedRevenue": 169144507.77,
      "y2025_GP_pct": 41.5226,
      "y2025_revenue": 73918841.17,
      "y2025_jobs": 3480,
      "y2026_GP_pct": 38.0405,
      "y2026_revenue": 95225666.6,
      "y2026_jobs": 4858,
      "materialCost": 63275670.58,
      "laborCost": 38520859.55,
      "commissions": 14531444.75,
      "materialPctContract": 37.4092,
      "laborPctContract": 22.7739,
      "commissionPctContract": 8.5911
    },
    "pipelineSnapshot": {
      "stages": [
        {
          "label": "New Sales",
          "subtitle": "83 jobs · 3d avg",
          "value": 1519066.24,
          "jobs": 83,
          "color": "#3b82f6",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 26,
              "value": 627273.55
            },
            {
              "market": "Cleveland",
              "jobs": 13,
              "value": 223849.96
            },
            {
              "market": "Detroit Metro",
              "jobs": 12,
              "value": 208240
            },
            {
              "market": "Richmond",
              "jobs": 8,
              "value": 192098.3
            },
            {
              "market": "DC Metro",
              "jobs": 8,
              "value": 75202.22
            },
            {
              "market": "Nashville",
              "jobs": 4,
              "value": 70575.39
            },
            {
              "market": "Cincinnati",
              "jobs": 5,
              "value": 51347
            },
            {
              "market": "Dayton",
              "jobs": 4,
              "value": 41759.24
            },
            {
              "market": "Raleigh",
              "jobs": 2,
              "value": 16367
            },
            {
              "market": "Knoxville",
              "jobs": 1,
              "value": 12353.58
            }
          ],
          "avgDays": 2.9,
          "medianDays": 1
        },
        {
          "label": "Backlog",
          "subtitle": "354 jobs · 34d avg",
          "value": 7389433.23,
          "jobs": 354,
          "color": "#f97316",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 145,
              "value": 3301868.84
            },
            {
              "market": "Cleveland",
              "jobs": 84,
              "value": 1778253.88
            },
            {
              "market": "Detroit Metro",
              "jobs": 45,
              "value": 963777.02
            },
            {
              "market": "DC Metro",
              "jobs": 21,
              "value": 310547.54
            },
            {
              "market": "Cincinnati",
              "jobs": 18,
              "value": 257638.6
            },
            {
              "market": "Nashville",
              "jobs": 8,
              "value": 229998.48
            },
            {
              "market": "Dayton",
              "jobs": 9,
              "value": 168117.35
            },
            {
              "market": "Raleigh",
              "jobs": 10,
              "value": 131833.25
            },
            {
              "market": "Richmond",
              "jobs": 5,
              "value": 123419.27
            },
            {
              "market": "Knoxville",
              "jobs": 4,
              "value": 71480.75
            },
            {
              "market": "Greenville",
              "jobs": 5,
              "value": 52498.25
            }
          ],
          "avgDays": 34.2,
          "medianDays": 26
        },
        {
          "label": "In Progress",
          "subtitle": "180 jobs",
          "value": 6232991.62,
          "jobs": 180,
          "color": "#22c55e",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 72,
              "value": 2535168.34
            },
            {
              "market": "Cleveland",
              "jobs": 48,
              "value": 1263075.76
            },
            {
              "market": "Nashville",
              "jobs": 5,
              "value": 669063.64
            },
            {
              "market": "Detroit Metro",
              "jobs": 14,
              "value": 617357.87
            },
            {
              "market": "DC Metro",
              "jobs": 10,
              "value": 329643.25
            },
            {
              "market": "Richmond",
              "jobs": 10,
              "value": 313363.77
            },
            {
              "market": "Cincinnati",
              "jobs": 13,
              "value": 291167.32
            },
            {
              "market": "Dayton",
              "jobs": 4,
              "value": 95701
            },
            {
              "market": "Raleigh",
              "jobs": 1,
              "value": 41947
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
          "subtitle": "58 jobs",
          "value": 1209869.36,
          "jobs": 58,
          "color": "#a855f7",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 23,
              "value": 436131.86
            },
            {
              "market": "Richmond",
              "jobs": 8,
              "value": 259269.01
            },
            {
              "market": "Cleveland",
              "jobs": 9,
              "value": 233293.22
            },
            {
              "market": "Knoxville",
              "jobs": 5,
              "value": 83097.89
            },
            {
              "market": "Detroit Metro",
              "jobs": 4,
              "value": 80740
            },
            {
              "market": "Dayton",
              "jobs": 2,
              "value": 49430
            },
            {
              "market": "Cincinnati",
              "jobs": 3,
              "value": 32202.91
            },
            {
              "market": "Grand Rapids",
              "jobs": 1,
              "value": 31801.93
            },
            {
              "market": "Raleigh",
              "jobs": 1,
              "value": 3298.48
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
      "totalValue": 16351360.45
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
            16351360.45,
            10113960.9,
            7222573.1566,
            -979151.9034
          ],
          [
            "May 2026",
            14117621.6688,
            16351360.45,
            11714245.78,
            9708859.5002,
            -4408762.1686
          ],
          [
            "Jun 2026",
            14800571.2162,
            16351360.45,
            11845208.49,
            11573327.8813,
            -3227243.3348
          ],
          [
            "Jul 2026",
            11641331.0926,
            16351360.45,
            11767106.81,
            9185668.7671,
            -2455662.3255
          ],
          [
            "Aug 2026",
            12738223.8858,
            16351360.45,
            10162305.12,
            12699501.6429,
            -38722.2429
          ],
          [
            "Sep 2026",
            13673037.2551,
            16351360.45,
            12424870.99,
            10976607.0544,
            -2696430.2007
          ],
          [
            "Oct 2026",
            13483638.9808,
            16351360.45,
            11478255.08,
            11481383.8598,
            -2002255.121
          ],
          [
            "Nov 2026",
            12392297.9669,
            16351360.45,
            9396856.75,
            886508.4281,
            -11505789.5388
          ],
          [
            "Dec 2026",
            7988852.274,
            16351360.45,
            9858315.6513,
            10045792.5704,
            2056940.2964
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
            16351360.45,
            7426807.9066,
            979151.9034,
            10113960.9
          ],
          [
            "May 2026",
            16351360.45,
            9809846.1168,
            0,
            11714245.78
          ],
          [
            "Jun 2026",
            16351360.45,
            10965169.639,
            123253.671,
            11845208.49
          ],
          [
            "Jul 2026",
            16351360.45,
            11395146.3795,
            0,
            11767106.81
          ],
          [
            "Aug 2026",
            16351360.45,
            10756828.3397,
            0,
            10162305.12
          ],
          [
            "Sep 2026",
            16351360.45,
            11545672.6227,
            0,
            12424870.99
          ],
          [
            "Oct 2026",
            16351360.45,
            11562407.1128,
            710859.5572,
            11478255.08
          ],
          [
            "Nov 2026",
            16351360.45,
            10433336.1581,
            0,
            9396856.75
          ],
          [
            "Dec 2026",
            16351360.45,
            4995634.7465,
            5072678.0928,
            9858315.6513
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
            11478255.08,
            11478255.08,
            11478255.08
          ],
          [
            "Nov 2026 [Actual]",
            7.6701,
            9396856.75,
            9396856.75,
            9396856.75
          ],
          [
            "Dec 2026",
            2.7772,
            0,
            7773685.5089,
            9858315.6513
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
            2226071.2761,
            2226071.2761,
            0
          ],
          [
            "Wk 12/20",
            2226071.2761,
            2226071.2761,
            0
          ],
          [
            "Wk 12/27",
            1590050.9115,
            1590050.9115,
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
            23794.856,
            18,
            1321.9364,
            39.3628,
            46423764.09
          ],
          [
            "Retail-Financing",
            22389.373,
            18,
            1243.8541,
            60.1695,
            13209730.08
          ],
          [
            "Retail-No Financing",
            19205.6591,
            18,
            1066.9811,
            59.6774,
            40543146.31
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
            1951,
            23794.856
          ],
          [
            "Retail-Financing",
            13,
            5,
            18,
            590,
            22389.373
          ],
          [
            "Retail-No Financing",
            13,
            5,
            18,
            2111,
            19205.6591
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
            145,
            3301868.84
          ],
          [
            "Cleveland",
            84,
            1778253.88
          ],
          [
            "Detroit Metro",
            45,
            963777.02
          ],
          [
            "DC Metro",
            21,
            310547.54
          ],
          [
            "Cincinnati",
            18,
            257638.6
          ],
          [
            "Nashville",
            8,
            229998.48
          ],
          [
            "Dayton",
            9,
            168117.35
          ],
          [
            "Raleigh",
            10,
            131833.25
          ],
          [
            "Richmond",
            5,
            123419.27
          ],
          [
            "Knoxville",
            4,
            71480.75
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
            72,
            2535168.34
          ],
          [
            "Cleveland",
            48,
            1263075.76
          ],
          [
            "Nashville",
            5,
            669063.64
          ],
          [
            "Detroit Metro",
            14,
            617357.87
          ],
          [
            "DC Metro",
            10,
            329643.25
          ],
          [
            "Richmond",
            10,
            313363.77
          ],
          [
            "Cincinnati",
            13,
            291167.32
          ],
          [
            "Dayton",
            4,
            95701
          ],
          [
            "Raleigh",
            1,
            41947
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
            26,
            627273.55
          ],
          [
            "Cleveland",
            13,
            223849.96
          ],
          [
            "Detroit Metro",
            12,
            208240
          ],
          [
            "Richmond",
            8,
            192098.3
          ],
          [
            "DC Metro",
            8,
            75202.22
          ],
          [
            "Nashville",
            4,
            70575.39
          ],
          [
            "Cincinnati",
            5,
            51347
          ],
          [
            "Dayton",
            4,
            41759.24
          ],
          [
            "Raleigh",
            2,
            16367
          ],
          [
            "Knoxville",
            1,
            12353.58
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
            23,
            436131.86
          ],
          [
            "Richmond",
            8,
            259269.01
          ],
          [
            "Cleveland",
            9,
            233293.22
          ],
          [
            "Knoxville",
            5,
            83097.89
          ],
          [
            "Detroit Metro",
            4,
            80740
          ],
          [
            "Dayton",
            2,
            49430
          ],
          [
            "Cincinnati",
            3,
            32202.91
          ],
          [
            "Grand Rapids",
            1,
            31801.93
          ],
          [
            "Raleigh",
            1,
            3298.48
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
            950464.2961,
            47.1914
          ],
          [
            "Retail-No Financing",
            789530.6813,
            39.2009
          ],
          [
            "Retail-Financing",
            274069.5105,
            13.6078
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
            1069719.3373,
            53.1125
          ],
          [
            "Gutters",
            779556.7227,
            38.7056
          ],
          [
            "Siding",
            47672.0029,
            2.367
          ],
          [
            "Rack Mounted Solar",
            22311.9555,
            1.1078
          ],
          [
            "Metal",
            17629.7537,
            0.8753
          ],
          [
            "Flat Roof",
            17025.7657,
            0.8453
          ],
          [
            "Carpentry",
            14320.3959,
            0.711
          ],
          [
            "GAF Solar",
            13205.9187,
            0.6557
          ],
          [
            "Masonry",
            12880.4547,
            0.6395
          ],
          [
            "Painting",
            8517.9245,
            0.4229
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
            2226071.2761
          ],
          [
            "Wk 12/20",
            "Dec",
            2226071.2761
          ],
          [
            "Wk 12/27",
            "Dec",
            1590050.9115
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
              2870631.8,
              2023323.96,
              2784658.62,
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
              1505558.71,
              1939450.48,
              901918.5,
              1342158.3,
              1171220.58,
              1109260.2339,
              566052.8174,
              349610.7669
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
              7222573.1566,
              9708859.5002,
              11573327.8813,
              9185668.7671,
              12699501.6429,
              10976607.0544,
              11481383.8598,
              886508.4281,
              10045792.5704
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
              11478255.08,
              9396856.75,
              9858315.6513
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
              3083062.0389,
              3102500.7487,
              4431283.8884,
              7426807.9066,
              9809846.1168,
              10965169.639,
              11395146.3795,
              10756828.3397,
              11545672.6227,
              11562407.1128,
              10433336.1581,
              10045792.5704
            ]
          },
          {
            "label": "From Known Sales",
            "data": [
              3083062.0389,
              3102500.7487,
              4431283.8884,
              7426807.9066,
              9809846.1168,
              10965169.639,
              11395146.3795,
              10756828.3397,
              11545672.6227,
              11562407.1128,
              10433336.1581,
              4995634.7465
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
              39.9202,
              13.388,
              11.1514,
              6.6997,
              6.359,
              5.1864,
              4.9155,
              4.178,
              2.8942,
              2.6977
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
              39.3628,
              31.295,
              16.2898,
              7.2456,
              3.0319,
              1.4902
            ]
          },
          {
            "label": "Retail-Financing",
            "data": [
              60.1695,
              27.1186,
              8.4746,
              1.6949,
              1.1864,
              0.339
            ]
          },
          {
            "label": "Retail-No Financing",
            "data": [
              59.6774,
              26.4706,
              7.9222,
              2.8937,
              1.4231,
              0.8539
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
      10045792.5704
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
      4995634.7465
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
      11478255.08,
      9396856.75,
      9858315.6513
    ],
    "backlogData": [
      {
        "month": "Jan 2026",
        "total_backlog": 16351360.45,
        "wip_est": 7442860.98,
        "not_started": 8908499.47,
        "budget_rev": 3312733.06,
        "pipeline_backlog": 16351360.45,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 3083062.0389,
        "revenue_gap": 229671.0211,
        "adjusted_required_sales": 3257140.76,
        "backlog_surplus": 13094219.69
      },
      {
        "month": "Feb 2026",
        "total_backlog": 16351360.45,
        "wip_est": 7442860.98,
        "not_started": 8908499.47,
        "budget_rev": 2855781.11,
        "pipeline_backlog": 16351360.45,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 3102500.7487,
        "revenue_gap": 0,
        "adjusted_required_sales": 3101443.34,
        "backlog_surplus": 13249917.11
      },
      {
        "month": "Mar 2026",
        "total_backlog": 16351360.45,
        "wip_est": 7442860.98,
        "not_started": 8908499.47,
        "budget_rev": 6228299.34,
        "pipeline_backlog": 16351360.45,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 4431283.8884,
        "revenue_gap": 1797015.4516,
        "adjusted_required_sales": 5679200.03,
        "backlog_surplus": 10672160.42
      },
      {
        "month": "Apr 2026",
        "total_backlog": 16351360.45,
        "wip_est": 7442860.98,
        "not_started": 8908499.47,
        "budget_rev": 8405959.81,
        "pipeline_backlog": 16351360.45,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 7426807.9066,
        "revenue_gap": 979151.9034,
        "adjusted_required_sales": 10113960.9,
        "backlog_surplus": 6237399.55
      },
      {
        "month": "May 2026",
        "total_backlog": 16351360.45,
        "wip_est": 9810816.27,
        "not_started": 6540544.18,
        "budget_rev": 8564976.12,
        "pipeline_backlog": 16351360.45,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 9809846.1168,
        "revenue_gap": 0,
        "adjusted_required_sales": 11714245.78,
        "backlog_surplus": 4637114.67
      },
      {
        "month": "Jun 2026",
        "total_backlog": 16351360.45,
        "wip_est": 9810816.27,
        "not_started": 6540544.18,
        "budget_rev": 11088423.31,
        "pipeline_backlog": 16351360.45,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10965169.639,
        "revenue_gap": 123253.671,
        "adjusted_required_sales": 11845208.49,
        "backlog_surplus": 4506151.96
      },
      {
        "month": "Jul 2026",
        "total_backlog": 16351360.45,
        "wip_est": 9810816.27,
        "not_started": 6540544.18,
        "budget_rev": 10676120.9,
        "pipeline_backlog": 16351360.45,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11395146.3795,
        "revenue_gap": 0,
        "adjusted_required_sales": 11767106.81,
        "backlog_surplus": 4584253.64
      },
      {
        "month": "Aug 2026",
        "total_backlog": 16351360.45,
        "wip_est": 9810816.27,
        "not_started": 6540544.18,
        "budget_rev": 9151616.35,
        "pipeline_backlog": 16351360.45,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10756828.3397,
        "revenue_gap": 0,
        "adjusted_required_sales": 10162305.12,
        "backlog_surplus": 6189055.33
      },
      {
        "month": "Sep 2026",
        "total_backlog": 16351360.45,
        "wip_est": 9810816.27,
        "not_started": 6540544.18,
        "budget_rev": 9929275.62,
        "pipeline_backlog": 16351360.45,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11545672.6227,
        "revenue_gap": 0,
        "adjusted_required_sales": 12424870.99,
        "backlog_surplus": 3926489.46
      },
      {
        "month": "Oct 2026",
        "total_backlog": 16351360.45,
        "wip_est": 9810816.27,
        "not_started": 6540544.18,
        "budget_rev": 12273266.67,
        "pipeline_backlog": 16351360.45,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11562407.1128,
        "revenue_gap": 710859.5572,
        "adjusted_required_sales": 11478255.08,
        "backlog_surplus": 4873105.37
      },
      {
        "month": "Nov 2026",
        "total_backlog": 16351360.45,
        "wip_est": 9810816.27,
        "not_started": 6540544.18,
        "budget_rev": 10035880.83,
        "pipeline_backlog": 16351360.45,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10433336.1581,
        "revenue_gap": 0,
        "adjusted_required_sales": 9396856.75,
        "backlog_surplus": 6954503.7
      },
      {
        "month": "Dec 2026",
        "total_backlog": 16351360.45,
        "wip_est": 9810816.27,
        "not_started": 6540544.18,
        "budget_rev": 10068312.8393,
        "pipeline_backlog": 16351360.45,
        "new_sales_backlog": 0,
        "pipe_invoicing": 12714259.69,
        "future_invoicing": 0,
        "rev_from_backlog": 4995634.7465,
        "revenue_gap": 5072678.0928,
        "adjusted_required_sales": 9858315.6513,
        "backlog_surplus": 6493044.7987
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
      "source": "ResInvoicedYTDResults-2026-12-15.csv",
      "format": "per-invoice",
      "aggregatedOnly": false,
      "totalInvoiced": 97357819.99000007,
      "invoiceCount": 5437,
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
        4835486.869999999
      ],
      "byBranch": {
        "Greenville": {
          "invoiced": 2101123.7699999996,
          "count": 176
        },
        "Richmond": {
          "invoiced": 5293567.130000002,
          "count": 289
        },
        "DC Metro": {
          "invoiced": 6888975.44,
          "count": 387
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
          "invoiced": 37841261.67000004,
          "count": 1996
        },
        "Dayton": {
          "invoiced": 4390299.93,
          "count": 265
        },
        "Cincinnati": {
          "invoiced": 5004527.620000001,
          "count": 290
        },
        "Detroit": {
          "invoiced": 13051775.369999997,
          "count": 701
        },
        "Raleigh": {
          "invoiced": 3258954.769999999,
          "count": 233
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
      "latestInvoiceDate": "2026-12-14",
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
      "totalJobs": 524,
      "totalWOs": 764,
      "portfolioValue": 13134446.72,
      "avgDaysInStatus": 22,
      "lastBuild": "2026-12-15T14:04:27.871Z"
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
        "value": "524",
        "sub": "764 work orders",
        "tone": "info"
      },
      {
        "label": "In Progress",
        "value": "170",
        "sub": "32.4% of book",
        "tone": "info"
      },
      {
        "label": "Not Started",
        "value": "354",
        "sub": "67.6% of book",
        "tone": "info"
      },
      {
        "label": "Partially Complete",
        "value": "29",
        "sub": "17.1% of In Progress",
        "tone": "crit"
      },
      {
        "label": "Avg Days in Status",
        "value": "22",
        "sub": "Job-level average",
        "tone": "warn"
      },
      {
        "label": "Total Portfolio Value",
        "value": "$13.13M",
        "sub": "Sum of signed contracts in book",
        "tone": "good"
      }
    ],
    "kpisRiskOpportunity": [
      {
        "label": "Revenue at Risk",
        "value": "$4.29M",
        "sub": "Jobs with WOs >30 days in status",
        "tone": "crit"
      },
      {
        "label": "Immediate Throughput Opportunity",
        "value": "$950K",
        "sub": "Partial-job value waiting on trailing trades",
        "tone": "good"
      }
    ],
    "kpisPartial": [
      {
        "label": "Partial Jobs",
        "value": "29",
        "sub": "17.1% of In Progress",
        "tone": "warn"
      },
      {
        "label": "Trapped Value",
        "value": "$950K",
        "sub": "Recoverable contract value",
        "tone": "good"
      },
      {
        "label": "Open WOs on Partials",
        "value": "40",
        "sub": "Across 29 jobs",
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
        "sub": "19 open WOs / 19 jobs",
        "tone": "warn"
      }
    ],
    "kpisHolds": [
      {
        "label": "Total Holds",
        "value": "223",
        "sub": "WOs in On Hold status",
        "tone": "crit"
      },
      {
        "label": "Pending Permit",
        "value": "62",
        "sub": "27.8% of all holds",
        "tone": "warn"
      },
      {
        "label": "Pending Sales",
        "value": "25",
        "sub": "Awaiting sales disposition",
        "tone": "warn"
      },
      {
        "label": "Avg Hold Age",
        "value": "30d",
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
        "value": "$4.29M",
        "sub": "Sum of stale value across all reps",
        "tone": "crit"
      },
      {
        "label": "Reps with Stuck Work",
        "value": "59",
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
        "value": "354",
        "sub": "67.6% of book",
        "tone": "info"
      },
      {
        "label": "Not Started Value",
        "value": "$7.36M",
        "sub": "Signed and waiting",
        "tone": "good"
      },
      {
        "label": "Oldest Not Started",
        "value": "172d",
        "sub": "Days in status, oldest job",
        "tone": "crit"
      },
      {
        "label": "Top Branch Concentration",
        "value": "Columbus",
        "sub": "139 jobs (39.3% of backlog)",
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
              245,
              223,
              219,
              37,
              27,
              13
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
          "Greenville",
          "Knoxville",
          "Grand Rapids"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              8,
              21,
              1,
              0,
              1,
              3,
              2,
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
              13,
              4,
              2,
              3,
              5,
              2,
              3,
              6,
              0,
              0,
              1,
              1
            ]
          },
          {
            "label": "On Hold",
            "data": [
              114,
              48,
              20,
              9,
              11,
              2,
              6,
              5,
              5,
              3,
              0,
              0
            ]
          },
          {
            "label": "RTS",
            "data": [
              74,
              105,
              38,
              7,
              3,
              7,
              4,
              3,
              0,
              2,
              2,
              0
            ]
          },
          {
            "label": "Scheduled",
            "data": [
              102,
              32,
              18,
              20,
              19,
              9,
              3,
              3,
              8,
              1,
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
          "In Progress",
          "Scheduled"
        ],
        "datasets": [
          {
            "label": "Avg Days",
            "data": [
              99,
              30,
              22,
              19,
              10,
              8
            ]
          },
          {
            "label": "Max Days",
            "data": [
              281,
              377,
              96,
              134,
              50,
              96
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
              32,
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
              283,
              247,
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
              23,
              9,
              5,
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
              12,
              2,
              3,
              9,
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
              139,
              83,
              52,
              21,
              18,
              11,
              9,
              8,
              5,
              4,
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
            311,
            8,
            114,
            74,
            102,
            3,
            10,
            21,
            208,
            5668744.79
          ],
          [
            "Cleveland",
            210,
            21,
            48,
            105,
            32,
            1,
            3,
            19,
            130,
            2999169.24
          ],
          [
            "Detroit Metro",
            79,
            1,
            20,
            38,
            18,
            1,
            1,
            8,
            62,
            1404471.95
          ],
          [
            "Cincinnati",
            39,
            0,
            9,
            7,
            20,
            0,
            3,
            2,
            31,
            548805.92
          ],
          [
            "DC Metro",
            39,
            1,
            11,
            3,
            19,
            2,
            3,
            4,
            30,
            628418.29
          ],
          [
            "Dayton",
            23,
            3,
            2,
            7,
            9,
            1,
            1,
            1,
            16,
            258515.63
          ],
          [
            "Nashville",
            18,
            2,
            6,
            4,
            3,
            1,
            2,
            2,
            13,
            899062.12
          ],
          [
            "Richmond",
            18,
            1,
            5,
            3,
            3,
            3,
            3,
            1,
            12,
            369017.72
          ],
          [
            "Raleigh",
            13,
            0,
            5,
            0,
            8,
            0,
            0,
            2,
            10,
            157758.39
          ],
          [
            "Greenville",
            6,
            0,
            3,
            2,
            1,
            0,
            0,
            2,
            5,
            52498.25
          ],
          [
            "Knoxville",
            6,
            0,
            0,
            2,
            3,
            1,
            0,
            0,
            5,
            113308.32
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
            "Pending Material",
            63,
            31,
            153
          ],
          [
            "Pending Permit",
            60,
            22,
            377
          ],
          [
            "Spring Hold",
            47,
            18,
            69
          ],
          [
            "Pending Sales",
            25,
            61,
            149
          ],
          [
            "Homeowner Request",
            23,
            44,
            172
          ],
          [
            "Pending HOA",
            5,
            17,
            39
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
            19,
            19,
            517570.23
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
            115
          ],
          [
            "Scheduled",
            72
          ],
          [
            "On Hold",
            57
          ],
          [
            "Requires Additional Service",
            2
          ],
          [
            "Completed",
            2
          ],
          [
            "In Progress",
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
            315,
            32,
            283,
            315,
            8526048.87
          ],
          [
            "Gutters",
            249,
            2,
            247,
            249,
            5960369.29
          ],
          [
            "Siding",
            111,
            3,
            108,
            111,
            2401906.86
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
            "Rob Blackmore-INACTIVE",
            29,
            12,
            235030.65,
            25,
            2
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
            "Frank Butts",
            17,
            10,
            183746.51,
            7,
            1
          ],
          [
            "Frank Drummond",
            22,
            15,
            155607.68,
            12,
            1
          ],
          [
            "Tyler Sponseller",
            34,
            23,
            124219.8,
            6,
            1
          ],
          [
            "Brian Ogrin",
            13,
            9,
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
            16,
            8,
            111116.43,
            8,
            2
          ],
          [
            "Jake Ross",
            11,
            8,
            91517.61,
            3,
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
            "Mike Stack",
            18,
            11,
            87289.44,
            3,
            1
          ],
          [
            "Luke Allberry",
            9,
            4,
            85489,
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
            139,
            3227414.18,
            172
          ],
          [
            "Cleveland",
            83,
            1776858.88,
            48
          ],
          [
            "Detroit Metro",
            52,
            1039285.08,
            47
          ],
          [
            "DC Metro",
            21,
            310547.54,
            118
          ],
          [
            "Cincinnati",
            18,
            257638.6,
            76
          ],
          [
            "Dayton",
            11,
            160012.21,
            64
          ],
          [
            "Raleigh",
            9,
            115811.39,
            96
          ],
          [
            "Nashville",
            8,
            229998.48,
            95
          ],
          [
            "Greenville",
            5,
            52498.25,
            8
          ],
          [
            "Knoxville",
            4,
            71480.75,
            14
          ],
          [
            "Richmond",
            4,
            123418.27,
            34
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
            172,
            27000
          ],
          [
            "Job-118348",
            "Angie & MIke Fleshman",
            "Columbus",
            "Siding",
            "Pending Sales",
            "Frank Drummond",
            127,
            2608
          ],
          [
            "Job-118731",
            "Kaitlyn Valis",
            "DC Metro",
            "Roofing",
            "Homeowner Request",
            "David Poole",
            118,
            9833
          ],
          [
            "Job-116908",
            "Corey and Shemika Hamilton",
            "Raleigh",
            "Roofing",
            "",
            "Trevor Frazier",
            96,
            11805.8
          ],
          [
            "Job-116547",
            "Brandi J Jacobs",
            "Nashville",
            "Roofing",
            "Homeowner Request",
            "Jeff Camp",
            95,
            21659.5
          ],
          [
            "Job-121089",
            "Lisa Churella’miller",
            "Columbus",
            "Gutters",
            "Pending Material",
            "Yosef Kumnegere",
            88,
            21664.28
          ],
          [
            "Job-121746",
            "Brian Bolan",
            "Cincinnati",
            "Rack Mounted Solar",
            "Pending Material",
            "Mark Younce",
            76,
            49896
          ],
          [
            "Job-121961",
            "Karen Davis",
            "Columbus",
            "Rack Mounted Solar",
            "",
            "Sam Scorziell",
            71,
            22398.39
          ],
          [
            "Job-122059",
            "Mary Beth Tighe",
            "Columbus",
            "Windows",
            "Pending Material",
            "Jean Poirier",
            70,
            6780
          ],
          [
            "Job-118674",
            "Bruce Berry",
            "Columbus",
            "Siding",
            "Spring Hold",
            "Brian Ogrin",
            69,
            4950
          ],
          [
            "Job-118872",
            "Tony Fenno",
            "Cincinnati",
            "Gutters",
            "",
            "Alec Arehart",
            69,
            1124
          ],
          [
            "Job-122081",
            "John Niebuhr",
            "Dayton",
            "Roofing",
            "",
            "Darrell Philipps",
            64,
            1350
          ],
          [
            "Job-122490",
            "Adam Huelskamp",
            "Columbus",
            "Skylights",
            "Pending Material",
            "Adam Petulla",
            61,
            45170
          ],
          [
            "Job-122601",
            "Stefan Schochat",
            "Columbus",
            "Rack Mounted Solar",
            "Pending Permit",
            "Mark Younce",
            57,
            63504
          ],
          [
            "Job-122650",
            "Jason Link",
            "Columbus",
            "Rack Mounted Solar",
            "",
            "Mark Younce",
            57,
            85720
          ]
        ]
      }
    ],
    "computedExtras": {
      "permitsByBranch": [
        {
          "branch": "Columbus",
          "permits": 21
        },
        {
          "branch": "Cleveland",
          "permits": 19
        },
        {
          "branch": "Detroit Metro",
          "permits": 8
        },
        {
          "branch": "DC Metro",
          "permits": 4
        },
        {
          "branch": "Cincinnati",
          "permits": 2
        },
        {
          "branch": "Nashville",
          "permits": 2
        },
        {
          "branch": "Raleigh",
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
          "branch": "Richmond",
          "permits": 1
        }
      ]
    },
    "actionPlan": {
      "strategicGoal": "Convert $950K of trapped partial-job revenue into billable revenue, reduce $4.29M of at-risk contract value, and clear the not-started backlog without adding headcount.",
      "immediate": [
        "Dispatch the 9 RTS WOs sitting on partial jobs. No blocker, no hold, just dispatch.",
        "Re-dispatch the 27 RAS WOs (oldest at 96 days). These are pure re-work fastballs.",
        "Gutters sweep: 19 open WOs across 19 partial jobs blocking $518K. Highest single-trade leverage in the book.",
        "Columbus permit sweep: 21 pending-permit WOs concentrated at one branch. AHJ-relations problem, not a company-wide one.",
        "Close out the 5 zombie jobs (all WOs Completed, parent still In Progress). Pure paperwork."
      ],
      "structural": [
        "Stand up a partial-job dispatch SLA: any job that crosses 14 days with at least one Completed WO and at least one open WO triggers a daily stand-up review.",
        "Add a Permit Aging escalation path: any pending-permit WO over 14 days routes to the branch GM with a daily AHJ touchpoint requirement.",
        "Trade-specific dispatch surge for the dominant trailing trade (currently Gutters): evaluate whether sub-fleet expansion or schedule re-balance moves the number faster than headcount.",
        "Pending Sales disposition cadence: weekly meeting with the top stuck reps to triage. Most are dispositions, not deals to lose.",
        "Not-Started intake review: 354 jobs ($7.36M) sit waiting. Audit the dispatch trigger so jobs do not languish post-signature."
      ],
      "cadence": [
        "Weekly Monday Action Plan refresh: re-baseline the Immediate list every 7 days.",
        "Daily branch standup includes the Permit Aging report and any RAS WO over 30 days.",
        "Bi-weekly partial-job review: walk the trailing-trades table with the production scheduler.",
        "Monthly Salesperson View read: surface the top stuck reps to sales leadership for joint disposition.",
        "Quarterly Trade Analysis read: validate that Roofing-to-Gutters cadence still matches install volume."
      ],
      "bottomLine": "The book is healthy in volume terms. The drag is in the middle of the funnel: partial jobs trap $950K, holds are concentrated in permits, and the not-started cohort needs an intake audit. The fix list is operational, not strategic. The top three workstreams (RTS dispatch, RAS re-dispatch, permit sweep) move the number without adding headcount."
    }
  }
};
