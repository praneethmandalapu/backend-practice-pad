const sourcedMocks = [
  {
    "title": "Coupon redemption",
    "difficulty": "Medium",
    "fn": "checkout",
    "description": "A merchant wants its receipt preview to agree with the checkout service. A shopper enters coupon codes one at a time. Return the amount due and the codes that actually reduced the bill. All amounts are nonnegative integer cents.",
    "source": "https://www.1point3acres.com/interview/thread/1051707",
    "note": "A 2024 intern phone screen mentioned coupons. The report gives only the topic.",
    "follow": "A coupon can now be used once per customer across all orders. How would you prevent two simultaneous checkouts from redeeming it twice?",
    "starter": "def checkout(subtotal, offers, codes):\n    \"\"\"Apply fixed discounts.\"\"\"\n    pass\n\n\nprint(checkout(\n    600,\n    [['SAVE', 500, 120], ['WELCOME', 0, 75]],\n    ['WELCOME', 'SAVE']\n))\n",
    "milestones": [
      [
        "Apply fixed discounts",
        "Each offer is [code, minimum, discount] with a unique case-sensitive code. Start at subtotal. Process codes in order. Apply a discount if the current amount is at least minimum. Never go below zero. Record only codes that reduce the total. Return [amount_due, applied_codes]. For now every entered code exists and appears once."
      ],
      [
        "Accept noisy requests",
        "Ignore unknown codes and any code already applied. Treat code strings literally. Preserve the order of successful redemptions."
      ],
      [
        "Support percentage offers",
        "A four-field offer [code, minimum, \"percent\", rate] discounts the current amount by rate percent. The rate is an integer from 1 through 100. Round each discount down to whole cents before subtracting. Keep all earlier rules."
      ]
    ],
    "test_groups": [
      [
        {
          "args": [
            600,
            [
              [
                "SAVE",
                500,
                120
              ],
              [
                "WELCOME",
                0,
                75
              ]
            ],
            [
              "WELCOME",
              "SAVE"
            ]
          ],
          "expected": [
            405,
            [
              "WELCOME",
              "SAVE"
            ]
          ]
        },
        {
          "args": [
            500,
            [],
            []
          ],
          "expected": [
            500,
            []
          ]
        },
        {
          "args": [
            500,
            [
              [
                "SAVE",
                500,
                120
              ]
            ],
            [
              "SAVE"
            ]
          ],
          "expected": [
            380,
            [
              "SAVE"
            ]
          ]
        },
        {
          "args": [
            50,
            [
              [
                "WELCOME",
                0,
                75
              ]
            ],
            [
              "WELCOME"
            ]
          ],
          "expected": [
            0,
            [
              "WELCOME"
            ]
          ]
        },
        {
          "args": [
            500,
            [
              [
                "SAVE",
                500,
                120
              ],
              [
                "WELCOME",
                0,
                75
              ]
            ],
            [
              "WELCOME",
              "SAVE"
            ]
          ],
          "expected": [
            425,
            [
              "WELCOME"
            ]
          ]
        }
      ],
      [
        {
          "args": [
            1000,
            [
              [
                "SAVE",
                500,
                120
              ],
              [
                "WELCOME",
                0,
                75
              ]
            ],
            [
              "unknown",
              "SAVE",
              "SAVE",
              "WELCOME"
            ]
          ],
          "expected": [
            805,
            [
              "SAVE",
              "WELCOME"
            ]
          ]
        },
        {
          "args": [
            600,
            [
              [
                "SAVE",
                500,
                120
              ]
            ],
            [
              "save",
              " SAVE"
            ]
          ],
          "expected": [
            600,
            []
          ]
        },
        {
          "args": [
            75,
            [
              [
                "WELCOME",
                0,
                75
              ]
            ],
            [
              "WELCOME",
              "WELCOME"
            ]
          ],
          "expected": [
            0,
            [
              "WELCOME"
            ]
          ]
        },
        {
          "args": [
            80,
            [
              [
                "ZERO",
                0,
                0
              ]
            ],
            [
              "ZERO"
            ]
          ],
          "expected": [
            80,
            []
          ]
        }
      ],
      [
        {
          "args": [
            585,
            [
              [
                "TEN",
                0,
                "percent",
                10
              ],
              [
                "WELCOME",
                0,
                75
              ]
            ],
            [
              "TEN",
              "WELCOME"
            ]
          ],
          "expected": [
            452,
            [
              "TEN",
              "WELCOME"
            ]
          ]
        },
        {
          "args": [
            1,
            [
              [
                "TEN",
                0,
                "percent",
                10
              ]
            ],
            [
              "TEN"
            ]
          ],
          "expected": [
            1,
            []
          ]
        },
        {
          "args": [
            500,
            [
              [
                "FREE",
                500,
                "percent",
                100
              ],
              [
                "WELCOME",
                0,
                75
              ]
            ],
            [
              "FREE",
              "WELCOME"
            ]
          ],
          "expected": [
            0,
            [
              "FREE"
            ]
          ]
        },
        {
          "args": [
            600,
            [
              [
                "TEN",
                0,
                "percent",
                10
              ]
            ],
            [
              "TEN",
              "TEN"
            ]
          ],
          "expected": [
            540,
            [
              "TEN"
            ]
          ]
        }
      ]
    ]
  },
  {
    "title": "Unified transaction feed",
    "difficulty": "Medium",
    "fn": "timeline",
    "description": "A customer connects several banks. Each sends a separate history ordered by time. Build a single activity feed that can be resumed without losing purchases made at the same instant.",
    "source": "https://interviewchamp.ai/interview-questions/plaid/swe-intern",
    "note": "An intern prep guide suggests merging transactions from several accounts.",
    "follow": "What changes if each bank provides a remote iterator and you can hold only one page per bank in memory?",
    "starter": "def timeline(feeds, after, limit):\n    \"\"\"Merge ordered histories.\"\"\"\n    pass\n\n\nprint(timeline(\n    [[[2, 'a'], [4, 'c']], [[1, 'd'], [2, 'b']]],\n    None,\n    None\n))\n",
    "milestones": [
      [
        "Merge ordered histories",
        "Each feed contains [minute, id] rows sorted by increasing integer minute, ties allowed. Return a single list of rows, earliest first. For ties prefer the lower feed index, then original position. IDs are unique strings. Initially after and limit are both None."
      ],
      [
        "Collapse overlapping histories",
        "An ID can occur several times, even with different minutes. Keep the first row in merged order for each ID. IDs are case-sensitive."
      ],
      [
        "Resume a page",
        "After merging and deduplicating, skip through the row whose ID equals after. None starts at the beginning. An unknown cursor returns an empty list. Return at most limit rows, where limit is a nonnegative integer or None for unlimited."
      ]
    ],
    "test_groups": [
      [
        {
          "args": [
            [
              [
                [
                  2,
                  "a"
                ],
                [
                  4,
                  "c"
                ]
              ],
              [
                [
                  1,
                  "d"
                ],
                [
                  2,
                  "b"
                ]
              ]
            ],
            null,
            null
          ],
          "expected": [
            [
              1,
              "d"
            ],
            [
              2,
              "a"
            ],
            [
              2,
              "b"
            ],
            [
              4,
              "c"
            ]
          ]
        },
        {
          "args": [
            [],
            null,
            null
          ],
          "expected": []
        },
        {
          "args": [
            [
              [],
              [
                [
                  2,
                  "b"
                ],
                [
                  2,
                  "a"
                ]
              ],
              []
            ],
            null,
            null
          ],
          "expected": [
            [
              2,
              "b"
            ],
            [
              2,
              "a"
            ]
          ]
        },
        {
          "args": [
            [
              [
                [
                  1,
                  "d"
                ]
              ],
              [],
              [
                [
                  4,
                  "c"
                ]
              ]
            ],
            null,
            null
          ],
          "expected": [
            [
              1,
              "d"
            ],
            [
              4,
              "c"
            ]
          ]
        }
      ],
      [
        {
          "args": [
            [
              [
                [
                  5,
                  "d"
                ],
                [
                  7,
                  "a"
                ]
              ],
              [
                [
                  1,
                  "d"
                ],
                [
                  2,
                  "a"
                ]
              ]
            ],
            null,
            null
          ],
          "expected": [
            [
              1,
              "d"
            ],
            [
              2,
              "a"
            ]
          ]
        },
        {
          "args": [
            [
              [
                [
                  2,
                  "a"
                ],
                [
                  2,
                  "a"
                ],
                [
                  4,
                  "c"
                ]
              ],
              [
                [
                  2,
                  "b"
                ],
                [
                  4,
                  "c"
                ]
              ]
            ],
            null,
            null
          ],
          "expected": [
            [
              2,
              "a"
            ],
            [
              2,
              "b"
            ],
            [
              4,
              "c"
            ]
          ]
        },
        {
          "args": [
            [
              [
                [
                  2,
                  "a"
                ]
              ],
              [
                [
                  2,
                  "a"
                ],
                [
                  2,
                  "A"
                ]
              ]
            ],
            null,
            null
          ],
          "expected": [
            [
              2,
              "a"
            ],
            [
              2,
              "A"
            ]
          ]
        }
      ],
      [
        {
          "args": [
            [
              [
                [
                  2,
                  "a"
                ],
                [
                  4,
                  "c"
                ]
              ],
              [
                [
                  1,
                  "d"
                ],
                [
                  2,
                  "b"
                ]
              ]
            ],
            "a",
            1
          ],
          "expected": [
            [
              2,
              "b"
            ]
          ]
        },
        {
          "args": [
            [
              [
                [
                  2,
                  "a"
                ]
              ]
            ],
            "absent",
            2
          ],
          "expected": []
        },
        {
          "args": [
            [
              [
                [
                  2,
                  "a"
                ]
              ]
            ],
            null,
            0
          ],
          "expected": []
        },
        {
          "args": [
            [
              [
                [
                  2,
                  "a"
                ],
                [
                  2,
                  "b"
                ],
                [
                  4,
                  "c"
                ]
              ],
              [
                [
                  2,
                  "a"
                ],
                [
                  2,
                  "b"
                ]
              ]
            ],
            "b",
            null
          ],
          "expected": [
            [
              4,
              "c"
            ]
          ]
        },
        {
          "args": [
            [
              [
                [
                  2,
                  "a"
                ],
                [
                  4,
                  "c"
                ]
              ],
              [
                [
                  1,
                  "d"
                ],
                [
                  2,
                  "b"
                ]
              ]
            ],
            null,
            2
          ],
          "expected": [
            [
              1,
              "d"
            ],
            [
              2,
              "a"
            ]
          ]
        }
      ]
    ]
  },
  {
    "title": "Balance snapshot API",
    "difficulty": "Medium",
    "fn": "snapshot",
    "description": "A mobile dashboard calls a balance endpoint while bank connections refresh independently. Build the response for one customer. A balance is a snapshot in signed integer cents, so two readings for an account must never be added together.",
    "source": "https://interviewchamp.ai/interview-questions/plaid/swe-intern",
    "note": "An intern prep guide discusses a balance endpoint. This exercise implements its response logic in Python.",
    "follow": "What would you cache, and how would you prevent one customer from seeing another customer\u2019s balances?",
    "starter": "def snapshot(readings, now, max_age):\n    \"\"\"Report currency totals.\"\"\"\n    pass\n\n\nprint(snapshot(\n    [['one', 'USD', 1, 50], ['two', 'USD', 2, -10], ['three', 'EUR', 3, 90]],\n    4,\n    None\n))\n",
    "milestones": [
      [
        "Report currency totals",
        "Each row is [account, currency, minute, balance]. Return a dictionary with totals mapping currency strings to summed balances and stale containing an empty list. Keep zero totals. For now each account appears once at or before now and max_age is None."
      ],
      [
        "Reconstruct a point in time",
        "Rows can arrive out of order. For each account select the latest minute at or before now. At equal minutes prefer the last input row. Ignore accounts with only future readings. Currency stays fixed per account."
      ],
      [
        "Separate stale accounts",
        "If max_age is a nonnegative integer, exclude a selected reading when now minus its minute exceeds max_age. Return those account IDs sorted alphabetically in stale. Omit currencies without fresh readings. None still disables expiry."
      ]
    ],
    "test_groups": [
      [
        {
          "args": [
            [
              [
                "one",
                "USD",
                1,
                50
              ],
              [
                "two",
                "USD",
                2,
                -10
              ],
              [
                "three",
                "EUR",
                3,
                90
              ]
            ],
            4,
            null
          ],
          "expected": {
            "totals": {
              "USD": 40,
              "EUR": 90
            },
            "stale": []
          }
        },
        {
          "args": [
            [],
            1,
            null
          ],
          "expected": {
            "totals": {},
            "stale": []
          }
        },
        {
          "args": [
            [
              [
                "one",
                "USD",
                1,
                50
              ],
              [
                "x",
                "USD",
                1,
                -50
              ]
            ],
            1,
            null
          ],
          "expected": {
            "totals": {
              "USD": 0
            },
            "stale": []
          }
        }
      ],
      [
        {
          "args": [
            [
              [
                "one",
                "USD",
                3,
                70
              ],
              [
                "one",
                "USD",
                1,
                50
              ],
              [
                "two",
                "USD",
                2,
                -10
              ]
            ],
            3,
            null
          ],
          "expected": {
            "totals": {
              "USD": 60
            },
            "stale": []
          }
        },
        {
          "args": [
            [
              [
                "one",
                "USD",
                1,
                50
              ],
              [
                "one",
                "USD",
                1,
                2
              ],
              [
                "three",
                "EUR",
                3,
                90
              ]
            ],
            1,
            null
          ],
          "expected": {
            "totals": {
              "USD": 2
            },
            "stale": []
          }
        },
        {
          "args": [
            [
              [
                "three",
                "EUR",
                3,
                90
              ]
            ],
            2,
            null
          ],
          "expected": {
            "totals": {},
            "stale": []
          }
        },
        {
          "args": [
            [
              [
                "one",
                "USD",
                1,
                50
              ],
              [
                "one",
                "USD",
                5,
                1
              ]
            ],
            3,
            null
          ],
          "expected": {
            "totals": {
              "USD": 50
            },
            "stale": []
          }
        }
      ],
      [
        {
          "args": [
            [
              [
                "one",
                "USD",
                1,
                50
              ],
              [
                "two",
                "USD",
                2,
                -10
              ],
              [
                "three",
                "EUR",
                3,
                90
              ]
            ],
            4,
            2
          ],
          "expected": {
            "totals": {
              "USD": -10,
              "EUR": 90
            },
            "stale": [
              "one"
            ]
          }
        },
        {
          "args": [
            [
              [
                "two",
                "USD",
                2,
                -10
              ],
              [
                "three",
                "EUR",
                3,
                90
              ],
              [
                "one",
                "USD",
                1,
                50
              ]
            ],
            5,
            0
          ],
          "expected": {
            "totals": {},
            "stale": [
              "one",
              "three",
              "two"
            ]
          }
        },
        {
          "args": [
            [
              [
                "one",
                "USD",
                1,
                50
              ],
              [
                "one",
                "USD",
                5,
                5
              ]
            ],
            5,
            0
          ],
          "expected": {
            "totals": {
              "USD": 5
            },
            "stale": []
          }
        },
        {
          "args": [
            [
              [
                "one",
                "USD",
                1,
                50
              ],
              [
                "one",
                "USD",
                5,
                1
              ]
            ],
            4,
            1
          ],
          "expected": {
            "totals": {},
            "stale": [
              "one"
            ]
          }
        }
      ]
    ]
  }
];
