const problems = [
  {
    "title": "Transaction ledger",
    "difficulty": "Easy",
    "fn": "ledger",
    "description": "A payment platform receives transaction records and needs a running balance for each account. Amounts are signed integer cents: deposits are positive and withdrawals are negative. Build a small ledger that can be extended as requirements emerge.",
    "milestones": [
      [
        "Balances",
        "Implement ledger(transactions). Each record has id, account, and integer amount in cents. Return a dictionary of totals per account. Assume all records are valid and IDs unique."
      ],
      [
        "Idempotency",
        "Ignore later transactions with an ID already seen."
      ],
      [
        "Validation",
        "Skip records with an empty id or account, or an amount that is not an integer. Treat booleans as invalid. Validate before deduplicating."
      ]
    ],
    "starter": "def ledger(transactions):\n    # Your code here\n    pass\n",
    "test_groups": [
      [
        {
          "args": [
            []
          ],
          "expected": {}
        },
        {
          "args": [
            [
              {
                "id": "1",
                "account": "a",
                "amount": 5
              },
              {
                "id": "2",
                "account": "a",
                "amount": -2
              }
            ]
          ],
          "expected": {
            "a": 3
          }
        },
        {
          "args": [
            [
              {
                "id": "1",
                "account": "a",
                "amount": 0
              },
              {
                "id": "2",
                "account": "b",
                "amount": -9
              },
              {
                "id": "3",
                "account": "a",
                "amount": 7
              }
            ]
          ],
          "expected": {
            "a": 7,
            "b": -9
          }
        }
      ],
      [
        {
          "args": [
            [
              {
                "id": "1",
                "account": "a",
                "amount": 5
              },
              {
                "id": "1",
                "account": "b",
                "amount": 8
              },
              {
                "id": "2",
                "account": "b",
                "amount": 4
              }
            ]
          ],
          "expected": {
            "a": 5,
            "b": 4
          }
        },
        {
          "args": [
            [
              {
                "id": "x",
                "account": "a",
                "amount": -3
              },
              {
                "id": "x",
                "account": "a",
                "amount": -3
              }
            ]
          ],
          "expected": {
            "a": -3
          }
        }
      ],
      [
        {
          "args": [
            [
              {
                "id": "",
                "account": "a",
                "amount": 4
              },
              {
                "id": "2",
                "account": "a",
                "amount": 0
              }
            ]
          ],
          "expected": {
            "a": 0
          }
        },
        {
          "args": [
            [
              {
                "id": "x",
                "account": "a",
                "amount": true
              },
              {
                "id": "x",
                "account": "a",
                "amount": 5
              },
              {
                "id": "y",
                "account": "",
                "amount": 8
              },
              {
                "id": "z",
                "account": "b",
                "amount": 1.5
              }
            ]
          ],
          "expected": {
            "a": 5
          }
        }
      ]
    ],
    "immutable_args": []
  },
  {
    "title": "Transfer processor",
    "difficulty": "Medium",
    "fn": "transfers",
    "description": "A banking service maintains balances in cents and receives a sequence of transfer requests. Build a processor that applies requests in arrival order and returns a fresh snapshot of balances.",
    "milestones": [
      [
        "Transfers",
        "Implement transfers(initial, requests). initial maps accounts to balances. Each request has from, to, and a positive integer amount. Return new balances after applying requests in order; do not mutate initial. Assume both accounts exist, differ, and have enough funds."
      ],
      [
        "Insufficient funds",
        "Skip requests when the sender has insufficient funds."
      ],
      [
        "Validation",
        "Also skip requests with missing accounts, the same sender and recipient, or a non-positive, non-integer, or boolean amount."
      ]
    ],
    "starter": "def transfers(initial, requests):\n    # Your code here\n    pass\n",
    "test_groups": [
      [
        {
          "args": [
            {
              "a": 100,
              "b": 0
            },
            [
              {
                "from": "a",
                "to": "b",
                "amount": 30
              }
            ]
          ],
          "expected": {
            "a": 70,
            "b": 30
          }
        },
        {
          "args": [
            {
              "a": 10,
              "b": 5,
              "c": 0
            },
            [
              {
                "from": "a",
                "to": "b",
                "amount": 10
              },
              {
                "from": "b",
                "to": "c",
                "amount": 12
              }
            ]
          ],
          "expected": {
            "a": 0,
            "b": 3,
            "c": 12
          }
        },
        {
          "args": [
            {
              "a": 5
            },
            []
          ],
          "expected": {
            "a": 5
          }
        }
      ],
      [
        {
          "args": [
            {
              "a": 10,
              "b": 0
            },
            [
              {
                "from": "a",
                "to": "b",
                "amount": 11
              }
            ]
          ],
          "expected": {
            "a": 10,
            "b": 0
          }
        },
        {
          "args": [
            {
              "a": 10,
              "b": 0
            },
            [
              {
                "from": "a",
                "to": "b",
                "amount": 20
              },
              {
                "from": "a",
                "to": "b",
                "amount": 10
              }
            ]
          ],
          "expected": {
            "a": 0,
            "b": 10
          }
        }
      ],
      [
        {
          "args": [
            {
              "a": 10,
              "b": 0
            },
            [
              {
                "from": "a",
                "to": "a",
                "amount": 3
              },
              {
                "from": "a",
                "to": "b",
                "amount": 0
              },
              {
                "from": "a",
                "to": "b",
                "amount": -2
              },
              {
                "from": "a",
                "to": "b",
                "amount": true
              },
              {
                "from": "a",
                "to": "b",
                "amount": 1.5
              },
              {
                "from": "a",
                "to": "z",
                "amount": 3
              },
              {
                "from": "z",
                "to": "a",
                "amount": 2
              }
            ]
          ],
          "expected": {
            "a": 10,
            "b": 0
          }
        },
        {
          "args": [
            {
              "a": 5,
              "b": 0
            },
            [
              {
                "from": "a",
                "to": "b",
                "amount": 5
              },
              {
                "from": "a",
                "to": "b",
                "amount": 1
              }
            ]
          ],
          "expected": {
            "a": 0,
            "b": 5
          }
        }
      ]
    ],
    "immutable_args": [
      0
    ]
  },
  {
    "title": "Webhook delivery queue",
    "difficulty": "Medium",
    "fn": "due_deliveries",
    "description": "A service delivers webhooks to external applications. Each event has a scheduled retry time, an attempt count, and a delivery status. Decide which event IDs should be delivered at a given time.",
    "milestones": [
      [
        "Schedule",
        "Implement due_deliveries(events, now). Events contain id, next_attempt, attempts, and delivered. Return IDs whose next_attempt is at or before now, in input order. Assume all events are undelivered, under the attempt limit, and have unique IDs."
      ],
      [
        "Delivery state",
        "Exclude delivered events and events with at least 3 attempts."
      ],
      [
        "Deduplicate",
        "Return each eligible ID once. An ineligible earlier event does not suppress a later eligible one."
      ]
    ],
    "starter": "def due_deliveries(events, now):\n    # Your code here\n    pass\n",
    "test_groups": [
      [
        {
          "args": [
            [],
            5
          ],
          "expected": []
        },
        {
          "args": [
            [
              {
                "id": "a",
                "next_attempt": 2,
                "attempts": 0,
                "delivered": false
              },
              {
                "id": "b",
                "next_attempt": 4,
                "attempts": 0,
                "delivered": false
              },
              {
                "id": "c",
                "next_attempt": 5,
                "attempts": 0,
                "delivered": false
              }
            ],
            4
          ],
          "expected": [
            "a",
            "b"
          ]
        }
      ],
      [
        {
          "args": [
            [
              {
                "id": "a",
                "next_attempt": 2,
                "attempts": 3,
                "delivered": false
              },
              {
                "id": "b",
                "next_attempt": 1,
                "attempts": 2,
                "delivered": true
              },
              {
                "id": "c",
                "next_attempt": 1,
                "attempts": 2,
                "delivered": false
              }
            ],
            2
          ],
          "expected": [
            "c"
          ]
        }
      ],
      [
        {
          "args": [
            [
              {
                "id": "a",
                "next_attempt": 5,
                "attempts": 0,
                "delivered": false
              },
              {
                "id": "a",
                "next_attempt": 1,
                "attempts": 0,
                "delivered": false
              },
              {
                "id": "a",
                "next_attempt": 1,
                "attempts": 1,
                "delivered": false
              }
            ],
            2
          ],
          "expected": [
            "a"
          ]
        },
        {
          "args": [
            [
              {
                "id": "a",
                "next_attempt": 1,
                "attempts": 3,
                "delivered": false
              },
              {
                "id": "a",
                "next_attempt": 1,
                "attempts": 0,
                "delivered": false
              }
            ],
            2
          ],
          "expected": [
            "a"
          ]
        }
      ]
    ],
    "immutable_args": []
  },
  {
    "title": "Account summaries",
    "difficulty": "Easy",
    "fn": "account_totals",
    "description": "A finance dashboard needs per-account transaction summaries. Each transaction has an account and a signed amount in cents. Produce a count and total for each account.",
    "milestones": [
      [
        "Count",
        "Implement account_totals(transactions). Each transaction contains account and amount. Return a dictionary mapping each account to a dictionary with count and total. Handle empty input."
      ],
      [
        "Sum",
        "Aggregate count and total over multiple records for the same account; amounts can be negative."
      ],
      [
        "Multiple accounts",
        "Handle multiple accounts independently, including zero amounts."
      ]
    ],
    "starter": "def account_totals(transactions):\n    # Your code here\n    pass\n",
    "test_groups": [
      [
        {
          "args": [
            []
          ],
          "expected": {}
        },
        {
          "args": [
            [
              {
                "account": "a",
                "amount": 5
              }
            ]
          ],
          "expected": {
            "a": {
              "count": 1,
              "total": 5
            }
          }
        }
      ],
      [
        {
          "args": [
            [
              {
                "account": "a",
                "amount": 5
              },
              {
                "account": "a",
                "amount": -2
              }
            ]
          ],
          "expected": {
            "a": {
              "count": 2,
              "total": 3
            }
          }
        },
        {
          "args": [
            [
              {
                "account": "a",
                "amount": -7
              },
              {
                "account": "a",
                "amount": 7
              }
            ]
          ],
          "expected": {
            "a": {
              "count": 2,
              "total": 0
            }
          }
        }
      ],
      [
        {
          "args": [
            [
              {
                "account": "a",
                "amount": 0
              },
              {
                "account": "b",
                "amount": 3
              }
            ]
          ],
          "expected": {
            "a": {
              "count": 1,
              "total": 0
            },
            "b": {
              "count": 1,
              "total": 3
            }
          }
        },
        {
          "args": [
            [
              {
                "account": "b",
                "amount": -1
              },
              {
                "account": "a",
                "amount": 2
              },
              {
                "account": "b",
                "amount": 4
              }
            ]
          ],
          "expected": {
            "b": {
              "count": 2,
              "total": 3
            },
            "a": {
              "count": 1,
              "total": 2
            }
          }
        }
      ]
    ],
    "immutable_args": []
  },
  {
    "title": "Event deduplication",
    "difficulty": "Easy",
    "fn": "deduplicate",
    "description": "An event ingestion service may receive the same event more than once. Create an ordered list of events suitable for downstream processing, retaining the original event data.",
    "milestones": [
      [
        "Preserve order",
        "Implement deduplicate(events). Each event has id and value. Return events in their original order without mutating input. Assume IDs are unique."
      ],
      [
        "Deduplicate",
        "For repeated IDs keep only the first event."
      ],
      [
        "Empty input",
        "Handle empty input."
      ]
    ],
    "starter": "def deduplicate(events):\n    # Your code here\n    pass\n",
    "test_groups": [
      [
        {
          "args": [
            [
              {
                "id": "a",
                "value": 1
              },
              {
                "id": "b",
                "value": 2
              }
            ]
          ],
          "expected": [
            {
              "id": "a",
              "value": 1
            },
            {
              "id": "b",
              "value": 2
            }
          ]
        },
        {
          "args": [
            [
              {
                "id": "x",
                "value": 0
              }
            ]
          ],
          "expected": [
            {
              "id": "x",
              "value": 0
            }
          ]
        }
      ],
      [
        {
          "args": [
            [
              {
                "id": "a",
                "value": 1
              },
              {
                "id": "b",
                "value": 2
              },
              {
                "id": "a",
                "value": 9
              }
            ]
          ],
          "expected": [
            {
              "id": "a",
              "value": 1
            },
            {
              "id": "b",
              "value": 2
            }
          ]
        },
        {
          "args": [
            [
              {
                "id": "x",
                "value": 1
              },
              {
                "id": "x",
                "value": 2
              },
              {
                "id": "x",
                "value": 3
              }
            ]
          ],
          "expected": [
            {
              "id": "x",
              "value": 1
            }
          ]
        }
      ],
      [
        {
          "args": [
            []
          ],
          "expected": []
        }
      ]
    ],
    "immutable_args": [
      0
    ]
  },
  {
    "title": "Sliding window limiter",
    "difficulty": "Hard",
    "fn": "rate_limit",
    "description": "An API gateway limits how many requests it accepts within a rolling time window. Given requests in arrival order, determine which are allowed without counting rejected requests as accepted traffic.",
    "milestones": [
      [
        "Window",
        "Implement rate_limit(timestamps, limit, window). Timestamps are nondecreasing integers and limit and window are positive. Return a boolean for each request, accepting at most limit requests within (timestamp - window, timestamp]."
      ],
      [
        "Limit",
        "Expire accepted requests at or before the left boundary before processing the next timestamp."
      ],
      [
        "Rejected requests",
        "Rejected requests do not count against future windows; handle repeated timestamps."
      ]
    ],
    "starter": "def rate_limit(timestamps, limit, window):\n    # Your code here\n    pass\n",
    "test_groups": [
      [
        {
          "args": [
            [
              1,
              2,
              3
            ],
            2,
            10
          ],
          "expected": [
            true,
            true,
            false
          ]
        },
        {
          "args": [
            [
              1,
              1,
              1
            ],
            2,
            10
          ],
          "expected": [
            true,
            true,
            false
          ]
        }
      ],
      [
        {
          "args": [
            [
              1,
              2,
              11
            ],
            2,
            10
          ],
          "expected": [
            true,
            true,
            true
          ]
        },
        {
          "args": [
            [
              1,
              11,
              12
            ],
            1,
            10
          ],
          "expected": [
            true,
            true,
            false
          ]
        }
      ],
      [
        {
          "args": [
            [
              1,
              1,
              1,
              2
            ],
            1,
            1
          ],
          "expected": [
            true,
            false,
            false,
            true
          ]
        },
        {
          "args": [
            [
              1,
              2,
              3,
              11
            ],
            1,
            10
          ],
          "expected": [
            true,
            false,
            false,
            true
          ]
        },
        {
          "args": [
            [],
            2,
            10
          ],
          "expected": []
        }
      ]
    ],
    "immutable_args": []
  },
  {
    "title": "Balance reconciliation",
    "difficulty": "Medium",
    "fn": "reconcile",
    "description": "A reconciliation job compares account balances from an internal ledger with balances reported by a bank. Identify discrepancies and report their signed differences in cents.",
    "milestones": [
      [
        "Compare",
        "Implement reconcile(expected, observed). Each argument maps account names to balances. Return a dictionary of nonzero differences, calculated as observed minus expected, for accounts present in both."
      ],
      [
        "Missing accounts",
        "Include accounts appearing in only one dictionary, treating a missing balance as zero."
      ],
      [
        "Filter",
        "Omit all zero differences, including accounts present in only one input with a zero balance."
      ]
    ],
    "starter": "def reconcile(expected, observed):\n    # Your code here\n    pass\n",
    "test_groups": [
      [
        {
          "args": [
            {
              "a": 5
            },
            {
              "a": 7
            }
          ],
          "expected": {
            "a": 2
          }
        },
        {
          "args": [
            {
              "a": 5,
              "b": 3
            },
            {
              "a": 5,
              "b": 1
            }
          ],
          "expected": {
            "b": -2
          }
        }
      ],
      [
        {
          "args": [
            {
              "a": 5
            },
            {
              "b": 3
            }
          ],
          "expected": {
            "b": 3,
            "a": -5
          }
        },
        {
          "args": [
            {},
            {
              "a": -2
            }
          ],
          "expected": {
            "a": -2
          }
        }
      ],
      [
        {
          "args": [
            {
              "a": 0
            },
            {}
          ],
          "expected": {}
        },
        {
          "args": [
            {
              "a": 3
            },
            {
              "a": 3
            }
          ],
          "expected": {}
        },
        {
          "args": [
            {},
            {}
          ],
          "expected": {}
        }
      ]
    ],
    "immutable_args": []
  },
  {
    "title": "Cursor pagination",
    "difficulty": "Medium",
    "fn": "paginate",
    "description": "An API returns a large list in pages. Implement cursor-based pagination so a client can request a page and determine where to continue.",
    "milestones": [
      [
        "Page",
        "Implement paginate(items, cursor, size). cursor is a starting index and size is positive. Return a dictionary with items containing the slice and next_cursor containing the next index if more items remain, otherwise None. Assume cursor is in range."
      ],
      [
        "Cursor",
        "Return a shorter final page and None as next_cursor when the end is reached."
      ],
      [
        "End",
        "Handle empty input."
      ]
    ],
    "starter": "def paginate(items, cursor, size):\n    # Your code here\n    pass\n",
    "test_groups": [
      [
        {
          "args": [
            [
              1,
              2,
              3
            ],
            0,
            2
          ],
          "expected": {
            "items": [
              1,
              2
            ],
            "next_cursor": 2
          }
        },
        {
          "args": [
            [
              1,
              2,
              3,
              4
            ],
            1,
            2
          ],
          "expected": {
            "items": [
              2,
              3
            ],
            "next_cursor": 3
          }
        }
      ],
      [
        {
          "args": [
            [
              1,
              2,
              3
            ],
            2,
            2
          ],
          "expected": {
            "items": [
              3
            ],
            "next_cursor": null
          }
        },
        {
          "args": [
            [
              1,
              2
            ],
            0,
            2
          ],
          "expected": {
            "items": [
              1,
              2
            ],
            "next_cursor": null
          }
        }
      ],
      [
        {
          "args": [
            [],
            0,
            5
          ],
          "expected": {
            "items": [],
            "next_cursor": null
          }
        },
        {
          "args": [
            [
              1,
              2
            ],
            2,
            1
          ],
          "expected": {
            "items": [],
            "next_cursor": null
          }
        }
      ]
    ],
    "immutable_args": []
  },
  {
    "title": "Exponential retry delays",
    "difficulty": "Medium",
    "fn": "retry_schedule",
    "description": "A delivery service retries failed requests with exponential backoff. Calculate the sequence of retry delays so the service can schedule future attempts.",
    "milestones": [
      [
        "First delay",
        "Implement retry_schedule(attempts, base, cap). attempts is nonnegative; base and cap are positive. Return delays for attempts indexed from zero. Each delay doubles from base, up to cap."
      ],
      [
        "Backoff",
        "Apply the cap to every delay that exceeds it."
      ],
      [
        "Cap",
        "Return an empty list for zero attempts."
      ]
    ],
    "starter": "def retry_schedule(attempts, base, cap):\n    # Your code here\n    pass\n",
    "test_groups": [
      [
        {
          "args": [
            3,
            2,
            100
          ],
          "expected": [
            2,
            4,
            8
          ]
        },
        {
          "args": [
            1,
            5,
            100
          ],
          "expected": [
            5
          ]
        }
      ],
      [
        {
          "args": [
            4,
            3,
            10
          ],
          "expected": [
            3,
            6,
            10,
            10
          ]
        },
        {
          "args": [
            2,
            8,
            3
          ],
          "expected": [
            3,
            3
          ]
        }
      ],
      [
        {
          "args": [
            0,
            2,
            8
          ],
          "expected": []
        },
        {
          "args": [
            5,
            1,
            1
          ],
          "expected": [
            1,
            1,
            1,
            1,
            1
          ]
        }
      ]
    ],
    "immutable_args": []
  },
  {
    "title": "Merge time intervals",
    "difficulty": "Hard",
    "fn": "merge_intervals",
    "description": "A scheduling service receives time intervals in arbitrary order. Combine intervals that overlap so downstream systems can process a compact schedule.",
    "milestones": [
      [
        "Sort",
        "Implement merge_intervals(intervals). Each interval is [start, end]. Return intervals sorted by start, merging overlaps. Do not mutate input."
      ],
      [
        "Merge",
        "Also merge intervals that touch, and handle intervals contained within others."
      ],
      [
        "Edge cases",
        "Return an empty list for empty input."
      ]
    ],
    "starter": "def merge_intervals(intervals):\n    # Your code here\n    pass\n",
    "test_groups": [
      [
        {
          "args": [
            [
              [
                5,
                7
              ],
              [
                1,
                3
              ],
              [
                2,
                4
              ]
            ]
          ],
          "expected": [
            [
              1,
              4
            ],
            [
              5,
              7
            ]
          ]
        }
      ],
      [
        {
          "args": [
            [
              [
                1,
                2
              ],
              [
                2,
                5
              ],
              [
                3,
                4
              ]
            ]
          ],
          "expected": [
            [
              1,
              5
            ]
          ]
        },
        {
          "args": [
            [
              [
                1,
                10
              ],
              [
                3,
                4
              ],
              [
                20,
                21
              ]
            ]
          ],
          "expected": [
            [
              1,
              10
            ],
            [
              20,
              21
            ]
          ]
        }
      ],
      [
        {
          "args": [
            []
          ],
          "expected": []
        },
        {
          "args": [
            [
              [
                4,
                4
              ]
            ]
          ],
          "expected": [
            [
              4,
              4
            ]
          ]
        }
      ]
    ],
    "immutable_args": [
      0
    ]
  }
];
