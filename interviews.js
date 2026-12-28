const interviews = [
  {
    "title": "Transaction sync",
    "difficulty": "Medium",
    "fn": "sync",
    "description": "A budgeting app downloads bank activity one page at a time. A purchase can change after it first appears. Build the part of the sync service that turns a batch of pages into spending totals.",
    "follow": "How would you recover if the process stopped between saving a page and advancing its cursor?",
    "starter": "def sync(pages):\n    \"\"\"Aggregate spending by category.\"\"\"\n    pass\n\n\n# Try a case before running the checks.\nprint(sync(\n    [\n        [['add', 't1', 'food', 850], ['add', 't2', 'rent', 1200]],\n        [['add', 't3', 'food', -50]],\n    ]\n))\n",
    "milestones": [
      [
        "Aggregate spending by category",
        "Start with an empty ledger. Each page is a list of rows in arrival order. An add row contains [\"add\", id, category, cents]. IDs are unique strings. Purchases are positive, refunds negative. Return a dictionary of category totals across all pages. Keep categories with a zero total."
      ],
      [
        "Apply corrections",
        "An [\"edit\", id, category, cents] replaces the entire matching purchase, even across pages. Ignore unknown IDs. Drop a category once no records remain in it."
      ],
      [
        "Handle retries and removals",
        "Ignore an add if its ID is currently present. A [\"remove\", id] deletes that record if present. A later add may reuse a deleted ID. Process all operations in order."
      ]
    ],
    "test_groups": [
      [
        {
          "args": [
            [
              [
                [
                  "add",
                  "t1",
                  "food",
                  850
                ],
                [
                  "add",
                  "t2",
                  "rent",
                  1200
                ]
              ],
              [
                [
                  "add",
                  "t3",
                  "food",
                  -50
                ]
              ]
            ]
          ],
          "expected": {
            "food": 800,
            "rent": 1200
          }
        },
        {
          "args": [
            []
          ],
          "expected": {}
        },
        {
          "args": [
            [
              [],
              [
                [
                  "add",
                  "t1",
                  "food",
                  850
                ],
                [
                  "add",
                  "x",
                  "food",
                  -850
                ]
              ]
            ]
          ],
          "expected": {
            "food": 0
          }
        },
        {
          "args": [
            [
              [
                [
                  "add",
                  "t3",
                  "food",
                  -50
                ]
              ]
            ]
          ],
          "expected": {
            "food": -50
          }
        }
      ],
      [
        {
          "args": [
            [
              [
                [
                  "add",
                  "t1",
                  "food",
                  850
                ]
              ],
              [
                [
                  "edit",
                  "t1",
                  "travel",
                  900
                ]
              ]
            ]
          ],
          "expected": {
            "travel": 900
          }
        },
        {
          "args": [
            [
              [
                [
                  "add",
                  "t1",
                  "food",
                  850
                ],
                [
                  "add",
                  "t3",
                  "food",
                  -50
                ],
                [
                  "edit",
                  "t1",
                  "food",
                  100
                ]
              ]
            ]
          ],
          "expected": {
            "food": 50
          }
        },
        {
          "args": [
            [
              [
                [
                  "edit",
                  "z",
                  "food",
                  2
                ]
              ]
            ]
          ],
          "expected": {}
        }
      ],
      [
        {
          "args": [
            [
              [
                [
                  "add",
                  "t1",
                  "food",
                  850
                ],
                [
                  "add",
                  "t3",
                  "food",
                  -50
                ]
              ],
              [
                [
                  "add",
                  "t1",
                  "food",
                  850
                ],
                [
                  "add",
                  "t3",
                  "food",
                  -50
                ]
              ]
            ]
          ],
          "expected": {
            "food": 800
          }
        },
        {
          "args": [
            [
              [
                [
                  "add",
                  "t1",
                  "food",
                  850
                ],
                [
                  "remove",
                  "t1"
                ],
                [
                  "remove",
                  "t1"
                ]
              ]
            ]
          ],
          "expected": {}
        },
        {
          "args": [
            [
              [
                [
                  "add",
                  "t1",
                  "food",
                  850
                ],
                [
                  "add",
                  "t2",
                  "rent",
                  1200
                ]
              ],
              [
                [
                  "remove",
                  "t1"
                ],
                [
                  "add",
                  "t3",
                  "food",
                  -50
                ]
              ]
            ]
          ],
          "expected": {
            "rent": 1200,
            "food": -50
          }
        },
        {
          "args": [
            [
              [
                [
                  "add",
                  "t1",
                  "food",
                  850
                ],
                [
                  "edit",
                  "t1",
                  "x",
                  1
                ],
                [
                  "add",
                  "t1",
                  "food",
                  850
                ],
                [
                  "remove",
                  "t1"
                ],
                [
                  "add",
                  "t1",
                  "food",
                  850
                ]
              ]
            ]
          ],
          "expected": {
            "food": 850
          }
        }
      ]
    ],
    "immutable_args": [
      0
    ]
  },
  {
    "title": "Card authorizations",
    "difficulty": "Medium",
    "fn": "available",
    "description": "A debit card app displays the amount a customer can still spend. Restaurants reserve funds before tips settle. Produce a history so support staff can explain each balance change.",
    "follow": "What must be atomic if two merchants request the last available funds at once?",
    "starter": "def available(balance, events):\n    \"\"\"Track available funds.\"\"\"\n    pass\n\n\n# Try a case before running the checks.\nprint(available(\n    100,\n    [\n        ['hold', 'a', 40],\n        ['hold', 'b', 60],\n    ]\n))\n",
    "milestones": [
      [
        "Track available funds",
        "Start with a nonnegative balance in cents. Each [\"hold\", id, cents] reserves positive funds under a unique ID if affordable. Return the available balance after every event, including rejected events. All amounts are integer cents."
      ],
      [
        "Release reservations",
        "A [\"release\", id] restores the active hold. Ignore unknown or already released holds. Ignore new holds with an active ID. A rejected hold creates no reservation."
      ],
      [
        "Settle a purchase",
        "A [\"settle\", id, final] converts an active hold to a permanent charge of final cents. Use the reserved funds plus any available funds. If that is insufficient leave the hold intact. Ignore settlements without a hold."
      ]
    ],
    "test_groups": [
      [
        {
          "args": [
            100,
            [
              [
                "hold",
                "a",
                40
              ],
              [
                "hold",
                "b",
                60
              ]
            ]
          ],
          "expected": [
            60,
            0
          ]
        },
        {
          "args": [
            30,
            [
              [
                "hold",
                "a",
                40
              ],
              [
                "hold",
                "b",
                60
              ]
            ]
          ],
          "expected": [
            30,
            30
          ]
        },
        {
          "args": [
            5,
            []
          ],
          "expected": []
        }
      ],
      [
        {
          "args": [
            100,
            [
              [
                "hold",
                "a",
                40
              ],
              [
                "release",
                "a"
              ],
              [
                "release",
                "a"
              ]
            ]
          ],
          "expected": [
            60,
            100,
            100
          ]
        },
        {
          "args": [
            50,
            [
              [
                "hold",
                "a",
                40
              ],
              [
                "hold",
                "a",
                40
              ],
              [
                "release",
                "a"
              ]
            ]
          ],
          "expected": [
            10,
            10,
            50
          ]
        },
        {
          "args": [
            5,
            [
              [
                "hold",
                "a",
                40
              ],
              [
                "release",
                "a"
              ]
            ]
          ],
          "expected": [
            5,
            5
          ]
        }
      ],
      [
        {
          "args": [
            100,
            [
              [
                "hold",
                "a",
                40
              ],
              [
                "settle",
                "a",
                45
              ],
              [
                "release",
                "a"
              ]
            ]
          ],
          "expected": [
            60,
            55,
            55
          ]
        },
        {
          "args": [
            40,
            [
              [
                "hold",
                "a",
                40
              ],
              [
                "settle",
                "a",
                41
              ],
              [
                "release",
                "a"
              ]
            ]
          ],
          "expected": [
            0,
            0,
            40
          ]
        },
        {
          "args": [
            100,
            [
              [
                "hold",
                "a",
                40
              ],
              [
                "settle",
                "a",
                30
              ],
              [
                "settle",
                "a",
                30
              ]
            ]
          ],
          "expected": [
            60,
            70,
            70
          ]
        }
      ]
    ],
    "immutable_args": [
      0,
      1
    ]
  },
  {
    "title": "Institution health",
    "difficulty": "Medium",
    "fn": "outages",
    "description": "Bank connections occasionally fail. An operations dashboard needs a timeline of outages without treating every transient failure as an incident.",
    "follow": "How would you revise a published incident after a late success arrives?",
    "starter": "def outages(checks, now):\n    \"\"\"Detect sustained failures.\"\"\"\n    pass\n\n\n# Try a case before running the checks.\nprint(outages(\n    [\n        [1, 'a', 'ok'],\n        [2, 'a', 'fail'],\n        [3, 'a', 'fail'],\n        [5, 'a', 'ok'],\n    ],\n    6\n))\n",
    "milestones": [
      [
        "Detect sustained failures",
        "Checks are [minute, bank, status] in strictly increasing integer minutes through now. For one bank, two consecutive \"fail\" checks open an outage at the FIRST failure. The next \"ok\" closes it. Return [bank, start, end] rows in start order. Initially all outages close."
      ],
      [
        "Separate banks and open incidents",
        "Checks may interleave banks. Track streaks independently. Use now as the end of each confirmed, unresolved outage. Keep ordering by start minute."
      ],
      [
        "Merge brief recoveries",
        "Merge confirmed outages of the same bank when the next starts at most two minutes after the previous end. Preserve the earliest start and latest end."
      ]
    ],
    "test_groups": [
      [
        {
          "args": [
            [
              [
                1,
                "a",
                "ok"
              ],
              [
                2,
                "a",
                "fail"
              ],
              [
                3,
                "a",
                "fail"
              ],
              [
                5,
                "a",
                "ok"
              ]
            ],
            6
          ],
          "expected": [
            [
              "a",
              2,
              5
            ]
          ]
        },
        {
          "args": [
            [
              [
                2,
                "a",
                "fail"
              ],
              [
                3,
                "a",
                "ok"
              ]
            ],
            4
          ],
          "expected": []
        },
        {
          "args": [
            [],
            0
          ],
          "expected": []
        }
      ],
      [
        {
          "args": [
            [
              [
                2,
                "a",
                "fail"
              ],
              [
                3,
                "a",
                "fail"
              ],
              [
                4,
                "b",
                "fail"
              ],
              [
                5,
                "b",
                "fail"
              ],
              [
                6,
                "b",
                "ok"
              ]
            ],
            8
          ],
          "expected": [
            [
              "a",
              2,
              8
            ],
            [
              "b",
              4,
              6
            ]
          ]
        },
        {
          "args": [
            [
              [
                2,
                "a",
                "fail"
              ],
              [
                4,
                "b",
                "fail"
              ]
            ],
            5
          ],
          "expected": []
        },
        {
          "args": [
            [
              [
                2,
                "a",
                "fail"
              ],
              [
                3,
                "a",
                "fail"
              ],
              [
                4,
                "a",
                "fail"
              ]
            ],
            4
          ],
          "expected": [
            [
              "a",
              2,
              4
            ]
          ]
        }
      ],
      [
        {
          "args": [
            [
              [
                2,
                "a",
                "fail"
              ],
              [
                3,
                "a",
                "fail"
              ],
              [
                4,
                "a",
                "ok"
              ],
              [
                6,
                "a",
                "fail"
              ],
              [
                7,
                "a",
                "fail"
              ]
            ],
            9
          ],
          "expected": [
            [
              "a",
              2,
              9
            ]
          ]
        },
        {
          "args": [
            [
              [
                2,
                "a",
                "fail"
              ],
              [
                3,
                "a",
                "fail"
              ],
              [
                4,
                "a",
                "ok"
              ],
              [
                7,
                "a",
                "fail"
              ],
              [
                8,
                "a",
                "fail"
              ]
            ],
            10
          ],
          "expected": [
            [
              "a",
              2,
              4
            ],
            [
              "a",
              7,
              10
            ]
          ]
        }
      ]
    ],
    "immutable_args": [
      0,
      1
    ]
  },
  {
    "title": "Consent history",
    "difficulty": "Hard",
    "fn": "access",
    "description": "A customer can link several accounts to an app and revoke access later. An audit needs to reconstruct which accounts the app could read at specific times.",
    "follow": "How would you serve a million queries against mostly unchanged grants?",
    "starter": "def access(grants, queries):\n    \"\"\"Answer point-in-time queries.\"\"\"\n    pass\n\n\n# Try a case before running the checks.\nprint(access(\n    [\n        ['a', 0, 10],\n        ['b', 10, 20],\n    ],\n    [\n        0,\n        10,\n        20,\n    ]\n))\n",
    "milestones": [
      [
        "Answer point-in-time queries",
        "Each grant is [account, start, end] in integer minutes. Access includes start and excludes end. For each query minute return a sorted list of authorized account names. Preserve query order. Initially each account has one grant."
      ],
      [
        "Combine overlapping grants",
        "An account can have multiple intervals. Include its name once when any interval covers the query. An end of None means no expiration."
      ],
      [
        "Process revocations",
        "Rows [account, minute, \"revoke\"] cancel all grants for that account starting at or before that minute, effective immediately. Later grants restore access. Rows can arrive out of order."
      ]
    ],
    "test_groups": [
      [
        {
          "args": [
            [
              [
                "a",
                0,
                10
              ],
              [
                "b",
                10,
                20
              ]
            ],
            [
              0,
              10,
              20
            ]
          ],
          "expected": [
            [
              "a"
            ],
            [
              "b"
            ],
            []
          ]
        },
        {
          "args": [
            [],
            [
              2,
              1
            ]
          ],
          "expected": [
            [],
            []
          ]
        },
        {
          "args": [
            [
              [
                "c",
                5,
                12
              ],
              [
                "a",
                0,
                10
              ]
            ],
            [
              6,
              0
            ]
          ],
          "expected": [
            [
              "a",
              "c"
            ],
            [
              "a"
            ]
          ]
        }
      ],
      [
        {
          "args": [
            [
              [
                "a",
                0,
                10
              ],
              [
                "a",
                4,
                12
              ]
            ],
            [
              5,
              11,
              12
            ]
          ],
          "expected": [
            [
              "a"
            ],
            [
              "a"
            ],
            []
          ]
        },
        {
          "args": [
            [
              [
                "b",
                5,
                null
              ]
            ],
            [
              4,
              999
            ]
          ],
          "expected": [
            [],
            [
              "b"
            ]
          ]
        },
        {
          "args": [
            [
              [
                "a",
                0,
                10
              ],
              [
                "a",
                0,
                10
              ]
            ],
            [
              2,
              2
            ]
          ],
          "expected": [
            [
              "a"
            ],
            [
              "a"
            ]
          ]
        }
      ],
      [
        {
          "args": [
            [
              [
                "a",
                4,
                "revoke"
              ],
              [
                "a",
                0,
                10
              ],
              [
                "a",
                8,
                null
              ]
            ],
            [
              3,
              4,
              9
            ]
          ],
          "expected": [
            [
              "a"
            ],
            [],
            [
              "a"
            ]
          ]
        },
        {
          "args": [
            [
              [
                "a",
                0,
                10
              ],
              [
                "a",
                0,
                "revoke"
              ]
            ],
            [
              0
            ]
          ],
          "expected": [
            []
          ]
        },
        {
          "args": [
            [
              [
                "a",
                0,
                10
              ],
              [
                "b",
                10,
                20
              ],
              [
                "a",
                2,
                "revoke"
              ]
            ],
            [
              11
            ]
          ],
          "expected": [
            [
              "b"
            ]
          ]
        }
      ]
    ],
    "immutable_args": [
      0,
      1
    ]
  },
  {
    "title": "Payment matching",
    "difficulty": "Hard",
    "fn": "match",
    "description": "A card feed assigns new IDs when pending payments post. Match posted charges to reservations so a customer never sees the same purchase counted twice.",
    "follow": "Which matches would you send for manual review and what evidence would you keep?",
    "starter": "def match(pending, posted):\n    \"\"\"Pair matching payments.\"\"\"\n    pass\n\n\n# Try a case before running the checks.\nprint(match(\n    [\n        ['a', 'coffee', 500],\n        ['c', 'train', 400],\n    ],\n    [\n        ['x', 'coffee', 500],\n        ['y', 'train', 500],\n    ]\n))\n",
    "milestones": [
      [
        "Pair matching payments",
        "Both lists contain [id, merchant, cents] in arrival order with unique IDs and positive integer cents. For each posted row return the pending ID with the same merchant and amount, or None. Initially each match is unique."
      ],
      [
        "Consume each reservation once",
        "Process posted rows in order. Among multiple exact matches choose the earliest unused pending row. Each reservation can be consumed only once."
      ],
      [
        "Allow small adjustments",
        "When no exact match remains, accept an unused row from the same merchant within 25 cents inclusive. Minimize absolute difference, then break ties by pending order. Never revise past matches."
      ]
    ],
    "test_groups": [
      [
        {
          "args": [
            [
              [
                "a",
                "coffee",
                500
              ],
              [
                "c",
                "train",
                400
              ]
            ],
            [
              [
                "x",
                "coffee",
                500
              ],
              [
                "y",
                "train",
                500
              ]
            ]
          ],
          "expected": [
            "a",
            null
          ]
        },
        {
          "args": [
            [],
            [
              [
                "a",
                "coffee",
                500
              ]
            ]
          ],
          "expected": [
            null
          ]
        },
        {
          "args": [
            [
              [
                "a",
                "coffee",
                500
              ]
            ],
            []
          ],
          "expected": []
        }
      ],
      [
        {
          "args": [
            [
              [
                "b",
                "coffee",
                500
              ],
              [
                "a",
                "coffee",
                500
              ]
            ],
            [
              [
                "x",
                "coffee",
                500
              ],
              [
                "y",
                "coffee",
                500
              ],
              [
                "z",
                "coffee",
                500
              ]
            ]
          ],
          "expected": [
            "b",
            "a",
            null
          ]
        },
        {
          "args": [
            [
              [
                "c",
                "train",
                400
              ]
            ],
            [
              [
                "x",
                "train",
                400
              ],
              [
                "y",
                "train",
                400
              ]
            ]
          ],
          "expected": [
            "c",
            null
          ]
        }
      ],
      [
        {
          "args": [
            [
              [
                "a",
                "coffee",
                500
              ]
            ],
            [
              [
                "x",
                "coffee",
                525
              ],
              [
                "y",
                "coffee",
                500
              ]
            ]
          ],
          "expected": [
            "a",
            null
          ]
        },
        {
          "args": [
            [
              [
                "a",
                "coffee",
                500
              ]
            ],
            [
              [
                "x",
                "coffee",
                526
              ]
            ]
          ],
          "expected": [
            null
          ]
        },
        {
          "args": [
            [
              [
                "a",
                "coffee",
                500
              ],
              [
                "d",
                "coffee",
                510
              ]
            ],
            [
              [
                "x",
                "coffee",
                509
              ],
              [
                "y",
                "coffee",
                510
              ]
            ]
          ],
          "expected": [
            "d",
            "a"
          ]
        },
        {
          "args": [
            [
              [
                "a",
                "coffee",
                500
              ],
              [
                "d",
                "coffee",
                510
              ]
            ],
            [
              [
                "x",
                "coffee",
                505
              ]
            ]
          ],
          "expected": [
            "a"
          ]
        }
      ]
    ],
    "immutable_args": [
      0,
      1
    ]
  }
];
