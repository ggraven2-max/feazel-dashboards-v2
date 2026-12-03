/* AUTO-GENERATED — do not edit. Generated 2026-12-03T15:02:54.138Z (residential) */
window.FZ = window.FZ || {};
window.FZ.data = {
  "_meta": {
    "builtAt": "2026-12-03T15:02:54.138Z",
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
        "elapsedMs": 157,
        "builtAt": "2026-12-03T15:02:54.138Z"
      },
      {
        "id": "sales-overview",
        "version": "1.0-rules-encoded",
        "elapsedMs": 766,
        "builtAt": "2026-12-03T15:02:54.138Z"
      },
      {
        "id": "revenue-forecast",
        "version": "V5-baseline-2026-05-04-shell-1.1",
        "elapsedMs": 2597,
        "builtAt": "2026-12-03T15:02:54.138Z"
      },
      {
        "id": "backlog",
        "version": "1.0-rules-encoded",
        "elapsedMs": 22,
        "builtAt": "2026-12-03T15:02:54.138Z"
      }
    ]
  },
  "INSTALLS_YTD": {
    "_source": "calculator/installs-ytd.js v1.0-rules-encoded",
    "title": "Residential Installs YTD",
    "subtitle": "Invoiced Jobs - Jan 06, 2026 - Dec 02, 2026 - De-Duplicated at Job Level - 4,695 Jobs - 14 Markets - 35 PMs",
    "generated": "2026-12-03",
    "headerMeta": {
      "trueRevenue": 91453363.29,
      "uniqueJobs": 4695,
      "markets": 14,
      "pms": 35,
      "medianComplete": 28.4,
      "avgStart": 26.6,
      "multiTradeJobs": 1673,
      "singleTradeJobs": 3022,
      "multiTradePct": 35.6,
      "lastBuild": "2026-12-03T15:02:54.138Z"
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
        "value": "$91.45M",
        "sub": "4,695 unique jobs invoiced"
      },
      {
        "label": "Avg Contract Value",
        "value": "$19,479",
        "sub": "Per job (deduped)"
      },
      {
        "label": "Median Days to Complete",
        "value": "28.4d",
        "sub": "Job-level median"
      },
      {
        "label": "Avg Days to Start",
        "value": "26.6d",
        "sub": "Sale to crew on-site"
      },
      {
        "label": "Multi-Trade Jobs",
        "value": "1,673",
        "sub": "35.6% of book"
      },
      {
        "label": "Single-Trade Jobs",
        "value": "3,022",
        "sub": "64.4% of book"
      }
    ],
    "kpisMultiTrade": [
      {
        "label": "Multi-Trade Avg Contract",
        "value": "$24,336",
        "sub": "+44.9% vs single-trade"
      },
      {
        "label": "Single-Trade Avg Contract",
        "value": "$16,790",
        "sub": "Baseline ticket"
      },
      {
        "label": "Completion Time Gap",
        "value": "+20.8d",
        "sub": "MT 42.5d vs ST 21.7d"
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
        "rev": 10116189.04,
        "jobs": 482,
        "med": 33.5,
        "start": 27.9
      },
      {
        "m": "2026-12",
        "label": "December",
        "key": "2026-12",
        "rev": 863734.06,
        "jobs": 45,
        "med": 42.5,
        "start": 28.8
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
              10116189.04,
              863734.06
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
              45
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
              42.5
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
              28.8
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
              1673
            ]
          },
          {
            "label": "Single-Trade",
            "data": [
              3022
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
              1058,
              119,
              109,
              96,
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
              36.9,
              31.3,
              47.3,
              31,
              38.9,
              40.8,
              28.2,
              29.9,
              21.1,
              31.8,
              42.5,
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
              47.1,
              43.7,
              60.6,
              22.5,
              25.4,
              35.5,
              41.6,
              37.7,
              35.1,
              27.5,
              26.5,
              59.5,
              64.6,
              346.7
            ]
          },
          {
            "label": "ST Median",
            "data": [
              21.6,
              25.5,
              31.5,
              18.7,
              14.6,
              13.6,
              24.6,
              22.7,
              20,
              16.5,
              19.5,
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
              35314610.59,
              12531383.47,
              7773023.5,
              6771888.95,
              6041059.04,
              4907569.62,
              4560148.44,
              4087438.85,
              3105043.85,
              2932752.78,
              2087019.64,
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
              30.5,
              29.6,
              42.5,
              20.4,
              19.7,
              21.5,
              28.4,
              26,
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
              7551858.39,
              7400501.38,
              6154761.94,
              5535000.25,
              5108929.17,
              4914533.65,
              4365971.54,
              4263050.45,
              3953615.19,
              3734944.63,
              3287925.78,
              3155573.39,
              3011402.41,
              2945954.7,
              2883356.77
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
                "y": 7551858.39,
                "wos": 496,
                "name": "Mason Bryant"
              },
              {
                "x": 29.5,
                "y": 7400501.38,
                "wos": 464,
                "name": "Eric Isakov"
              },
              {
                "x": 33.1,
                "y": 6154761.94,
                "wos": 425,
                "name": "Richard Williams"
              },
              {
                "x": 32.7,
                "y": 5535000.25,
                "wos": 339,
                "name": "Landon Little"
              },
              {
                "x": 34.5,
                "y": 5108929.17,
                "wos": 576,
                "name": "Drew Bailey"
              },
              {
                "x": 33.4,
                "y": 4914533.65,
                "wos": 293,
                "name": "Brandon Skrzypek"
              },
              {
                "x": 30.5,
                "y": 4365971.54,
                "wos": 360,
                "name": "Joseph Yager"
              },
              {
                "x": 21.5,
                "y": 4263050.45,
                "wos": 309,
                "name": "Alex Dubanoski"
              },
              {
                "x": 46.4,
                "y": 3953615.19,
                "wos": 395,
                "name": "Shawn Oehlstrom"
              },
              {
                "x": 35.5,
                "y": 3734944.63,
                "wos": 363,
                "name": "Jason Andrews-INACTIVE"
              },
              {
                "x": 20.6,
                "y": 3287925.78,
                "wos": 234,
                "name": "Alejandro Alvarado"
              },
              {
                "x": 22.4,
                "y": 3155573.39,
                "wos": 233,
                "name": "Kaden Carter"
              },
              {
                "x": 26.7,
                "y": 3011402.41,
                "wos": 172,
                "name": "Brady Weingartner"
              },
              {
                "x": 20.5,
                "y": 2945954.7,
                "wos": 260,
                "name": "Galo Munive"
              },
              {
                "x": 27.5,
                "y": 2883356.77,
                "wos": 183,
                "name": "Malik Ford"
              },
              {
                "x": 20.5,
                "y": 2694927.69,
                "wos": 205,
                "name": "Joseph Jones"
              },
              {
                "x": 44.6,
                "y": 2605399.38,
                "wos": 192,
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
                "x": 58.5,
                "y": 1901990.86,
                "wos": 175,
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
                "x": 52.1,
                "y": 969015.89,
                "wos": 67,
                "name": "Chad Williams"
              },
              {
                "x": 46.4,
                "y": 806530.62,
                "wos": 86,
                "name": "(Unassigned)"
              },
              {
                "x": 97.6,
                "y": 636753.56,
                "wos": 58,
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
                "y": 523615.07,
                "wos": 26,
                "name": "Nathaniel Pardes"
              },
              {
                "x": 57.5,
                "y": 481587.4,
                "wos": 68,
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
                "y": 376211.12,
                "wos": 41,
                "name": "Justin Milliron"
              },
              {
                "x": 49.5,
                "y": 341324.82,
                "wos": 53,
                "name": "Chris Atkins"
              },
              {
                "x": 22.1,
                "y": 317381.67,
                "wos": 16,
                "name": "Spencer Boyette"
              },
              {
                "x": 23,
                "y": 90861.56,
                "wos": 6,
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
              64834127.76,
              16133007.15,
              5159988.36,
              1186423.82,
              993763.24,
              794832.57,
              497333.17,
              429225.18,
              406662.67,
              291595.1,
              272489.87,
              228408.39,
              84618.24,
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
              36.6,
              54.5,
              70.4,
              55.5,
              66.6,
              70.1,
              47.4,
              77.1,
              42,
              49.5,
              43,
              71.4,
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
              1426,
              1179,
              514,
              445,
              400,
              318,
              279,
              79,
              24,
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
              31.7,
              24.5,
              23.6,
              27.6,
              27.5,
              31.6,
              29.6,
              38.5,
              127.1,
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
              39.6,
              31.5,
              29.2,
              39.8,
              35,
              36.5,
              34.1,
              46.8,
              58.3,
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
                "x": 31.7,
                "y": 19926.79,
                "jobs": 1426,
                "name": "Brandon Vera"
              },
              {
                "x": 24.5,
                "y": 19836.26,
                "jobs": 1179,
                "name": "David Schwan"
              },
              {
                "x": 23.6,
                "y": 17088.59,
                "jobs": 514,
                "name": "Amanda Wade - INACTIVE"
              },
              {
                "x": 27.6,
                "y": 19624.3,
                "jobs": 445,
                "name": "Allison Webb"
              },
              {
                "x": 27.5,
                "y": 19235.39,
                "jobs": 400,
                "name": "Ethan Wolfe"
              },
              {
                "x": 31.6,
                "y": 18785.76,
                "jobs": 318,
                "name": "Bradley Essex - INACTIVE"
              },
              {
                "x": 29.6,
                "y": 19695.4,
                "jobs": 279,
                "name": "Thomas Hayes"
              },
              {
                "x": 38.5,
                "y": 18476.67,
                "jobs": 79,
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
            1763,
            35314610.59,
            20030.98,
            30.5,
            28,
            36.9,
            47.1,
            21.6
          ],
          [
            "Detroit Metro",
            662,
            12531383.47,
            18929.58,
            29.6,
            33.3,
            31.3,
            43.7,
            25.5
          ],
          [
            "Cleveland",
            431,
            7773023.5,
            18034.86,
            42.5,
            38.2,
            47.3,
            60.6,
            31.5
          ],
          [
            "Nashville",
            297,
            6771888.95,
            22800.97,
            20.4,
            20.1,
            31,
            22.5,
            18.7
          ],
          [
            "DC Metro",
            321,
            6041059.04,
            18819.5,
            19.7,
            20.1,
            38.9,
            25.4,
            14.6
          ],
          [
            "Richmond",
            228,
            4907569.62,
            21524.43,
            21.5,
            16.3,
            40.8,
            35.5,
            13.6
          ],
          [
            "Cincinnati",
            238,
            4560148.44,
            19160.29,
            28.4,
            24,
            28.2,
            41.6,
            24.6
          ],
          [
            "Dayton",
            224,
            4087438.85,
            18247.49,
            26,
            21.5,
            29.9,
            37.7,
            22.7
          ],
          [
            "Raleigh",
            180,
            3105043.85,
            17250.24,
            22,
            21,
            21.1,
            35.1,
            20
          ],
          [
            "Knoxville",
            170,
            2932752.78,
            17251.49,
            20.5,
            14.8,
            31.8,
            27.5,
            16.5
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
            496,
            424,
            7551858.39,
            15225.52,
            32.5,
            24.4
          ],
          [
            "Eric Isakov",
            464,
            380,
            7400501.38,
            15949.36,
            29.5,
            25.1
          ],
          [
            "Richard Williams",
            425,
            380,
            6154761.94,
            14481.79,
            33.1,
            28.3
          ],
          [
            "Landon Little",
            339,
            305,
            5535000.25,
            16327.43,
            32.7,
            27.6
          ],
          [
            "Drew Bailey",
            576,
            517,
            5108929.17,
            8869.67,
            34.5,
            25.7
          ],
          [
            "Brandon Skrzypek",
            293,
            283,
            4914533.65,
            16773.15,
            33.4,
            32.1
          ],
          [
            "Joseph Yager",
            360,
            283,
            4365971.54,
            12127.7,
            30.5,
            22.6
          ],
          [
            "Alex Dubanoski",
            309,
            223,
            4263050.45,
            13796.28,
            21.5,
            16.7
          ],
          [
            "Shawn Oehlstrom",
            395,
            297,
            3953615.19,
            10009.15,
            46.4,
            40.2
          ],
          [
            "Jason Andrews-INACTIVE",
            363,
            304,
            3734944.63,
            10289.1,
            35.5,
            36.1
          ],
          [
            "Alejandro Alvarado",
            234,
            174,
            3287925.78,
            14050.96,
            20.6,
            18.4
          ],
          [
            "Kaden Carter",
            233,
            186,
            3155573.39,
            13543.23,
            22.4,
            21.3
          ],
          [
            "Brady Weingartner",
            172,
            159,
            3011402.41,
            17508.15,
            26.7,
            23.8
          ],
          [
            "Galo Munive",
            260,
            201,
            2945954.7,
            11330.59,
            20.5,
            22.6
          ],
          [
            "Malik Ford",
            183,
            175,
            2883356.77,
            15756.05,
            27.5,
            28.7
          ],
          [
            "Joseph Jones",
            205,
            161,
            2694927.69,
            13145.99,
            20.5,
            14.6
          ],
          [
            "Joshua Collins",
            192,
            189,
            2605399.38,
            13569.79,
            44.6,
            31.6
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
            175,
            138,
            1901990.86,
            10868.52,
            58.5,
            42.5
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
            67,
            48,
            969015.89,
            14462.92,
            52.1,
            20.8
          ],
          [
            "(Unassigned)",
            86,
            79,
            806530.62,
            9378.26,
            46.4,
            35.9
          ],
          [
            "Michael McLaughlin",
            58,
            58,
            636753.56,
            10978.51,
            97.6,
            64.5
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
            26,
            21,
            523615.07,
            20139.04,
            21.5,
            23.5
          ],
          [
            "Mike Scott",
            68,
            67,
            481587.4,
            7082.17,
            57.5,
            31.3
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
            41,
            37,
            376211.12,
            9175.88,
            68.5,
            48.1
          ],
          [
            "Chris Atkins",
            53,
            48,
            341324.82,
            6440.09,
            49.5,
            44.9
          ],
          [
            "Spencer Boyette",
            16,
            16,
            317381.67,
            19836.35,
            22.1,
            21.9
          ],
          [
            "Richard Lenyk",
            6,
            6,
            90861.56,
            15143.59,
            23,
            15.6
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
            4204,
            64834127.76,
            15422.01,
            27.7
          ],
          [
            "Gutters",
            1695,
            16133007.15,
            9518,
            36.6
          ],
          [
            "Siding",
            537,
            5159988.36,
            9608.92,
            54.5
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
            75,
            794832.57,
            10597.77,
            66.6
          ],
          [
            "Rack Mounted Solar",
            42,
            497333.17,
            11841.27,
            70.1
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
            30,
            291595.1,
            9719.84,
            42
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
            11,
            84618.24,
            7692.57,
            71.4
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
            1426,
            28415596,
            19926.79,
            "31.7d",
            "27.9d",
            39.6,
            19926.79
          ],
          [
            "David Schwan",
            1179,
            23386947.93,
            19836.26,
            "24.5d",
            "24.1d",
            31.5,
            19836.26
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
            445,
            8732813.99,
            19624.3,
            "27.6d",
            "21.3d",
            39.8,
            19624.3
          ],
          [
            "Ethan Wolfe",
            400,
            7694156.09,
            19235.39,
            "27.5d",
            "21.8d",
            35,
            19235.39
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
            279,
            5495016.97,
            19695.4,
            "29.6d",
            "30.8d",
            34.1,
            19695.4
          ],
          [
            "Bruce Lemon Jr.",
            79,
            1459657.1,
            18476.67,
            "38.5d",
            "30.3d",
            46.8,
            18476.67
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
            70,
            35,
            282,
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
            445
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
            160,
            347,
            300,
            99,
            159,
            21,
            0,
            7,
            0,
            30,
            0,
            15,
            214,
            1426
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
            25,
            34,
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
            79
          ],
          [
            "David Schwan",
            15,
            20,
            438,
            3,
            0,
            96,
            3,
            0,
            49,
            170,
            0,
            294,
            85,
            6,
            1179
          ],
          [
            "Ethan Wolfe",
            4,
            28,
            191,
            0,
            2,
            171,
            4,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            400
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
            67,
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
            279
          ],
          [
            "Total",
            238,
            431,
            1763,
            321,
            224,
            662,
            37,
            1,
            113,
            170,
            30,
            297,
            180,
            228,
            4695
          ]
        ]
      }
    ],
    "commentary": {
      "areasOfConcern": [
        "Michael McLaughlin: 58 WOs, $637K revenue, 97.6-day median complete, top-volume PM with the slowest cycle in the network.",
        "Multi-trade penalty is severe in 1 markets: NOVA MT 64.6d vs ST 32.6d.",
        "Days to Start averages 26.6 days company-wide and 38.6 days in Grand Rapids (a sold job sits weeks before a crew touches it)."
      ],
      "watchList": [
        "Gutters-only work runs at 36.6-day median complete versus 27.7 days for roofing, 32% slower cycle on the lowest-priced trade."
      ],
      "positivesToBuildOn": [
        "October delivered $12.16M across 619 invoiced jobs at 32.5-day median complete, the highest revenue month and one of the fastest cycles of the year.",
        "DC Metro hits 19.7-day median complete and a $18,819 average contract on 321 jobs.",
        "Multi-trade jobs carry a $24,336 average contract versus $16,790 for single-trade, a 45% revenue lift per job.",
        "Nashville is the best-balanced market: 20.4-day median complete, 31.0% multi-trade attach, $22,801 average contract on 297 jobs."
      ]
    }
  },
  "SALES_OVERVIEW": {
    "_source": "calculator/sales-overview.js v1.0-rules-encoded",
    "title": "Residential Sales Overview",
    "subtitle": "YTD 2026",
    "lastSigned": "2026-12-08",
    "ytdDays": 336,
    "rowCount": 5903,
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
        "value": "$101.68M",
        "sub": "5,903 signed contracts across 13 markets"
      },
      {
        "label": "Sold",
        "value": "$100.18M",
        "sub": "5,824 deals | 98.7% of signed contracts"
      },
      {
        "label": "Production Review",
        "value": "$1.17M",
        "sub": "60 deals | Ops Review, PM Review, Contracted"
      },
      {
        "label": "Kicked Back",
        "value": "$253K",
        "sub": "14 deals | 0.2% of signed contracts",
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
        "value": "$17,224",
        "sub": "Median: $16,000 | Install avg: $19,647"
      },
      {
        "label": "Organization",
        "value": "188 Reps",
        "sub": "13 active markets"
      },
      {
        "label": "Annualized Sales Rate",
        "value": "~$110.45M",
        "sub": "Based on 336 days YTD"
      },
      {
        "label": "Install vs Repair",
        "value": "85.9% / 14.1%",
        "sub": "5,072 installs | 830 repairs"
      }
    ],
    "pipelineBuckets": [
      {
        "label": "Sold",
        "count": 5824,
        "amount": 100180625.29
      },
      {
        "label": "Production Review",
        "count": 60,
        "amount": 1171865.15
      },
      {
        "label": "Kicked Back",
        "count": 14,
        "amount": 253016.43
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
        "count": 665,
        "amount": 11347137.94,
        "installs": 575,
        "repairs": 90,
        "avgDeal": 17063,
        "repairPct": 13.5,
        "installAvg": 19369,
        "repairAvg": 2335
      },
      {
        "key": "2026-10",
        "label": "October",
        "count": 627,
        "amount": 11438402.09,
        "installs": 532,
        "repairs": 94,
        "avgDeal": 18243,
        "repairPct": 15,
        "installAvg": 20856,
        "repairAvg": 3383
      },
      {
        "key": "2026-11",
        "label": "November",
        "count": 407,
        "amount": 6785166.68,
        "installs": 346,
        "repairs": 61,
        "avgDeal": 16671,
        "repairPct": 15,
        "installAvg": 19235,
        "repairAvg": 2128
      },
      {
        "key": "2026-12",
        "label": "December",
        "count": 24,
        "amount": 341739.7,
        "installs": 16,
        "repairs": 8,
        "avgDeal": 14239,
        "repairPct": 33.3,
        "installAvg": 17234,
        "repairAvg": 8249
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
        "2026-10": 4286103.62,
        "2026-11": 2371106.46,
        "2026-12": 40438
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
        "2026-10": 5324992.77,
        "2026-11": 2586391.68,
        "2026-12": 19762.12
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
        "2026-11": 1169848.29,
        "2026-12": 13850
      }
    },
    "jobTypeTotals": [
      {
        "jobType": "Insurance",
        "count": 2241,
        "amount": 46560936.94,
        "avg": 20777
      },
      {
        "jobType": "Retail-No Financing",
        "count": 2954,
        "amount": 40264963.11,
        "avg": 13631
      },
      {
        "jobType": "Retail-Financing",
        "count": 632,
        "amount": 13447446.18,
        "avg": 21278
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
        "count": 158,
        "amount": 2699866.32
      },
      {
        "w": 40,
        "count": 195,
        "amount": 3414044.36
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
        "count": 113,
        "amount": 2134843.53
      },
      {
        "w": 45,
        "count": 136,
        "amount": 2448857.07
      },
      {
        "w": 46,
        "count": 98,
        "amount": 1452073.66
      },
      {
        "w": 47,
        "count": 110,
        "amount": 1963577.55
      },
      {
        "w": 48,
        "count": 52,
        "amount": 817492.58
      },
      {
        "w": 49,
        "count": 34,
        "amount": 441493.52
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
          40098425.05,
          2191,
          18301,
          1891,
          299,
          13.6,
          11
        ],
        [
          "Detroit Metro",
          13932621.76,
          870,
          16015,
          715,
          155,
          17.8,
          5
        ],
        [
          "Cleveland",
          11345247.92,
          678,
          16733,
          587,
          91,
          13.4,
          16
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
          6135244.76,
          425,
          14436,
          325,
          100,
          23.5,
          9
        ],
        [
          "Richmond",
          5484865.96,
          250,
          21939,
          238,
          12,
          4.8,
          26
        ],
        [
          "Cincinnati",
          5072814.85,
          309,
          16417,
          275,
          34,
          11,
          6
        ],
        [
          "Dayton",
          4329650.61,
          261,
          16589,
          231,
          30,
          11.5,
          13
        ],
        [
          "Knoxville",
          2928214.34,
          175,
          16733,
          174,
          1,
          0.6,
          14
        ],
        [
          "Raleigh",
          2743436.61,
          205,
          13383,
          184,
          21,
          10.2,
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
          "opps": 3684,
          "soldAmt": 22641184.01,
          "closePct": 42.1,
          "nsli": 6146
        },
        {
          "branch": "Detroit",
          "opps": 1661,
          "soldAmt": 10705574.25,
          "closePct": 43.8,
          "nsli": 6445
        },
        {
          "branch": "Cleveland",
          "opps": 1266,
          "soldAmt": 6814666.6,
          "closePct": 35.8,
          "nsli": 5383
        },
        {
          "branch": "DC Metro",
          "opps": 1050,
          "soldAmt": 4044830.04,
          "closePct": 31.4,
          "nsli": 3852
        },
        {
          "branch": "Cincinnati",
          "opps": 842,
          "soldAmt": 3854613.49,
          "closePct": 31.4,
          "nsli": 4578
        },
        {
          "branch": "Nashville",
          "opps": 597,
          "soldAmt": 3746712.85,
          "closePct": 41.9,
          "nsli": 6276
        },
        {
          "branch": "Dayton",
          "opps": 487,
          "soldAmt": 2217086.36,
          "closePct": 31,
          "nsli": 4553
        },
        {
          "branch": "Raleigh",
          "opps": 451,
          "soldAmt": 1758684.89,
          "closePct": 33.3,
          "nsli": 3900
        },
        {
          "branch": "Richmond",
          "opps": 191,
          "soldAmt": 1449044.47,
          "closePct": 41.9,
          "nsli": 7587
        },
        {
          "branch": "Greenville",
          "opps": 228,
          "soldAmt": 1311296.97,
          "closePct": 37.3,
          "nsli": 5751
        },
        {
          "branch": "Knoxville",
          "opps": 150,
          "soldAmt": 973276.27,
          "closePct": 43.3,
          "nsli": 6489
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
        "opps": 10722,
        "soldAmt": 59908191.94,
        "closePct": 38.6,
        "nsli": 5587
      },
      "source": "Closing Percent By Branch-2026-12-03-09-00-22.xlsx",
      "format": "per-opportunity"
    },
    "marketKickbacks": [
      {
        "market": "Cleveland",
        "kicked": 6,
        "kickedAmount": 140867.83
      },
      {
        "market": "Cincinnati",
        "kicked": 3,
        "kickedAmount": 13935.88
      },
      {
        "market": "Raleigh",
        "kicked": 2,
        "kickedAmount": 10747
      },
      {
        "market": "Nashville",
        "kicked": 1,
        "kickedAmount": 42320.38
      },
      {
        "market": "Dayton",
        "kicked": 1,
        "kickedAmount": 27844.24
      },
      {
        "market": "Columbus",
        "kicked": 1,
        "kickedAmount": 17301.1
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
        "amount": 2568915.84,
        "count": 164,
        "avg": 15664,
        "medDays": 3,
        "jt": {
          "Retail-Financing": 28,
          "Retail-No Financing": 94,
          "Insurance": 41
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
          "Insurance": 59,
          "Retail-No Financing": 24,
          "Retail-Financing": 1
        },
        "installs": 78,
        "repairs": 6
      },
      {
        "name": "Robert Beck",
        "amount": 2206521.86,
        "count": 79,
        "avg": 27931,
        "medDays": 34,
        "jt": {
          "Insurance": 59,
          "Retail-No Financing": 18,
          "Retail-Financing": 1
        },
        "installs": 74,
        "repairs": 5
      },
      {
        "name": "Stephen Harmon",
        "amount": 2156764.63,
        "count": 110,
        "avg": 19607,
        "medDays": 9,
        "jt": {
          "Retail-No Financing": 100,
          "Insurance": 4,
          "Retail-Financing": 4
        },
        "installs": 97,
        "repairs": 13
      },
      {
        "name": "Sam Scorziell",
        "amount": 2139887.46,
        "count": 92,
        "avg": 23260,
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
        "amount": 2029671.92,
        "count": 97,
        "avg": 20924,
        "medDays": 37,
        "jt": {
          "Insurance": 67,
          "Retail-No Financing": 28,
          "Retail-Financing": 1
        },
        "installs": 82,
        "repairs": 14
      },
      {
        "name": "Frank Drummond",
        "amount": 2012269.47,
        "count": 155,
        "avg": 12982,
        "medDays": 6,
        "jt": {
          "Retail-No Financing": 92,
          "Insurance": 57,
          "Retail-Financing": 6
        },
        "installs": 112,
        "repairs": 43
      },
      {
        "name": "Caleb Severance",
        "amount": 1846921.53,
        "count": 86,
        "avg": 21476,
        "medDays": 2,
        "jt": {
          "Retail-No Financing": 57,
          "Retail-Financing": 24,
          "Insurance": 2
        },
        "installs": 76,
        "repairs": 10
      },
      {
        "name": "Dave Norris",
        "amount": 1796664.43,
        "count": 131,
        "avg": 13715,
        "medDays": 14,
        "jt": {
          "Retail-No Financing": 81,
          "Retail-Financing": 2,
          "Insurance": 47
        },
        "installs": 94,
        "repairs": 37
      },
      {
        "name": "Cole Burgess",
        "amount": 1724366.84,
        "count": 93,
        "avg": 18542,
        "medDays": 3,
        "jt": {
          "Retail-No Financing": 68,
          "Retail-Financing": 17,
          "Insurance": 7
        },
        "installs": 82,
        "repairs": 11
      },
      {
        "name": "Clay Hastings",
        "amount": 1724247.94,
        "count": 94,
        "avg": 18343,
        "medDays": 7,
        "jt": {
          "Retail-No Financing": 31,
          "Insurance": 34,
          "Retail-Financing": 28
        },
        "installs": 86,
        "repairs": 8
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
        "amount": 1661732.04,
        "count": 116,
        "avg": 14325,
        "medDays": 9,
        "jt": {
          "Retail-No Financing": 72,
          "Retail-Financing": 4,
          "Insurance": 37
        },
        "installs": 79,
        "repairs": 37
      },
      {
        "name": "Nick Junker",
        "amount": 1641290.06,
        "count": 80,
        "avg": 20516,
        "medDays": 34,
        "jt": {
          "Insurance": 46,
          "Retail-No Financing": 33,
          "Retail-Financing": 1
        },
        "installs": 75,
        "repairs": 5
      },
      {
        "name": "Matt Busch",
        "amount": 1585358,
        "count": 97,
        "avg": 16344,
        "medDays": 4,
        "jt": {
          "Retail-No Financing": 68,
          "Retail-Financing": 13,
          "Insurance": 16
        },
        "installs": 78,
        "repairs": 19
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
        "name": "Jean Poirier",
        "amount": 1496678.9,
        "count": 94,
        "avg": 15922,
        "medDays": 3,
        "jt": {
          "Retail-No Financing": 49,
          "Retail-Financing": 36,
          "Insurance": 8
        },
        "installs": 85,
        "repairs": 9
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
          "count": 2755
        },
        {
          "label": "Retail-Fin",
          "median": 3,
          "mean": 17,
          "count": 617
        },
        {
          "label": "Insurance",
          "median": 27,
          "mean": 63,
          "count": 2095
        },
        {
          "label": "Repair",
          "median": 3,
          "mean": 15,
          "count": 765
        },
        {
          "label": "Install",
          "median": 10,
          "mean": 41,
          "count": 4773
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
          "count": 826
        },
        {
          "market": "Cincinnati",
          "median": 6,
          "mean": 28,
          "count": 306
        },
        {
          "market": "Raleigh",
          "median": 6,
          "mean": 44,
          "count": 199
        },
        {
          "market": "DC Metro",
          "median": 9,
          "mean": 41,
          "count": 405
        },
        {
          "market": "Columbus",
          "median": 11,
          "mean": 39,
          "count": 2010
        },
        {
          "market": "Dayton",
          "median": 13,
          "mean": 42,
          "count": 251
        },
        {
          "market": "Knoxville",
          "median": 14,
          "mean": 44,
          "count": 172
        },
        {
          "market": "Cleveland",
          "median": 16,
          "mean": 40,
          "count": 616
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
          "count": 237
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
      "recent4WkAvg": 806493.91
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
      "generatedAt": "2026-11-30T09:16:38-05:00",
      "modelRunDate": "2026-11-25",
      "fiscalYear": 2026,
      "gap": {
        "fullYearBudget": 123956895,
        "invoicedYtd": 91227198,
        "stillToInvoice": 32729697,
        "daysRemaining": 36,
        "weeksRemaining": 6
      },
      "bridge": {
        "rows": [
          {
            "label": "In Progress",
            "amount": 7053731,
            "convertPct": 83.4,
            "lands": 5880843,
            "note": "Already installing. Needs completion and billing only."
          },
          {
            "label": "Not Started",
            "amount": 8857528,
            "convertPct": 61.5,
            "lands": 5443140,
            "note": "Sold and processed, awaiting schedule. Throughput decides this."
          },
          {
            "label": "Sold Not Processed",
            "amount": 1400343,
            "convertPct": 61.5,
            "lands": 860540,
            "note": "Signed but not yet a job. Processing delay is pure lost time."
          }
        ],
        "alreadySoldLands": 12184524,
        "mustBeNewlySoldNet": 20545173,
        "mustBeNewlySoldGross": 70199908,
        "meanCapturePct": 29.3
      },
      "sellingWindow": {
        "weeks": [
          {
            "weekStart": "11/25/2026",
            "daysToYearEnd": 36,
            "capturePct": 61.5,
            "valueOfOneMillion": 614521
          },
          {
            "weekStart": "12/02/2026",
            "daysToYearEnd": 29,
            "capturePct": 50.8,
            "valueOfOneMillion": 507558
          },
          {
            "weekStart": "12/09/2026",
            "daysToYearEnd": 22,
            "capturePct": 36.6,
            "valueOfOneMillion": 366239
          },
          {
            "weekStart": "12/16/2026",
            "daysToYearEnd": 15,
            "capturePct": 20.4,
            "valueOfOneMillion": 203848
          },
          {
            "weekStart": "12/23/2026",
            "daysToYearEnd": 8,
            "capturePct": 6.1,
            "valueOfOneMillion": 60925
          },
          {
            "weekStart": "12/30/2026",
            "daysToYearEnd": 1,
            "capturePct": 0.2,
            "valueOfOneMillion": 2061
          }
        ],
        "belowThreeQuartersFrom": "11/25/2026",
        "belowHalfFrom": "12/09/2026"
      },
      "pullForward": {
        "backlogTotal": 17311602,
        "perDay": 124925,
        "perWeek": 1022768,
        "leverageCurve": [
          {
            "daysBeforeYearEnd": 36,
            "onDate": "11/25/2026",
            "worthPerDay": 124925
          },
          {
            "daysBeforeYearEnd": 30,
            "onDate": "12/01/2026",
            "worthPerDay": 175153
          },
          {
            "daysBeforeYearEnd": 21,
            "onDate": "12/10/2026",
            "worthPerDay": 327521
          },
          {
            "daysBeforeYearEnd": 14,
            "onDate": "12/17/2026",
            "worthPerDay": 394375
          },
          {
            "daysBeforeYearEnd": 7,
            "onDate": "12/24/2026",
            "worthPerDay": 466426
          }
        ],
        "strandedBacklog": 5127079,
        "completedAwaitingInvoice": {
          "total": 2029671,
          "jobs": 92,
          "medianAgeDays": 8,
          "agingBuckets": [
            {
              "bucket": "0-15 days",
              "jobs": 52,
              "amount": 1006501
            },
            {
              "bucket": "15-30 days",
              "jobs": 14,
              "amount": 364629
            },
            {
              "bucket": "30-60 days",
              "jobs": 12,
              "amount": 391184
            },
            {
              "bucket": "60-90 days",
              "jobs": 5,
              "amount": 150510
            },
            {
              "bucket": "over 90 days",
              "jobs": 2,
              "amount": 20343
            }
          ],
          "byReason": [
            {
              "reason": "Pending Supplement",
              "jobs": 34,
              "amount": 1010326
            },
            {
              "reason": "Ready to Invoice",
              "jobs": 36,
              "amount": 695122
            },
            {
              "reason": "Accounting Kickback",
              "jobs": 16,
              "amount": 269119
            },
            {
              "reason": "Unspecified",
              "jobs": 6,
              "amount": 55104
            }
          ],
          "note": "Work finished but not invoiced. No selling and no scheduling required, only the blocking process cleared."
        },
        "note": "Revenue moved into 2026 by finishing and billing existing work sooner. Requires no new selling."
      },
      "capacity": {
        "requiredPerWeek": 11699985,
        "demonstratedPerWeek": 1974702,
        "liftRequiredPct": 492.5,
        "trendPerWeek": -192768
      },
      "scenarios": [
        {
          "name": "Hold current pace",
          "weeklySales": 1974702,
          "newSalesRevenue": 3467578,
          "landsAt": 106879299,
          "note": "Trailing 4-week average, carried flat."
        },
        {
          "name": "Stretch +15%",
          "weeklySales": 2270908,
          "newSalesRevenue": 3987714,
          "landsAt": 107399436,
          "note": "Ambitious but inside what the team has produced before."
        },
        {
          "name": "Required to hit plan",
          "weeklySales": 11699985,
          "newSalesRevenue": 20545173,
          "landsAt": 123956895,
          "note": "What closing the full gap by selling alone would take."
        }
      ],
      "modelComparison": {
        "v5FullYear": 92524384,
        "paceLandingZone": 106879299,
        "note": "V5 is the forecast of record. The pace landing zone runs higher because these conversion rates are drawn from jobs that did invoice and because V5 also carries a declining sales trend."
      },
      "verdict": {
        "band": "not-reachable",
        "headline": "Plan is not reachable by selling alone. Closing the gap needs a production pull-forward, a budget reset, or both.",
        "reasons": [
          "Required $11,699,985/wk against a demonstrated $1,974,702/wk, a 492% lift.",
          "Sales are trending down $192,768 per week, not flat.",
          "After 11/25/2026, under 75% of what is sold still invoices this year.",
          "$12,184,524 of the gap is already sold and needs production, not selling."
        ]
      }
    },
    "commentary": {
      "whatsWorking": [
        "Sales Trajectory: Monthly sales moved from January $3.26M to December $342K (-90%). Annualized run rate: $110.45M.",
        "Premium Deal Types: Insurance averages $20,777 per deal. Retail-Financing averages $21,278 (highest per-deal value). Retail-No Financing averages $13,631 (the volume engine).",
        "Sold Conversion: 5,824 of 5,903 signed contracts (98.7%) have made it to Sold status for $100.18M in confirmed sales."
      ],
      "whatNeedsAttention": [
        "Kickback Concentration: Cleveland has the most kickbacks (6, $141K). Total company kickbacks: 14 worth $253K.",
        "Production Review Queue: 60 deals worth $1.17M sitting in Production Review. Watch for backlog growth, it delays revenue recognition."
      ],
      "criticalRisks": [
        "Cleveland Kickback Concentration drives the company's largest single-market rework volume.",
        "Pipeline kickbacks company-wide: 14 kickbacks totaling $253K.",
        "Production Review backlog: 60 deals ($1.17M)."
      ],
      "strengthsToAmplify": [
        "Retail Velocity: 4d median close on 3,372 retail deals.",
        "Insurance Density: $20,777 avg on 2,241 deals = $46.56M; +20% lift = ~$9.31M.",
        "Financing Lifts Ticket: Retail-Financing averages $21,278, highest per-deal value."
      ],
      "fixList": [
        "Cleveland Pipeline Kickback Intervention, pull every kickback and categorize root cause.",
        "Production Review Bottleneck, 60 deals; add temporary PM capacity.",
        "Financing Push, 632 financing deals YTD (10.7%) at $21,278 avg. Target 15% mix."
      ],
      "actionPlan": {
        "thisWeek": [
          "Cleveland Pipeline Kickback Review, meet with branch leadership.",
          "Production Review Surge Plan, 60 deals ($1.17M) in queue."
        ],
        "thisMonth": [
          "Supplement Escalation SOP, 7/14/30 day cadence with carrier escalation.",
          "Completed-to-Billing SLA, 100% invoiced within 21 days.",
          "Repair Triage Pilot in markets where repair rate exceeds 25%.",
          "Financing Training, peer training led by top financing reps. Target 15% mix."
        ],
        "thisQuarter": [
          "Add Kickback Reason field to accounting workflow.",
          "Repair Business Decision, 830 repairs YTD at ~$2,413 avg.",
          "Ops Capacity Planning, December hit 24 deals; summer typically exceeds spring."
        ]
      }
    }
  },
  "REVENUE_FORECAST": {
    "title": "Residential Revenue Forecast",
    "subtitle": "V5 Model with Job Type Analysis · Data as of December 02, 2026",
    "runDate": "December 02, 2026",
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
        "value": "$100.2M",
        "sub": "Jobs processed into system"
      },
      {
        "label": "Invoiced YTD",
        "value": "$92.9M",
        "sub": "NetSuite AR · 5199 invoices booked"
      },
      {
        "label": "4-Week Avg Weekly Sales",
        "value": "$1.6M",
        "sub": "Trend: -214,531/week"
      },
      {
        "label": "Current Week (Projected)",
        "value": "$1.4M",
        "sub": "WTD: $518K"
      },
      {
        "label": "Annual Forecast",
        "value": "$104.4M",
        "sub": "Model invoiced revenue"
      },
      {
        "label": "Annual Budget",
        "value": "$125.9M",
        "sub": "Board plan · full year"
      },
      {
        "label": "Forecast vs Budget",
        "value": "-$21.5M",
        "sub": "17.1% under plan"
      },
      {
        "label": "Active Pipeline",
        "value": "$17M",
        "sub": "Backlog + IP + SNP"
      }
    ],
    "execSummary": {
      "budget": 125890005.2103,
      "modelAnnualInvoiced": 104400287.4276,
      "gap": 21489717.7827,
      "narrative": "The V5 model projects $104.4M in annual invoiced revenue against a $125.9M plan. The challenge is timing, not volume: Q1 ramped slowly so Q2 invoicing will lag. If the current weekly pace of $1.6M holds, H2 should catch up as earlier sales convert to invoiced revenue."
    },
    "monthRevenue": {
      "april": {
        "invoiced": 8405959.810000002,
        "wipChange": -9295419.662,
        "netRevenue": -889459.8519999981,
        "beginningWip": 9295419.662,
        "endingWip": 0,
        "materialCost": 3158569.2418,
        "laborCost": 1919652.8052,
        "grossProfit": -4338260.8791,
        "grossMarginPct": -586.2822
      },
      "may": {
        "invoiced": 8564976.120000001,
        "wipChange": 0,
        "netRevenue": 8564976.120000001,
        "beginningWip": 0,
        "endingWip": 0,
        "materialCost": 3577201.8097,
        "laborCost": 2174081.0358,
        "grossProfit": 4266533.8364,
        "grossMarginPct": 42.5895
      }
    },
    "weeklyTargetsHeader": {
      "avgWeeklyNeed": 2126897.1085,
      "recent4WkAvg": 1633331.78,
      "gap": 493565.3285,
      "productionAvgWeeklyNeed": 2147467.6456,
      "productionCycleStart": 14,
      "productionCycleComplete": 7,
      "productionTotalCycle": 21
    },
    "budgetRecoveryHeader": {
      "fullYearBudget": 125890005.2103,
      "gap": 23350355.4085,
      "upliftPct": -21.2,
      "aprilGap": 50496.1574,
      "q1OriginalBudget": 115821692.371,
      "q1Actual": 92521833.12,
      "q1Shortfall": 23299859.251,
      "recoveryRatio": 1
    },
    "profitabilitySummary": {
      "combinedGP": 65392410.37,
      "combinedGP_pct": 39.6996,
      "combinedRevenue": 164718239.99,
      "y2025_GP_pct": 41.5376,
      "y2025_revenue": 73942457.17,
      "y2025_jobs": 3481,
      "y2026_GP_pct": 38.2023,
      "y2026_revenue": 90775782.82,
      "y2026_jobs": 4643,
      "materialCost": 61533904.27,
      "laborCost": 37397860.52,
      "commissions": 14113712.5,
      "materialPctContract": 37.3571,
      "laborPctContract": 22.7041,
      "commissionPctContract": 8.5684
    },
    "pipelineSnapshot": {
      "stages": [
        {
          "label": "New Sales",
          "subtitle": "62 jobs · 3d avg",
          "value": 1095747.43,
          "jobs": 62,
          "color": "#3b82f6",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 17,
              "value": 402690.43
            },
            {
              "market": "Cleveland",
              "jobs": 11,
              "value": 256227.78
            },
            {
              "market": "Detroit Metro",
              "jobs": 8,
              "value": 122312
            },
            {
              "market": "Dayton",
              "jobs": 5,
              "value": 76109.24
            },
            {
              "market": "Nashville",
              "jobs": 2,
              "value": 62215.38
            },
            {
              "market": "Cincinnati",
              "jobs": 6,
              "value": 56156.54
            },
            {
              "market": "Knoxville",
              "jobs": 2,
              "value": 55534.06
            },
            {
              "market": "DC Metro",
              "jobs": 9,
              "value": 53755
            },
            {
              "market": "Raleigh",
              "jobs": 2,
              "value": 10747
            }
          ],
          "avgDays": 2.9,
          "medianDays": 1.5
        },
        {
          "label": "Backlog",
          "subtitle": "397 jobs · 30d avg",
          "value": 8470647.57,
          "jobs": 397,
          "color": "#f97316",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 162,
              "value": 3581344.51
            },
            {
              "market": "Cleveland",
              "jobs": 86,
              "value": 1835356.7
            },
            {
              "market": "Detroit Metro",
              "jobs": 56,
              "value": 1376031.28
            },
            {
              "market": "Cincinnati",
              "jobs": 23,
              "value": 429946.06
            },
            {
              "market": "DC Metro",
              "jobs": 20,
              "value": 309588.72
            },
            {
              "market": "Nashville",
              "jobs": 11,
              "value": 266798.48
            },
            {
              "market": "Richmond",
              "jobs": 11,
              "value": 242260.91
            },
            {
              "market": "Dayton",
              "jobs": 7,
              "value": 145318.35
            },
            {
              "market": "Knoxville",
              "jobs": 8,
              "value": 141811.38
            },
            {
              "market": "Raleigh",
              "jobs": 11,
              "value": 116521.03
            },
            {
              "market": "Greenville",
              "jobs": 2,
              "value": 25670.15
            }
          ],
          "avgDays": 30.5,
          "medianDays": 24
        },
        {
          "label": "In Progress",
          "subtitle": "242 jobs",
          "value": 7479476.04,
          "jobs": 242,
          "color": "#22c55e",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 98,
              "value": 3106802.88
            },
            {
              "market": "Cleveland",
              "jobs": 58,
              "value": 1586964.25
            },
            {
              "market": "Nashville",
              "jobs": 10,
              "value": 772633.69
            },
            {
              "market": "Detroit Metro",
              "jobs": 19,
              "value": 471562.82
            },
            {
              "market": "Cincinnati",
              "jobs": 21,
              "value": 427514.23
            },
            {
              "market": "Richmond",
              "jobs": 12,
              "value": 426286.27
            },
            {
              "market": "DC Metro",
              "jobs": 8,
              "value": 296780.75
            },
            {
              "market": "Dayton",
              "jobs": 7,
              "value": 200247
            },
            {
              "market": "Raleigh",
              "jobs": 3,
              "value": 78117.58
            },
            {
              "market": "Knoxville",
              "jobs": 3,
              "value": 65453.97
            },
            {
              "market": "Grand Rapids",
              "jobs": 2,
              "value": 34676.1
            },
            {
              "market": "Greenville",
              "jobs": 1,
              "value": 12436.5
            }
          ],
          "avgDays": null,
          "medianDays": null
        },
        {
          "label": "Completed",
          "subtitle": "65 jobs",
          "value": 1411832.93,
          "jobs": 65,
          "color": "#a855f7",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 34,
              "value": 692180.41
            },
            {
              "market": "Richmond",
              "jobs": 9,
              "value": 268234.96
            },
            {
              "market": "Cleveland",
              "jobs": 8,
              "value": 172966.58
            },
            {
              "market": "Detroit Metro",
              "jobs": 3,
              "value": 79980
            },
            {
              "market": "Cincinnati",
              "jobs": 2,
              "value": 55394
            },
            {
              "market": "Dayton",
              "jobs": 2,
              "value": 49728.87
            },
            {
              "market": "Grand Rapids",
              "jobs": 1,
              "value": 31801.93
            },
            {
              "market": "DC Metro",
              "jobs": 2,
              "value": 26080
            },
            {
              "market": "Raleigh",
              "jobs": 2,
              "value": 24063.59
            },
            {
              "market": "Knoxville",
              "jobs": 1,
              "value": 10799.53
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
      "totalJobs": 766,
      "totalValue": 18457703.97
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
            18457703.97,
            10113960.9,
            7265049.7416,
            -936675.3184
          ],
          [
            "May 2026",
            14117621.6688,
            18457703.97,
            11714245.78,
            9738175.9205,
            -4379445.7483
          ],
          [
            "Jun 2026",
            14800571.2162,
            18457703.97,
            11845208.49,
            11588097.7634,
            -3212473.4528
          ],
          [
            "Jul 2026",
            11641331.0926,
            18457703.97,
            11767106.81,
            9190322.2715,
            -2451008.8211
          ],
          [
            "Aug 2026",
            12738223.8858,
            18457703.97,
            10162305.12,
            12686659.8356,
            -51564.0501
          ],
          [
            "Sep 2026",
            13673037.2551,
            18457703.97,
            12465968.43,
            11009636.8798,
            -2663400.3753
          ],
          [
            "Oct 2026",
            13483638.9808,
            18457703.97,
            11427879.74,
            11462730.0225,
            -2020908.9583
          ],
          [
            "Nov 2026",
            12392297.9669,
            18457703.97,
            8985291.41,
            899592.6537,
            -11492705.3133
          ],
          [
            "Dec 2026",
            7988852.274,
            18457703.97,
            10035466.1152,
            10017816.6818,
            2028964.4078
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
            18457703.97,
            7469284.4916,
            936675.3184,
            10113960.9
          ],
          [
            "May 2026",
            18457703.97,
            9839162.5372,
            0,
            11714245.78
          ],
          [
            "Jun 2026",
            18457703.97,
            10979939.5211,
            108483.7889,
            11845208.49
          ],
          [
            "Jul 2026",
            18457703.97,
            11399799.8838,
            0,
            11767106.81
          ],
          [
            "Aug 2026",
            18457703.97,
            10743986.5324,
            0,
            10162305.12
          ],
          [
            "Sep 2026",
            18457703.97,
            11578702.4482,
            0,
            12465968.43
          ],
          [
            "Oct 2026",
            18457703.97,
            11543753.2755,
            729513.3945,
            11427879.74
          ],
          [
            "Nov 2026",
            18457703.97,
            10195012.3157,
            0,
            8985291.41
          ],
          [
            "Dec 2026",
            18457703.97,
            4800097.4159,
            5268215.4233,
            10035466.1152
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
            12465968.43,
            12465968.43,
            12465968.43
          ],
          [
            "Oct 2026 [Actual]",
            11.3619,
            11427879.74,
            11427879.74,
            11427879.74
          ],
          [
            "Nov 2026 [Actual]",
            7.6701,
            8985291.41,
            8985291.41,
            8985291.41
          ],
          [
            "Dec 2026",
            2.7772,
            0,
            8118608.874,
            10035466.1152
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
            "Wk 11/29",
            2217642.9943,
            2217642.9943,
            0
          ],
          [
            "Wk 12/06",
            2266072.9938,
            2266072.9938,
            0
          ],
          [
            "Wk 12/13",
            2266072.9938,
            2266072.9938,
            0
          ],
          [
            "Wk 12/20",
            2266072.9938,
            2266072.9938,
            0
          ],
          [
            "Wk 12/27",
            1618623.567,
            1618623.567,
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
            23827.1235,
            18,
            1323.7291,
            39.871,
            44461412.51
          ],
          [
            "Retail-Financing",
            22320.1404,
            18,
            1240.0078,
            60.7914,
            12409998.04
          ],
          [
            "Retail-No Financing",
            19208.2943,
            18,
            1067.1275,
            60.7213,
            38935212.54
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
            1866,
            23827.1235
          ],
          [
            "Retail-Financing",
            13,
            5,
            18,
            556,
            22320.1404
          ],
          [
            "Retail-No Financing",
            13,
            5,
            18,
            2027,
            19208.2943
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
            162,
            3581344.51
          ],
          [
            "Cleveland",
            86,
            1835356.7
          ],
          [
            "Detroit Metro",
            56,
            1376031.28
          ],
          [
            "Cincinnati",
            23,
            429946.06
          ],
          [
            "DC Metro",
            20,
            309588.72
          ],
          [
            "Nashville",
            11,
            266798.48
          ],
          [
            "Richmond",
            11,
            242260.91
          ],
          [
            "Dayton",
            7,
            145318.35
          ],
          [
            "Knoxville",
            8,
            141811.38
          ],
          [
            "Raleigh",
            11,
            116521.03
          ],
          [
            "Greenville",
            2,
            25670.15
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
            98,
            3106802.88
          ],
          [
            "Cleveland",
            58,
            1586964.25
          ],
          [
            "Nashville",
            10,
            772633.69
          ],
          [
            "Detroit Metro",
            19,
            471562.82
          ],
          [
            "Cincinnati",
            21,
            427514.23
          ],
          [
            "Richmond",
            12,
            426286.27
          ],
          [
            "DC Metro",
            8,
            296780.75
          ],
          [
            "Dayton",
            7,
            200247
          ],
          [
            "Raleigh",
            3,
            78117.58
          ],
          [
            "Knoxville",
            3,
            65453.97
          ],
          [
            "Grand Rapids",
            2,
            34676.1
          ],
          [
            "Greenville",
            1,
            12436.5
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
            402690.43
          ],
          [
            "Cleveland",
            11,
            256227.78
          ],
          [
            "Detroit Metro",
            8,
            122312
          ],
          [
            "Dayton",
            5,
            76109.24
          ],
          [
            "Nashville",
            2,
            62215.38
          ],
          [
            "Cincinnati",
            6,
            56156.54
          ],
          [
            "Knoxville",
            2,
            55534.06
          ],
          [
            "DC Metro",
            9,
            53755
          ],
          [
            "Raleigh",
            2,
            10747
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
            34,
            692180.41
          ],
          [
            "Richmond",
            9,
            268234.96
          ],
          [
            "Cleveland",
            8,
            172966.58
          ],
          [
            "Detroit Metro",
            3,
            79980
          ],
          [
            "Cincinnati",
            2,
            55394
          ],
          [
            "Dayton",
            2,
            49728.87
          ],
          [
            "Grand Rapids",
            1,
            31801.93
          ],
          [
            "DC Metro",
            2,
            26080
          ],
          [
            "Raleigh",
            2,
            24063.59
          ],
          [
            "Knoxville",
            1,
            10799.53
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
            1003337.5383,
            47.1738
          ],
          [
            "Retail-No Financing",
            835382.9282,
            39.2771
          ],
          [
            "Retail-Financing",
            288176.642,
            13.5492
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
            1130910.9518,
            53.1719
          ],
          [
            "Gutters",
            824165.2961,
            38.7497
          ],
          [
            "Siding",
            49307.2807,
            2.3183
          ],
          [
            "Rack Mounted Solar",
            23561.8361,
            1.1078
          ],
          [
            "Metal",
            18972.5494,
            0.892
          ],
          [
            "Flat Roof",
            17318.3112,
            0.8143
          ],
          [
            "GAF Solar",
            14211.7666,
            0.6682
          ],
          [
            "Masonry",
            13861.5132,
            0.6517
          ],
          [
            "Carpentry",
            13570.3655,
            0.638
          ],
          [
            "Painting",
            9166.7046,
            0.431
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
            "Wk 11/29",
            "Nov",
            2217642.9943
          ],
          [
            "Wk 12/06",
            "Dec",
            2266072.9938
          ],
          [
            "Wk 12/13",
            "Dec",
            2266072.9938
          ],
          [
            "Wk 12/20",
            "Dec",
            2266072.9938
          ],
          [
            "Wk 12/27",
            "Dec",
            1618623.567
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
              2590436.75,
              3404569.95,
              2474228.18,
              2500953.93,
              2571229.15,
              2176475.27,
              2386116.14,
              1474121.32,
              1913094.1,
              759995.56,
              1390839.2863,
              852105.8062,
              637574.7335,
              423043.6607,
              208512.588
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
              7265049.7416,
              9738175.9205,
              11588097.7634,
              9190322.2715,
              12686659.8356,
              11009636.8798,
              11462730.0225,
              899592.6537,
              10017816.6818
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
              12465968.43,
              11427879.74,
              8985291.41,
              10035466.1152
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
              3086133.8574,
              3096648.8624,
              4450047.0204,
              7469284.4916,
              9839162.5372,
              10979939.5211,
              11399799.8838,
              10743986.5324,
              11578702.4482,
              11543753.2755,
              10195012.3157,
              10017816.6818
            ]
          },
          {
            "label": "From Known Sales",
            "data": [
              3086133.8574,
              3096648.8624,
              4450047.0204,
              7469284.4916,
              9839162.5372,
              10979939.5211,
              11399799.8838,
              10743986.5324,
              11578702.4482,
              11543753.2755,
              10195012.3157,
              4800097.4159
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
              39.9748,
              13.4111,
              10.9513,
              6.7639,
              6.3422,
              5.2284,
              4.9351,
              4.1903,
              2.8591,
              2.7255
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
              39.871,
              31.0586,
              16.389,
              7.0392,
              2.8479,
              1.4508
            ]
          },
          {
            "label": "Retail-Financing",
            "data": [
              60.7914,
              27.1583,
              8.0935,
              1.4388,
              1.0791,
              0.3597
            ]
          },
          {
            "label": "Retail-No Financing",
            "data": [
              60.7213,
              25.5929,
              7.7075,
              2.915,
              1.4328,
              0.8893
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
      10035380.83,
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
      10035380.829999993,
      10017816.6818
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
      10035380.829999993,
      4800097.4159
    ],
    "requiredSales": [
      3257140.76,
      3101368.34,
      5679200.03,
      10113960.9,
      11714245.78,
      11845208.49,
      11767106.81,
      10162305.12,
      12465968.43,
      11427879.74,
      8985291.41,
      10035466.1152
    ],
    "backlogData": [
      {
        "month": "Jan 2026",
        "total_backlog": 18457703.97,
        "wip_est": 8891308.97,
        "not_started": 9566395,
        "budget_rev": 3312733.06,
        "pipeline_backlog": 18457703.97,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 3086133.8574,
        "revenue_gap": 226599.2026,
        "adjusted_required_sales": 3257140.76,
        "backlog_surplus": 15200563.21
      },
      {
        "month": "Feb 2026",
        "total_backlog": 18457703.97,
        "wip_est": 8891308.97,
        "not_started": 9566395,
        "budget_rev": 2855781.11,
        "pipeline_backlog": 18457703.97,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 3096648.8624,
        "revenue_gap": 0,
        "adjusted_required_sales": 3101368.34,
        "backlog_surplus": 15356335.63
      },
      {
        "month": "Mar 2026",
        "total_backlog": 18457703.97,
        "wip_est": 8891308.97,
        "not_started": 9566395,
        "budget_rev": 6228299.34,
        "pipeline_backlog": 18457703.97,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 4450047.0204,
        "revenue_gap": 1778252.3196,
        "adjusted_required_sales": 5679200.03,
        "backlog_surplus": 12778503.94
      },
      {
        "month": "Apr 2026",
        "total_backlog": 18457703.97,
        "wip_est": 8891308.97,
        "not_started": 9566395,
        "budget_rev": 8405959.81,
        "pipeline_backlog": 18457703.97,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 7469284.4916,
        "revenue_gap": 936675.3184,
        "adjusted_required_sales": 10113960.9,
        "backlog_surplus": 8343743.07
      },
      {
        "month": "May 2026",
        "total_backlog": 18457703.97,
        "wip_est": 11074622.382,
        "not_started": 7383081.588,
        "budget_rev": 8564976.12,
        "pipeline_backlog": 18457703.97,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 9839162.5372,
        "revenue_gap": 0,
        "adjusted_required_sales": 11714245.78,
        "backlog_surplus": 6743458.19
      },
      {
        "month": "Jun 2026",
        "total_backlog": 18457703.97,
        "wip_est": 11074622.382,
        "not_started": 7383081.588,
        "budget_rev": 11088423.31,
        "pipeline_backlog": 18457703.97,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10979939.5211,
        "revenue_gap": 108483.7889,
        "adjusted_required_sales": 11845208.49,
        "backlog_surplus": 6612495.48
      },
      {
        "month": "Jul 2026",
        "total_backlog": 18457703.97,
        "wip_est": 11074622.382,
        "not_started": 7383081.588,
        "budget_rev": 10676120.9,
        "pipeline_backlog": 18457703.97,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11399799.8838,
        "revenue_gap": 0,
        "adjusted_required_sales": 11767106.81,
        "backlog_surplus": 6690597.16
      },
      {
        "month": "Aug 2026",
        "total_backlog": 18457703.97,
        "wip_est": 11074622.382,
        "not_started": 7383081.588,
        "budget_rev": 9151616.35,
        "pipeline_backlog": 18457703.97,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10743986.5324,
        "revenue_gap": 0,
        "adjusted_required_sales": 10162305.12,
        "backlog_surplus": 8295398.85
      },
      {
        "month": "Sep 2026",
        "total_backlog": 18457703.97,
        "wip_est": 11074622.382,
        "not_started": 7383081.588,
        "budget_rev": 9929275.62,
        "pipeline_backlog": 18457703.97,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11578702.4482,
        "revenue_gap": 0,
        "adjusted_required_sales": 12465968.43,
        "backlog_surplus": 5991735.54
      },
      {
        "month": "Oct 2026",
        "total_backlog": 18457703.97,
        "wip_est": 11074622.382,
        "not_started": 7383081.588,
        "budget_rev": 12273266.67,
        "pipeline_backlog": 18457703.97,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11543753.2755,
        "revenue_gap": 729513.3945,
        "adjusted_required_sales": 11427879.74,
        "backlog_surplus": 7029824.23
      },
      {
        "month": "Nov 2026",
        "total_backlog": 18457703.97,
        "wip_est": 11074622.382,
        "not_started": 7383081.588,
        "budget_rev": 10035380.83,
        "pipeline_backlog": 18457703.97,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10195012.3157,
        "revenue_gap": 0,
        "adjusted_required_sales": 8985291.41,
        "backlog_surplus": 9472412.56
      },
      {
        "month": "Dec 2026",
        "total_backlog": 18457703.97,
        "wip_est": 11074622.382,
        "not_started": 7383081.588,
        "budget_rev": 10068312.8393,
        "pipeline_backlog": 18457703.97,
        "new_sales_backlog": 0,
        "pipe_invoicing": 17774520.05,
        "future_invoicing": 1306665.45,
        "rev_from_backlog": 4800097.4159,
        "revenue_gap": 5268215.4233,
        "adjusted_required_sales": 10035466.1152,
        "backlog_surplus": 8422237.8548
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
      "source": "ResInvoicedYTDResults-2026-12-03.csv",
      "format": "per-invoice",
      "aggregatedOnly": false,
      "totalInvoiced": 92903801.77000006,
      "invoiceCount": 5199,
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
        10035380.829999993,
        381968.65
      ],
      "byBranch": {
        "Greenville": {
          "invoiced": 2075177.9699999997,
          "count": 172
        },
        "Richmond": {
          "invoiced": 4992860.310000001,
          "count": 273
        },
        "DC Metro": {
          "invoiced": 6756118.66,
          "count": 379
        },
        "Cleveland": {
          "invoiced": 7877707.940000002,
          "count": 498
        },
        "Nashville": {
          "invoiced": 6893738.040000003,
          "count": 325
        },
        "Columbus": {
          "invoiced": 36009201.68000003,
          "count": 1900
        },
        "Dayton": {
          "invoiced": 4234357.17,
          "count": 257
        },
        "Cincinnati": {
          "invoiced": 4606288.870000001,
          "count": 269
        },
        "Detroit": {
          "invoiced": 12557362.919999998,
          "count": 670
        },
        "Raleigh": {
          "invoiced": 3193577.8999999994,
          "count": 227
        },
        "Knoxville": {
          "invoiced": 3021552.299999999,
          "count": 188
        },
        "Charlotte": {
          "invoiced": 33694.41,
          "count": 1
        },
        "Grand Rapids": {
          "invoiced": 652163.6000000001,
          "count": 40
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
      "latestInvoiceDate": "2026-12-02",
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
          "invoiced": 10035380.829999993,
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
      "totalJobs": 620,
      "totalWOs": 881,
      "portfolioValue": 15512613.25,
      "avgDaysInStatus": 21,
      "lastBuild": "2026-12-03T15:02:53.980Z"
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
        "value": "620",
        "sub": "881 work orders",
        "tone": "info"
      },
      {
        "label": "In Progress",
        "value": "233",
        "sub": "37.6% of book",
        "tone": "info"
      },
      {
        "label": "Not Started",
        "value": "387",
        "sub": "62.4% of book",
        "tone": "info"
      },
      {
        "label": "Partially Complete",
        "value": "36",
        "sub": "15.5% of In Progress",
        "tone": "crit"
      },
      {
        "label": "Avg Days in Status",
        "value": "21",
        "sub": "Job-level average",
        "tone": "warn"
      },
      {
        "label": "Total Portfolio Value",
        "value": "$15.51M",
        "sub": "Sum of signed contracts in book",
        "tone": "good"
      }
    ],
    "kpisRiskOpportunity": [
      {
        "label": "Revenue at Risk",
        "value": "$4.92M",
        "sub": "Jobs with WOs >30 days in status",
        "tone": "crit"
      },
      {
        "label": "Immediate Throughput Opportunity",
        "value": "$1.10M",
        "sub": "Partial-job value waiting on trailing trades",
        "tone": "good"
      }
    ],
    "kpisPartial": [
      {
        "label": "Partial Jobs",
        "value": "36",
        "sub": "15.5% of In Progress",
        "tone": "warn"
      },
      {
        "label": "Trapped Value",
        "value": "$1.10M",
        "sub": "Recoverable contract value",
        "tone": "good"
      },
      {
        "label": "Open WOs on Partials",
        "value": "47",
        "sub": "Across 36 jobs",
        "tone": "info"
      },
      {
        "label": "RTS Ready Today",
        "value": "17",
        "sub": "No blocker, dispatch now",
        "tone": "good"
      },
      {
        "label": "Top Trailing Trade",
        "value": "Gutters",
        "sub": "24 open WOs / 24 jobs",
        "tone": "warn"
      }
    ],
    "kpisHolds": [
      {
        "label": "Total Holds",
        "value": "273",
        "sub": "WOs in On Hold status",
        "tone": "crit"
      },
      {
        "label": "Pending Permit",
        "value": "99",
        "sub": "36.3% of all holds",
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
        "value": "30d",
        "sub": "Mean days in hold across all sub-statuses",
        "tone": "info"
      }
    ],
    "kpisSales": [
      {
        "label": "Active Reps",
        "value": "105",
        "sub": "Reps with at least one open WO",
        "tone": "info"
      },
      {
        "label": "Stuck Value >30d",
        "value": "$4.92M",
        "sub": "Sum of stale value across all reps",
        "tone": "crit"
      },
      {
        "label": "Reps with Stuck Work",
        "value": "67",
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
        "value": "387",
        "sub": "62.4% of book",
        "tone": "info"
      },
      {
        "label": "Not Started Value",
        "value": "$8.29M",
        "sub": "Signed and waiting",
        "tone": "good"
      },
      {
        "label": "Oldest Not Started",
        "value": "160d",
        "sub": "Days in status, oldest job",
        "tone": "crit"
      },
      {
        "label": "Top Branch Concentration",
        "value": "Columbus",
        "sub": "155 jobs (40.1% of backlog)",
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
          "In Progress",
          "Requires Additional Service"
        ],
        "datasets": [
          {
            "label": "Work Orders",
            "data": [
              276,
              273,
              211,
              47,
              45,
              29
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
              11,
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
              32,
              8,
              6,
              7,
              3,
              6,
              5,
              2,
              3,
              1,
              0,
              1
            ]
          },
          {
            "label": "On Hold",
            "data": [
              129,
              71,
              22,
              11,
              16,
              5,
              8,
              4,
              5,
              1,
              1,
              0
            ]
          },
          {
            "label": "RTS",
            "data": [
              84,
              100,
              37,
              17,
              8,
              8,
              5,
              10,
              2,
              0,
              3,
              2
            ]
          },
          {
            "label": "Scheduled",
            "data": [
              94,
              27,
              30,
              17,
              9,
              7,
              9,
              3,
              6,
              9,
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
              84,
              30,
              25,
              19,
              10,
              3
            ]
          },
          {
            "label": "Max Days",
            "data": [
              269,
              365,
              106,
              122,
              84,
              38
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
          "GAF Solar",
          "Carpentry",
          "Masonry",
          "Painting",
          "Other",
          "Stucco"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              41,
              3,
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
              329,
              296,
              125,
              28,
              15,
              14,
              9,
              5,
              4,
              3,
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
          "Requires Additional Service",
          "In Progress"
        ],
        "datasets": [
          {
            "label": "WOs",
            "data": [
              23,
              17,
              3,
              3,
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
              8,
              7,
              7,
              5,
              8,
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
          "Raleigh",
          "Richmond",
          "Dayton",
          "Knoxville",
          "Greenville"
        ],
        "datasets": [
          {
            "label": "Jobs",
            "data": [
              155,
              84,
              56,
              23,
              20,
              10,
              10,
              10,
              9,
              8,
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
            350,
            11,
            129,
            84,
            94,
            20,
            12,
            39,
            248,
            6452263.79
          ],
          [
            "Cleveland",
            231,
            25,
            71,
            100,
            27,
            5,
            3,
            21,
            142,
            3418425.95
          ],
          [
            "Detroit Metro",
            97,
            2,
            22,
            37,
            30,
            6,
            0,
            13,
            74,
            1775827.16
          ],
          [
            "Cincinnati",
            53,
            1,
            11,
            17,
            17,
            3,
            4,
            3,
            44,
            857460.29
          ],
          [
            "DC Metro",
            37,
            1,
            16,
            8,
            9,
            1,
            2,
            12,
            28,
            606369.47
          ],
          [
            "Nashville",
            28,
            2,
            5,
            8,
            7,
            4,
            2,
            2,
            20,
            1038932.17
          ],
          [
            "Richmond",
            28,
            1,
            8,
            5,
            9,
            2,
            3,
            1,
            18,
            564406.94
          ],
          [
            "Dayton",
            23,
            4,
            4,
            10,
            3,
            1,
            1,
            3,
            17,
            340262.63
          ],
          [
            "Raleigh",
            16,
            0,
            5,
            2,
            6,
            2,
            1,
            3,
            13,
            178616.75
          ],
          [
            "Knoxville",
            11,
            0,
            1,
            0,
            9,
            1,
            0,
            1,
            11,
            207265.35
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
            3,
            38106.65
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
            "Pending Permit",
            97,
            20,
            365
          ],
          [
            "Pending Material",
            95,
            34,
            136
          ],
          [
            "Spring Hold",
            33,
            12,
            57
          ],
          [
            "Pending Sales",
            27,
            55,
            142
          ],
          [
            "Homeowner Request",
            18,
            54,
            189
          ],
          [
            "Pending HOA",
            3,
            12,
            27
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
            24,
            24,
            626120.7
          ],
          [
            "Siding",
            15,
            15,
            489404.86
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
            127
          ],
          [
            "Scheduled",
            86
          ],
          [
            "On Hold",
            75
          ],
          [
            "In Progress",
            5
          ],
          [
            "Requires Additional Service",
            3
          ],
          [
            "Completed",
            3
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
            370,
            41,
            329,
            367,
            9902247.23
          ],
          [
            "Gutters",
            299,
            3,
            296,
            299,
            7135167.36
          ],
          [
            "Siding",
            128,
            3,
            125,
            128,
            2889974.25
          ],
          [
            "Rack Mounted Solar",
            28,
            0,
            28,
            24,
            880167.27
          ],
          [
            "Windows",
            15,
            0,
            15,
            15,
            163153.78
          ],
          [
            "Skylights",
            14,
            0,
            14,
            14,
            292266.06
          ],
          [
            "Metal",
            9,
            0,
            9,
            9,
            447052.09
          ],
          [
            "Flat Roof",
            5,
            0,
            5,
            5,
            106744.77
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
            "Carpentry",
            3,
            0,
            3,
            3,
            189940.66
          ],
          [
            "Masonry",
            2,
            0,
            2,
            2,
            60855.67
          ],
          [
            "Painting",
            2,
            0,
            2,
            2,
            118319.98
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
            "Rob Blackmore-INACTIVE",
            31,
            13,
            262967.86,
            27,
            2
          ],
          [
            "Mark Younce",
            10,
            8,
            259849.24,
            5,
            3
          ],
          [
            "Gary Benedict Jr",
            5,
            5,
            204874.42,
            2,
            1
          ],
          [
            "Bill Applegate",
            31,
            21,
            196807.36,
            5,
            1
          ],
          [
            "Frank Drummond",
            23,
            17,
            190277.12,
            9,
            1
          ],
          [
            "Tyler Sponseller",
            36,
            24,
            180927.71,
            10,
            1
          ],
          [
            "Brian Ogrin",
            14,
            10,
            148337.93,
            5,
            1
          ],
          [
            "Frank Butts",
            24,
            15,
            147345.36,
            6,
            1
          ],
          [
            "Derrick Sieber",
            11,
            9,
            129000,
            3,
            1
          ],
          [
            "Justin Koenig",
            12,
            7,
            102321.04,
            3,
            1
          ],
          [
            "Caleb Severance",
            17,
            10,
            97845.83,
            7,
            1
          ],
          [
            "Mike Stack",
            18,
            11,
            96680.63,
            4,
            1
          ],
          [
            "Cole Burgess",
            10,
            7,
            92890,
            5,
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
            155,
            3463693.41,
            160
          ],
          [
            "Cleveland",
            84,
            1831461.7,
            133
          ],
          [
            "Detroit Metro",
            56,
            1344957.34,
            41
          ],
          [
            "Cincinnati",
            23,
            429946.06,
            64
          ],
          [
            "DC Metro",
            20,
            309588.72,
            106
          ],
          [
            "Nashville",
            10,
            266298.48,
            83
          ],
          [
            "Raleigh",
            10,
            100499.17,
            84
          ],
          [
            "Richmond",
            10,
            242259.91,
            22
          ],
          [
            "Dayton",
            9,
            137213.21,
            65
          ],
          [
            "Knoxville",
            8,
            141811.38,
            35
          ],
          [
            "Greenville",
            2,
            25670.15,
            2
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
            160,
            27000
          ],
          [
            "Job-117302",
            "Marcia Williams",
            "Cleveland",
            "Gutters",
            "Pending Material",
            "Jake Ross",
            133,
            19654.5
          ],
          [
            "Job-118348",
            "Angie & MIke Fleshman",
            "Columbus",
            "Siding",
            "Pending Sales",
            "Frank Drummond",
            115,
            2608
          ],
          [
            "Job-118731",
            "Kaitlyn Valis",
            "DC Metro",
            "Roofing",
            "Homeowner Request",
            "David Poole",
            106,
            9833
          ],
          [
            "Job-116908",
            "Corey and Shemika Hamilton",
            "Raleigh",
            "Roofing",
            "",
            "Trevor Frazier",
            84,
            11805.8
          ],
          [
            "Job-116547",
            "Brandi J Jacobs",
            "Nashville",
            "Roofing",
            "Homeowner Request",
            "Jeff Camp",
            83,
            21659.5
          ],
          [
            "Job-121089",
            "Lisa Churella’miller",
            "Columbus",
            "Siding",
            "Pending Sales",
            "Yosef Kumnegere",
            76,
            21664.28
          ],
          [
            "Job-121175",
            "Jon Fromm",
            "Columbus",
            "Roofing",
            "Pending Material",
            "Bill Applegate",
            73,
            4000
          ],
          [
            "Job-121195",
            "Miguel Torres",
            "Cleveland",
            "Gutters",
            "Pending Material",
            "Tyler Sponseller",
            73,
            22336.47
          ],
          [
            "Job-121637",
            "Tyrone Knolton",
            "Dayton",
            "Roofing",
            "Pending Permit",
            "Alec Arehart",
            65,
            24816
          ],
          [
            "Job-121746",
            "Brian Bolan",
            "Cincinnati",
            "Rack Mounted Solar",
            "Pending Material",
            "Mark Younce",
            64,
            49896
          ],
          [
            "Job-122059",
            "Mary Beth Tighe",
            "Columbus",
            "Windows",
            "Pending Material",
            "Jean Poirier",
            58,
            6780
          ],
          [
            "Job-118674",
            "Bruce Berry",
            "Columbus",
            "Siding",
            "Spring Hold",
            "Brian Ogrin",
            57,
            4950
          ],
          [
            "Job-118872",
            "Tony Fenno",
            "Cincinnati",
            "Gutters",
            "",
            "Alec Arehart",
            57,
            1124
          ],
          [
            "Job-122130",
            "Marianne Rowell",
            "Cleveland",
            "Siding",
            "Pending Material",
            "Michael Cox",
            57,
            14311.4
          ]
        ]
      }
    ],
    "computedExtras": {
      "permitsByBranch": [
        {
          "branch": "Columbus",
          "permits": 39
        },
        {
          "branch": "Cleveland",
          "permits": 21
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
          "permits": 3
        },
        {
          "branch": "Dayton",
          "permits": 3
        },
        {
          "branch": "Raleigh",
          "permits": 3
        },
        {
          "branch": "Nashville",
          "permits": 2
        },
        {
          "branch": "Richmond",
          "permits": 1
        },
        {
          "branch": "Knoxville",
          "permits": 1
        },
        {
          "branch": "Greenville",
          "permits": 1
        }
      ]
    },
    "actionPlan": {
      "strategicGoal": "Convert $1.10M of trapped partial-job revenue into billable revenue, reduce $4.92M of at-risk contract value, and clear the not-started backlog without adding headcount.",
      "immediate": [
        "Dispatch the 17 RTS WOs sitting on partial jobs. No blocker, no hold, just dispatch.",
        "Re-dispatch the 29 RAS WOs (oldest at 106 days). These are pure re-work fastballs.",
        "Gutters sweep: 24 open WOs across 24 partial jobs blocking $626K. Highest single-trade leverage in the book.",
        "Columbus permit sweep: 39 pending-permit WOs concentrated at one branch. AHJ-relations problem, not a company-wide one.",
        "Close out the 8 zombie jobs (all WOs Completed, parent still In Progress). Pure paperwork."
      ],
      "structural": [
        "Stand up a partial-job dispatch SLA: any job that crosses 14 days with at least one Completed WO and at least one open WO triggers a daily stand-up review.",
        "Add a Permit Aging escalation path: any pending-permit WO over 14 days routes to the branch GM with a daily AHJ touchpoint requirement.",
        "Trade-specific dispatch surge for the dominant trailing trade (currently Gutters): evaluate whether sub-fleet expansion or schedule re-balance moves the number faster than headcount.",
        "Pending Sales disposition cadence: weekly meeting with the top stuck reps to triage. Most are dispositions, not deals to lose.",
        "Not-Started intake review: 387 jobs ($8.29M) sit waiting. Audit the dispatch trigger so jobs do not languish post-signature."
      ],
      "cadence": [
        "Weekly Monday Action Plan refresh: re-baseline the Immediate list every 7 days.",
        "Daily branch standup includes the Permit Aging report and any RAS WO over 30 days.",
        "Bi-weekly partial-job review: walk the trailing-trades table with the production scheduler.",
        "Monthly Salesperson View read: surface the top stuck reps to sales leadership for joint disposition.",
        "Quarterly Trade Analysis read: validate that Roofing-to-Gutters cadence still matches install volume."
      ],
      "bottomLine": "The book is healthy in volume terms. The drag is in the middle of the funnel: partial jobs trap $1.10M, holds are concentrated in permits, and the not-started cohort needs an intake audit. The fix list is operational, not strategic. The top three workstreams (RTS dispatch, RAS re-dispatch, permit sweep) move the number without adding headcount."
    }
  }
};
