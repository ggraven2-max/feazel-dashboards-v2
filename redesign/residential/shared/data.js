/* AUTO-GENERATED — do not edit. Generated 2026-12-18T14:47:06.785Z (residential) */
window.FZ = window.FZ || {};
window.FZ.data = {
  "_meta": {
    "builtAt": "2026-12-18T14:47:06.785Z",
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
        "elapsedMs": 171,
        "builtAt": "2026-12-18T14:47:06.785Z"
      },
      {
        "id": "sales-overview",
        "version": "1.0-rules-encoded",
        "elapsedMs": 703,
        "builtAt": "2026-12-18T14:47:06.785Z"
      },
      {
        "id": "revenue-forecast",
        "version": "V5-baseline-2026-05-04-shell-1.1",
        "elapsedMs": 2325,
        "builtAt": "2026-12-18T14:47:06.785Z"
      },
      {
        "id": "backlog",
        "version": "1.0-rules-encoded",
        "elapsedMs": 28,
        "builtAt": "2026-12-18T14:47:06.785Z"
      }
    ]
  },
  "INSTALLS_YTD": {
    "_source": "calculator/installs-ytd.js v1.0-rules-encoded",
    "title": "Residential Installs YTD",
    "subtitle": "Invoiced Jobs - Jan 06, 2026 - Dec 17, 2026 - De-Duplicated at Job Level - 4,960 Jobs - 14 Markets - 35 PMs",
    "generated": "2026-12-18",
    "headerMeta": {
      "trueRevenue": 96920146.39,
      "uniqueJobs": 4960,
      "markets": 14,
      "pms": 35,
      "medianComplete": 28.5,
      "avgStart": 26.8,
      "multiTradeJobs": 1797,
      "singleTradeJobs": 3163,
      "multiTradePct": 36.2,
      "lastBuild": "2026-12-18T14:47:06.785Z"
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
        "value": "$96.92M",
        "sub": "4,960 unique jobs invoiced"
      },
      {
        "label": "Avg Contract Value",
        "value": "$19,540",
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
        "value": "1,797",
        "sub": "36.2% of book"
      },
      {
        "label": "Single-Trade Jobs",
        "value": "3,163",
        "sub": "63.8% of book"
      }
    ],
    "kpisMultiTrade": [
      {
        "label": "Multi-Trade Avg Contract",
        "value": "$24,265",
        "sub": "+44.0% vs single-trade"
      },
      {
        "label": "Single-Trade Avg Contract",
        "value": "$16,856",
        "sub": "Baseline ticket"
      },
      {
        "label": "Completion Time Gap",
        "value": "+21.0d",
        "sub": "MT 43.4d vs ST 22.4d"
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
        "rev": 6324548.96,
        "jobs": 310,
        "med": 38.4,
        "start": 29.6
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
              6324548.96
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
              310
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
              38.4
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
              29.6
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
              1797
            ]
          },
          {
            "label": "Single-Trade",
            "data": [
              3163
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
              1132,
              132,
              118,
              106,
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
              31.2,
              49.3,
              31.2,
              38.1,
              41.5,
              29.8,
              31,
              21.8,
              30.3,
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
              67.5,
              22.1,
              25.6,
              36.2,
              42.5,
              41,
              34.6,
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
              18.6,
              15,
              13.7,
              25.1,
              22.7,
              19.6,
              17.1,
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
              37440201.84,
              13198847.47,
              8731114.76,
              6993772.94,
              6210653.15,
              5290057.77,
              5012440.41,
              4265279.72,
              3235663.2,
              3086687.16,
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
              31,
              30.5,
              44.4,
              20.4,
              19.7,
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
          "Drew Bailey",
          "Landon Little",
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
              7782851.28,
              7664015.2,
              6528166.46,
              5757331.79,
              5730845.78,
              5154407.02,
              4640819.65,
              4587786.45,
              4284462.57,
              3744507.6,
              3365168.14,
              3330994.44,
              3281880.74,
              3266519.27,
              3072480.14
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
          "Drew Bailey",
          "Landon Little",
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
          "Mike Scott",
          "Cody Mitchell-INACTIVE",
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
                "x": 32.1,
                "y": 7782851.28,
                "wos": 510,
                "name": "Mason Bryant"
              },
              {
                "x": 29.6,
                "y": 7664015.2,
                "wos": 489,
                "name": "Eric Isakov"
              },
              {
                "x": 33.5,
                "y": 6528166.46,
                "wos": 448,
                "name": "Richard Williams"
              },
              {
                "x": 34.7,
                "y": 5757331.79,
                "wos": 635,
                "name": "Drew Bailey"
              },
              {
                "x": 33.5,
                "y": 5730845.78,
                "wos": 349,
                "name": "Landon Little"
              },
              {
                "x": 34.5,
                "y": 5154407.02,
                "wos": 319,
                "name": "Brandon Skrzypek"
              },
              {
                "x": 31.1,
                "y": 4640819.65,
                "wos": 390,
                "name": "Joseph Yager"
              },
              {
                "x": 21.6,
                "y": 4587786.45,
                "wos": 327,
                "name": "Alex Dubanoski"
              },
              {
                "x": 50.4,
                "y": 4284462.57,
                "wos": 424,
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
                "y": 3365168.14,
                "wos": 194,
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
                "y": 3281880.74,
                "wos": 244,
                "name": "Kaden Carter"
              },
              {
                "x": 29.5,
                "y": 3266519.27,
                "wos": 208,
                "name": "Malik Ford"
              },
              {
                "x": 20.7,
                "y": 3072480.14,
                "wos": 271,
                "name": "Galo Munive"
              },
              {
                "x": 46.5,
                "y": 3021548.83,
                "wos": 218,
                "name": "Joshua Collins"
              },
              {
                "x": 20.5,
                "y": 2848862.07,
                "wos": 213,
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
                "x": 58.5,
                "y": 2047919.17,
                "wos": 186,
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
                "y": 834344.32,
                "wos": 90,
                "name": "(Unassigned)"
              },
              {
                "x": 100.6,
                "y": 795722.39,
                "wos": 71,
                "name": "Michael McLaughlin"
              },
              {
                "x": 20.5,
                "y": 727345.54,
                "wos": 38,
                "name": "Nathaniel Pardes"
              },
              {
                "x": 57.5,
                "y": 535525.92,
                "wos": 80,
                "name": "Mike Scott"
              },
              {
                "x": 25.4,
                "y": 535023.76,
                "wos": 24,
                "name": "Cody Mitchell-INACTIVE"
              },
              {
                "x": 62.4,
                "y": 493164.79,
                "wos": 52,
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
                "x": 55.5,
                "y": 376189.98,
                "wos": 57,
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
          "Carpentry",
          "Flat Roof",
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
              68399896.93,
              17290296.38,
              5681756,
              1186423.82,
              993763.24,
              836556.48,
              559618.17,
              429225.18,
              406662.67,
              329877.4,
              316635.66,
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
          "Carpentry",
          "Flat Roof",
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
              55.6,
              70.4,
              55.5,
              68.5,
              70.6,
              47.4,
              77.1,
              50.1,
              42,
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
              1469,
              1220,
              521,
              466,
              514,
              313,
              319,
              82,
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
              28.6,
              29.5,
              23.6,
              30.6,
              31.7,
              40,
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
              39.9,
              31.7,
              41.7,
              35.6,
              29.2,
              35.5,
              37,
              47.6,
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
                "y": 19973,
                "jobs": 1469,
                "name": "Brandon Vera"
              },
              {
                "x": 24.5,
                "y": 19793.96,
                "jobs": 1220,
                "name": "David Schwan"
              },
              {
                "x": 28.6,
                "y": 19518.76,
                "jobs": 521,
                "name": "Allison Webb"
              },
              {
                "x": 29.5,
                "y": 19531.62,
                "jobs": 466,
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
                "y": 20076.58,
                "jobs": 313,
                "name": "Thomas Hayes"
              },
              {
                "x": 31.7,
                "y": 18871.81,
                "jobs": 319,
                "name": "Bradley Essex - INACTIVE"
              },
              {
                "x": 40,
                "y": 18799.34,
                "jobs": 82,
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
            1868,
            37440201.84,
            20042.93,
            31,
            27.9,
            37.6,
            47.4,
            21.6
          ],
          [
            "Detroit Metro",
            698,
            13198847.47,
            18909.52,
            30.5,
            33.5,
            31.2,
            44.5,
            25.7
          ],
          [
            "Cleveland",
            469,
            8731114.76,
            18616.45,
            44.4,
            38.9,
            49.3,
            67.5,
            33.6
          ],
          [
            "Nashville",
            308,
            6993772.94,
            22707.06,
            20.4,
            19.9,
            31.2,
            22.1,
            18.6
          ],
          [
            "DC Metro",
            333,
            6210653.15,
            18650.61,
            19.7,
            20.3,
            38.1,
            25.6,
            15
          ],
          [
            "Richmond",
            241,
            5290057.77,
            21950.45,
            21.5,
            16.6,
            41.5,
            36.2,
            13.7
          ],
          [
            "Cincinnati",
            262,
            5012440.41,
            19131.45,
            28.5,
            24.4,
            29.8,
            42.5,
            25.1
          ],
          [
            "Dayton",
            232,
            4265279.72,
            18384.83,
            26.5,
            21.7,
            31,
            41,
            22.7
          ],
          [
            "Raleigh",
            188,
            3235663.2,
            17210.97,
            22,
            20.7,
            21.8,
            34.6,
            19.6
          ],
          [
            "Knoxville",
            178,
            3086687.16,
            17340.94,
            20.5,
            15.3,
            30.3,
            27.5,
            17.1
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
            7782851.28,
            15260.49,
            32.1,
            24
          ],
          [
            "Eric Isakov",
            489,
            401,
            7664015.2,
            15672.83,
            29.6,
            24.8
          ],
          [
            "Richard Williams",
            448,
            400,
            6528166.46,
            14571.8,
            33.5,
            27.6
          ],
          [
            "Drew Bailey",
            635,
            568,
            5757331.79,
            9066.66,
            34.7,
            25.9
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
            "Brandon Skrzypek",
            319,
            302,
            5154407.02,
            16158.02,
            34.5,
            31.7
          ],
          [
            "Joseph Yager",
            390,
            302,
            4640819.65,
            11899.54,
            31.1,
            22.9
          ],
          [
            "Alex Dubanoski",
            327,
            236,
            4587786.45,
            14029.93,
            21.6,
            17
          ],
          [
            "Shawn Oehlstrom",
            424,
            323,
            4284462.57,
            10104.86,
            50.4,
            40.9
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
            194,
            178,
            3365168.14,
            17346.23,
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
            244,
            193,
            3281880.74,
            13450.33,
            22.4,
            21
          ],
          [
            "Malik Ford",
            208,
            198,
            3266519.27,
            15704.42,
            29.5,
            30.7
          ],
          [
            "Galo Munive",
            271,
            211,
            3072480.14,
            11337.57,
            20.7,
            22.8
          ],
          [
            "Joshua Collins",
            218,
            215,
            3021548.83,
            13860.32,
            46.5,
            31.6
          ],
          [
            "Joseph Jones",
            213,
            169,
            2848862.07,
            13374.94,
            20.5,
            15.1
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
            186,
            148,
            2047919.17,
            11010.32,
            58.5,
            42.8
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
            90,
            83,
            834344.32,
            9270.49,
            46.4,
            35.1
          ],
          [
            "Michael McLaughlin",
            71,
            71,
            795722.39,
            11207.36,
            100.6,
            64.3
          ],
          [
            "Nathaniel Pardes",
            38,
            30,
            727345.54,
            19140.67,
            20.5,
            20.3
          ],
          [
            "Mike Scott",
            80,
            78,
            535525.92,
            6694.07,
            57.5,
            31.9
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
            "Justin Milliron",
            52,
            47,
            493164.79,
            9483.94,
            62.4,
            44.1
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
            57,
            52,
            376189.98,
            6599.82,
            55.5,
            43.9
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
            4440,
            68399896.93,
            15405.38,
            28.5
          ],
          [
            "Gutters",
            1820,
            17290296.38,
            9500.16,
            37.4
          ],
          [
            "Siding",
            589,
            5681756,
            9646.44,
            55.6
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
            81,
            836556.48,
            10327.86,
            68.5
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
            "Carpentry",
            18,
            329877.4,
            18326.52,
            50.1
          ],
          [
            "Flat Roof",
            32,
            316635.66,
            9894.86,
            42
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
            1469,
            29340338.74,
            19973,
            "32.4d",
            "27.9d",
            39.9,
            19973
          ],
          [
            "David Schwan",
            1220,
            24148634.67,
            19793.96,
            "24.5d",
            "24d",
            31.7,
            19793.96
          ],
          [
            "Allison Webb",
            521,
            10169273.24,
            19518.76,
            "28.6d",
            "22.5d",
            41.7,
            19518.76
          ],
          [
            "Ethan Wolfe",
            466,
            9101736.49,
            19531.62,
            "29.5d",
            "23.4d",
            35.6,
            19531.62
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
            313,
            6283968.67,
            20076.58,
            "30.6d",
            "30.4d",
            35.5,
            20076.58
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
            82,
            1541545.49,
            18799.34,
            "40d",
            "31.7d",
            47.6,
            18799.34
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
            91,
            39,
            325,
            13,
            40,
            8,
            0,
            0,
            1,
            0,
            0,
            0,
            1,
            3,
            521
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
            76,
            172,
            350,
            312,
            99,
            160,
            21,
            0,
            7,
            0,
            30,
            0,
            15,
            227,
            1469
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
            27,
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
            82
          ],
          [
            "David Schwan",
            16,
            23,
            445,
            3,
            0,
            97,
            3,
            0,
            51,
            178,
            0,
            305,
            93,
            6,
            1220
          ],
          [
            "Ethan Wolfe",
            4,
            44,
            209,
            0,
            2,
            203,
            4,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            466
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
            99,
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
            313
          ],
          [
            "Total",
            262,
            469,
            1868,
            333,
            232,
            698,
            37,
            1,
            115,
            178,
            30,
            308,
            188,
            241,
            4960
          ]
        ]
      }
    ],
    "commentary": {
      "areasOfConcern": [
        "Michael McLaughlin: 71 WOs, $796K revenue, 100.6-day median complete, top-volume PM with the slowest cycle in the network.",
        "Multi-trade penalty is severe in 2 markets: Cleveland MT 67.5d vs ST 33.6d, NOVA MT 64.6d vs ST 32.6d.",
        "Days to Start averages 26.8 days company-wide and 38.9 days in Cleveland (a sold job sits weeks before a crew touches it)."
      ],
      "watchList": [
        "Gutters-only work runs at 37.4-day median complete versus 28.5 days for roofing, 31% slower cycle on the lowest-priced trade."
      ],
      "positivesToBuildOn": [
        "October delivered $12.16M across 619 invoiced jobs at 32.5-day median complete, the highest revenue month and one of the fastest cycles of the year.",
        "DC Metro hits 19.7-day median complete and a $18,651 average contract on 333 jobs.",
        "Multi-trade jobs carry a $24,265 average contract versus $16,856 for single-trade, a 44% revenue lift per job.",
        "Nashville is the best-balanced market: 20.4-day median complete, 31.2% multi-trade attach, $22,707 average contract on 308 jobs."
      ]
    }
  },
  "SALES_OVERVIEW": {
    "_source": "calculator/sales-overview.js v1.0-rules-encoded",
    "title": "Residential Sales Overview",
    "subtitle": "YTD 2026",
    "lastSigned": "2026-12-17",
    "ytdDays": 351,
    "rowCount": 6097,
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
        "value": "$104.69M",
        "sub": "6,097 signed contracts across 13 markets"
      },
      {
        "label": "Sold",
        "value": "$102.80M",
        "sub": "6,001 deals | 98.4% of signed contracts"
      },
      {
        "label": "Production Review",
        "value": "$1.41M",
        "sub": "70 deals | Ops Review, PM Review, Contracted"
      },
      {
        "label": "Kicked Back",
        "value": "$399K",
        "sub": "19 deals | 0.3% of signed contracts",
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
        "value": "$17,171",
        "sub": "Median: $15,995 | Install avg: $19,613"
      },
      {
        "label": "Organization",
        "value": "194 Reps",
        "sub": "13 active markets"
      },
      {
        "label": "Annualized Sales Rate",
        "value": "~$108.87M",
        "sub": "Based on 351 days YTD"
      },
      {
        "label": "Install vs Repair",
        "value": "85.7% / 14.3%",
        "sub": "5,223 installs | 872 repairs"
      }
    ],
    "pipelineBuckets": [
      {
        "label": "Sold",
        "count": 6001,
        "amount": 102802833.45
      },
      {
        "label": "Production Review",
        "count": 70,
        "amount": 1410950.31
      },
      {
        "label": "Kicked Back",
        "count": 19,
        "amount": 399065.94
      },
      {
        "label": "Sales Action",
        "count": 1,
        "amount": 15000
      },
      {
        "label": "Other",
        "count": 6,
        "amount": 65723.06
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
        "count": 626,
        "amount": 11143805.91,
        "installs": 545,
        "repairs": 81,
        "avgDeal": 17802,
        "repairPct": 12.9,
        "installAvg": 19986,
        "repairAvg": 3106
      },
      {
        "key": "2026-09",
        "label": "September",
        "count": 661,
        "amount": 11275039.25,
        "installs": 572,
        "repairs": 89,
        "avgDeal": 17058,
        "repairPct": 13.5,
        "installAvg": 19346,
        "repairAvg": 2350
      },
      {
        "key": "2026-10",
        "label": "October",
        "count": 628,
        "amount": 11478469.58,
        "installs": 534,
        "repairs": 94,
        "avgDeal": 18278,
        "repairPct": 15,
        "installAvg": 20900,
        "repairAvg": 3383
      },
      {
        "key": "2026-11",
        "label": "November",
        "count": 417,
        "amount": 7128793.01,
        "installs": 351,
        "repairs": 65,
        "avgDeal": 17095,
        "repairPct": 15.6,
        "installAvg": 19852,
        "repairAvg": 1988
      },
      {
        "key": "2026-12",
        "label": "December",
        "count": 210,
        "amount": 3006005.03,
        "installs": 161,
        "repairs": 48,
        "avgDeal": 14314,
        "repairPct": 22.9,
        "installAvg": 16899,
        "repairAvg": 5470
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
        "2026-09": 4450736.08,
        "2026-10": 4255801.62,
        "2026-11": 2580994.97,
        "2026-12": 812154.74
      },
      "Insurance": {
        "2026-01": 1437020.6,
        "2026-02": 1686849.5,
        "2026-03": 2811664.92,
        "2026-04": 6323664.43,
        "2026-05": 6209669.79,
        "2026-06": 5839036.3,
        "2026-07": 4993627.61,
        "2026-08": 4552789.48,
        "2026-09": 4800476.24,
        "2026-10": 5455251.62,
        "2026-11": 2963808.25,
        "2026-12": 700095.93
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
        "2026-12": 358169.88
      }
    },
    "jobTypeTotals": [
      {
        "jobType": "Insurance",
        "count": 2303,
        "amount": 47773954.67,
        "avg": 20744
      },
      {
        "jobType": "Retail-No Financing",
        "count": 3047,
        "amount": 41210689.54,
        "avg": 13525
      },
      {
        "jobType": "Retail-Financing",
        "count": 654,
        "amount": 13877075.06,
        "avg": 21219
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
        "count": 129,
        "amount": 2156168.85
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
        "count": 152,
        "amount": 2762598.17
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
        "count": 99,
        "amount": 1490207.91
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
        "count": 94,
        "amount": 1270816.17
      },
      {
        "w": 50,
        "count": 91,
        "amount": 1294601.72
      },
      {
        "w": 51,
        "count": 38,
        "amount": 630912.25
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
          41300593.81,
          2254,
          18323,
          1945,
          308,
          13.7,
          11
        ],
        [
          "Detroit Metro",
          14367640.95,
          897,
          16017,
          735,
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
          7027583.32,
          389,
          18066,
          304,
          85,
          21.9,
          5
        ],
        [
          "DC Metro",
          6321576.9,
          447,
          14142,
          341,
          106,
          23.7,
          8
        ],
        [
          "Richmond",
          5751024.67,
          264,
          21784,
          251,
          13,
          4.9,
          26
        ],
        [
          "Cincinnati",
          5195953.74,
          324,
          16037,
          284,
          40,
          12.3,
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
          2999695.31,
          181,
          16573,
          180,
          1,
          0.6,
          14
        ],
        [
          "Raleigh",
          2861710.15,
          210,
          13627,
          186,
          24,
          11.4,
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
          "opps": 3756,
          "soldAmt": 23182352.38,
          "closePct": 42.4,
          "nsli": 6172
        },
        {
          "branch": "Detroit",
          "opps": 1684,
          "soldAmt": 10948675.44,
          "closePct": 44.2,
          "nsli": 6502
        },
        {
          "branch": "Cleveland",
          "opps": 1290,
          "soldAmt": 7168085.63,
          "closePct": 36.6,
          "nsli": 5557
        },
        {
          "branch": "DC Metro",
          "opps": 1136,
          "soldAmt": 4198978.12,
          "closePct": 31,
          "nsli": 3696
        },
        {
          "branch": "Cincinnati",
          "opps": 864,
          "soldAmt": 3993658.15,
          "closePct": 31.9,
          "nsli": 4622
        },
        {
          "branch": "Nashville",
          "opps": 592,
          "soldAmt": 3861907.09,
          "closePct": 43.8,
          "nsli": 6523
        },
        {
          "branch": "Dayton",
          "opps": 499,
          "soldAmt": 2242250.36,
          "closePct": 31.1,
          "nsli": 4493
        },
        {
          "branch": "Raleigh",
          "opps": 459,
          "soldAmt": 1801191.59,
          "closePct": 33.3,
          "nsli": 3924
        },
        {
          "branch": "Richmond",
          "opps": 205,
          "soldAmt": 1462502.68,
          "closePct": 40,
          "nsli": 7134
        },
        {
          "branch": "Greenville",
          "opps": 236,
          "soldAmt": 1352672.34,
          "closePct": 37.7,
          "nsli": 5732
        },
        {
          "branch": "Knoxville",
          "opps": 154,
          "soldAmt": 995076.27,
          "closePct": 44.2,
          "nsli": 6462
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
        "opps": 10989,
        "soldAmt": 61598571.79,
        "closePct": 38.9,
        "nsli": 5605
      },
      "source": "Closing Percent By Branch-2026-12-18-09-00-19.xlsx",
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
        "market": "Cincinnati",
        "kicked": 3,
        "kickedAmount": 46277
      },
      {
        "market": "Cleveland",
        "kicked": 3,
        "kickedAmount": 101319.69
      },
      {
        "market": "Dayton",
        "kicked": 2,
        "kickedAmount": 29294.24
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
          "Retail-Financing": 29,
          "Insurance": 43
        },
        "installs": 157,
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
          "Retail-Financing": 36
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
        "amount": 2316041.32,
        "count": 80,
        "avg": 28951,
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
        "amount": 2207824.95,
        "count": 115,
        "avg": 19198,
        "medDays": 9,
        "jt": {
          "Insurance": 4,
          "Retail-No Financing": 104,
          "Retail-Financing": 5
        },
        "installs": 101,
        "repairs": 14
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
        "amount": 1916661.53,
        "count": 89,
        "avg": 21536,
        "medDays": 2,
        "jt": {
          "Retail-No Financing": 60,
          "Retail-Financing": 25,
          "Insurance": 2
        },
        "installs": 78,
        "repairs": 11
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
        "amount": 1786421.84,
        "count": 95,
        "avg": 18804,
        "medDays": 3,
        "jt": {
          "Retail-Financing": 17,
          "Retail-No Financing": 69,
          "Insurance": 7
        },
        "installs": 84,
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
          "Insurance": 40,
          "Retail-No Financing": 77,
          "Retail-Financing": 4
        },
        "installs": 81,
        "repairs": 40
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
        "name": "Storm Drumm",
        "medDays": 3
      },
      {
        "name": "Kevin Ditty",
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
          "mean": 22,
          "count": 2840
        },
        {
          "label": "Retail-Fin",
          "median": 3,
          "mean": 17,
          "count": 639
        },
        {
          "label": "Insurance",
          "median": 27,
          "mean": 62,
          "count": 2150
        },
        {
          "label": "Repair",
          "median": 3,
          "mean": 15,
          "count": 803
        },
        {
          "label": "Install",
          "median": 10,
          "mean": 40,
          "count": 4912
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
          "count": 851
        },
        {
          "market": "Cincinnati",
          "median": 5,
          "mean": 28,
          "count": 321
        },
        {
          "market": "Nashville",
          "median": 5,
          "mean": 21,
          "count": 372
        },
        {
          "market": "Raleigh",
          "median": 6,
          "mean": 43,
          "count": 204
        },
        {
          "market": "DC Metro",
          "median": 8,
          "mean": 40,
          "count": 426
        },
        {
          "market": "Columbus",
          "median": 11,
          "mean": 39,
          "count": 2067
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
          "mean": 43,
          "count": 178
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
          "mean": 81,
          "count": 250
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
      "recent4WkAvg": 1038936.41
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
      "generatedAt": "2026-12-16T09:04:31-05:00",
      "modelRunDate": "2026-12-15",
      "fiscalYear": 2026,
      "gap": {
        "fullYearBudget": 123956895,
        "invoicedYtd": 97500099,
        "stillToInvoice": 26456796,
        "daysRemaining": 16,
        "weeksRemaining": 3
      },
      "bridge": {
        "rows": [
          {
            "label": "In Progress",
            "amount": 6217766,
            "convertPct": 63.4,
            "lands": 3939997,
            "note": "Already installing. Needs completion and billing only."
          },
          {
            "label": "Not Started",
            "amount": 7292806,
            "convertPct": 21.7,
            "lands": 1584916,
            "note": "Sold and processed, awaiting schedule. Throughput decides this."
          },
          {
            "label": "Sold Not Processed",
            "amount": 1345329,
            "convertPct": 21.7,
            "lands": 292375,
            "note": "Signed but not yet a job. Processing delay is pure lost time."
          }
        ],
        "alreadySoldLands": 5817288,
        "mustBeNewlySoldNet": 20639508,
        "mustBeNewlySoldGross": 212049743,
        "meanCapturePct": 9.7
      },
      "sellingWindow": {
        "weeks": [
          {
            "weekStart": "12/15/2026",
            "daysToYearEnd": 16,
            "capturePct": 21.7,
            "valueOfOneMillion": 217326
          },
          {
            "weekStart": "12/22/2026",
            "daysToYearEnd": 9,
            "capturePct": 7.1,
            "valueOfOneMillion": 71367
          },
          {
            "weekStart": "12/29/2026",
            "daysToYearEnd": 2,
            "capturePct": 0.4,
            "valueOfOneMillion": 3654
          }
        ],
        "belowThreeQuartersFrom": "12/15/2026",
        "belowHalfFrom": "12/15/2026"
      },
      "pullForward": {
        "backlogTotal": 14855901,
        "perDay": 242100,
        "perWeek": 1973616,
        "leverageCurve": [
          {
            "daysBeforeYearEnd": 16,
            "onDate": "12/15/2026",
            "worthPerDay": 242100
          },
          {
            "daysBeforeYearEnd": 14,
            "onDate": "12/17/2026",
            "worthPerDay": 327929
          },
          {
            "daysBeforeYearEnd": 7,
            "onDate": "12/24/2026",
            "worthPerDay": 399257
          }
        ],
        "strandedBacklog": 9038614,
        "completedAwaitingInvoice": {
          "total": 1606427,
          "jobs": 69,
          "medianAgeDays": 8,
          "agingBuckets": [
            {
              "bucket": "0-15 days",
              "jobs": 41,
              "amount": 988134
            },
            {
              "bucket": "15-30 days",
              "jobs": 12,
              "amount": 216850
            },
            {
              "bucket": "30-60 days",
              "jobs": 9,
              "amount": 305315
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
              "jobs": 28,
              "amount": 683538
            },
            {
              "reason": "Ready to Invoice",
              "jobs": 19,
              "amount": 490075
            },
            {
              "reason": "Accounting Kickback",
              "jobs": 14,
              "amount": 299176
            },
            {
              "reason": "Requires Additional Service",
              "jobs": 2,
              "amount": 67508
            },
            {
              "reason": "Unspecified",
              "jobs": 6,
              "amount": 66129
            }
          ],
          "note": "Work finished but not invoiced. No selling and no scheduling required, only the blocking process cleared."
        },
        "note": "Revenue moved into 2026 by finishing and billing existing work sooner. Requires no new selling."
      },
      "capacity": {
        "requiredPerWeek": 70683248,
        "demonstratedPerWeek": 1337718,
        "liftRequiredPct": 5183.9,
        "trendPerWeek": -216089
      },
      "scenarios": [
        {
          "name": "Hold current pace",
          "weeklySales": 1337718,
          "newSalesRevenue": 390614,
          "landsAt": 103708000,
          "note": "Trailing 4-week average, carried flat."
        },
        {
          "name": "Stretch +15%",
          "weeklySales": 1538375,
          "newSalesRevenue": 449206,
          "landsAt": 103766592,
          "note": "Ambitious but inside what the team has produced before."
        },
        {
          "name": "Required to hit plan",
          "weeklySales": 70683248,
          "newSalesRevenue": 20639508,
          "landsAt": 123956895,
          "note": "What closing the full gap by selling alone would take."
        }
      ],
      "modelComparison": {
        "v5FullYear": 92855018,
        "paceLandingZone": 103708000,
        "note": "V5 is the forecast of record. The pace landing zone runs higher because these conversion rates are drawn from jobs that did invoice and because V5 also carries a declining sales trend."
      },
      "verdict": {
        "band": "not-reachable",
        "headline": "Plan is not reachable by selling alone. Closing the gap needs a production pull-forward, a budget reset, or both.",
        "reasons": [
          "Required $70,683,248/wk against a demonstrated $1,337,718/wk, a 5184% lift.",
          "Sales are trending down $216,089 per week, not flat.",
          "After 12/15/2026, under 75% of what is sold still invoices this year.",
          "$5,817,288 of the gap is already sold and needs production, not selling."
        ]
      }
    },
    "commentary": {
      "whatsWorking": [
        "Sales Trajectory: Monthly sales moved from January $3.26M to December $3.01M (-8%). Annualized run rate: $108.87M.",
        "Premium Deal Types: Insurance averages $20,744 per deal. Retail-Financing averages $21,219 (highest per-deal value). Retail-No Financing averages $13,525 (the volume engine).",
        "Sold Conversion: 6,001 of 6,097 signed contracts (98.4%) have made it to Sold status for $102.80M in confirmed sales."
      ],
      "whatNeedsAttention": [
        "Kickback Concentration: Richmond has the most kickbacks (3, $58K). Total company kickbacks: 19 worth $399K.",
        "Production Review Queue: 70 deals worth $1.41M sitting in Production Review. Watch for backlog growth, it delays revenue recognition."
      ],
      "criticalRisks": [
        "Richmond Kickback Concentration drives the company's largest single-market rework volume.",
        "Pipeline kickbacks company-wide: 19 kickbacks totaling $399K.",
        "Production Review backlog: 70 deals ($1.41M)."
      ],
      "strengthsToAmplify": [
        "Retail Velocity: 4d median close on 3,479 retail deals.",
        "Insurance Density: $20,744 avg on 2,303 deals = $47.77M; +20% lift = ~$9.55M.",
        "Financing Lifts Ticket: Retail-Financing averages $21,219, highest per-deal value."
      ],
      "fixList": [
        "Richmond Pipeline Kickback Intervention, pull every kickback and categorize root cause.",
        "Production Review Bottleneck, 70 deals; add temporary PM capacity.",
        "Financing Push, 654 financing deals YTD (10.7%) at $21,219 avg. Target 15% mix."
      ],
      "actionPlan": {
        "thisWeek": [
          "Richmond Pipeline Kickback Review, meet with branch leadership.",
          "Production Review Surge Plan, 70 deals ($1.41M) in queue."
        ],
        "thisMonth": [
          "Supplement Escalation SOP, 7/14/30 day cadence with carrier escalation.",
          "Completed-to-Billing SLA, 100% invoiced within 21 days.",
          "Repair Triage Pilot in markets where repair rate exceeds 25%.",
          "Financing Training, peer training led by top financing reps. Target 15% mix."
        ],
        "thisQuarter": [
          "Add Kickback Reason field to accounting workflow.",
          "Repair Business Decision, 872 repairs YTD at ~$2,522 avg.",
          "Ops Capacity Planning, December hit 210 deals; summer typically exceeds spring."
        ]
      }
    }
  },
  "REVENUE_FORECAST": {
    "title": "Residential Revenue Forecast",
    "subtitle": "V5 Model with Job Type Analysis · Data as of December 17, 2026",
    "runDate": "December 17, 2026",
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
        "value": "$102.6M",
        "sub": "Jobs processed into system"
      },
      {
        "label": "Invoiced YTD",
        "value": "$98.4M",
        "sub": "NetSuite AR · 5495 invoices booked"
      },
      {
        "label": "4-Week Avg Weekly Sales",
        "value": "$1.3M",
        "sub": "Trend: -215,352/week"
      },
      {
        "label": "Current Week (Projected)",
        "value": "$1.2M",
        "sub": "WTD: $664K"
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
        "value": "$14.5M",
        "sub": "Backlog + IP + SNP"
      }
    ],
    "execSummary": {
      "budget": 125890005.2103,
      "modelAnnualInvoiced": 104521989.3764,
      "gap": 21368015.8339,
      "narrative": "The V5 model projects $104.5M in annual invoiced revenue against a $125.9M plan. The challenge is timing, not volume: Q1 ramped slowly so Q2 invoicing will lag. If the current weekly pace of $1.3M holds, H2 should catch up as earlier sales convert to invoiced revenue."
    },
    "monthRevenue": {
      "april": {
        "invoiced": 8405959.810000002,
        "wipChange": -9546827.73,
        "netRevenue": -1140867.919999998,
        "beginningWip": 9546827.73,
        "endingWip": 0,
        "materialCost": 3171296.6416,
        "laborCost": 1932912.6522,
        "grossProfit": -4615156.1938,
        "grossMarginPct": -943.6922
      },
      "may": {
        "invoiced": 8564976.120000001,
        "wipChange": 0,
        "netRevenue": 8564976.120000001,
        "beginningWip": 0,
        "endingWip": 0,
        "materialCost": 3299996.9061,
        "laborCost": 2011355.7616,
        "grossProfit": 6312641.2646,
        "grossMarginPct": 54.307
      }
    },
    "weeklyTargetsHeader": {
      "avgWeeklyNeed": 2015100.3181,
      "recent4WkAvg": 1340169.6175,
      "gap": 674930.7006,
      "productionAvgWeeklyNeed": 2056967.1392,
      "productionCycleStart": 14,
      "productionCycleComplete": 7,
      "productionTotalCycle": 21
    },
    "budgetRecoveryHeader": {
      "fullYearBudget": 125890005.2103,
      "gap": 23323173.7803,
      "upliftPct": -21.2,
      "aprilGap": 23814.5292,
      "q1OriginalBudget": 115821692.371,
      "q1Actual": 92522333.12,
      "q1Shortfall": 23299359.251,
      "recoveryRatio": 1
    },
    "profitabilitySummary": {
      "combinedGP": 67172791.01,
      "combinedGP_pct": 39.4759,
      "combinedRevenue": 170161408.09,
      "y2025_GP_pct": 41.5225,
      "y2025_revenue": 73918841.17,
      "y2025_jobs": 3480,
      "y2026_GP_pct": 37.9041,
      "y2026_revenue": 96242566.92,
      "y2026_jobs": 4909,
      "materialCost": 63716043.06,
      "laborCost": 38835075.9,
      "commissions": 14611426.64,
      "materialPctContract": 37.4445,
      "laborPctContract": 22.8225,
      "commissionPctContract": 8.5868
    },
    "pipelineSnapshot": {
      "stages": [
        {
          "label": "New Sales",
          "subtitle": "78 jobs · 3d avg",
          "value": 1496091.98,
          "jobs": 78,
          "color": "#3b82f6",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 24,
              "value": 601917.86
            },
            {
              "market": "Detroit Metro",
              "jobs": 11,
              "value": 221268
            },
            {
              "market": "Richmond",
              "jobs": 11,
              "value": 194159.52
            },
            {
              "market": "Cleveland",
              "jobs": 3,
              "value": 101319.69
            },
            {
              "market": "DC Metro",
              "jobs": 11,
              "value": 91978.39
            },
            {
              "market": "Cincinnati",
              "jobs": 7,
              "value": 87013.89
            },
            {
              "market": "Nashville",
              "jobs": 3,
              "value": 70075.39
            },
            {
              "market": "Raleigh",
              "jobs": 1,
              "value": 58000
            },
            {
              "market": "Dayton",
              "jobs": 6,
              "value": 53359.24
            },
            {
              "market": "Greenville",
              "jobs": 1,
              "value": 17000
            }
          ],
          "avgDays": 3.2,
          "medianDays": 3
        },
        {
          "label": "Backlog",
          "subtitle": "328 jobs · 35d avg",
          "value": 6864333.12,
          "jobs": 328,
          "color": "#f97316",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 140,
              "value": 3145426.88
            },
            {
              "market": "Cleveland",
              "jobs": 82,
              "value": 1718595.1
            },
            {
              "market": "Detroit Metro",
              "jobs": 41,
              "value": 870661.02
            },
            {
              "market": "DC Metro",
              "jobs": 14,
              "value": 213946.9
            },
            {
              "market": "Cincinnati",
              "jobs": 13,
              "value": 210837.54
            },
            {
              "market": "Nashville",
              "jobs": 7,
              "value": 209487.71
            },
            {
              "market": "Richmond",
              "jobs": 5,
              "value": 136517.86
            },
            {
              "market": "Dayton",
              "jobs": 8,
              "value": 129381.35
            },
            {
              "market": "Raleigh",
              "jobs": 9,
              "value": 126146.18
            },
            {
              "market": "Knoxville",
              "jobs": 5,
              "value": 67834.33
            },
            {
              "market": "Greenville",
              "jobs": 4,
              "value": 35498.25
            }
          ],
          "avgDays": 34.6,
          "medianDays": 25
        },
        {
          "label": "In Progress",
          "subtitle": "190 jobs",
          "value": 6163315.78,
          "jobs": 190,
          "color": "#22c55e",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 73,
              "value": 2501113.08
            },
            {
              "market": "Cleveland",
              "jobs": 48,
              "value": 1177049.75
            },
            {
              "market": "Nashville",
              "jobs": 7,
              "value": 714709.64
            },
            {
              "market": "Detroit Metro",
              "jobs": 15,
              "value": 632630.87
            },
            {
              "market": "DC Metro",
              "jobs": 13,
              "value": 379078.36
            },
            {
              "market": "Cincinnati",
              "jobs": 15,
              "value": 307852.32
            },
            {
              "market": "Richmond",
              "jobs": 8,
              "value": 257711.29
            },
            {
              "market": "Dayton",
              "jobs": 4,
              "value": 115207
            },
            {
              "market": "Grand Rapids",
              "jobs": 2,
              "value": 34676.1
            },
            {
              "market": "Knoxville",
              "jobs": 1,
              "value": 20000
            },
            {
              "market": "Greenville",
              "jobs": 1,
              "value": 17000
            },
            {
              "market": "Raleigh",
              "jobs": 3,
              "value": 6287.37
            }
          ],
          "avgDays": null,
          "medianDays": null
        },
        {
          "label": "Completed",
          "subtitle": "59 jobs",
          "value": 1331369.78,
          "jobs": 59,
          "color": "#a855f7",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 26,
              "value": 563298.82
            },
            {
              "market": "Cleveland",
              "jobs": 10,
              "value": 275808.48
            },
            {
              "market": "Richmond",
              "jobs": 8,
              "value": 242958.3
            },
            {
              "market": "Knoxville",
              "jobs": 5,
              "value": 83097.89
            },
            {
              "market": "Dayton",
              "jobs": 2,
              "value": 49430
            },
            {
              "market": "Detroit Metro",
              "jobs": 2,
              "value": 45808
            },
            {
              "market": "Grand Rapids",
              "jobs": 1,
              "value": 31801.93
            },
            {
              "market": "DC Metro",
              "jobs": 3,
              "value": 22366.3
            },
            {
              "market": "Cincinnati",
              "jobs": 1,
              "value": 16197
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
      "totalJobs": 655,
      "totalValue": 15855110.66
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
            15855110.66,
            10113960.9,
            7212251.4505,
            -989473.6095
          ],
          [
            "May 2026",
            14117621.6688,
            15855110.66,
            11714245.78,
            9699006.7936,
            -4418614.8752
          ],
          [
            "Jun 2026",
            14800571.2162,
            15855110.66,
            11845208.49,
            11567499.3129,
            -3233071.9033
          ],
          [
            "Jul 2026",
            11641331.0926,
            15855110.66,
            11767106.81,
            9182257.1914,
            -2459073.9012
          ],
          [
            "Aug 2026",
            12738223.8858,
            15855110.66,
            10162305.12,
            12701018.4083,
            -37205.4775
          ],
          [
            "Sep 2026",
            13673037.2551,
            15855110.66,
            12424870.99,
            10976755.9749,
            -2696281.2802
          ],
          [
            "Oct 2026",
            13483638.9808,
            15855110.66,
            11479246.68,
            11480974.2328,
            -2002664.748
          ],
          [
            "Nov 2026",
            12392297.9669,
            15855110.66,
            9376634.49,
            881204.6584,
            -11511093.3085
          ],
          [
            "Dec 2026",
            7988852.274,
            15855110.66,
            9863385.7676,
            10044498.31,
            2055646.036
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
            15855110.66,
            7416486.2005,
            989473.6095,
            10113960.9
          ],
          [
            "May 2026",
            15855110.66,
            9799993.4102,
            0,
            11714245.78
          ],
          [
            "Jun 2026",
            15855110.66,
            10959341.0706,
            129082.2394,
            11845208.49
          ],
          [
            "Jul 2026",
            15855110.66,
            11391734.8037,
            0,
            11767106.81
          ],
          [
            "Aug 2026",
            15855110.66,
            10758345.1051,
            0,
            10162305.12
          ],
          [
            "Sep 2026",
            15855110.66,
            11545821.5433,
            0,
            12424870.99
          ],
          [
            "Oct 2026",
            15855110.66,
            11561997.4858,
            711269.1842,
            11479246.68
          ],
          [
            "Nov 2026",
            15855110.66,
            10428032.3884,
            0,
            9376634.49
          ],
          [
            "Dec 2026",
            15855110.66,
            5004566.6947,
            5063746.1446,
            9863385.7676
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
            11479246.68,
            11479246.68,
            11479246.68
          ],
          [
            "Nov 2026 [Actual]",
            7.6701,
            9376634.49,
            9376634.49,
            9376634.49
          ],
          [
            "Dec 2026",
            2.7772,
            0,
            7816319.9083,
            9863385.7676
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
            2227216.1411,
            2227216.1411,
            0
          ],
          [
            "Wk 12/20",
            2227216.1411,
            2227216.1411,
            0
          ],
          [
            "Wk 12/27",
            1590868.6722,
            1590868.6722,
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
            23815.9915,
            18,
            1323.1106,
            39.1988,
            47084215.13
          ],
          [
            "Retail-Financing",
            22357.1233,
            18,
            1242.0624,
            60.1681,
            13302488.38
          ],
          [
            "Retail-No Financing",
            19164.3698,
            18,
            1064.6872,
            59.5955,
            40800943.29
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
            1977,
            23815.9915
          ],
          [
            "Retail-Financing",
            13,
            5,
            18,
            595,
            22357.1233
          ],
          [
            "Retail-No Financing",
            13,
            5,
            18,
            2129,
            19164.3698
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
            140,
            3145426.88
          ],
          [
            "Cleveland",
            82,
            1718595.1
          ],
          [
            "Detroit Metro",
            41,
            870661.02
          ],
          [
            "DC Metro",
            14,
            213946.9
          ],
          [
            "Cincinnati",
            13,
            210837.54
          ],
          [
            "Nashville",
            7,
            209487.71
          ],
          [
            "Richmond",
            5,
            136517.86
          ],
          [
            "Dayton",
            8,
            129381.35
          ],
          [
            "Raleigh",
            9,
            126146.18
          ],
          [
            "Knoxville",
            5,
            67834.33
          ],
          [
            "Greenville",
            4,
            35498.25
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
            73,
            2501113.08
          ],
          [
            "Cleveland",
            48,
            1177049.75
          ],
          [
            "Nashville",
            7,
            714709.64
          ],
          [
            "Detroit Metro",
            15,
            632630.87
          ],
          [
            "DC Metro",
            13,
            379078.36
          ],
          [
            "Cincinnati",
            15,
            307852.32
          ],
          [
            "Richmond",
            8,
            257711.29
          ],
          [
            "Dayton",
            4,
            115207
          ],
          [
            "Grand Rapids",
            2,
            34676.1
          ],
          [
            "Knoxville",
            1,
            20000
          ],
          [
            "Greenville",
            1,
            17000
          ],
          [
            "Raleigh",
            3,
            6287.37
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
            24,
            601917.86
          ],
          [
            "Detroit Metro",
            11,
            221268
          ],
          [
            "Richmond",
            11,
            194159.52
          ],
          [
            "Cleveland",
            3,
            101319.69
          ],
          [
            "DC Metro",
            11,
            91978.39
          ],
          [
            "Cincinnati",
            7,
            87013.89
          ],
          [
            "Nashville",
            3,
            70075.39
          ],
          [
            "Raleigh",
            1,
            58000
          ],
          [
            "Dayton",
            6,
            53359.24
          ],
          [
            "Greenville",
            1,
            17000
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
            26,
            563298.82
          ],
          [
            "Cleveland",
            10,
            275808.48
          ],
          [
            "Richmond",
            8,
            242958.3
          ],
          [
            "Knoxville",
            5,
            83097.89
          ],
          [
            "Dayton",
            2,
            49430
          ],
          [
            "Detroit Metro",
            2,
            45808
          ],
          [
            "Grand Rapids",
            1,
            31801.93
          ],
          [
            "DC Metro",
            3,
            22366.3
          ],
          [
            "Cincinnati",
            1,
            16197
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
            950860.241,
            47.1867
          ],
          [
            "Retail-No Financing",
            789727.0979,
            39.1905
          ],
          [
            "Retail-Financing",
            274512.9792,
            13.6228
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
            1070672.9411,
            53.1325
          ],
          [
            "Gutters",
            779895.1672,
            38.7025
          ],
          [
            "Siding",
            47596.9992,
            2.362
          ],
          [
            "Rack Mounted Solar",
            22205.2006,
            1.1019
          ],
          [
            "Metal",
            17545.4015,
            0.8707
          ],
          [
            "Flat Roof",
            16944.3034,
            0.8409
          ],
          [
            "Carpentry",
            14251.8778,
            0.7073
          ],
          [
            "GAF Solar",
            13142.7331,
            0.6522
          ],
          [
            "Masonry",
            12818.8263,
            0.6361
          ],
          [
            "Painting",
            8856.3158,
            0.4395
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
            2227216.1411
          ],
          [
            "Wk 12/20",
            "Dec",
            2227216.1411
          ],
          [
            "Wk 12/27",
            "Dec",
            1590868.6722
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
              2043507.19,
              2787193.62,
              2733100.57,
              2560842.35,
              2693909.28,
              2648778.08,
              2614544.12,
              2590436.75,
              3438584.15,
              2480203.47,
              2506242.08,
              2572311.67,
              2183084.91,
              2436169.61,
              1513178.57,
              1939450.48,
              901918.5,
              1313342.3,
              1205967.19,
              1194005.3443,
              573739.4268,
              358386.9764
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
              7212251.4505,
              9699006.7936,
              11567499.3129,
              9182257.1914,
              12701018.4083,
              10976755.9749,
              11480974.2328,
              881204.6584,
              10044498.31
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
              11479246.68,
              9376634.49,
              9863385.7676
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
              3082168.1758,
              3103179.2856,
              4430391.5974,
              7416486.2005,
              9799993.4102,
              10959341.0706,
              11391734.8037,
              10758345.1051,
              11545821.5433,
              11561997.4858,
              10428032.3884,
              10044498.31
            ]
          },
          {
            "label": "From Known Sales",
            "data": [
              3082168.1758,
              3103179.2856,
              4430391.5974,
              7416486.2005,
              9799993.4102,
              10959341.0706,
              11391734.8037,
              10758345.1051,
              11545821.5433,
              11561997.4858,
              10428032.3884,
              5004566.6947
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
              39.9493,
              13.3719,
              11.2099,
              6.7061,
              6.3391,
              5.1841,
              4.8895,
              4.1558,
              2.8948,
              2.7035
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
              39.1988,
              31.1866,
              16.4807,
              7.2008,
              3.1947,
              1.4706
            ]
          },
          {
            "label": "Retail-Financing",
            "data": [
              60.1681,
              27.2269,
              8.4034,
              1.6807,
              1.1765,
              0.3361
            ]
          },
          {
            "label": "Retail-No Financing",
            "data": [
              59.5955,
              26.4817,
              7.9962,
              2.8692,
              1.4111,
              0.8937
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
      10044498.31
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
      5004566.6947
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
      11479246.68,
      9376634.49,
      9863385.7676
    ],
    "backlogData": [
      {
        "month": "Jan 2026",
        "total_backlog": 15855110.66,
        "wip_est": 7494685.56,
        "not_started": 8360425.1,
        "budget_rev": 3312733.06,
        "pipeline_backlog": 15855110.66,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 3082168.1758,
        "revenue_gap": 230564.8842,
        "adjusted_required_sales": 3257140.76,
        "backlog_surplus": 12597969.9
      },
      {
        "month": "Feb 2026",
        "total_backlog": 15855110.66,
        "wip_est": 7494685.56,
        "not_started": 8360425.1,
        "budget_rev": 2855781.11,
        "pipeline_backlog": 15855110.66,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 3103179.2856,
        "revenue_gap": 0,
        "adjusted_required_sales": 3101443.34,
        "backlog_surplus": 12753667.32
      },
      {
        "month": "Mar 2026",
        "total_backlog": 15855110.66,
        "wip_est": 7494685.56,
        "not_started": 8360425.1,
        "budget_rev": 6228299.34,
        "pipeline_backlog": 15855110.66,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 4430391.5974,
        "revenue_gap": 1797907.7426,
        "adjusted_required_sales": 5679200.03,
        "backlog_surplus": 10175910.63
      },
      {
        "month": "Apr 2026",
        "total_backlog": 15855110.66,
        "wip_est": 7494685.56,
        "not_started": 8360425.1,
        "budget_rev": 8405959.81,
        "pipeline_backlog": 15855110.66,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 7416486.2005,
        "revenue_gap": 989473.6095,
        "adjusted_required_sales": 10113960.9,
        "backlog_surplus": 5741149.76
      },
      {
        "month": "May 2026",
        "total_backlog": 15855110.66,
        "wip_est": 9513066.396,
        "not_started": 6342044.264,
        "budget_rev": 8564976.12,
        "pipeline_backlog": 15855110.66,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 9799993.4102,
        "revenue_gap": 0,
        "adjusted_required_sales": 11714245.78,
        "backlog_surplus": 4140864.88
      },
      {
        "month": "Jun 2026",
        "total_backlog": 15855110.66,
        "wip_est": 9513066.396,
        "not_started": 6342044.264,
        "budget_rev": 11088423.31,
        "pipeline_backlog": 15855110.66,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10959341.0706,
        "revenue_gap": 129082.2394,
        "adjusted_required_sales": 11845208.49,
        "backlog_surplus": 4009902.17
      },
      {
        "month": "Jul 2026",
        "total_backlog": 15855110.66,
        "wip_est": 9513066.396,
        "not_started": 6342044.264,
        "budget_rev": 10676120.9,
        "pipeline_backlog": 15855110.66,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11391734.8037,
        "revenue_gap": 0,
        "adjusted_required_sales": 11767106.81,
        "backlog_surplus": 4088003.85
      },
      {
        "month": "Aug 2026",
        "total_backlog": 15855110.66,
        "wip_est": 9513066.396,
        "not_started": 6342044.264,
        "budget_rev": 9151616.35,
        "pipeline_backlog": 15855110.66,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10758345.1051,
        "revenue_gap": 0,
        "adjusted_required_sales": 10162305.12,
        "backlog_surplus": 5692805.54
      },
      {
        "month": "Sep 2026",
        "total_backlog": 15855110.66,
        "wip_est": 9513066.396,
        "not_started": 6342044.264,
        "budget_rev": 9929275.62,
        "pipeline_backlog": 15855110.66,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11545821.5433,
        "revenue_gap": 0,
        "adjusted_required_sales": 12424870.99,
        "backlog_surplus": 3430239.67
      },
      {
        "month": "Oct 2026",
        "total_backlog": 15855110.66,
        "wip_est": 9513066.396,
        "not_started": 6342044.264,
        "budget_rev": 12273266.67,
        "pipeline_backlog": 15855110.66,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11561997.4858,
        "revenue_gap": 711269.1842,
        "adjusted_required_sales": 11479246.68,
        "backlog_surplus": 4375863.98
      },
      {
        "month": "Nov 2026",
        "total_backlog": 15855110.66,
        "wip_est": 9513066.396,
        "not_started": 6342044.264,
        "budget_rev": 10035880.83,
        "pipeline_backlog": 15855110.66,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10428032.3884,
        "revenue_gap": 0,
        "adjusted_required_sales": 9376634.49,
        "backlog_surplus": 6478476.17
      },
      {
        "month": "Dec 2026",
        "total_backlog": 15855110.66,
        "wip_est": 9513066.396,
        "not_started": 6342044.264,
        "budget_rev": 10068312.8393,
        "pipeline_backlog": 15855110.66,
        "new_sales_backlog": 0,
        "pipe_invoicing": 9607734.36,
        "future_invoicing": 0,
        "rev_from_backlog": 5004566.6947,
        "revenue_gap": 5063746.1446,
        "adjusted_required_sales": 9863385.7676,
        "backlog_surplus": 5991724.8924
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
      "source": "ResInvoicedYTDResults-2026-12-18.csv",
      "format": "per-invoice",
      "aggregatedOnly": false,
      "totalInvoiced": 98398097.52000007,
      "invoiceCount": 5495,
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
        5875764.4
      ],
      "byBranch": {
        "Greenville": {
          "invoiced": 2101123.7699999996,
          "count": 176
        },
        "Richmond": {
          "invoiced": 5377260.810000001,
          "count": 293
        },
        "DC Metro": {
          "invoiced": 6927938.550000001,
          "count": 391
        },
        "Cleveland": {
          "invoiced": 8837048.409999998,
          "count": 540
        },
        "Nashville-Music City": {
          "invoiced": 7057587.050000004,
          "count": 334
        },
        "Columbus": {
          "invoiced": 38159140.46000003,
          "count": 2013
        },
        "Dayton": {
          "invoiced": 4409574.93,
          "count": 266
        },
        "Cincinnati": {
          "invoiced": 5054409.800000001,
          "count": 298
        },
        "Detroit": {
          "invoiced": 13223127.969999997,
          "count": 709
        },
        "Raleigh": {
          "invoiced": 3323791.249999999,
          "count": 236
        },
        "Knoxville": {
          "invoiced": 3183217.509999999,
          "count": 196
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
          "invoiced": 58019,
          "count": 2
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
      "latestInvoiceDate": "2026-12-17",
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
      "totalJobs": 505,
      "totalWOs": 735,
      "portfolioValue": 12514905.5,
      "avgDaysInStatus": 21,
      "lastBuild": "2026-12-18T14:47:06.613Z"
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
        "value": "505",
        "sub": "735 work orders",
        "tone": "info"
      },
      {
        "label": "In Progress",
        "value": "179",
        "sub": "35.4% of book",
        "tone": "info"
      },
      {
        "label": "Not Started",
        "value": "326",
        "sub": "64.6% of book",
        "tone": "info"
      },
      {
        "label": "Partially Complete",
        "value": "25",
        "sub": "14.0% of In Progress",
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
        "value": "$12.51M",
        "sub": "Sum of signed contracts in book",
        "tone": "good"
      }
    ],
    "kpisRiskOpportunity": [
      {
        "label": "Revenue at Risk",
        "value": "$4.22M",
        "sub": "Jobs with WOs >30 days in status",
        "tone": "crit"
      },
      {
        "label": "Immediate Throughput Opportunity",
        "value": "$847K",
        "sub": "Partial-job value waiting on trailing trades",
        "tone": "good"
      }
    ],
    "kpisPartial": [
      {
        "label": "Partial Jobs",
        "value": "25",
        "sub": "14.0% of In Progress",
        "tone": "warn"
      },
      {
        "label": "Trapped Value",
        "value": "$847K",
        "sub": "Recoverable contract value",
        "tone": "good"
      },
      {
        "label": "Open WOs on Partials",
        "value": "36",
        "sub": "Across 25 jobs",
        "tone": "info"
      },
      {
        "label": "RTS Ready Today",
        "value": "7",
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
        "value": "217",
        "sub": "WOs in On Hold status",
        "tone": "crit"
      },
      {
        "label": "Pending Permit",
        "value": "47",
        "sub": "21.7% of all holds",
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
        "value": "31d",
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
        "value": "$4.22M",
        "sub": "Sum of stale value across all reps",
        "tone": "crit"
      },
      {
        "label": "Reps with Stuck Work",
        "value": "56",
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
        "value": "326",
        "sub": "64.6% of book",
        "tone": "info"
      },
      {
        "label": "Not Started Value",
        "value": "$6.82M",
        "sub": "Signed and waiting",
        "tone": "good"
      },
      {
        "label": "Oldest Not Started",
        "value": "175d",
        "sub": "Days in status, oldest job",
        "tone": "crit"
      },
      {
        "label": "Top Branch Concentration",
        "value": "Columbus",
        "sub": "134 jobs (41.1% of backlog)",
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
          "In Progress",
          "Completed",
          "Requires Additional Service"
        ],
        "datasets": [
          {
            "label": "Work Orders",
            "data": [
              266,
              217,
              161,
              33,
              32,
              26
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
          "DC Metro",
          "Cincinnati",
          "Dayton",
          "Nashville",
          "Raleigh",
          "Richmond",
          "Knoxville",
          "Greenville",
          "Grand Rapids"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              7,
              18,
              1,
              1,
              0,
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
              20,
              7,
              3,
              9,
              3,
              2,
              5,
              4,
              3,
              1,
              1,
              1
            ]
          },
          {
            "label": "On Hold",
            "data": [
              109,
              50,
              18,
              11,
              6,
              2,
              5,
              8,
              5,
              1,
              2,
              0
            ]
          },
          {
            "label": "RTS",
            "data": [
              93,
              111,
              36,
              3,
              11,
              7,
              3,
              0,
              2,
              0,
              0,
              0
            ]
          },
          {
            "label": "Scheduled",
            "data": [
              71,
              22,
              18,
              10,
              12,
              7,
              5,
              3,
              4,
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
              101,
              31,
              25,
              17,
              10,
              4
            ]
          },
          {
            "label": "Max Days",
            "data": [
              284,
              380,
              99,
              137,
              99,
              53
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
          "Masonry",
          "Carpentry",
          "GAF Solar",
          "Other",
          "Stucco",
          "Painting"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              27,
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
              282,
              229,
              105,
              34,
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
          "Requires Additional Service",
          "In Progress"
        ],
        "datasets": [
          {
            "label": "WOs",
            "data": [
              23,
              7,
              3,
              2,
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
              12,
              0,
              3,
              7,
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
          "Knoxville",
          "Greenville",
          "Richmond"
        ],
        "datasets": [
          {
            "label": "Jobs",
            "data": [
              134,
              81,
              47,
              14,
              13,
              9,
              8,
              7,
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
            300,
            7,
            109,
            93,
            71,
            10,
            10,
            12,
            203,
            5477838.3
          ],
          [
            "Cleveland",
            208,
            18,
            50,
            111,
            22,
            5,
            2,
            19,
            126,
            2802490.45
          ],
          [
            "Detroit Metro",
            76,
            1,
            18,
            36,
            18,
            2,
            1,
            8,
            59,
            1353266.95
          ],
          [
            "DC Metro",
            34,
            1,
            11,
            3,
            10,
            6,
            3,
            3,
            26,
            581252.76
          ],
          [
            "Cincinnati",
            32,
            0,
            6,
            11,
            12,
            1,
            2,
            0,
            28,
            518689.86
          ],
          [
            "Dayton",
            21,
            3,
            2,
            7,
            7,
            0,
            2,
            1,
            15,
            239285.63
          ],
          [
            "Nashville",
            20,
            2,
            5,
            3,
            5,
            3,
            2,
            0,
            14,
            924197.35
          ],
          [
            "Raleigh",
            15,
            0,
            8,
            0,
            3,
            4,
            0,
            3,
            11,
            116411.69
          ],
          [
            "Richmond",
            14,
            0,
            5,
            2,
            4,
            0,
            3,
            0,
            10,
            326463.83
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
            0,
            6,
            87834.33
          ],
          [
            "Greenville",
            6,
            0,
            2,
            0,
            3,
            1,
            0,
            1,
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
            "Pending Material",
            62,
            34,
            157
          ],
          [
            "Spring Hold",
            52,
            19,
            72
          ],
          [
            "Pending Permit",
            46,
            20,
            380
          ],
          [
            "Homeowner Request",
            26,
            38,
            175
          ],
          [
            "Pending Sales",
            25,
            60,
            152
          ],
          [
            "Pending HOA",
            5,
            20,
            42
          ],
          [
            "Pending Deposit",
            1,
            1,
            1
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
            13,
            13,
            424827.82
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
            110
          ],
          [
            "Scheduled",
            62
          ],
          [
            "On Hold",
            52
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
            309,
            27,
            282,
            309,
            8322699.52
          ],
          [
            "Gutters",
            231,
            2,
            229,
            231,
            5413357.31
          ],
          [
            "Siding",
            108,
            3,
            105,
            108,
            2322342.07
          ],
          [
            "Rack Mounted Solar",
            34,
            0,
            34,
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
            "Masonry",
            4,
            0,
            4,
            4,
            120578.4
          ],
          [
            "Carpentry",
            3,
            0,
            3,
            3,
            98384.87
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
            9,
            8,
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
            16,
            9,
            175746.51,
            6,
            1
          ],
          [
            "Tyler Sponseller",
            40,
            26,
            144014.69,
            7,
            1
          ],
          [
            "Frank Drummond",
            23,
            15,
            135801.41,
            11,
            1
          ],
          [
            "Bryce Fink",
            13,
            9,
            129645.66,
            4,
            1
          ],
          [
            "Brian Ogrin",
            11,
            7,
            116577.27,
            3,
            1
          ],
          [
            "Morgan King",
            16,
            8,
            115616.43,
            9,
            2
          ],
          [
            "Tony Seagraves",
            17,
            13,
            103143,
            4,
            1
          ],
          [
            "Justin Koenig",
            8,
            4,
            99693.45,
            4,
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
            "Bill Applegate",
            20,
            15,
            79010.38,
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
            134,
            3062894.81,
            175
          ],
          [
            "Cleveland",
            81,
            1717200.1,
            46
          ],
          [
            "Detroit Metro",
            47,
            936342.08,
            50
          ],
          [
            "DC Metro",
            14,
            213946.9,
            121
          ],
          [
            "Cincinnati",
            13,
            210837.54,
            79
          ],
          [
            "Dayton",
            9,
            118619.35,
            67
          ],
          [
            "Raleigh",
            8,
            110124.32,
            99
          ],
          [
            "Nashville",
            7,
            209487.71,
            14
          ],
          [
            "Knoxville",
            5,
            67834.33,
            10
          ],
          [
            "Greenville",
            4,
            35498.25,
            11
          ],
          [
            "Richmond",
            4,
            136516.86,
            37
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
            175,
            27000
          ],
          [
            "Job-118348",
            "Angie & MIke Fleshman",
            "Columbus",
            "Siding",
            "Pending Sales",
            "Frank Drummond",
            130,
            5273.73
          ],
          [
            "Job-118731",
            "Kaitlyn Valis",
            "DC Metro",
            "Roofing",
            "Homeowner Request",
            "David Poole",
            121,
            9833
          ],
          [
            "Job-116908",
            "Corey and Shemika Hamilton",
            "Raleigh",
            "Roofing",
            "",
            "Trevor Frazier",
            99,
            11805.8
          ],
          [
            "Job-121089",
            "Lisa Churella’miller",
            "Columbus",
            "Gutters",
            "Pending Material",
            "Yosef Kumnegere",
            91,
            21664.28
          ],
          [
            "Job-121746",
            "Brian Bolan",
            "Cincinnati",
            "Rack Mounted Solar",
            "Pending Material",
            "Mark Younce",
            79,
            49896
          ],
          [
            "Job-121961",
            "Karen Davis",
            "Columbus",
            "Rack Mounted Solar",
            "",
            "Sam Scorziell",
            74,
            22398.39
          ],
          [
            "Job-122059",
            "Mary Beth Tighe",
            "Columbus",
            "Windows",
            "Pending Material",
            "Jean Poirier",
            73,
            6780
          ],
          [
            "Job-118674",
            "Bruce Berry",
            "Columbus",
            "Siding",
            "Spring Hold",
            "Brian Ogrin",
            72,
            4950
          ],
          [
            "Job-118872",
            "Tony Fenno",
            "Cincinnati",
            "Gutters",
            "",
            "Alec Arehart",
            72,
            1124
          ],
          [
            "Job-122081",
            "John Niebuhr",
            "Dayton",
            "Roofing",
            "",
            "Darrell Philipps",
            67,
            1350
          ],
          [
            "Job-122490",
            "Adam Huelskamp",
            "Columbus",
            "Skylights",
            "Pending Material",
            "Adam Petulla",
            64,
            45170
          ],
          [
            "Job-122601",
            "Stefan Schochat",
            "Columbus",
            "Rack Mounted Solar",
            "Pending Permit",
            "Mark Younce",
            60,
            63504
          ],
          [
            "Job-122650",
            "Jason Link",
            "Columbus",
            "Rack Mounted Solar",
            "",
            "Mark Younce",
            60,
            85720
          ],
          [
            "Job-122712",
            "Jim Campbell",
            "Columbus",
            "Roofing",
            "Pending Material",
            "Zach Hilton",
            59,
            27499.71
          ]
        ]
      }
    ],
    "computedExtras": {
      "permitsByBranch": [
        {
          "branch": "Cleveland",
          "permits": 19
        },
        {
          "branch": "Columbus",
          "permits": 12
        },
        {
          "branch": "Detroit Metro",
          "permits": 8
        },
        {
          "branch": "DC Metro",
          "permits": 3
        },
        {
          "branch": "Raleigh",
          "permits": 3
        },
        {
          "branch": "Dayton",
          "permits": 1
        },
        {
          "branch": "Greenville",
          "permits": 1
        }
      ]
    },
    "actionPlan": {
      "strategicGoal": "Convert $847K of trapped partial-job revenue into billable revenue, reduce $4.22M of at-risk contract value, and clear the not-started backlog without adding headcount.",
      "immediate": [
        "Dispatch the 7 RTS WOs sitting on partial jobs. No blocker, no hold, just dispatch.",
        "Re-dispatch the 26 RAS WOs (oldest at 99 days). These are pure re-work fastballs.",
        "Gutters sweep: 16 open WOs across 16 partial jobs blocking $455K. Highest single-trade leverage in the book.",
        "Cleveland permit sweep: 19 pending-permit WOs concentrated at one branch. AHJ-relations problem, not a company-wide one.",
        "Close out the 4 zombie jobs (all WOs Completed, parent still In Progress). Pure paperwork."
      ],
      "structural": [
        "Stand up a partial-job dispatch SLA: any job that crosses 14 days with at least one Completed WO and at least one open WO triggers a daily stand-up review.",
        "Add a Permit Aging escalation path: any pending-permit WO over 14 days routes to the branch GM with a daily AHJ touchpoint requirement.",
        "Trade-specific dispatch surge for the dominant trailing trade (currently Gutters): evaluate whether sub-fleet expansion or schedule re-balance moves the number faster than headcount.",
        "Pending Sales disposition cadence: weekly meeting with the top stuck reps to triage. Most are dispositions, not deals to lose.",
        "Not-Started intake review: 326 jobs ($6.82M) sit waiting. Audit the dispatch trigger so jobs do not languish post-signature."
      ],
      "cadence": [
        "Weekly Monday Action Plan refresh: re-baseline the Immediate list every 7 days.",
        "Daily branch standup includes the Permit Aging report and any RAS WO over 30 days.",
        "Bi-weekly partial-job review: walk the trailing-trades table with the production scheduler.",
        "Monthly Salesperson View read: surface the top stuck reps to sales leadership for joint disposition.",
        "Quarterly Trade Analysis read: validate that Roofing-to-Gutters cadence still matches install volume."
      ],
      "bottomLine": "The book is healthy in volume terms. The drag is in the middle of the funnel: partial jobs trap $847K, holds are concentrated in permits, and the not-started cohort needs an intake audit. The fix list is operational, not strategic. The top three workstreams (RTS dispatch, RAS re-dispatch, permit sweep) move the number without adding headcount."
    }
  }
};
