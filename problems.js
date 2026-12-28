const problems = [
  {
    "title": "Transaction ledger",
    "difficulty": "Easy",
    "fn": "ledger",
    "description": "Implement a practical backend utility and build the behavior in stages.",
    "task": "Return balances by account from transaction dictionaries with id, account, and integer amount. Ignore invalid records (empty id/account or non-integer amount) and repeated IDs after the first valid record. Booleans are not integers for this task.",
    "example": "Example input: [[{'id': '1', 'account': 'a', 'amount': 5}, {'id': '2', 'account': 'a', 'amount': -2}]]\nExpected: {'a': 3}",
    "milestones": [
      [
        "Balances",
        "Sum amounts by account."
      ],
      [
        "Idempotency",
        "Ignore repeated IDs."
      ],
      [
        "Validation",
        "Skip invalid records before deduplication."
      ]
    ],
    "starter": "def ledger(transactions):\n    # Your code here\n    pass\n",
    "tests": [
      [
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
      [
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
          }
        ]
      ],
      [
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
      ]
    ],
    "expected": [
      {
        "a": 3
      },
      {
        "a": 5
      },
      {
        "a": 0
      }
    ]
  },
  {
    "title": "Transfer processor",
    "difficulty": "Medium",
    "fn": "transfers",
    "description": "Implement a practical backend utility and build the behavior in stages.",
    "task": "Return a new balances dictionary after processing requests with from, to, and amount. Skip missing accounts, self transfers, non-positive or non-integer amounts, and insufficient funds. Booleans are invalid amounts.",
    "example": "Example input: [{'a': 100, 'b': 0}, [{'from': 'a', 'to': 'b', 'amount': 30}]]\nExpected: {'a': 70, 'b': 30}",
    "milestones": [
      [
        "Transfers",
        "Apply valid transfers in order."
      ],
      [
        "Insufficient funds",
        "Skip transfers without sufficient funds."
      ],
      [
        "Validation",
        "Skip invalid requests without mutating initial."
      ]
    ],
    "starter": "def transfers(initial, requests):\n    # Your code here\n    pass\n",
    "tests": [
      [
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
      [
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
      [
        {
          "a": 10
        },
        [
          {
            "from": "a",
            "to": "a",
            "amount": 3
          }
        ]
      ]
    ],
    "expected": [
      {
        "a": 70,
        "b": 30
      },
      {
        "a": 10,
        "b": 0
      },
      {
        "a": 10
      }
    ]
  },
  {
    "title": "Webhook delivery queue",
    "difficulty": "Medium",
    "fn": "due_deliveries",
    "description": "Implement a practical backend utility and build the behavior in stages.",
    "task": "Return eligible event IDs in input order. Events have id, next_attempt, attempts and delivered. Eligible means next_attempt <= now, attempts < 3 and not delivered. Deduplicate eligible IDs.",
    "example": "Example input: [[{'id': 'a', 'next_attempt': 2, 'attempts': 0, 'delivered': False}], 2]\nExpected: ['a']",
    "milestones": [
      [
        "Schedule",
        "Select due events."
      ],
      [
        "Delivery state",
        "Exclude delivered or exhausted events."
      ],
      [
        "Deduplicate",
        "Return each eligible ID once."
      ]
    ],
    "starter": "def due_deliveries(events, now):\n    # Your code here\n    pass\n",
    "tests": [
      [
        [
          {
            "id": "a",
            "next_attempt": 2,
            "attempts": 0,
            "delivered": false
          }
        ],
        2
      ],
      [
        [
          {
            "id": "a",
            "next_attempt": 2,
            "attempts": 3,
            "delivered": false
          }
        ],
        2
      ],
      [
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
            "attempts": 0,
            "delivered": false
          }
        ],
        2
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
    "title": "Account summaries",
    "difficulty": "Easy",
    "fn": "account_totals",
    "description": "Implement a practical backend utility and build the behavior in stages.",
    "task": "Given transactions with account and amount, return a dictionary of accounts to dictionaries containing count and total. Include negative and zero amounts.",
    "example": "Example input: [[]]\nExpected: {}",
    "milestones": [
      [
        "Count",
        "Count records per account."
      ],
      [
        "Sum",
        "Sum amounts per account."
      ],
      [
        "Multiple accounts",
        "Keep accounts separate."
      ]
    ],
    "starter": "def account_totals(transactions):\n    # Your code here\n    pass\n",
    "tests": [
      [
        []
      ],
      [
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
      [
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
      ]
    ],
    "expected": [
      {},
      {
        "a": {
          "count": 2,
          "total": 3
        }
      },
      {
        "a": {
          "count": 1,
          "total": 0
        },
        "b": {
          "count": 1,
          "total": 3
        }
      }
    ]
  },
  {
    "title": "Event deduplication",
    "difficulty": "Easy",
    "fn": "deduplicate",
    "description": "Implement a practical backend utility and build the behavior in stages.",
    "task": "Given event dictionaries with id and value, return the first event for each id in original order. Do not mutate the input.",
    "example": "Example input: [[{'id': 'a', 'value': 1}, {'id': 'b', 'value': 2}]]\nExpected: [{'id': 'a', 'value': 1}, {'id': 'b', 'value': 2}]",
    "milestones": [
      [
        "Preserve order",
        "Return events in arrival order."
      ],
      [
        "Deduplicate",
        "Keep the first event for each id."
      ],
      [
        "Empty input",
        "Handle an empty list."
      ]
    ],
    "starter": "def deduplicate(events):\n    # Your code here\n    pass\n",
    "tests": [
      [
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
      [
        [
          {
            "id": "a",
            "value": 1
          },
          {
            "id": "a",
            "value": 9
          }
        ]
      ],
      [
        []
      ]
    ],
    "expected": [
      [
        {
          "id": "a",
          "value": 1
        },
        {
          "id": "b",
          "value": 2
        }
      ],
      [
        {
          "id": "a",
          "value": 1
        }
      ],
      []
    ]
  },
  {
    "title": "Sliding window limiter",
    "difficulty": "Hard",
    "fn": "rate_limit",
    "description": "Implement a practical backend utility and build the behavior in stages.",
    "task": "Given nondecreasing integer timestamps, return a boolean for each request. Accept at most limit accepted requests in the interval (timestamp - window, timestamp]; rejected requests do not count. Assume limit and window are positive.",
    "example": "Example input: [[1, 2, 3], 2, 10]\nExpected: [True, True, False]",
    "milestones": [
      [
        "Window",
        "Expire requests at or before the left boundary."
      ],
      [
        "Limit",
        "Accept only when capacity remains."
      ],
      [
        "Rejected requests",
        "Do not count rejected requests."
      ]
    ],
    "starter": "def rate_limit(timestamps, limit, window):\n    # Your code here\n    pass\n",
    "tests": [
      [
        [
          1,
          2,
          3
        ],
        2,
        10
      ],
      [
        [
          1,
          2,
          11
        ],
        2,
        10
      ],
      [
        [
          1,
          1,
          1,
          2
        ],
        1,
        1
      ]
    ],
    "expected": [
      [
        true,
        true,
        false
      ],
      [
        true,
        true,
        true
      ],
      [
        true,
        false,
        false,
        true
      ]
    ]
  },
  {
    "title": "Balance reconciliation",
    "difficulty": "Medium",
    "fn": "reconcile",
    "description": "Implement a practical backend utility and build the behavior in stages.",
    "task": "Given expected and observed account-to-balance dictionaries, return a dictionary of accounts whose balances differ, mapping each to observed minus expected. Treat missing accounts as zero.",
    "example": "Example input: [{'a': 5}, {'a': 7}]\nExpected: {'a': 2}",
    "milestones": [
      [
        "Compare",
        "Calculate differences for shared accounts."
      ],
      [
        "Missing accounts",
        "Treat missing balances as zero."
      ],
      [
        "Filter",
        "Omit zero differences."
      ]
    ],
    "starter": "def reconcile(expected, observed):\n    # Your code here\n    pass\n",
    "tests": [
      [
        {
          "a": 5
        },
        {
          "a": 7
        }
      ],
      [
        {
          "a": 5
        },
        {
          "b": 3
        }
      ],
      [
        {
          "a": 0
        },
        {}
      ]
    ],
    "expected": [
      {
        "a": 2
      },
      {
        "a": -5,
        "b": 3
      },
      {}
    ]
  },
  {
    "title": "Cursor pagination",
    "difficulty": "Medium",
    "fn": "paginate",
    "description": "Implement a practical backend utility and build the behavior in stages.",
    "task": "Given items, an integer cursor, and positive size, return a dictionary with items (the slice starting at cursor) and next_cursor (the next index, or None when exhausted). Assume 0 <= cursor <= len(items).",
    "example": "Example input: [[1, 2, 3], 0, 2]\nExpected: {'items': [1, 2], 'next_cursor': 2}",
    "milestones": [
      [
        "Page",
        "Return at most size items."
      ],
      [
        "Cursor",
        "Return the next index if more remain."
      ],
      [
        "End",
        "Return None at the end."
      ]
    ],
    "starter": "def paginate(items, cursor, size):\n    # Your code here\n    pass\n",
    "tests": [
      [
        [
          1,
          2,
          3
        ],
        0,
        2
      ],
      [
        [
          1,
          2,
          3
        ],
        2,
        2
      ],
      [
        [],
        0,
        5
      ]
    ],
    "expected": [
      {
        "items": [
          1,
          2
        ],
        "next_cursor": 2
      },
      {
        "items": [
          3
        ],
        "next_cursor": null
      },
      {
        "items": [],
        "next_cursor": null
      }
    ]
  },
  {
    "title": "Exponential retry delays",
    "difficulty": "Medium",
    "fn": "retry_schedule",
    "description": "Implement a practical backend utility and build the behavior in stages.",
    "task": "Given a nonnegative integer attempts, positive base and cap, return a list of delays for attempt indices 0 through attempts-1. Delay i is min(base * 2**i, cap).",
    "example": "Example input: [3, 2, 100]\nExpected: [2, 4, 8]",
    "milestones": [
      [
        "First delay",
        "Start at base."
      ],
      [
        "Backoff",
        "Double each successive delay."
      ],
      [
        "Cap",
        "Never exceed cap; zero attempts gives an empty list."
      ]
    ],
    "starter": "def retry_schedule(attempts, base, cap):\n    # Your code here\n    pass\n",
    "tests": [
      [
        3,
        2,
        100
      ],
      [
        4,
        3,
        10
      ],
      [
        0,
        2,
        8
      ]
    ],
    "expected": [
      [
        2,
        4,
        8
      ],
      [
        3,
        6,
        10,
        10
      ],
      []
    ]
  },
  {
    "title": "Merge time intervals",
    "difficulty": "Hard",
    "fn": "merge_intervals",
    "description": "Implement a practical backend utility and build the behavior in stages.",
    "task": "Given a list of [start, end] integer intervals, return sorted merged intervals. Merge overlapping intervals and intervals that touch. Do not mutate input.",
    "example": "Example input: [[[5, 7], [1, 3], [2, 4]]]\nExpected: [[1, 4], [5, 7]]",
    "milestones": [
      [
        "Sort",
        "Process intervals in start order."
      ],
      [
        "Merge",
        "Combine overlapping or touching intervals."
      ],
      [
        "Edge cases",
        "Handle empty and nested intervals."
      ]
    ],
    "starter": "def merge_intervals(intervals):\n    # Your code here\n    pass\n",
    "tests": [
      [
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
      [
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
      [
        []
      ]
    ],
    "expected": [
      [
        [
          1,
          4
        ],
        [
          5,
          7
        ]
      ],
      [
        [
          1,
          5
        ]
      ],
      []
    ]
  }
];
