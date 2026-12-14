export default {
  "alignment": {
    "objectives": [
      {
        "id": "LO1"
      },
      {
        "id": "LO2"
      }
    ],
    "lessons": [
      {
        "id": "L1",
        "objectives": [
          "LO1",
          "LO2"
        ]
      }
    ],
    "assessments": [
      {
        "id": "Q1",
        "objectives": [
          "LO1"
        ]
      }
    ]
  },
  "localization": {
    "source": [
      {
        "id": "s1",
        "text": "Welcome, {name}."
      }
    ],
    "target": [
      {
        "id": "s1",
        "text": "Bienvenue."
      }
    ]
  },
  "branching": {
    "start": "intro",
    "nodes": [
      {
        "id": "intro",
        "terminal": false,
        "next": [
          "practice",
          "review"
        ]
      },
      {
        "id": "practice",
        "terminal": false,
        "next": [
          "finish"
        ]
      },
      {
        "id": "review",
        "terminal": false,
        "next": [
          "review"
        ]
      },
      {
        "id": "finish",
        "terminal": true,
        "next": []
      }
    ]
  },
  "offline": {
    "mbps": 1,
    "assets": [
      {
        "id": "lesson",
        "bytes": 200000,
        "remote": false
      },
      {
        "id": "video",
        "bytes": 12000000,
        "remote": false
      },
      {
        "id": "font",
        "bytes": 40000,
        "remote": true
      }
    ]
  },
  "context-budget": {
    "maxBytes": 180,
    "blocks": [
      {
        "id": "objective",
        "text": "Recognize a suspicious message and choose the reporting action.",
        "required": true,
        "priority": 100
      },
      {
        "id": "policy",
        "text": "Use the approved reporting channel. Verify local policy.",
        "required": true,
        "priority": 100
      },
      {
        "id": "duplicate",
        "text": "Use the approved reporting channel. Verify local policy.",
        "required": false,
        "priority": 80
      },
      {
        "id": "example",
        "text": "A fictional message provides a practice scenario for learners to review.",
        "required": false,
        "priority": 20
      }
    ]
  },
  "usage-cost": {
    "input": 10000,
    "cached": 4000,
    "output": 1000,
    "inputRate": 3,
    "cachedRate": 0.3,
    "outputRate": 15
  },
  "release": {
    "humanApproved": false,
    "checks": [
      {
        "id": "accessibility",
        "status": "pending",
        "evidence": ""
      },
      {
        "id": "alignment",
        "status": "pass",
        "evidence": "Fictional review 01"
      }
    ]
  }
};
