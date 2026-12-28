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
