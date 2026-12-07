/* AUTO-GENERATED — do not edit. Generated 2026-12-07T19:20:51.438Z (residential) */
window.FZ = window.FZ || {};
window.FZ.data = {
  "_meta": {
    "builtAt": "2026-12-07T19:20:51.438Z",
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
        "elapsedMs": 165,
        "builtAt": "2026-12-07T19:20:51.438Z"
      },
      {
        "id": "sales-overview",
        "version": "1.0-rules-encoded",
        "elapsedMs": 718,
        "builtAt": "2026-12-07T19:20:51.438Z"
      },
      {
        "id": "revenue-forecast",
        "version": "V5-baseline-2026-05-04-shell-1.1",
        "elapsedMs": 2290,
        "builtAt": "2026-12-07T19:20:51.438Z"
      },
      {
        "id": "backlog",
        "version": "1.0-rules-encoded",
        "elapsedMs": 23,
        "builtAt": "2026-12-07T19:20:51.438Z"
      }
    ]
  },
  "INSTALLS_YTD": {
    "_source": "calculator/installs-ytd.js v1.0-rules-encoded",
    "title": "Residential Installs YTD",
    "subtitle": "Invoiced Jobs - Jan 06, 2026 - Dec 07, 2026 - De-Duplicated at Job Level - 4,754 Jobs - 14 Markets - 35 PMs",
    "generated": "2026-12-07",
    "headerMeta": {
      "trueRevenue": 92744736.59,
      "uniqueJobs": 4754,
      "markets": 14,
      "pms": 35,
      "medianComplete": 28.5,
      "avgStart": 26.7,
      "multiTradeJobs": 1703,
      "singleTradeJobs": 3051,
      "multiTradePct": 35.8,
      "lastBuild": "2026-12-07T19:20:51.438Z"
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
        "value": "$92.74M",
        "sub": "4,754 unique jobs invoiced"
      },
      {
        "label": "Avg Contract Value",
        "value": "$19,509",
        "sub": "Per job (deduped)"
      },
      {
        "label": "Median Days to Complete",
        "value": "28.5d",
        "sub": "Job-level median"
      },
      {
        "label": "Avg Days to Start",
        "value": "26.7d",
        "sub": "Sale to crew on-site"
      },
      {
        "label": "Multi-Trade Jobs",
        "value": "1,703",
        "sub": "35.8% of book"
      },
      {
        "label": "Single-Trade Jobs",
        "value": "3,051",
        "sub": "64.2% of book"
      }
    ],
    "kpisMultiTrade": [
      {
        "label": "Multi-Trade Avg Contract",
        "value": "$24,307",
        "sub": "+44.4% vs single-trade"
      },
      {
        "label": "Single-Trade Avg Contract",
        "value": "$16,830",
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
        "rev": 10116189.04,
        "jobs": 482,
        "med": 33.5,
        "start": 27.9
      },
      {
        "m": "2026-12",
        "label": "December",
        "key": "2026-12",
        "rev": 2155107.36,
        "jobs": 104,
        "med": 42.5,
        "start": 30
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
              2155107.36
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
              104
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
              30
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
              1703
            ]
          },
          {
            "label": "Single-Trade",
            "data": [
              3051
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
              1078,
              123,
              109,
              97,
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
              37.3,
              31.1,
              47.5,
              30.8,
              39.1,
              40.9,
              28.4,
              30.4,
              21.3,
              31.6,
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
              47.5,
              44.5,
              59.2,
              22.5,
              25.5,
              35.6,
              41.6,
              38.6,
              35.5,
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
              25.6,
              31.5,
              18.7,
              14.6,
              13.6,
              24.7,
              22.7,
              20,
              16.6,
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
              35809952.01,
              12760849.37,
              7917889.95,
              6829127.95,
              6067138.04,
              4952521.84,
              4712592.44,
              4170892.72,
              3131417.29,
              2963910.78,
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
              29.7,
              42.5,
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
          "Alejandro Alvarado",
          "Kaden Carter",
          "Brady Weingartner",
          "Malik Ford",
          "Galo Munive"
        ],
        "datasets": [
          {
            "label": "Fractional Revenue",
            "data": [
              7637892.32,
              7432248.36,
              6197729.06,
              5598829.08,
              5282382.65,
              5012601.25,
              4478152.91,
              4301685.26,
              4008367.28,
              3744507.6,
              3287925.78,
              3177634.83,
              3135118.91,
              3005192.1,
              2972033.7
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
          "Malik Ford",
          "Galo Munive",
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
          "Nathaniel Pardes",
          "Cody Mitchell-INACTIVE",
          "Mike Scott",
          "Neil Laux",
          "Justin Milliron",
          "Spencer Boyette",
          "Chris Atkins",
          "Richard Lenyk"
        ],
        "datasets": [
          {
            "label": "PMs",
            "data": [
              {
                "x": 32.5,
                "y": 7637892.32,
                "wos": 500,
                "name": "Mason Bryant"
              },
              {
                "x": 29.6,
                "y": 7432248.36,
                "wos": 469,
                "name": "Eric Isakov"
              },
              {
                "x": 33.5,
                "y": 6197729.06,
                "wos": 430,
                "name": "Richard Williams"
              },
              {
                "x": 33.5,
                "y": 5598829.08,
                "wos": 345,
                "name": "Landon Little"
              },
              {
                "x": 34.6,
                "y": 5282382.65,
                "wos": 595,
                "name": "Drew Bailey"
              },
              {
                "x": 33.1,
                "y": 5012601.25,
                "wos": 304,
                "name": "Brandon Skrzypek"
              },
              {
                "x": 30.6,
                "y": 4478152.91,
                "wos": 368,
                "name": "Joseph Yager"
              },
              {
                "x": 21.5,
                "y": 4301685.26,
                "wos": 312,
                "name": "Alex Dubanoski"
              },
              {
                "x": 46.4,
                "y": 4008367.28,
                "wos": 397,
                "name": "Shawn Oehlstrom"
              },
              {
                "x": 35.5,
                "y": 3744507.6,
                "wos": 364,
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
                "y": 3177634.83,
                "wos": 237,
                "name": "Kaden Carter"
              },
              {
                "x": 27.5,
                "y": 3135118.91,
                "wos": 176,
                "name": "Brady Weingartner"
              },
              {
                "x": 28.5,
                "y": 3005192.1,
                "wos": 190,
                "name": "Malik Ford"
              },
              {
                "x": 20.6,
                "y": 2972033.7,
                "wos": 262,
                "name": "Galo Munive"
              },
              {
                "x": 20.5,
                "y": 2726085.69,
                "wos": 206,
                "name": "Joseph Jones"
              },
              {
                "x": 44.2,
                "y": 2689900.82,
                "wos": 195,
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
                "x": 54.5,
                "y": 975333.3,
                "wos": 68,
                "name": "Chad Williams"
              },
              {
                "x": 45.6,
                "y": 808971.64,
                "wos": 87,
                "name": "(Unassigned)"
              },
              {
                "x": 97.6,
                "y": 636753.56,
                "wos": 58,
                "name": "Michael McLaughlin"
              },
              {
                "x": 21.5,
                "y": 580854.07,
                "wos": 28,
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
                "y": 489071.29,
                "wos": 69,
                "name": "Mike Scott"
              },
              {
                "x": 33.5,
                "y": 425038.81,
                "wos": 25,
                "name": "Neil Laux"
              },
              {
                "x": 65.1,
                "y": 406200.06,
                "wos": 45,
                "name": "Justin Milliron"
              },
              {
                "x": 29.8,
                "y": 384703.8,
                "wos": 22,
                "name": "Spencer Boyette"
              },
              {
                "x": 49.5,
                "y": 341324.82,
                "wos": 53,
                "name": "Chris Atkins"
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
              65729561.07,
              16441756.68,
              5197432.12,
              1186423.82,
              993763.24,
              799144.57,
              517820.17,
              429225.18,
              406662.67,
              291595.1,
              280514.41,
              228408.39,
              84618.24,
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
              28.4,
              37.4,
              54.5,
              70.4,
              55.5,
              66.6,
              70.1,
              47.4,
              77.1,
              42,
              50.1,
              43,
              71.4,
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
              1432,
              1190,
              466,
              514,
              416,
              318,
              284,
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
          "Allison Webb",
          "Amanda Wade - INACTIVE",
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
              28.5,
              23.6,
              28.1,
              31.6,
              29.7,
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
          "Allison Webb",
          "Amanda Wade - INACTIVE",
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
              40.8,
              29.2,
              35.6,
              36.5,
              34.2,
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
          "Allison Webb",
          "Amanda Wade - INACTIVE",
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
                "y": 19937.01,
                "jobs": 1432,
                "name": "Brandon Vera"
              },
              {
                "x": 24.5,
                "y": 19808.64,
                "jobs": 1190,
                "name": "David Schwan"
              },
              {
                "x": 28.5,
                "y": 19842.14,
                "jobs": 466,
                "name": "Allison Webb"
              },
              {
                "x": 23.6,
                "y": 17088.59,
                "jobs": 514,
                "name": "Amanda Wade - INACTIVE"
              },
              {
                "x": 28.1,
                "y": 19457.86,
                "jobs": 416,
                "name": "Ethan Wolfe"
              },
              {
                "x": 31.6,
                "y": 18785.76,
                "jobs": 318,
                "name": "Bradley Essex - INACTIVE"
              },
              {
                "x": 29.7,
                "y": 19552.54,
                "jobs": 284,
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
            1789,
            35809952.01,
            20016.74,
            30.5,
            28,
            37.3,
            47.5,
            21.6
          ],
          [
            "Detroit Metro",
            675,
            12760849.37,
            18904.96,
            29.7,
            33.5,
            31.1,
            44.5,
            25.6
          ],
          [
            "Cleveland",
            434,
            7917889.95,
            18243.99,
            42.5,
            38.1,
            47.5,
            59.2,
            31.5
          ],
          [
            "Nashville",
            299,
            6829127.95,
            22839.89,
            20.4,
            20.1,
            30.8,
            22.5,
            18.7
          ],
          [
            "DC Metro",
            322,
            6067138.04,
            18842.04,
            19.7,
            20.1,
            39.1,
            25.5,
            14.6
          ],
          [
            "Richmond",
            230,
            4952521.84,
            21532.7,
            21.5,
            16.4,
            40.9,
            35.6,
            13.6
          ],
          [
            "Cincinnati",
            243,
            4712592.44,
            19393.38,
            28.5,
            24.1,
            28.4,
            41.6,
            24.7
          ],
          [
            "Dayton",
            227,
            4170892.72,
            18373.98,
            26.5,
            21.5,
            30.4,
            38.6,
            22.7
          ],
          [
            "Raleigh",
            183,
            3131417.29,
            17111.57,
            22.4,
            20.9,
            21.3,
            35.5,
            20
          ],
          [
            "Knoxville",
            171,
            2963910.78,
            17332.81,
            20.5,
            14.8,
            31.6,
            27.5,
            16.6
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
            500,
            428,
            7637892.32,
            15275.78,
            32.5,
            24.3
          ],
          [
            "Eric Isakov",
            469,
            383,
            7432248.36,
            15847.01,
            29.6,
            25.1
          ],
          [
            "Richard Williams",
            430,
            385,
            6197729.06,
            14413.32,
            33.5,
            28.1
          ],
          [
            "Landon Little",
            345,
            310,
            5598829.08,
            16228.49,
            33.5,
            28
          ],
          [
            "Drew Bailey",
            595,
            531,
            5282382.65,
            8877.95,
            34.6,
            26.1
          ],
          [
            "Brandon Skrzypek",
            304,
            290,
            5012601.25,
            16488.82,
            33.1,
            31.7
          ],
          [
            "Joseph Yager",
            368,
            288,
            4478152.91,
            12168.89,
            30.6,
            22.6
          ],
          [
            "Alex Dubanoski",
            312,
            225,
            4301685.26,
            13787.45,
            21.5,
            16.7
          ],
          [
            "Shawn Oehlstrom",
            397,
            299,
            4008367.28,
            10096.64,
            46.4,
            40.1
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
            237,
            188,
            3177634.83,
            13407.74,
            22.4,
            21.2
          ],
          [
            "Brady Weingartner",
            176,
            163,
            3135118.91,
            17813.18,
            27.5,
            24
          ],
          [
            "Malik Ford",
            190,
            182,
            3005192.1,
            15816.8,
            28.5,
            30.3
          ],
          [
            "Galo Munive",
            262,
            202,
            2972033.7,
            11343.64,
            20.6,
            22.6
          ],
          [
            "Joseph Jones",
            206,
            162,
            2726085.69,
            13233.43,
            20.5,
            14.6
          ],
          [
            "Joshua Collins",
            195,
            192,
            2689900.82,
            13794.36,
            44.2,
            31.5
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
            68,
            49,
            975333.3,
            14343.14,
            54.5,
            20.8
          ],
          [
            "(Unassigned)",
            87,
            80,
            808971.64,
            9298.52,
            45.6,
            35.7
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
            "Nathaniel Pardes",
            28,
            23,
            580854.07,
            20744.79,
            21.5,
            23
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
            69,
            68,
            489071.29,
            7087.99,
            57.5,
            31.6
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
            45,
            40,
            406200.06,
            9026.67,
            65.1,
            45.8
          ],
          [
            "Spencer Boyette",
            22,
            21,
            384703.8,
            17486.54,
            29.8,
            23.9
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
            4258,
            65729561.07,
            15436.72,
            28.4
          ],
          [
            "Gutters",
            1728,
            16441756.68,
            9514.91,
            37.4
          ],
          [
            "Siding",
            544,
            5197432.12,
            9554.1,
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
            76,
            799144.57,
            10515.06,
            66.6
          ],
          [
            "Rack Mounted Solar",
            44,
            517820.17,
            11768.64,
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
            16,
            280514.41,
            17532.15,
            50.1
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
            1432,
            28549799.54,
            19937.01,
            "31.7d",
            "27.9d",
            39.6,
            19937.01
          ],
          [
            "David Schwan",
            1190,
            23572280.52,
            19808.64,
            "24.5d",
            "24d",
            31.5,
            19808.64
          ],
          [
            "Allison Webb",
            466,
            9246434.93,
            19842.14,
            "28.5d",
            "21.6d",
            40.8,
            19842.14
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
            416,
            8094468.44,
            19457.86,
            "28.1d",
            "22.2d",
            35.6,
            19457.86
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
            284,
            5552920.85,
            19552.54,
            "29.7d",
            "31.7d",
            34.2,
            19552.54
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
            74,
            35,
            296,
            13,
            35,
            8,
            0,
            0,
            1,
            0,
            0,
            0,
            1,
            3,
            466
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
            75,
            160,
            348,
            301,
            99,
            160,
            21,
            0,
            7,
            0,
            30,
            0,
            15,
            216,
            1432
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
            442,
            3,
            0,
            97,
            3,
            0,
            49,
            171,
            0,
            296,
            88,
            6,
            1190
          ],
          [
            "Ethan Wolfe",
            4,
            31,
            195,
            0,
            2,
            180,
            4,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            416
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
            70,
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
            284
          ],
          [
            "Total",
            243,
            434,
            1789,
            322,
            227,
            675,
            37,
            1,
            113,
            171,
            30,
            299,
            183,
            230,
            4754
          ]
        ]
      }
    ],
    "commentary": {
      "areasOfConcern": [
        "Michael McLaughlin: 58 WOs, $637K revenue, 97.6-day median complete, top-volume PM with the slowest cycle in the network.",
        "Multi-trade penalty is severe in 1 markets: NOVA MT 64.6d vs ST 32.6d.",
        "Days to Start averages 26.7 days company-wide and 38.6 days in Grand Rapids (a sold job sits weeks before a crew touches it)."
      ],
      "watchList": [
        "Gutters-only work runs at 37.4-day median complete versus 28.4 days for roofing, 32% slower cycle on the lowest-priced trade."
      ],
      "positivesToBuildOn": [
        "October delivered $12.16M across 619 invoiced jobs at 32.5-day median complete, the highest revenue month and one of the fastest cycles of the year.",
        "DC Metro hits 19.7-day median complete and a $18,842 average contract on 322 jobs.",
        "Multi-trade jobs carry a $24,307 average contract versus $16,830 for single-trade, a 44% revenue lift per job.",
        "Nashville is the best-balanced market: 20.4-day median complete, 30.8% multi-trade attach, $22,840 average contract on 299 jobs."
      ]
    }
  },
  "SALES_OVERVIEW": {
    "_source": "calculator/sales-overview.js v1.0-rules-encoded",
    "title": "Residential Sales Overview",
    "subtitle": "YTD 2026",
    "lastSigned": "2026-12-08",
    "ytdDays": 341,
    "rowCount": 5947,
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
        "value": "$102.36M",
        "sub": "5,947 signed contracts across 13 markets"
      },
      {
        "label": "Sold",
        "value": "$101.16M",
        "sub": "5,879 deals | 98.9% of signed contracts"
      },
      {
        "label": "Production Review",
        "value": "$925K",
        "sub": "49 deals | Ops Review, PM Review, Contracted"
      },
      {
        "label": "Kicked Back",
        "value": "$207K",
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
        "value": "$17,212",
        "sub": "Median: $16,000 | Install avg: $19,648"
      },
      {
        "label": "Organization",
        "value": "189 Reps",
        "sub": "13 active markets"
      },
      {
        "label": "Annualized Sales Rate",
        "value": "~$109.56M",
        "sub": "Based on 341 days YTD"
      },
      {
        "label": "Install vs Repair",
        "value": "85.8% / 14.2%",
        "sub": "5,101 installs | 844 repairs"
      }
    ],
    "pipelineBuckets": [
      {
        "label": "Sold",
        "count": 5879,
        "amount": 101157181.61
      },
      {
        "label": "Production Review",
        "count": 49,
        "amount": 925067.73
      },
      {
        "label": "Kicked Back",
        "count": 14,
        "amount": 207106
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
        "count": 664,
        "amount": 11346137.94,
        "installs": 575,
        "repairs": 89,
        "avgDeal": 17088,
        "repairPct": 13.4,
        "installAvg": 19369,
        "repairAvg": 2350
      },
      {
        "key": "2026-10",
        "label": "October",
        "count": 628,
        "amount": 11466881.26,
        "installs": 532,
        "repairs": 94,
        "avgDeal": 18259,
        "repairPct": 15,
        "installAvg": 20862,
        "repairAvg": 3383
      },
      {
        "key": "2026-11",
        "label": "November",
        "count": 410,
        "amount": 6831970.92,
        "installs": 347,
        "repairs": 63,
        "avgDeal": 16663,
        "repairPct": 15.4,
        "installAvg": 19323,
        "repairAvg": 2015
      },
      {
        "key": "2026-12",
        "label": "December",
        "count": 66,
        "amount": 952806.58,
        "installs": 44,
        "repairs": 22,
        "avgDeal": 14436,
        "repairPct": 33.3,
        "installAvg": 18184,
        "repairAvg": 6941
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
        "2026-10": 4286103.62,
        "2026-11": 2505126.24,
        "2026-12": 158350.97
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
        "2026-10": 5388468.36,
        "2026-11": 2799677.19,
        "2026-12": 250123.51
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
        "2026-11": 1216206.29,
        "2026-12": 155173.22
      }
    },
    "jobTypeTotals": [
      {
        "jobType": "Insurance",
        "count": 2260,
        "amount": 47068059.43,
        "avg": 20827
      },
      {
        "jobType": "Retail-No Financing",
        "count": 2980,
        "amount": 40514394.04,
        "avg": 13595
      },
      {
        "jobType": "Retail-Financing",
        "count": 640,
        "amount": 13635127.4,
        "avg": 21305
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
        "amount": 2495759.09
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
        "count": 114,
        "amount": 2160022.9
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
        "count": 111,
        "amount": 1964764.55
      },
      {
        "w": 48,
        "count": 52,
        "amount": 817492.58
      },
      {
        "w": 49,
        "count": 76,
        "amount": 1077896.1
      },
      {
        "w": 50,
        "count": 3,
        "amount": 23693.54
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
          40320044.54,
          2204,
          18294,
          1902,
          300,
          13.6,
          11
        ],
        [
          "Detroit Metro",
          14057106.95,
          879,
          15992,
          719,
          160,
          18.2,
          5
        ],
        [
          "Cleveland",
          11451621.78,
          685,
          16718,
          591,
          94,
          13.7,
          16
        ],
        [
          "Nashville",
          6913860.85,
          380,
          18194,
          298,
          82,
          21.6,
          5
        ],
        [
          "DC Metro",
          6168079.76,
          427,
          14445,
          326,
          101,
          23.7,
          8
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
          5130960.85,
          314,
          16341,
          278,
          36,
          11.5,
          6
        ],
        [
          "Dayton",
          4348880.61,
          262,
          16599,
          232,
          30,
          11.5,
          14
        ],
        [
          "Knoxville",
          2965541.73,
          177,
          16754,
          176,
          1,
          0.6,
          14
        ],
        [
          "Raleigh",
          2785568.15,
          208,
          13392,
          186,
          22,
          10.6,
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
          "opps": 3701,
          "soldAmt": 22893320.45,
          "closePct": 42.3,
          "nsli": 6186
        },
        {
          "branch": "Detroit",
          "opps": 1669,
          "soldAmt": 10871855.44,
          "closePct": 44.2,
          "nsli": 6514
        },
        {
          "branch": "Cleveland",
          "opps": 1270,
          "soldAmt": 6920384.67,
          "closePct": 36.1,
          "nsli": 5449
        },
        {
          "branch": "DC Metro",
          "opps": 1061,
          "soldAmt": 4077136.04,
          "closePct": 31.7,
          "nsli": 3843
        },
        {
          "branch": "Cincinnati",
          "opps": 845,
          "soldAmt": 3891359.49,
          "closePct": 31.7,
          "nsli": 4605
        },
        {
          "branch": "Nashville",
          "opps": 592,
          "soldAmt": 3788412.85,
          "closePct": 42.6,
          "nsli": 6399
        },
        {
          "branch": "Dayton",
          "opps": 490,
          "soldAmt": 2217086.36,
          "closePct": 30.8,
          "nsli": 4525
        },
        {
          "branch": "Raleigh",
          "opps": 454,
          "soldAmt": 1745534.89,
          "closePct": 33,
          "nsli": 3845
        },
        {
          "branch": "Richmond",
          "opps": 192,
          "soldAmt": 1449044.47,
          "closePct": 41.7,
          "nsli": 7547
        },
        {
          "branch": "Greenville",
          "opps": 231,
          "soldAmt": 1311296.97,
          "closePct": 36.8,
          "nsli": 5677
        },
        {
          "branch": "Knoxville",
          "opps": 147,
          "soldAmt": 973276.27,
          "closePct": 44.2,
          "nsli": 6621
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
        "opps": 10766,
        "soldAmt": 60529929.64,
        "closePct": 38.8,
        "nsli": 5622
      },
      "source": "Closing Percent By Branch-2026-12-07-14-16-05.xlsx",
      "format": "per-opportunity"
    },
    "marketKickbacks": [
      {
        "market": "Cincinnati",
        "kicked": 5,
        "kickedAmount": 17853.88
      },
      {
        "market": "Cleveland",
        "kicked": 3,
        "kickedAmount": 74718.5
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
        "kickedAmount": 19329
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
        "amount": 2643622.14,
        "count": 168,
        "avg": 15736,
        "medDays": 3,
        "jt": {
          "Retail-Financing": 28,
          "Retail-No Financing": 95,
          "Insurance": 42
        },
        "installs": 154,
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
        "amount": 2179801.63,
        "count": 111,
        "avg": 19638,
        "medDays": 9,
        "jt": {
          "Retail-No Financing": 102,
          "Insurance": 4,
          "Retail-Financing": 4
        },
        "installs": 99,
        "repairs": 12
      },
      {
        "name": "Sam Scorziell",
        "amount": 2139887.46,
        "count": 92,
        "avg": 23260,
        "medDays": 24,
        "jt": {
          "Insurance": 69,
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
          "Insurance": 67,
          "Retail-No Financing": 28,
          "Retail-Financing": 1
        },
        "installs": 82,
        "repairs": 14
      },
      {
        "name": "Frank Drummond",
        "amount": 2034176.33,
        "count": 157,
        "avg": 12957,
        "medDays": 6,
        "jt": {
          "Retail-No Financing": 92,
          "Insurance": 57,
          "Retail-Financing": 6
        },
        "installs": 114,
        "repairs": 43
      },
      {
        "name": "Caleb Severance",
        "amount": 1846921.53,
        "count": 86,
        "avg": 21476,
        "medDays": 2,
        "jt": {
          "Retail-No Financing": 59,
          "Retail-Financing": 25,
          "Insurance": 2
        },
        "installs": 76,
        "repairs": 10
      },
      {
        "name": "Dave Norris",
        "amount": 1800005.14,
        "count": 132,
        "avg": 13636,
        "medDays": 14,
        "jt": {
          "Retail-No Financing": 82,
          "Retail-Financing": 2,
          "Insurance": 47
        },
        "installs": 94,
        "repairs": 38
      },
      {
        "name": "Clay Hastings",
        "amount": 1771480.6,
        "count": 96,
        "avg": 18453,
        "medDays": 7,
        "jt": {
          "Retail-No Financing": 32,
          "Insurance": 34,
          "Retail-Financing": 28
        },
        "installs": 88,
        "repairs": 8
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
        "name": "Matthew Ross",
        "amount": 1689069.39,
        "count": 101,
        "avg": 16723,
        "medDays": 3,
        "jt": {
          "Retail-No Financing": 75,
          "Insurance": 4,
          "Retail-Financing": 21
        },
        "installs": 86,
        "repairs": 15
      },
      {
        "name": "Derrick Sieber",
        "amount": 1661732.04,
        "count": 116,
        "avg": 14325,
        "medDays": 9,
        "jt": {
          "Retail-No Financing": 74,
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
      },
      {
        "name": "Austin Mitchell",
        "amount": 1493484.83,
        "count": 55,
        "avg": 27154,
        "medDays": 17,
        "jt": {
          "Insurance": 46,
          "Retail-No Financing": 7,
          "Retail-Financing": 2
        },
        "installs": 53,
        "repairs": 2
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
        "deals": 85,
        "pct": 40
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
          "median": 5,
          "mean": 22,
          "count": 2779
        },
        {
          "label": "Retail-Fin",
          "median": 3,
          "mean": 17,
          "count": 625
        },
        {
          "label": "Insurance",
          "median": 27,
          "mean": 62,
          "count": 2112
        },
        {
          "label": "Repair",
          "median": 3,
          "mean": 15,
          "count": 778
        },
        {
          "label": "Install",
          "median": 10,
          "mean": 41,
          "count": 4801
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
          "count": 363
        },
        {
          "market": "Detroit Metro",
          "median": 5,
          "mean": 24,
          "count": 834
        },
        {
          "market": "Cincinnati",
          "median": 6,
          "mean": 29,
          "count": 311
        },
        {
          "market": "Raleigh",
          "median": 6,
          "mean": 43,
          "count": 202
        },
        {
          "market": "DC Metro",
          "median": 8,
          "mean": 41,
          "count": 407
        },
        {
          "market": "Columbus",
          "median": 11,
          "mean": 39,
          "count": 2022
        },
        {
          "market": "Knoxville",
          "median": 14,
          "mean": 44,
          "count": 174
        },
        {
          "market": "Dayton",
          "median": 14,
          "mean": 43,
          "count": 252
        },
        {
          "market": "Cleveland",
          "median": 16,
          "mean": 40,
          "count": 622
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
      "recent4WkAvg": 970961.69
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
      "generatedAt": "2026-12-03T10:02:53-05:00",
      "modelRunDate": "2026-12-02",
      "fiscalYear": 2026,
      "gap": {
        "fullYearBudget": 123956895,
        "invoicedYtd": 92903802,
        "stillToInvoice": 31053093,
        "daysRemaining": 29,
        "weeksRemaining": 5
      },
      "bridge": {
        "rows": [
          {
            "label": "In Progress",
            "amount": 7479476,
            "convertPct": 78.9,
            "lands": 5903230,
            "note": "Already installing. Needs completion and billing only."
          },
          {
            "label": "Not Started",
            "amount": 8470648,
            "convertPct": 50.5,
            "lands": 4280147,
            "note": "Sold and processed, awaiting schedule. Throughput decides this."
          },
          {
            "label": "Sold Not Processed",
            "amount": 1095747,
            "convertPct": 50.5,
            "lands": 553672,
            "note": "Signed but not yet a job. Processing delay is pure lost time."
          }
        ],
        "alreadySoldLands": 10737049,
        "mustBeNewlySoldNet": 20316044,
        "mustBeNewlySoldGross": 89576913,
        "meanCapturePct": 22.7
      },
      "sellingWindow": {
        "weeks": [
          {
            "weekStart": "12/02/2026",
            "daysToYearEnd": 29,
            "capturePct": 50.5,
            "valueOfOneMillion": 505292
          },
          {
            "weekStart": "12/09/2026",
            "daysToYearEnd": 22,
            "capturePct": 36.4,
            "valueOfOneMillion": 363882
          },
          {
            "weekStart": "12/16/2026",
            "daysToYearEnd": 15,
            "capturePct": 20.2,
            "valueOfOneMillion": 201756
          },
          {
            "weekStart": "12/23/2026",
            "daysToYearEnd": 8,
            "capturePct": 6.1,
            "valueOfOneMillion": 60572
          },
          {
            "weekStart": "12/30/2026",
            "daysToYearEnd": 1,
            "capturePct": 0.2,
            "valueOfOneMillion": 2027
          }
        ],
        "belowThreeQuartersFrom": "12/02/2026",
        "belowHalfFrom": "12/09/2026"
      },
      "pullForward": {
        "backlogTotal": 17045871,
        "perDay": 189595,
        "perWeek": 1347580,
        "leverageCurve": [
          {
            "daysBeforeYearEnd": 29,
            "onDate": "12/02/2026",
            "worthPerDay": 189595
          },
          {
            "daysBeforeYearEnd": 21,
            "onDate": "12/10/2026",
            "worthPerDay": 317610
          },
          {
            "daysBeforeYearEnd": 14,
            "onDate": "12/17/2026",
            "worthPerDay": 381447
          },
          {
            "daysBeforeYearEnd": 7,
            "onDate": "12/24/2026",
            "worthPerDay": 461011
          }
        ],
        "strandedBacklog": 6308822,
        "completedAwaitingInvoice": {
          "total": 1440817,
          "jobs": 64,
          "medianAgeDays": 9,
          "agingBuckets": [
            {
              "bucket": "0-15 days",
              "jobs": 35,
              "amount": 671503
            },
            {
              "bucket": "15-30 days",
              "jobs": 11,
              "amount": 294248
            },
            {
              "bucket": "30-60 days",
              "jobs": 7,
              "amount": 283025
            },
            {
              "bucket": "60-90 days",
              "jobs": 3,
              "amount": 82392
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
              "jobs": 28,
              "amount": 781202
            },
            {
              "reason": "Ready to Invoice",
              "jobs": 19,
              "amount": 409374
            },
            {
              "reason": "Accounting Kickback",
              "jobs": 10,
              "amount": 155828
            },
            {
              "reason": "Unspecified",
              "jobs": 6,
              "amount": 55104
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
        "requiredPerWeek": 17915383,
        "demonstratedPerWeek": 1633332,
        "liftRequiredPct": 996.9,
        "trendPerWeek": -214531
      },
      "scenarios": [
        {
          "name": "Hold current pace",
          "weeklySales": 1633332,
          "newSalesRevenue": 1852198,
          "landsAt": 105493049,
          "note": "Trailing 4-week average, carried flat."
        },
        {
          "name": "Stretch +15%",
          "weeklySales": 1878332,
          "newSalesRevenue": 2130028,
          "landsAt": 105770879,
          "note": "Ambitious but inside what the team has produced before."
        },
        {
          "name": "Required to hit plan",
          "weeklySales": 17915383,
          "newSalesRevenue": 20316044,
          "landsAt": 123956895,
          "note": "What closing the full gap by selling alone would take."
        }
      ],
      "modelComparison": {
        "v5FullYear": 91709606,
        "paceLandingZone": 105493049,
        "note": "V5 is the forecast of record. The pace landing zone runs higher because these conversion rates are drawn from jobs that did invoice and because V5 also carries a declining sales trend."
      },
      "verdict": {
        "band": "not-reachable",
        "headline": "Plan is not reachable by selling alone. Closing the gap needs a production pull-forward, a budget reset, or both.",
        "reasons": [
          "Required $17,915,383/wk against a demonstrated $1,633,332/wk, a 997% lift.",
          "Sales are trending down $214,531 per week, not flat.",
          "After 12/02/2026, under 75% of what is sold still invoices this year.",
          "$10,737,049 of the gap is already sold and needs production, not selling."
        ]
      }
    },
    "commentary": {
      "whatsWorking": [
        "Sales Trajectory: Monthly sales moved from January $3.26M to December $953K (-71%). Annualized run rate: $109.56M.",
        "Premium Deal Types: Insurance averages $20,827 per deal. Retail-Financing averages $21,305 (highest per-deal value). Retail-No Financing averages $13,595 (the volume engine).",
        "Sold Conversion: 5,879 of 5,947 signed contracts (98.9%) have made it to Sold status for $101.16M in confirmed sales."
      ],
      "whatNeedsAttention": [
        "Kickback Concentration: Cincinnati has the most kickbacks (5, $18K). Total company kickbacks: 14 worth $207K.",
        "Production Review Queue: 49 deals worth $925K sitting in Production Review. Watch for backlog growth, it delays revenue recognition."
      ],
      "criticalRisks": [
        "Cincinnati Kickback Concentration drives the company's largest single-market rework volume.",
        "Pipeline kickbacks company-wide: 14 kickbacks totaling $207K.",
        "Production Review backlog: 49 deals ($925K)."
      ],
      "strengthsToAmplify": [
        "Retail Velocity: 4d median close on 3,404 retail deals.",
        "Insurance Density: $20,827 avg on 2,260 deals = $47.07M; +20% lift = ~$9.41M.",
        "Financing Lifts Ticket: Retail-Financing averages $21,305, highest per-deal value."
      ],
      "fixList": [
        "Cincinnati Pipeline Kickback Intervention, pull every kickback and categorize root cause.",
        "Production Review Bottleneck, 49 deals; add temporary PM capacity.",
        "Financing Push, 640 financing deals YTD (10.8%) at $21,305 avg. Target 15% mix."
      ],
      "actionPlan": {
        "thisWeek": [
          "Cincinnati Pipeline Kickback Review, meet with branch leadership.",
          "Production Review Surge Plan, 49 deals ($925K) in queue."
        ],
        "thisMonth": [
          "Supplement Escalation SOP, 7/14/30 day cadence with carrier escalation.",
          "Completed-to-Billing SLA, 100% invoiced within 21 days.",
          "Repair Triage Pilot in markets where repair rate exceeds 25%.",
          "Financing Training, peer training led by top financing reps. Target 15% mix."
        ],
        "thisQuarter": [
          "Add Kickback Reason field to accounting workflow.",
          "Repair Business Decision, 844 repairs YTD at ~$2,469 avg.",
          "Ops Capacity Planning, December hit 66 deals; summer typically exceeds spring."
        ]
      }
    }
  },
  "REVENUE_FORECAST": {
    "title": "Residential Revenue Forecast",
    "subtitle": "V5 Model with Job Type Analysis · Data as of December 04, 2026",
    "runDate": "December 04, 2026",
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
        "value": "$101M",
        "sub": "Jobs processed into system"
      },
      {
        "label": "Invoiced YTD",
        "value": "$93.79M",
        "sub": "NetSuite AR · 5247 invoices booked"
      },
      {
        "label": "4-Week Avg Weekly Sales",
        "value": "$1.6M",
        "sub": "Trend: -215,035/week"
      },
      {
        "label": "Current Week (Projected)",
        "value": "$1.8M",
        "sub": "WTD: $1.3M"
      },
      {
        "label": "Annual Forecast",
        "value": "$104.2M",
        "sub": "Model invoiced revenue"
      },
      {
        "label": "Annual Budget",
        "value": "$125.9M",
        "sub": "Board plan · full year"
      },
      {
        "label": "Forecast vs Budget",
        "value": "-$21.7M",
        "sub": "17.2% under plan"
      },
      {
        "label": "Active Pipeline",
        "value": "$16.7M",
        "sub": "Backlog + IP + SNP"
      }
    ],
    "execSummary": {
      "budget": 125890005.2103,
      "modelAnnualInvoiced": 104210785.3936,
      "gap": 21679219.8167,
      "narrative": "The V5 model projects $104.2M in annual invoiced revenue against a $125.9M plan. The challenge is timing, not volume: Q1 ramped slowly so Q2 invoicing will lag. If the current weekly pace of $1.6M holds, H2 should catch up as earlier sales convert to invoiced revenue."
    },
    "monthRevenue": {
      "april": {
        "invoiced": 8405959.810000002,
        "wipChange": -9402568.7654,
        "netRevenue": -996608.9553999975,
        "beginningWip": 9402568.7654,
        "endingWip": 0,
        "materialCost": 3161027.8358,
        "laborCost": 1920758.5894,
        "grossProfit": -4448474.3605,
        "grossMarginPct": -702.4143
      },
      "may": {
        "invoiced": 8564976.120000001,
        "wipChange": 0,
        "netRevenue": 8564976.120000001,
        "beginningWip": 0,
        "endingWip": 0,
        "materialCost": 3712861.5749,
        "laborCost": 2256073.3824,
        "grossProfit": 4831343.757,
        "grossMarginPct": 44.7335
      }
    },
    "weeklyTargetsHeader": {
      "avgWeeklyNeed": 2143224.1244,
      "recent4WkAvg": 1633628.53,
      "gap": 509595.5944,
      "productionAvgWeeklyNeed": 2147474.3123,
      "productionCycleStart": 14,
      "productionCycleComplete": 7,
      "productionTotalCycle": 21
    },
    "budgetRecoveryHeader": {
      "fullYearBudget": 125890005.2103,
      "gap": 23364687.5499,
      "upliftPct": -21.2,
      "aprilGap": 65328.2989,
      "q1OriginalBudget": 115821692.371,
      "q1Actual": 92522333.12,
      "q1Shortfall": 23299359.251,
      "recoveryRatio": 1
    },
    "profitabilitySummary": {
      "combinedGP": 65656154.86,
      "combinedGP_pct": 39.6558,
      "combinedRevenue": 165565083.76,
      "y2025_GP_pct": 41.5363,
      "y2025_revenue": 73918841.17,
      "y2025_jobs": 3480,
      "y2026_GP_pct": 38.139,
      "y2026_revenue": 91646242.59,
      "y2026_jobs": 4687,
      "materialCost": 61898403.8,
      "laborCost": 37611782.29,
      "commissions": 14115913.01,
      "materialPctContract": 37.3861,
      "laborPctContract": 22.7172,
      "commissionPctContract": 8.5259
    },
    "pipelineSnapshot": {
      "stages": [
        {
          "label": "New Sales",
          "subtitle": "54 jobs · 2d avg",
          "value": 896993.32,
          "jobs": 54,
          "color": "#3b82f6",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 16,
              "value": 271360.87
            },
            {
              "market": "Cleveland",
              "jobs": 6,
              "value": 129619.46
            },
            {
              "market": "Detroit Metro",
              "jobs": 5,
              "value": 104029
            },
            {
              "market": "Nashville",
              "jobs": 3,
              "value": 84215.38
            },
            {
              "market": "Cincinnati",
              "jobs": 8,
              "value": 74518.54
            },
            {
              "market": "Dayton",
              "jobs": 4,
              "value": 69913.24
            },
            {
              "market": "DC Metro",
              "jobs": 6,
              "value": 67168.61
            },
            {
              "market": "Raleigh",
              "jobs": 4,
              "value": 65338.7
            },
            {
              "market": "Knoxville",
              "jobs": 1,
              "value": 15474.08
            },
            {
              "market": "Greenville",
              "jobs": 1,
              "value": 15355.44
            }
          ],
          "avgDays": 2.4,
          "medianDays": 0
        },
        {
          "label": "Backlog",
          "subtitle": "391 jobs · 32d avg",
          "value": 8387239.28,
          "jobs": 391,
          "color": "#f97316",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 161,
              "value": 3597813.5
            },
            {
              "market": "Cleveland",
              "jobs": 90,
              "value": 1917735.53
            },
            {
              "market": "Detroit Metro",
              "jobs": 52,
              "value": 1315310.02
            },
            {
              "market": "DC Metro",
              "jobs": 21,
              "value": 325383.72
            },
            {
              "market": "Cincinnati",
              "jobs": 20,
              "value": 302687.06
            },
            {
              "market": "Nashville",
              "jobs": 9,
              "value": 275786.48
            },
            {
              "market": "Richmond",
              "jobs": 8,
              "value": 190892
            },
            {
              "market": "Knoxville",
              "jobs": 9,
              "value": 180345.44
            },
            {
              "market": "Dayton",
              "jobs": 9,
              "value": 170744.35
            },
            {
              "market": "Raleigh",
              "jobs": 10,
              "value": 84871.03
            },
            {
              "market": "Greenville",
              "jobs": 2,
              "value": 25670.15
            }
          ],
          "avgDays": 31.5,
          "medianDays": 25
        },
        {
          "label": "In Progress",
          "subtitle": "241 jobs",
          "value": 7435521.15,
          "jobs": 241,
          "color": "#22c55e",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 97,
              "value": 3145747.86
            },
            {
              "market": "Cleveland",
              "jobs": 58,
              "value": 1542667.05
            },
            {
              "market": "Nashville",
              "jobs": 11,
              "value": 747226.69
            },
            {
              "market": "Richmond",
              "jobs": 15,
              "value": 487885.87
            },
            {
              "market": "Detroit Metro",
              "jobs": 18,
              "value": 474891.37
            },
            {
              "market": "Cincinnati",
              "jobs": 22,
              "value": 465339.23
            },
            {
              "market": "DC Metro",
              "jobs": 9,
              "value": 305320.75
            },
            {
              "market": "Dayton",
              "jobs": 5,
              "value": 126162
            },
            {
              "market": "Raleigh",
              "jobs": 2,
              "value": 76167.73
            },
            {
              "market": "Grand Rapids",
              "jobs": 2,
              "value": 34676.1
            },
            {
              "market": "Knoxville",
              "jobs": 1,
              "value": 17000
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
          "subtitle": "51 jobs",
          "value": 1081625.54,
          "jobs": 51,
          "color": "#a855f7",
          "byMarket": [
            {
              "market": "Columbus",
              "jobs": 26,
              "value": 504743.32
            },
            {
              "market": "Richmond",
              "jobs": 7,
              "value": 213962.05
            },
            {
              "market": "Cleveland",
              "jobs": 10,
              "value": 205750.68
            },
            {
              "market": "Knoxville",
              "jobs": 3,
              "value": 45095.5
            },
            {
              "market": "Dayton",
              "jobs": 1,
              "value": 40360
            },
            {
              "market": "Detroit Metro",
              "jobs": 1,
              "value": 39308
            },
            {
              "market": "Grand Rapids",
              "jobs": 1,
              "value": 31801.93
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
      "totalJobs": 737,
      "totalValue": 17801379.29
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
            17801379.29,
            10113960.9,
            7250807.3625,
            -950917.6975
          ],
          [
            "May 2026",
            14117621.6688,
            17801379.29,
            11714245.78,
            9731372.1808,
            -4386249.488
          ],
          [
            "Jun 2026",
            14800571.2162,
            17801379.29,
            11845208.49,
            11586509.048,
            -3214062.1681
          ],
          [
            "Jul 2026",
            11641331.0926,
            17801379.29,
            11767106.81,
            9190280.3474,
            -2451050.7452
          ],
          [
            "Aug 2026",
            12738223.8858,
            17801379.29,
            10162305.12,
            12690680.1902,
            -47543.6956
          ],
          [
            "Sep 2026",
            13673037.2551,
            17801379.29,
            12423520.99,
            10980506.7203,
            -2692530.5348
          ],
          [
            "Oct 2026",
            13483638.9808,
            17801379.29,
            11429851.74,
            11452017.5769,
            -2031621.4039
          ],
          [
            "Nov 2026",
            12392297.9669,
            17801379.29,
            8779512.1,
            686667.7485,
            -11705630.2184
          ],
          [
            "Dec 2026",
            7988852.274,
            17801379.29,
            10130819.8154,
            10002984.5404,
            2014132.2664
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
            17801379.29,
            7455042.1125,
            950917.6975,
            10113960.9
          ],
          [
            "May 2026",
            17801379.29,
            9832358.7975,
            0,
            11714245.78
          ],
          [
            "Jun 2026",
            17801379.29,
            10978350.8057,
            110072.5043,
            11845208.49
          ],
          [
            "Jul 2026",
            17801379.29,
            11399757.9597,
            0,
            11767106.81
          ],
          [
            "Aug 2026",
            17801379.29,
            10748006.887,
            0,
            10162305.12
          ],
          [
            "Sep 2026",
            17801379.29,
            11549572.2887,
            0,
            12423520.99
          ],
          [
            "Oct 2026",
            17801379.29,
            11533040.8299,
            740225.8401,
            11429851.74
          ],
          [
            "Nov 2026",
            17801379.29,
            10089236.5139,
            0,
            8779512.1
          ],
          [
            "Dec 2026",
            17801379.29,
            4764147.9707,
            5304164.8686,
            10130819.8154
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
            12423520.99,
            12423520.99,
            12423520.99
          ],
          [
            "Oct 2026 [Actual]",
            11.3619,
            11429851.74,
            11429851.74,
            11429851.74
          ],
          [
            "Nov 2026 [Actual]",
            7.6701,
            8779512.1,
            8779512.1,
            8779512.1
          ],
          [
            "Dec 2026",
            2.7772,
            0,
            8414391.0868,
            10130819.8154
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
            2219304.0027,
            2219304.0027,
            0
          ],
          [
            "Wk 12/06",
            2287604.4744,
            2287604.4744,
            0
          ],
          [
            "Wk 12/13",
            2287604.4744,
            2287604.4744,
            0
          ],
          [
            "Wk 12/20",
            2287604.4744,
            2287604.4744,
            0
          ],
          [
            "Wk 12/27",
            1634003.196,
            1634003.196,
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
            23813.9378,
            18,
            1322.9965,
            39.7129,
            44913086.74
          ],
          [
            "Retail-Financing",
            22401.8446,
            18,
            1244.5469,
            60.6007,
            12679444.04
          ],
          [
            "Retail-No Financing",
            19220.9723,
            18,
            1067.8318,
            60.2633,
            39479877.17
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
            1886,
            23813.9378
          ],
          [
            "Retail-Financing",
            13,
            5,
            18,
            566,
            22401.8446
          ],
          [
            "Retail-No Financing",
            13,
            5,
            18,
            2054,
            19220.9723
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
            161,
            3597813.5
          ],
          [
            "Cleveland",
            90,
            1917735.53
          ],
          [
            "Detroit Metro",
            52,
            1315310.02
          ],
          [
            "DC Metro",
            21,
            325383.72
          ],
          [
            "Cincinnati",
            20,
            302687.06
          ],
          [
            "Nashville",
            9,
            275786.48
          ],
          [
            "Richmond",
            8,
            190892
          ],
          [
            "Knoxville",
            9,
            180345.44
          ],
          [
            "Dayton",
            9,
            170744.35
          ],
          [
            "Raleigh",
            10,
            84871.03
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
            97,
            3145747.86
          ],
          [
            "Cleveland",
            58,
            1542667.05
          ],
          [
            "Nashville",
            11,
            747226.69
          ],
          [
            "Richmond",
            15,
            487885.87
          ],
          [
            "Detroit Metro",
            18,
            474891.37
          ],
          [
            "Cincinnati",
            22,
            465339.23
          ],
          [
            "DC Metro",
            9,
            305320.75
          ],
          [
            "Dayton",
            5,
            126162
          ],
          [
            "Raleigh",
            2,
            76167.73
          ],
          [
            "Grand Rapids",
            2,
            34676.1
          ],
          [
            "Knoxville",
            1,
            17000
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
            16,
            271360.87
          ],
          [
            "Cleveland",
            6,
            129619.46
          ],
          [
            "Detroit Metro",
            5,
            104029
          ],
          [
            "Nashville",
            3,
            84215.38
          ],
          [
            "Cincinnati",
            8,
            74518.54
          ],
          [
            "Dayton",
            4,
            69913.24
          ],
          [
            "DC Metro",
            6,
            67168.61
          ],
          [
            "Raleigh",
            4,
            65338.7
          ],
          [
            "Knoxville",
            1,
            15474.08
          ],
          [
            "Greenville",
            1,
            15355.44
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
            504743.32
          ],
          [
            "Richmond",
            7,
            213962.05
          ],
          [
            "Cleveland",
            10,
            205750.68
          ],
          [
            "Knoxville",
            3,
            45095.5
          ],
          [
            "Dayton",
            1,
            40360
          ],
          [
            "Detroit Metro",
            1,
            39308
          ],
          [
            "Grand Rapids",
            1,
            31801.93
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
            1012828.6507,
            47.2572
          ],
          [
            "Retail-No Financing",
            839706.3087,
            39.1796
          ],
          [
            "Retail-Financing",
            290689.165,
            13.5632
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
            1140252.6208,
            53.2027
          ],
          [
            "Gutters",
            828313.815,
            38.648
          ],
          [
            "Siding",
            50212.8232,
            2.3429
          ],
          [
            "Rack Mounted Solar",
            23995.9982,
            1.1196
          ],
          [
            "Metal",
            18960.3972,
            0.8847
          ],
          [
            "Flat Roof",
            18310.822,
            0.8544
          ],
          [
            "GAF Solar",
            14202.6638,
            0.6627
          ],
          [
            "Carpentry",
            14118.5734,
            0.6588
          ],
          [
            "Masonry",
            13852.6347,
            0.6463
          ],
          [
            "Painting",
            9160.8332,
            0.4274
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
            2219304.0027
          ],
          [
            "Wk 12/06",
            "Dec",
            2287604.4744
          ],
          [
            "Wk 12/13",
            "Dec",
            2287604.4744
          ],
          [
            "Wk 12/20",
            "Dec",
            2287604.4744
          ],
          [
            "Wk 12/27",
            "Dec",
            1634003.196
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
              2712342.75,
              2650578.08,
              2603274.12,
              2590436.75,
              3404569.95,
              2477527.98,
              2500953.93,
              2571229.15,
              2201654.64,
              2386116.14,
              1474121.32,
              1914281.1,
              759995.56,
              1773644.3461,
              853041.6211,
              638006.4654,
              422971.3096,
              207936.1539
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
              7250807.3625,
              9731372.1808,
              11586509.048,
              9190280.3474,
              12690680.1902,
              10980506.7203,
              11452017.5769,
              686667.7485,
              10002984.5404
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
              12423520.99,
              11429851.74,
              8779512.1,
              10130819.8154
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
              3083761.9996,
              3096829.5184,
              4441843.1404,
              7455042.1125,
              9832358.7975,
              10978350.8057,
              11399757.9597,
              10748006.887,
              11549572.2887,
              11533040.8299,
              10089236.5139,
              10002984.5404
            ]
          },
          {
            "label": "From Known Sales",
            "data": [
              3083761.9996,
              3096829.5184,
              4441843.1404,
              7455042.1125,
              9832358.7975,
              10978350.8057,
              11399757.9597,
              10748006.887,
              11549572.2887,
              11533040.8299,
              10089236.5139,
              4764147.9707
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
              40.0045,
              13.4304,
              11.0744,
              6.7485,
              6.3139,
              5.1861,
              4.9019,
              4.1809,
              2.8905,
              2.672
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
              39.7129,
              31.2068,
              16.3743,
              7.1239,
              2.8177,
              1.4354
            ]
          },
          {
            "label": "Retail-Financing",
            "data": [
              60.6007,
              27.0318,
              8.4806,
              1.4134,
              1.0601,
              0.3534
            ]
          },
          {
            "label": "Retail-No Financing",
            "data": [
              60.2633,
              26.0361,
              7.7036,
              2.8766,
              1.4627,
              0.8776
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
      10002984.5404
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
      4764147.9707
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
      12423520.99,
      11429851.74,
      8779512.1,
      10130819.8154
    ],
    "backlogData": [
      {
        "month": "Jan 2026",
        "total_backlog": 17801379.29,
        "wip_est": 8517146.69,
        "not_started": 9284232.6,
        "budget_rev": 3312733.06,
        "pipeline_backlog": 17801379.29,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 3083761.9996,
        "revenue_gap": 228971.0604,
        "adjusted_required_sales": 3257140.76,
        "backlog_surplus": 14544238.53
      },
      {
        "month": "Feb 2026",
        "total_backlog": 17801379.29,
        "wip_est": 8517146.69,
        "not_started": 9284232.6,
        "budget_rev": 2855781.11,
        "pipeline_backlog": 17801379.29,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 3096829.5184,
        "revenue_gap": 0,
        "adjusted_required_sales": 3101443.34,
        "backlog_surplus": 14699935.95
      },
      {
        "month": "Mar 2026",
        "total_backlog": 17801379.29,
        "wip_est": 8517146.69,
        "not_started": 9284232.6,
        "budget_rev": 6228299.34,
        "pipeline_backlog": 17801379.29,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 4441843.1404,
        "revenue_gap": 1786456.1996,
        "adjusted_required_sales": 5679200.03,
        "backlog_surplus": 12122179.26
      },
      {
        "month": "Apr 2026",
        "total_backlog": 17801379.29,
        "wip_est": 8517146.69,
        "not_started": 9284232.6,
        "budget_rev": 8405959.81,
        "pipeline_backlog": 17801379.29,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 7455042.1125,
        "revenue_gap": 950917.6975,
        "adjusted_required_sales": 10113960.9,
        "backlog_surplus": 7687418.39
      },
      {
        "month": "May 2026",
        "total_backlog": 17801379.29,
        "wip_est": 10680827.574,
        "not_started": 7120551.716,
        "budget_rev": 8564976.12,
        "pipeline_backlog": 17801379.29,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 9832358.7975,
        "revenue_gap": 0,
        "adjusted_required_sales": 11714245.78,
        "backlog_surplus": 6087133.51
      },
      {
        "month": "Jun 2026",
        "total_backlog": 17801379.29,
        "wip_est": 10680827.574,
        "not_started": 7120551.716,
        "budget_rev": 11088423.31,
        "pipeline_backlog": 17801379.29,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10978350.8057,
        "revenue_gap": 110072.5043,
        "adjusted_required_sales": 11845208.49,
        "backlog_surplus": 5956170.8
      },
      {
        "month": "Jul 2026",
        "total_backlog": 17801379.29,
        "wip_est": 10680827.574,
        "not_started": 7120551.716,
        "budget_rev": 10676120.9,
        "pipeline_backlog": 17801379.29,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11399757.9597,
        "revenue_gap": 0,
        "adjusted_required_sales": 11767106.81,
        "backlog_surplus": 6034272.48
      },
      {
        "month": "Aug 2026",
        "total_backlog": 17801379.29,
        "wip_est": 10680827.574,
        "not_started": 7120551.716,
        "budget_rev": 9151616.35,
        "pipeline_backlog": 17801379.29,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10748006.887,
        "revenue_gap": 0,
        "adjusted_required_sales": 10162305.12,
        "backlog_surplus": 7639074.17
      },
      {
        "month": "Sep 2026",
        "total_backlog": 17801379.29,
        "wip_est": 10680827.574,
        "not_started": 7120551.716,
        "budget_rev": 9929275.62,
        "pipeline_backlog": 17801379.29,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11549572.2887,
        "revenue_gap": 0,
        "adjusted_required_sales": 12423520.99,
        "backlog_surplus": 5377858.3
      },
      {
        "month": "Oct 2026",
        "total_backlog": 17801379.29,
        "wip_est": 10680827.574,
        "not_started": 7120551.716,
        "budget_rev": 12273266.67,
        "pipeline_backlog": 17801379.29,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 11533040.8299,
        "revenue_gap": 740225.8401,
        "adjusted_required_sales": 11429851.74,
        "backlog_surplus": 6371527.55
      },
      {
        "month": "Nov 2026",
        "total_backlog": 17801379.29,
        "wip_est": 10680827.574,
        "not_started": 7120551.716,
        "budget_rev": 10035880.83,
        "pipeline_backlog": 17801379.29,
        "new_sales_backlog": 0,
        "pipe_invoicing": 0,
        "future_invoicing": 0,
        "rev_from_backlog": 10089236.5139,
        "revenue_gap": 0,
        "adjusted_required_sales": 8779512.1,
        "backlog_surplus": 9021867.19
      },
      {
        "month": "Dec 2026",
        "total_backlog": 17801379.29,
        "wip_est": 10680827.574,
        "not_started": 7120551.716,
        "budget_rev": 10068312.8393,
        "pipeline_backlog": 17801379.29,
        "new_sales_backlog": 0,
        "pipe_invoicing": 16401923.8,
        "future_invoicing": 1306902.85,
        "rev_from_backlog": 4764147.9707,
        "revenue_gap": 5304164.8686,
        "adjusted_required_sales": 10130819.8154,
        "backlog_surplus": 7670559.4746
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
      "source": "ResInvoicedYTDResults-2026-12-07.csv",
      "format": "per-invoice",
      "aggregatedOnly": false,
      "totalInvoiced": 93790443.49000007,
      "invoiceCount": 5247,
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
        1268110.3699999999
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
          "invoiced": 6782039.66,
          "count": 380
        },
        "Cleveland": {
          "invoiced": 7905586.320000002,
          "count": 499
        },
        "Nashville": {
          "invoiced": 6950977.040000003,
          "count": 327
        },
        "Columbus": {
          "invoiced": 36475703.350000024,
          "count": 1924
        },
        "Dayton": {
          "invoiced": 4241057.93,
          "count": 259
        },
        "Cincinnati": {
          "invoiced": 4661600.870000001,
          "count": 271
        },
        "Detroit": {
          "invoiced": 12746920.689999998,
          "count": 681
        },
        "Raleigh": {
          "invoiced": 3219951.039999999,
          "count": 231
        },
        "Knoxville": {
          "invoiced": 3052710.299999999,
          "count": 189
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
      "latestInvoiceDate": "2026-12-04",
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
      "totalJobs": 619,
      "totalWOs": 872,
      "portfolioValue": 15488664.6,
      "avgDaysInStatus": 23,
      "lastBuild": "2026-12-07T19:20:51.272Z"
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
        "value": "619",
        "sub": "872 work orders",
        "tone": "info"
      },
      {
        "label": "In Progress",
        "value": "230",
        "sub": "37.2% of book",
        "tone": "info"
      },
      {
        "label": "Not Started",
        "value": "389",
        "sub": "62.8% of book",
        "tone": "info"
      },
      {
        "label": "Partially Complete",
        "value": "33",
        "sub": "14.3% of In Progress",
        "tone": "crit"
      },
      {
        "label": "Avg Days in Status",
        "value": "23",
        "sub": "Job-level average",
        "tone": "warn"
      },
      {
        "label": "Total Portfolio Value",
        "value": "$15.49M",
        "sub": "Sum of signed contracts in book",
        "tone": "good"
      }
    ],
    "kpisRiskOpportunity": [
      {
        "label": "Revenue at Risk",
        "value": "$5.01M",
        "sub": "Jobs with WOs >30 days in status",
        "tone": "crit"
      },
      {
        "label": "Immediate Throughput Opportunity",
        "value": "$1.04M",
        "sub": "Partial-job value waiting on trailing trades",
        "tone": "good"
      }
    ],
    "kpisPartial": [
      {
        "label": "Partial Jobs",
        "value": "33",
        "sub": "14.3% of In Progress",
        "tone": "warn"
      },
      {
        "label": "Trapped Value",
        "value": "$1.04M",
        "sub": "Recoverable contract value",
        "tone": "good"
      },
      {
        "label": "Open WOs on Partials",
        "value": "44",
        "sub": "Across 33 jobs",
        "tone": "info"
      },
      {
        "label": "RTS Ready Today",
        "value": "14",
        "sub": "No blocker, dispatch now",
        "tone": "good"
      },
      {
        "label": "Top Trailing Trade",
        "value": "Gutters",
        "sub": "23 open WOs / 23 jobs",
        "tone": "warn"
      }
    ],
    "kpisHolds": [
      {
        "label": "Total Holds",
        "value": "281",
        "sub": "WOs in On Hold status",
        "tone": "crit"
      },
      {
        "label": "Pending Permit",
        "value": "99",
        "sub": "35.2% of all holds",
        "tone": "warn"
      },
      {
        "label": "Pending Sales",
        "value": "28",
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
        "value": "106",
        "sub": "Reps with at least one open WO",
        "tone": "info"
      },
      {
        "label": "Stuck Value >30d",
        "value": "$5.01M",
        "sub": "Sum of stale value across all reps",
        "tone": "crit"
      },
      {
        "label": "Reps with Stuck Work",
        "value": "64",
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
        "value": "389",
        "sub": "62.8% of book",
        "tone": "info"
      },
      {
        "label": "Not Started Value",
        "value": "$8.35M",
        "sub": "Signed and waiting",
        "tone": "good"
      },
      {
        "label": "Oldest Not Started",
        "value": "164d",
        "sub": "Days in status, oldest job",
        "tone": "crit"
      },
      {
        "label": "Top Branch Concentration",
        "value": "Columbus",
        "sub": "155 jobs (39.8% of backlog)",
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
          "In Progress",
          "Requires Additional Service"
        ],
        "datasets": [
          {
            "label": "Work Orders",
            "data": [
              281,
              256,
              218,
              44,
              43,
              30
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
              9,
              25,
              2,
              1,
              1,
              2,
              1,
              3,
              0,
              0,
              0,
              0
            ]
          },
          {
            "label": "Open",
            "data": [
              33,
              10,
              4,
              8,
              3,
              6,
              5,
              1,
              1,
              1,
              0,
              1
            ]
          },
          {
            "label": "On Hold",
            "data": [
              131,
              78,
              23,
              10,
              15,
              7,
              7,
              4,
              4,
              0,
              2,
              0
            ]
          },
          {
            "label": "RTS",
            "data": [
              81,
              93,
              36,
              16,
              4,
              6,
              4,
              8,
              3,
              2,
              2,
              1
            ]
          },
          {
            "label": "Scheduled",
            "data": [
              100,
              28,
              29,
              15,
              14,
              5,
              7,
              7,
              5,
              7,
              0,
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
              89,
              30,
              24,
              21,
              10,
              4
            ]
          },
          {
            "label": "Max Days",
            "data": [
              273,
              369,
              88,
              126,
              88,
              42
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
          "Masonry",
          "Painting",
          "Other",
          "Stucco"
        ],
        "datasets": [
          {
            "label": "Completed",
            "data": [
              38,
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
              331,
              282,
              127,
              30,
              15,
              13,
              9,
              7,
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
              23,
              14,
              4,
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
              9,
              3,
              8,
              6,
              7,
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
          "Knoxville",
          "Nashville",
          "Raleigh",
          "Richmond",
          "Greenville"
        ],
        "datasets": [
          {
            "label": "Jobs",
            "data": [
              155,
              88,
              57,
              22,
              20,
              11,
              9,
              9,
              9,
              7,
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
            354,
            9,
            131,
            81,
            100,
            21,
            12,
            39,
            249,
            6574519.97
          ],
          [
            "Cleveland",
            234,
            25,
            78,
            93,
            28,
            6,
            4,
            27,
            145,
            3415742.18
          ],
          [
            "Detroit Metro",
            94,
            2,
            23,
            36,
            29,
            3,
            1,
            14,
            72,
            1784267.45
          ],
          [
            "Cincinnati",
            50,
            1,
            10,
            16,
            15,
            5,
            3,
            2,
            42,
            768026.29
          ],
          [
            "DC Metro",
            37,
            1,
            15,
            4,
            14,
            1,
            2,
            9,
            30,
            623256.97
          ],
          [
            "Nashville",
            26,
            2,
            7,
            6,
            5,
            4,
            2,
            3,
            19,
            1022513.17
          ],
          [
            "Richmond",
            24,
            1,
            7,
            4,
            7,
            2,
            3,
            0,
            19,
            593589.85
          ],
          [
            "Dayton",
            23,
            3,
            4,
            8,
            7,
            0,
            1,
            4,
            17,
            291603.63
          ],
          [
            "Raleigh",
            13,
            0,
            4,
            3,
            5,
            0,
            1,
            0,
            11,
            145016.9
          ],
          [
            "Knoxville",
            10,
            0,
            0,
            2,
            7,
            1,
            0,
            0,
            10,
            197345.44
          ],
          [
            "Greenville",
            4,
            0,
            2,
            2,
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
            1,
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
            95,
            37,
            140
          ],
          [
            "Pending Permit",
            95,
            16,
            369
          ],
          [
            "Spring Hold",
            36,
            16,
            61
          ],
          [
            "Pending Sales",
            28,
            56,
            146
          ],
          [
            "Homeowner Request",
            22,
            48,
            193
          ],
          [
            "Pending HOA",
            4,
            12,
            31
          ],
          [
            "(no sub-status)",
            1,
            3,
            3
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
            23,
            23,
            604520.7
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
            126
          ],
          [
            "Scheduled",
            78
          ],
          [
            "On Hold",
            74
          ],
          [
            "Completed",
            3
          ],
          [
            "Requires Additional Service",
            2
          ],
          [
            "In Progress",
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
            369,
            38,
            331,
            366,
            9766365.43
          ],
          [
            "Gutters",
            285,
            3,
            282,
            285,
            6774064.55
          ],
          [
            "Siding",
            130,
            3,
            127,
            130,
            2972079.83
          ],
          [
            "Rack Mounted Solar",
            30,
            0,
            30,
            25,
            901343.27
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
            13,
            0,
            13,
            13,
            280078.06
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
            7,
            0,
            7,
            7,
            154050.56
          ],
          [
            "Carpentry",
            4,
            0,
            4,
            4,
            216190.66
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
            2,
            438186.2,
            1,
            1
          ],
          [
            "Rob Blackmore-INACTIVE",
            31,
            13,
            274388.96,
            28,
            2
          ],
          [
            "Tyler Sponseller",
            36,
            24,
            244105.48,
            12,
            1
          ],
          [
            "Mark Younce",
            8,
            7,
            242968,
            4,
            3
          ],
          [
            "Gary Benedict Jr",
            8,
            7,
            204874.42,
            2,
            1
          ],
          [
            "Bill Applegate",
            29,
            21,
            195762.33,
            5,
            1
          ],
          [
            "Frank Drummond",
            23,
            17,
            161088.12,
            9,
            1
          ],
          [
            "Frank Butts",
            23,
            14,
            147345.36,
            6,
            1
          ],
          [
            "Justin Koenig",
            11,
            6,
            132195.15,
            5,
            1
          ],
          [
            "Derrick Sieber",
            10,
            9,
            129000,
            2,
            1
          ],
          [
            "Mike Stack",
            17,
            11,
            124576.07,
            5,
            1
          ],
          [
            "Derik Heinz",
            22,
            15,
            117698,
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
            "Brian Sullivan",
            21,
            17,
            98836.29,
            6,
            2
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
            3522609.84,
            164
          ],
          [
            "Cleveland",
            88,
            1913840.53,
            137
          ],
          [
            "Detroit Metro",
            57,
            1381548.08,
            39
          ],
          [
            "DC Metro",
            22,
            329708.72,
            110
          ],
          [
            "Cincinnati",
            20,
            302687.06,
            68
          ],
          [
            "Dayton",
            11,
            162639.21,
            56
          ],
          [
            "Knoxville",
            9,
            180345.44,
            39
          ],
          [
            "Nashville",
            9,
            275786.48,
            87
          ],
          [
            "Raleigh",
            9,
            68849.17,
            33
          ],
          [
            "Richmond",
            7,
            190891,
            26
          ],
          [
            "Greenville",
            2,
            25670.15,
            5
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
            164,
            27000
          ],
          [
            "Job-117302",
            "Marcia Williams",
            "Cleveland",
            "Gutters",
            "Pending Material",
            "Jake Ross",
            137,
            19654.5
          ],
          [
            "Job-118348",
            "Angie & MIke Fleshman",
            "Columbus",
            "Siding",
            "Pending Sales",
            "Frank Drummond",
            119,
            2608
          ],
          [
            "Job-118731",
            "Kaitlyn Valis",
            "DC Metro",
            "Roofing",
            "Homeowner Request",
            "David Poole",
            110,
            9833
          ],
          [
            "Job-116547",
            "Brandi J Jacobs",
            "Nashville",
            "Roofing",
            "Homeowner Request",
            "Jeff Camp",
            87,
            21659.5
          ],
          [
            "Job-121089",
            "Lisa Churella’miller",
            "Columbus",
            "Gutters",
            "Pending Material",
            "Yosef Kumnegere",
            80,
            21664.28
          ],
          [
            "Job-121175",
            "Jon Fromm",
            "Columbus",
            "Roofing",
            "Pending Material",
            "Bill Applegate",
            77,
            4000
          ],
          [
            "Job-121195",
            "Miguel Torres",
            "Cleveland",
            "Gutters",
            "Pending Material",
            "Tyler Sponseller",
            77,
            22336.47
          ],
          [
            "Job-121746",
            "Brian Bolan",
            "Cincinnati",
            "Rack Mounted Solar",
            "Pending Material",
            "Mark Younce",
            68,
            49896
          ],
          [
            "Job-122059",
            "Mary Beth Tighe",
            "Columbus",
            "Windows",
            "Pending Material",
            "Jean Poirier",
            62,
            6780
          ],
          [
            "Job-118674",
            "Bruce Berry",
            "Columbus",
            "Siding",
            "Spring Hold",
            "Brian Ogrin",
            61,
            4950
          ],
          [
            "Job-118872",
            "Tony Fenno",
            "Cincinnati",
            "Gutters",
            "",
            "Alec Arehart",
            61,
            1124
          ],
          [
            "Job-122130",
            "Marianne Rowell",
            "Cleveland",
            "Siding",
            "Pending Material",
            "Michael Cox",
            61,
            14311.4
          ],
          [
            "Job-122081",
            "John Niebuhr",
            "Dayton",
            "Roofing",
            "",
            "Darrell Philipps",
            56,
            1350
          ],
          [
            "Job-122386",
            "Angela Mast",
            "Cleveland",
            "Gutters",
            "Pending Material",
            "Mike Stack",
            55,
            37286.63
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
          "permits": 27
        },
        {
          "branch": "Detroit Metro",
          "permits": 14
        },
        {
          "branch": "DC Metro",
          "permits": 9
        },
        {
          "branch": "Dayton",
          "permits": 4
        },
        {
          "branch": "Nashville",
          "permits": 3
        },
        {
          "branch": "Cincinnati",
          "permits": 2
        },
        {
          "branch": "Greenville",
          "permits": 1
        }
      ]
    },
    "actionPlan": {
      "strategicGoal": "Convert $1.04M of trapped partial-job revenue into billable revenue, reduce $5.01M of at-risk contract value, and clear the not-started backlog without adding headcount.",
      "immediate": [
        "Dispatch the 14 RTS WOs sitting on partial jobs. No blocker, no hold, just dispatch.",
        "Re-dispatch the 30 RAS WOs (oldest at 88 days). These are pure re-work fastballs.",
        "Gutters sweep: 23 open WOs across 23 partial jobs blocking $605K. Highest single-trade leverage in the book.",
        "Columbus permit sweep: 39 pending-permit WOs concentrated at one branch. AHJ-relations problem, not a company-wide one.",
        "Close out the 8 zombie jobs (all WOs Completed, parent still In Progress). Pure paperwork."
      ],
      "structural": [
        "Stand up a partial-job dispatch SLA: any job that crosses 14 days with at least one Completed WO and at least one open WO triggers a daily stand-up review.",
        "Add a Permit Aging escalation path: any pending-permit WO over 14 days routes to the branch GM with a daily AHJ touchpoint requirement.",
        "Trade-specific dispatch surge for the dominant trailing trade (currently Gutters): evaluate whether sub-fleet expansion or schedule re-balance moves the number faster than headcount.",
        "Pending Sales disposition cadence: weekly meeting with the top stuck reps to triage. Most are dispositions, not deals to lose.",
        "Not-Started intake review: 389 jobs ($8.35M) sit waiting. Audit the dispatch trigger so jobs do not languish post-signature."
      ],
      "cadence": [
        "Weekly Monday Action Plan refresh: re-baseline the Immediate list every 7 days.",
        "Daily branch standup includes the Permit Aging report and any RAS WO over 30 days.",
        "Bi-weekly partial-job review: walk the trailing-trades table with the production scheduler.",
        "Monthly Salesperson View read: surface the top stuck reps to sales leadership for joint disposition.",
        "Quarterly Trade Analysis read: validate that Roofing-to-Gutters cadence still matches install volume."
      ],
      "bottomLine": "The book is healthy in volume terms. The drag is in the middle of the funnel: partial jobs trap $1.04M, holds are concentrated in permits, and the not-started cohort needs an intake audit. The fix list is operational, not strategic. The top three workstreams (RTS dispatch, RAS re-dispatch, permit sweep) move the number without adding headcount."
    }
  }
};
