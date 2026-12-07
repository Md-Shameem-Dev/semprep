// Hand-built from the past papers (see tools/hand-built/). Shipped as a built-in guide.
window.SEMPREP = window.SEMPREP || { guides: {} };
window.SEMPREP.guides["gen-21cse359t"] = {
  "code": "21CSE359T",
  "name": "Information Storage and Management",
  "short": "ISM",
  "tagline": "Year 3 · Semester 5 · SRMIST — B.Tech (2021 Regulation)",
  "summary": "Built from four papers: May 2025, Jul 2025, Nov 2025 and May 2026. Three topics were in all four (Fibre Channel SAN, storage security domains and access control, and cloud mechanisms), and the 15-mark Q26 was a hospital storage scenario in three of them. The unit-wise section gives the points to write for each answer.",
  "papers": [
    "PYQ May 2025",
    "PYQ Jul 2025",
    "PYQ Nov 2025",
    "PYQ May 2026"
  ],
  "totalMarks": 75,
  "basis": "papers",
  "generated": {
    "at": "2026-12-07T18:39:48.093Z",
    "model": "claude-sonnet-5-5 (papers read by hand)",
    "basis": "papers",
    "method": "counted",
    "unread": [],
    "excluded": [],
    "format": "Part B: 5 × 8 marks, each question with an OR choice"
  },
  "repeats": [
    {
      "id": "T1",
      "name": "Fibre Channel SAN: architecture, connectivity, topologies",
      "unit": 2,
      "papers": [
        "PYQ May 2025",
        "PYQ Jul 2025",
        "PYQ Nov 2025",
        "PYQ May 2026"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ May 2025",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "FC connectivity in SAN architecture for a hospital server storage"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "Relate the components of FC in iSCSI working"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Overview of Fibre Channel and its working in SAN"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "FC arbitrated loop vs FC switched fabric: pros and cons"
        },
        {
          "paper": "PYQ May 2026",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Components of FC in an iSCSI working environment"
        }
      ]
    },
    {
      "id": "T2",
      "name": "Storage security domains and access control",
      "unit": 4,
      "papers": [
        "PYQ May 2025",
        "PYQ Jul 2025",
        "PYQ Nov 2025",
        "PYQ May 2026"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ May 2025",
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "Storage security domains; their working in a safe-home application"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "Data access control and management in a storage security domain"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "Application access domain and the controls to safeguard it, with illustration"
        },
        {
          "paper": "PYQ May 2026",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "Monitoring parameters in secured storage environments; access control using an SSH client"
        }
      ]
    },
    {
      "id": "T3",
      "name": "Cloud mechanisms: logical network perimeter, usage monitor, monitoring",
      "unit": 5,
      "papers": [
        "PYQ May 2025",
        "PYQ Jul 2025",
        "PYQ Nov 2025",
        "PYQ May 2026"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ May 2025",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "Cloud monitoring compared with a physical server of a university data management system"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Cloud usage monitor and its characteristics in cloud storage"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "Logical network perimeter between cloud provider and consumer, with illustration"
        },
        {
          "paper": "PYQ May 2026",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Deploy cloud applications for safe-home automation in a logical network perimeter"
        }
      ]
    },
    {
      "id": "T4",
      "name": "Data, information and storage mechanisms for types of data",
      "unit": 1,
      "papers": [
        "PYQ May 2025",
        "PYQ Jul 2025",
        "PYQ May 2026"
      ],
      "marks": [
        8,
        15
      ],
      "questions": [
        {
          "paper": "PYQ May 2025",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Categories of data and information; key requirements of storage systems"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Data storage mechanism with respect to varieties of data"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Information and its evolution in a Google data centre heterogeneous environment"
        },
        {
          "paper": "PYQ May 2026",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Define data; categories of data with examples"
        },
        {
          "paper": "PYQ May 2026",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Data storage mechanism with respect to varieties of data"
        }
      ]
    },
    {
      "id": "T5",
      "name": "Storage management challenges and SLAs (hospital scenarios)",
      "unit": 1,
      "papers": [
        "PYQ May 2025",
        "PYQ Nov 2025",
        "PYQ May 2026"
      ],
      "marks": [
        15
      ],
      "questions": [
        {
          "paper": "PYQ May 2025",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Challenges a data centre faces in storage management for hospital data to meet service-level demands"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Hospital X-ray application (Oracle, UNIX, CLARiiON): core elements, SLA challenges, changing value of patient data"
        },
        {
          "paper": "PYQ May 2026",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Hospital management system with patient records and imaging: SLA challenges; suggest a storage architecture"
        }
      ]
    },
    {
      "id": "T6",
      "name": "Backup and recovery: architecture, operations, topologies",
      "unit": 3,
      "papers": [
        "PYQ May 2025",
        "PYQ Jul 2025",
        "PYQ May 2026"
      ],
      "marks": [
        8,
        15
      ],
      "questions": [
        {
          "paper": "PYQ May 2025",
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "Architecture of backup and recovery and the backup topologies"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "27",
          "part": "C",
          "marks": 15,
          "text": "Backup processes in AWS for a virtual environment with sensitive information"
        },
        {
          "paper": "PYQ May 2026",
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "Steps in backup and restore operations with diagram"
        }
      ]
    },
    {
      "id": "T7",
      "name": "Business continuity, BIA and failure analysis",
      "unit": 3,
      "papers": [
        "PYQ Jul 2025",
        "PYQ Nov 2025",
        "PYQ May 2026"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Jul 2025",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "Advantages of business continuity from the view of backup planning"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "Business impact analysis tasks and why each is needed"
        },
        {
          "paper": "PYQ May 2026",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "Compare failure analysis and business impact analysis"
        }
      ]
    },
    {
      "id": "T8",
      "name": "Storage architecture evolution and data center core elements",
      "unit": 1,
      "papers": [
        "PYQ Jul 2025",
        "PYQ Nov 2025"
      ],
      "marks": [
        8,
        15
      ],
      "questions": [
        {
          "paper": "PYQ Jul 2025",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Evolution of storage architecture; key data center elements"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Information and its evolution in a Google data centre heterogeneous environment"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Hospital X-ray application (Oracle, UNIX, CLARiiON): core elements, SLA challenges, changing value of patient data"
        }
      ]
    },
    {
      "id": "T9",
      "name": "IP SAN: iSCSI, FCIP and FCoE",
      "unit": 2,
      "papers": [
        "PYQ Jul 2025",
        "PYQ May 2026"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Jul 2025",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "Relate the components of FC in iSCSI working"
        },
        {
          "paper": "PYQ May 2026",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "Overview of IP in SAN implementation"
        },
        {
          "paper": "PYQ May 2026",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Components of FC in an iSCSI working environment"
        }
      ]
    },
    {
      "id": "T10",
      "name": "Information security framework and monitoring",
      "unit": 4,
      "papers": [
        "PYQ May 2025",
        "PYQ May 2026"
      ],
      "marks": [
        8,
        15
      ],
      "questions": [
        {
          "paper": "PYQ May 2025",
          "number": "27",
          "part": "C",
          "marks": 15,
          "text": "Information security framework for monitoring parameters in Google Cloud networks"
        },
        {
          "paper": "PYQ May 2026",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "Monitoring parameters in secured storage environments; access control using an SSH client"
        },
        {
          "paper": "PYQ May 2026",
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "Information security framework in Google Cloud networks"
        }
      ]
    },
    {
      "id": "T11",
      "name": "Physical and logical components: disks, volumes, LUNs, file systems, VMs",
      "unit": 1,
      "papers": [
        "PYQ May 2025",
        "PYQ Nov 2025"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ May 2025",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Process of sharing files between host and virtual machine"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Physical devices (HDD/SSD) and logical components (volumes, LUNs, file systems); effect of mismatches"
        }
      ]
    },
    {
      "id": "T12",
      "name": "NAS and unified storage",
      "unit": 2,
      "papers": [
        "PYQ Nov 2025",
        "PYQ May 2026"
      ],
      "marks": [
        8,
        15
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2025",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "General purpose server vs NAS device; benefits of NAS"
        },
        {
          "paper": "PYQ May 2026",
          "number": "27",
          "part": "C",
          "marks": 15,
          "text": "College office with a USRobotics Mini NAS: storage needs; improvements using unified storage"
        }
      ]
    },
    {
      "id": "T13",
      "name": "Backup granularity: full, incremental, cumulative",
      "unit": 3,
      "papers": [
        "PYQ May 2025",
        "PYQ Nov 2025"
      ],
      "marks": [
        8,
        15
      ],
      "questions": [
        {
          "paper": "PYQ May 2025",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "Backup granularity and frequency of backup for an e-commerce site"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "27",
          "part": "C",
          "marks": 15,
          "text": "Backup granularity levels; incremental vs cumulative restore (full Monday, changes Tue–Thu, restore Friday)"
        }
      ]
    },
    {
      "id": "T14",
      "name": "Information availability and downtime",
      "unit": 3,
      "papers": [
        "PYQ Jul 2025",
        "PYQ Nov 2025"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Jul 2025",
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "Impact of downtime; how information availability is measured"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "Calculate information availability of component 1 from the weekly failures; meaning of 'four 9s'"
        }
      ]
    },
    {
      "id": "T15",
      "name": "Risk triad",
      "unit": 4,
      "papers": [
        "PYQ Jul 2025",
        "PYQ Nov 2025"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Jul 2025",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "Risk triad and its elements from a storage security view"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "What is the risk triad; discuss its three elements"
        }
      ]
    },
    {
      "id": "T16",
      "name": "Cloud service models and characteristics",
      "unit": 5,
      "papers": [
        "PYQ May 2025",
        "PYQ Jul 2025"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ May 2025",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Compare cloud service models; benefits of cloud computing in Google Cloud"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "Compare cloud computing characteristics across open-source cloud tools"
        }
      ]
    },
    {
      "id": "T17",
      "name": "Cloud deployment models",
      "unit": 5,
      "papers": [
        "PYQ Nov 2025",
        "PYQ May 2026"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2025",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "E-commerce migration with sensitive data and peak scaling: which deployment model and why"
        },
        {
          "paper": "PYQ May 2026",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "Cloud deployment models and their remote storage functionality"
        }
      ]
    },
    {
      "id": "T18",
      "name": "Cloud applications and open-source cloud tools",
      "unit": 5,
      "papers": [
        "PYQ Jul 2025",
        "PYQ May 2026"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Jul 2025",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "Compare cloud computing characteristics across open-source cloud tools"
        },
        {
          "paper": "PYQ May 2026",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Deploy cloud applications for safe-home automation in a logical network perimeter"
        }
      ]
    },
    {
      "id": "T19",
      "name": "Intelligent storage system and cache read/write",
      "unit": 1,
      "papers": [
        "PYQ Nov 2025"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2025",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Importance of cache in an intelligent storage system; READ and WRITE operations with cache"
        }
      ]
    },
    {
      "id": "T20",
      "name": "Object-based storage and CAS",
      "unit": 2,
      "papers": [
        "PYQ May 2025"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ May 2025",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Object-based storage architecture for college storage management"
        }
      ]
    },
    {
      "id": "T21",
      "name": "Storage infrastructure management activities",
      "unit": 4,
      "papers": [
        "PYQ May 2025"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ May 2025",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "Storage infrastructure management activities for a college office"
        }
      ]
    }
  ],
  "meta": {
    "course": "SRMIST — B.Tech (2021 Regulation)",
    "courseId": "srmist-2021",
    "institution": "SRM Institute of Science and Technology",
    "year": 3,
    "sem": 5,
    "units": [
      "Introduction to Information Storage",
      "SAN, IP SAN, NAS and CAS",
      "Electronic Information, Business Continuity and Backup",
      "Storage Security and Management",
      "Cloud Storage"
    ],
    "source": "",
    "key": "21CSE359T",
    "custom": false
  },
  "format": [
    {
      "part": "Part A",
      "marks": "20 × 1 = 20",
      "text": "20 MCQs on the OMR sheet in the first 40 minutes. They repeat: 6 of the 20 in May 2026 were word-for-word from May 2025 or Jul 2025 (SAN vs NAS statements, block I/O, LVM, best DR site, SAN as data-center storage, pooled resources shown as virtual). Do the quiz first."
    },
    {
      "part": "Part B",
      "marks": "5 × 8 = 40",
      "text": "Q21–Q25, each with an either/or choice, one question per unit: Q21 data and storage basics, Q22 FC / iSCSI / NAS, Q23 backup, business continuity and availability, Q24 security, Q25 cloud."
    },
    {
      "part": "Part C",
      "marks": "1 × 15 = 15",
      "text": "Answer one of Q26 / Q27. Q26 was a hospital storage scenario in May 2025, Nov 2025 and May 2026. Q27 has been a security framework, AWS backup, backup granularity and a NAS / unified storage case."
    }
  ],
  "callouts": [
    {
      "tone": "hot",
      "title": "Q26: learn the hospital answer",
      "text": "Core data center elements applied to a hospital, the storage management challenges in meeting the SLA, how the value of patient data changes over time, and a suggested architecture (SAN plus archive tier, backup and a DR site). One prepared answer covers three of the last four Q26s."
    },
    {
      "tone": "star",
      "title": "Three topics in every paper",
      "text": "Fibre Channel SAN (Q22), storage security domains and access control (Q24) and a cloud mechanism such as logical network perimeter or cloud usage monitor (Q25). Prepare these and you have a safe choice in three Part B questions."
    }
  ],
  "top": [
    {
      "q": "Fibre Channel SAN — components, connectivity (point-to-point, FC-AL, switched fabric), FC layers, working",
      "seen": "Appeared in: PYQ May 2025, PYQ Jul 2025, PYQ Nov 2025, PYQ May 2026",
      "freq": 4,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ May 2025",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "FC connectivity in SAN architecture for a hospital server storage"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "Relate the components of FC in iSCSI working"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Overview of Fibre Channel and its working in SAN"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "FC arbitrated loop vs FC switched fabric: pros and cons"
        },
        {
          "paper": "PYQ May 2026",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Components of FC in an iSCSI working environment"
        }
      ],
      "importance": 5,
      "marks": "8",
      "unit": 2
    },
    {
      "q": "Storage security domains (application, management, backup/replication/archive) and access controls",
      "seen": "Appeared in: PYQ May 2025, PYQ Jul 2025, PYQ Nov 2025, PYQ May 2026",
      "freq": 4,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ May 2025",
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "Storage security domains; their working in a safe-home application"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "Data access control and management in a storage security domain"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "Application access domain and the controls to safeguard it, with illustration"
        },
        {
          "paper": "PYQ May 2026",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "Monitoring parameters in secured storage environments; access control using an SSH client"
        }
      ],
      "importance": 5,
      "marks": "8",
      "unit": 4
    },
    {
      "q": "Cloud mechanisms — logical network perimeter, cloud usage monitor, cloud monitoring",
      "seen": "Appeared in: PYQ May 2025, PYQ Jul 2025, PYQ Nov 2025, PYQ May 2026",
      "freq": 4,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ May 2025",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "Cloud monitoring compared with a physical server of a university data management system"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Cloud usage monitor and its characteristics in cloud storage"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "Logical network perimeter between cloud provider and consumer, with illustration"
        },
        {
          "paper": "PYQ May 2026",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Deploy cloud applications for safe-home automation in a logical network perimeter"
        }
      ],
      "importance": 5,
      "marks": "8",
      "unit": 5
    },
    {
      "q": "Hospital storage scenario — challenges in meeting service levels; suggest an architecture",
      "seen": "Appeared in: PYQ May 2025, PYQ Nov 2025, PYQ May 2026",
      "freq": 3,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ May 2025",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Challenges a data centre faces in storage management for hospital data to meet service-level demands"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Hospital X-ray application (Oracle, UNIX, CLARiiON): core elements, SLA challenges, changing value of patient data"
        },
        {
          "paper": "PYQ May 2026",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Hospital management system with patient records and imaging: SLA challenges; suggest a storage architecture"
        }
      ],
      "importance": 5,
      "marks": "15",
      "unit": 1
    },
    {
      "q": "Categories of data and the storage mechanism for each; data vs information",
      "seen": "Appeared in: PYQ May 2025, PYQ Jul 2025, PYQ May 2026",
      "freq": 3,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ May 2025",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Categories of data and information; key requirements of storage systems"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Data storage mechanism with respect to varieties of data"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Information and its evolution in a Google data centre heterogeneous environment"
        },
        {
          "paper": "PYQ May 2026",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Define data; categories of data with examples"
        },
        {
          "paper": "PYQ May 2026",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Data storage mechanism with respect to varieties of data"
        }
      ],
      "importance": 5,
      "marks": "8",
      "unit": 1
    },
    {
      "q": "Backup architecture, backup and restore operation steps, backup topologies (incl. virtual and AWS backup)",
      "seen": "Appeared in: PYQ May 2025, PYQ Jul 2025, PYQ May 2026",
      "freq": 3,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ May 2025",
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "Architecture of backup and recovery and the backup topologies"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "27",
          "part": "C",
          "marks": 15,
          "text": "Backup processes in AWS for a virtual environment with sensitive information"
        },
        {
          "paper": "PYQ May 2026",
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "Steps in backup and restore operations with diagram"
        }
      ],
      "importance": 5,
      "marks": "8–15",
      "unit": 3
    },
    {
      "q": "Business continuity — BC planning life cycle, business impact analysis vs failure analysis",
      "seen": "Appeared in: PYQ Jul 2025, PYQ Nov 2025, PYQ May 2026",
      "freq": 3,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "Advantages of business continuity from the view of backup planning"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "Business impact analysis tasks and why each is needed"
        },
        {
          "paper": "PYQ May 2026",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "Compare failure analysis and business impact analysis"
        }
      ],
      "importance": 5,
      "marks": "8",
      "unit": 3
    },
    {
      "q": "Evolution of storage architecture and the five core elements of a data center",
      "seen": "Appeared in: PYQ Jul 2025, PYQ Nov 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Evolution of storage architecture; key data center elements"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Information and its evolution in a Google data centre heterogeneous environment"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Hospital X-ray application (Oracle, UNIX, CLARiiON): core elements, SLA challenges, changing value of patient data"
        }
      ],
      "importance": 4,
      "marks": "8–15",
      "unit": 1
    },
    {
      "q": "IP SAN — iSCSI components and connectivity, FCIP, FCoE; FC components in iSCSI",
      "seen": "Appeared in: PYQ Jul 2025, PYQ May 2026",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "Relate the components of FC in iSCSI working"
        },
        {
          "paper": "PYQ May 2026",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "Overview of IP in SAN implementation"
        },
        {
          "paper": "PYQ May 2026",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Components of FC in an iSCSI working environment"
        }
      ],
      "importance": 4,
      "marks": "8",
      "unit": 2
    },
    {
      "q": "Backup granularity — full, incremental, cumulative; restore example and e-commerce frequency",
      "seen": "Appeared in: PYQ May 2025, PYQ Nov 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ May 2025",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "Backup granularity and frequency of backup for an e-commerce site"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "27",
          "part": "C",
          "marks": 15,
          "text": "Backup granularity levels; incremental vs cumulative restore (full Monday, changes Tue–Thu, restore Friday)"
        }
      ],
      "importance": 4,
      "marks": "8–15",
      "unit": 3
    },
    {
      "q": "Information availability — downtime impact, MTBF, MTTR, availability calculation and the nines",
      "seen": "Appeared in: PYQ Jul 2025, PYQ Nov 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "Impact of downtime; how information availability is measured"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "Calculate information availability of component 1 from the weekly failures; meaning of 'four 9s'"
        }
      ],
      "importance": 4,
      "marks": "8",
      "unit": 3
    },
    {
      "q": "Risk triad — assets, threats, vulnerabilities and the controls",
      "seen": "Appeared in: PYQ Jul 2025, PYQ Nov 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "Risk triad and its elements from a storage security view"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "What is the risk triad; discuss its three elements"
        }
      ],
      "importance": 4,
      "marks": "8",
      "unit": 4
    },
    {
      "q": "Information security framework (CIA + accountability) and monitoring parameters in cloud / storage",
      "seen": "Appeared in: PYQ May 2025, PYQ May 2026",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ May 2025",
          "number": "27",
          "part": "C",
          "marks": 15,
          "text": "Information security framework for monitoring parameters in Google Cloud networks"
        },
        {
          "paper": "PYQ May 2026",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "Monitoring parameters in secured storage environments; access control using an SSH client"
        },
        {
          "paper": "PYQ May 2026",
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "Information security framework in Google Cloud networks"
        }
      ],
      "importance": 4,
      "marks": "8–15",
      "unit": 4
    },
    {
      "q": "NAS vs general purpose server, NAS benefits, I/O operation and unified storage",
      "seen": "Appeared in: PYQ Nov 2025, PYQ May 2026",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2025",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "General purpose server vs NAS device; benefits of NAS"
        },
        {
          "paper": "PYQ May 2026",
          "number": "27",
          "part": "C",
          "marks": 15,
          "text": "College office with a USRobotics Mini NAS: storage needs; improvements using unified storage"
        }
      ],
      "importance": 4,
      "marks": "8–15",
      "unit": 2
    },
    {
      "q": "Cloud deployment models — public, private, hybrid, community; choose one for a scenario",
      "seen": "Appeared in: PYQ Nov 2025, PYQ May 2026",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2025",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "E-commerce migration with sensitive data and peak scaling: which deployment model and why"
        },
        {
          "paper": "PYQ May 2026",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "Cloud deployment models and their remote storage functionality"
        }
      ],
      "importance": 4,
      "marks": "8",
      "unit": 5
    },
    {
      "q": "Cloud service models (IaaS, PaaS, SaaS), characteristics and benefits",
      "seen": "Appeared in: PYQ May 2025, PYQ Jul 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ May 2025",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Compare cloud service models; benefits of cloud computing in Google Cloud"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "Compare cloud computing characteristics across open-source cloud tools"
        }
      ],
      "importance": 3,
      "marks": "8",
      "unit": 5
    },
    {
      "q": "Physical and logical storage — HDD/SSD, volumes, LUNs, file systems; host–VM file sharing",
      "seen": "Appeared in: PYQ May 2025, PYQ Nov 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ May 2025",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Process of sharing files between host and virtual machine"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Physical devices (HDD/SSD) and logical components (volumes, LUNs, file systems); effect of mismatches"
        }
      ],
      "importance": 3,
      "marks": "8",
      "unit": 1
    },
    {
      "q": "Cloud applications and open-source tools (OpenStack, Eucalyptus, OpenNebula)",
      "seen": "Appeared in: PYQ Jul 2025, PYQ May 2026",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "Compare cloud computing characteristics across open-source cloud tools"
        },
        {
          "paper": "PYQ May 2026",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Deploy cloud applications for safe-home automation in a logical network perimeter"
        }
      ],
      "importance": 3,
      "marks": "8",
      "unit": 5
    },
    {
      "q": "Intelligent storage system — cache, read hit / miss, write-back and write-through",
      "seen": "Appeared in: PYQ Nov 2025",
      "freq": 1,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2025",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Importance of cache in an intelligent storage system; READ and WRITE operations with cache"
        }
      ],
      "importance": 3,
      "marks": "8",
      "unit": 1
    },
    {
      "q": "Object-based storage and content addressed storage (CAS)",
      "seen": "Appeared in: PYQ May 2025",
      "freq": 1,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ May 2025",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Object-based storage architecture for college storage management"
        }
      ],
      "importance": 3,
      "marks": "8",
      "unit": 2
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Introduction to Information Storage",
      "weight": "Very High",
      "topics": [
        {
          "t": "Data types (your notes give two): STRUCTURED (rows and columns in a rigid format, stored in a DBMS: bank records) and UNSTRUCTURED (cannot be stored in rows and columns, hard to query: e-mail, images, video, documents; most enterprise data). You may add semi-structured (XML, JSON, logs) as an extra. Storage: databases on block storage (SAN/DAS); files on NAS; large unstructured and fixed content on object storage / CAS. Information = knowledge derived by processing data",
          "tag": "3/4"
        },
        {
          "t": "Evolution: DAS (server-centric) → RAID → NAS → SAN (FC) → IP SAN → object and cloud storage; the shift is from storage tied to one server to shared, networked, information-centric storage",
          "tag": "2/4"
        },
        {
          "t": "Five core elements of a data center: APPLICATION (logic for computing), DBMS, SERVER and OS, NETWORK, STORAGE ARRAY. Key requirements: availability, security, scalability, performance, data integrity, capacity, manageability",
          "tag": "2/4"
        },
        {
          "t": "Storage management challenges: exploding data, 24×7 availability, performance within the SLA, security and compliance (HIPAA for health), backup window, cost, complexity. Information value changes over time → information lifecycle management (move old data to cheaper tiers or archive)",
          "tag": "3/4"
        },
        {
          "t": "Physical vs logical: HDD/SSD → RAID set → LUN → volume group → logical volume → file system. LVM virtualizes disks (physical volumes, volume group, logical volume). Poor alignment or wrong RAID level for the workload wastes capacity and slows I/O",
          "tag": "2/4"
        },
        {
          "t": "Host–VM file sharing: shared folders through VM tools / guest additions, network shares (SMB/CIFS, NFS), drag-and-drop or clipboard, attaching a virtual disk, USB pass-through; VM disks live as files on a datastore",
          "tag": "May 2025"
        },
        {
          "t": "Intelligent storage system: front end, CACHE, back end, physical disks. Read hit (served from cache) / read miss (from disk), prefetch. Write-back (acknowledge once in cache: fast, needs mirroring or vaulting) vs write-through (written to disk first: safe, slower). Flushing: idle, high-watermark, forced; LRU replacement",
          "tag": "1/4"
        }
      ]
    },
    {
      "n": 2,
      "title": "SAN, IP SAN, NAS and CAS",
      "weight": "Very High",
      "topics": [
        {
          "t": "FC SAN components: host bus adapters, node ports, cables and connectors (multimode: short distance, modal dispersion; single-mode: long), interconnects (hubs, switches, directors), storage arrays, management software",
          "tag": "4/4"
        },
        {
          "t": "FC connectivity: point-to-point; arbitrated loop FC-AL (hubs, shared bandwidth, up to 126 ports, cheap, one failure or new node disturbs the loop); switched fabric (dedicated bandwidth, scalable to millions of addresses, higher cost). Ports: N, F, E, G, NL, FL. WWN is 64-bit; FC address is 24-bit",
          "tag": "4/4"
        },
        {
          "t": "FC layers: FC-4 upper-layer mapping (SCSI → FC frames), FC-3 not implemented, FC-2 framing, sequences, exchanges and flow control, FC-1 encoding, FC-0 physical. Zoning and LUN masking control who sees what",
          "tag": "4/4"
        },
        {
          "t": "IP SAN — iSCSI: SCSI over TCP/IP; initiator (NIC, TOE card or iSCSI HBA), target (array or gateway), IP network. Native (all IP) vs bridged (gateway: iSCSI target to the host, FC initiator to the array). Naming IQN / EUI, discovery by SendTargets or iSNS. FCIP tunnels FC frames over IP to join distant SANs",
          "tag": "2/4"
        },
        {
          "t": "FCoE: FC frames directly over lossless Ethernet; converged network adapter (CNA) and FCoE switch; fewer cables and adapters",
          "tag": "MCQ"
        },
        {
          "t": "NAS: dedicated file server (NAS head + storage) with an optimised OS, NFS (UNIX) and CIFS/SMB (Windows). I/O: client file request → NAS head turns it into block I/O → storage → file response. Benefits: cross-platform sharing, centralised storage, easy management, scalability, high availability, lower cost. A general purpose server runs many applications on a general OS",
          "tag": "2/4"
        },
        {
          "t": "Unified storage: one array serving block (FC, iSCSI), file (NFS, CIFS) and object access. Object storage: data + metadata + object ID in a flat address space (node, internal network, disks). CAS: fixed content addressed by a hash; authenticity, integrity, single-instance storage, retention enforcement",
          "tag": "May 2025, May 2026"
        }
      ]
    },
    {
      "n": 3,
      "title": "Electronic Information, Business Continuity and Backup",
      "weight": "Very High",
      "topics": [
        {
          "t": "Backup architecture: backup server (with catalog), backup clients, storage node, backup device. Backup: server starts the job → reads catalog → tells storage node to load media → clients send data to storage node and metadata to server → node writes to device → catalog updated. Restore: server looks up catalog → loads media → storage node reads and sends data to the client → catalog updated",
          "tag": "3/4"
        },
        {
          "t": "Topologies: direct-attached, LAN-based, SAN-based (LAN-free), mixed; NDMP for NAS. Virtual machines: agent inside the guest, or image-level backup of VM snapshots through a proxy. Sensitive data: encrypt in flight and at rest, access control, off-site copy",
          "tag": "3/4"
        },
        {
          "t": "Granularity: FULL (everything); INCREMENTAL (changes since the last backup of any type: fast backup, slow restore); CUMULATIVE / differential (changes since the last full: slower backup, restore needs only 2 sets). E-commerce: weekly full, daily cumulative, frequent log backups, driven by RPO and RTO",
          "tag": "2/4"
        },
        {
          "t": "BC terms: disaster recovery, RPO (how much data can be lost), RTO (how fast to recover), hot / warm / cold site, single point of failure. BC planning life cycle: establish objectives → analyse (BIA, risk) → design and develop → implement → train, test, assess, maintain",
          "tag": "3/4"
        },
        {
          "t": "BIA tasks (all 9, from your notes): (1) determine the business areas; (2) for each, identify the key processes critical to operation; (3) determine their applications, databases, hardware and software needs; (4) estimate the cost of failure for each; (5) calculate maximum tolerable outage and define RTO and RPO; (6) establish minimum resources required; (7) determine recovery strategies and their cost; (8) optimise backup and recovery strategy by business priority; (9) analyse current BC readiness and optimise future planning. FAILURE ANALYSIS: analyse physical and virtual components to find single points of failure and add fault tolerance (redundancy, multipathing, RAID, clustering)",
          "tag": "3/4"
        },
        {
          "t": "Availability: downtime costs productivity, revenue, financial performance and reputation. IA = MTBF / (MTBF + MTTR) = uptime / (uptime + downtime). Four nines = 99.99% = about 52.6 minutes of downtime a year",
          "tag": "2/4"
        },
        {
          "t": "Electronically stored information: any digital data (e-mail, documents, databases, metadata) discoverable under the Federal Rules of Civil Procedure; Federal Rules of Evidence; data ownership and control; spoliation = destroying or altering evidence",
          "tag": "MCQ"
        }
      ]
    },
    {
      "n": 4,
      "title": "Storage Security and Management",
      "weight": "High",
      "topics": [
        {
          "t": "Information security framework — four goals: CONFIDENTIALITY, INTEGRITY, AVAILABILITY, ACCOUNTABILITY. In cloud networks add identity and access management, encryption, network security, logging and monitoring, compliance",
          "tag": "2/4"
        },
        {
          "t": "Risk triad: ASSETS (information, hardware, software), THREATS (passive: unauthorised access; active: modification, denial of service, repudiation), VULNERABILITIES (attack surface, attack vector, work factor). Controls: technical or non-technical; preventive, detective, corrective",
          "tag": "2/4"
        },
        {
          "t": "Security domains: APPLICATION ACCESS, MANAGEMENT ACCESS, BACKUP / REPLICATION / ARCHIVE. Application access controls: authentication (CHAP, Kerberos), authorisation (ACLs), zoning, LUN masking, port binding, port lockdown / lockout, persistent port disable, iSNS discovery domains, IPSec and encryption at rest",
          "tag": "4/4"
        },
        {
          "t": "Management access: strong / multi-factor authentication, role-based access control (RBAC), separation of duties, SSH and SSL instead of Telnet, private management network, audit logs. SSH access: generate a key pair, put the public key on the server, connect with the private key",
          "tag": "4/4"
        },
        {
          "t": "Monitoring parameters: ACCESSIBILITY, CAPACITY, PERFORMANCE, SECURITY, for hosts, network and arrays; alerts are information, warning or fatal",
          "tag": "2/4"
        },
        {
          "t": "Management activities: availability, capacity, performance and security management, reporting, and storage provisioning (assigning storage to servers)",
          "tag": "May 2025"
        },
        {
          "t": "Access data and acquisition: privileged, sensitive and inaccessible data; proving ownership and integrity with hashes; legally and forensically sound acquisition keeps a chain of custody",
          "tag": "MCQ"
        }
      ]
    },
    {
      "n": 5,
      "title": "Cloud Storage",
      "weight": "High",
      "topics": [
        {
          "t": "Characteristics (NIST): on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service. Benefits: less capital cost, scalability, availability, access from anywhere, managed backups",
          "tag": "2/4"
        },
        {
          "t": "Service models: IaaS (virtual machines, storage, network: Compute Engine, EC2), PaaS (runtime to build apps: App Engine), SaaS (ready application: Gmail, Docs). Control by the consumer falls from IaaS to SaaS",
          "tag": "2/4"
        },
        {
          "t": "Deployment models: PUBLIC (shared, cheap, elastic; small businesses), PRIVATE (one organisation, most control), COMMUNITY (shared concern), HYBRID (private for sensitive data + public for peaks and non-sensitive work: the answer for an e-commerce with payment data)",
          "tag": "2/4"
        },
        {
          "t": "LOGICAL NETWORK PERIMETER: isolates a network environment from the rest of the network, drawn as a dashed boundary around related cloud resources. Purposes: keep out non-authorised users, non-users and other consumers; control bandwidth. Built with a VIRTUAL FIREWALL (filters traffic to and from the isolated network) and a VIRTUAL NETWORK (usually VLANs). Provider and consumer figure: TWO perimeters, one around the consumer's on-premise environment and one around the provider's cloud environment, connected by a VPN that encrypts the traffic",
          "tag": "2/4"
        },
        {
          "t": "CLOUD USAGE MONITOR: lightweight, autonomous program that collects and processes IT resource usage data and sends it to a log database. MONITORING AGENT: event-driven intermediary on the communication path (network traffic, message metrics). RESOURCE AGENT: event-driven, gets events from resource software (start, suspend, resume, vertical scaling). POLLING AGENT: polls resources at intervals (uptime and downtime). Compared with a physical server: elastic, metered, agent-based",
          "tag": "2/4"
        },
        {
          "t": "Other mechanisms: virtual server, cloud storage device, resource replication, ready-made environment. Cloud storage levels: files, blocks, datasets, objects; interfaces: network storage (SCSI, SMB/CIFS, NFS), object (REST over HTTP), database (SQL or NoSQL). Cloud storage gateway turns cloud APIs into iSCSI / NFS / CIFS. Adoption: suitability, cost, provider trust, SLA, security, vendor lock-in",
          "tag": "MCQ"
        },
        {
          "t": "Open-source cloud tools: OpenStack (modular: Nova compute, Swift object, Cinder block), Eucalyptus (AWS-compatible private/hybrid), OpenNebula (simple data-center virtualization). Compare on architecture, APIs, storage support, ease of setup",
          "tag": "2/4"
        }
      ]
    }
  ],
  "eight": {
    "title": "Most Repeated 8-Mark Questions (Part B)",
    "strategy": "Part B is Q21–Q25, one question per unit with an either/or choice. Draw the diagram first, then 6–8 points. Two questions came back almost word for word: 'data storage mechanism for varieties of data' and 'components of FC in iSCSI'.",
    "groups": [
      {
        "q": "Q21",
        "unit": 1,
        "items": [
          "Categories of data with examples; data vs information (May 2025, May 2026)",
          "Data storage mechanism with respect to varieties of data (Jul 2025, May 2026)",
          "Evolution of storage architecture and key data center elements (Jul 2025)",
          "Physical devices vs volumes, LUNs and file systems; host–VM file sharing (May 2025, Nov 2025)",
          "Cache in an intelligent storage system: read and write operations (Nov 2025)"
        ]
      },
      {
        "q": "Q22",
        "unit": 2,
        "items": [
          "Components of FC in iSCSI working (Jul 2025, May 2026)",
          "FC connectivity in SAN; overview of Fibre Channel (May 2025, Jul 2025)",
          "FC arbitrated loop vs switched fabric, pros and cons (Nov 2025)",
          "Overview of IP in SAN implementation (May 2026)",
          "General purpose server vs NAS, benefits of NAS (Nov 2025); object-based storage architecture (May 2025)"
        ]
      },
      {
        "q": "Q23",
        "unit": 3,
        "items": [
          "Business continuity and backup planning; BIA tasks; failure analysis vs BIA (Jul 2025, Nov 2025, May 2026)",
          "Backup architecture, topologies, backup and restore steps with diagram (May 2025, May 2026)",
          "Impact of downtime and measuring availability; calculate availability and explain four 9s (Jul 2025, Nov 2025)",
          "Backup granularity and backup frequency for an e-commerce site (May 2025)"
        ]
      },
      {
        "q": "Q24",
        "unit": 4,
        "items": [
          "Storage security domains; application access domain and its controls (May 2025, Nov 2025)",
          "Data access control and management; SSH access and monitoring parameters (Jul 2025, May 2026)",
          "Risk triad and its three elements (Jul 2025, Nov 2025)",
          "Information security framework in Google Cloud networks (May 2026; Part C in May 2025)",
          "Storage infrastructure management activities for a college office (May 2025)"
        ]
      },
      {
        "q": "Q25",
        "unit": 5,
        "items": [
          "Logical network perimeter with illustration; deploy a safe-home application inside it (Nov 2025, May 2026)",
          "Cloud usage monitor; cloud monitoring vs a physical server (May 2025, Jul 2025)",
          "Deployment models; choose one for an e-commerce migration; remote storage (Nov 2025, May 2026)",
          "Service models and benefits; characteristics across open-source tools (May 2025, Jul 2025)"
        ]
      }
    ],
    "tip": "For scenario wording (hospital, college, e-commerce, safe home), answer the concept first and then add two or three lines applying it to that scenario. The same concept keeps coming back with a new story."
  },
  "fifteen": {
    "title": "Most Repeated 15-Mark Questions (Part C)",
    "note": "Answer one of Q26 / Q27. Prepare the hospital answer: it was Q26 in May 2025, Nov 2025 and May 2026.",
    "items": [
      {
        "q": "Hospital storage scenario: (i) data center core elements for the application, (ii) challenges meeting the service levels, (iii) how patient data value changes over time, (iv) suggested architecture with reasons",
        "seen": "May 2025, Nov 2025, May 2026 Q26",
        "level": "Hot"
      },
      {
        "q": "Backup granularity: three levels; restore Friday data with incremental (Mon full + Tue, Wed, Thu = 4 sets) vs cumulative (Mon full + Thu = 2 sets)",
        "seen": "Nov 2025 Q27",
        "level": "High"
      },
      {
        "q": "Backup processes in AWS / virtual environments for sensitive information",
        "seen": "Jul 2025 Q27",
        "level": "Likely"
      },
      {
        "q": "College office NAS: storage needs and improvements using unified storage",
        "seen": "May 2026 Q27",
        "level": "Likely"
      },
      {
        "q": "Information security framework and monitoring parameters in Google Cloud networks",
        "seen": "May 2025 Q27",
        "level": "Watch"
      },
      {
        "q": "Information and its evolution in a heterogeneous data centre",
        "seen": "Jul 2025 Q26",
        "level": "Watch"
      }
    ]
  },
  "predict": {
    "note": "Based on topic rotation across your 4 paper(s).",
    "rows": [
      [
        "Fibre Channel SAN and topologies",
        2,
        "8",
        95,
        "In all 4 papers"
      ],
      [
        "Security domains and access control",
        4,
        "8",
        95,
        "In all 4 papers"
      ],
      [
        "Logical network perimeter / usage monitor",
        5,
        "8",
        90,
        "A cloud mechanism in all 4 papers (perimeter twice, usage monitoring twice)"
      ],
      [
        "Hospital / SLA storage scenario",
        1,
        "15",
        85,
        "Q26 in 3 of 4 papers, including the last two"
      ],
      [
        "BC planning, BIA and failure analysis",
        3,
        "8",
        85,
        "Q23 option in the last three papers"
      ],
      [
        "Data categories and storage mechanisms",
        1,
        "8",
        80,
        "3 of 4 papers"
      ],
      [
        "Backup operations, topologies, virtual / cloud backup",
        3,
        "8–15",
        80,
        "3 of 4 papers"
      ],
      [
        "iSCSI / IP SAN / FCoE",
        2,
        "8",
        65,
        "Jul 2025 and May 2026"
      ],
      [
        "Backup granularity and restore example",
        3,
        "8–15",
        60,
        "May 2025 and Nov 2025"
      ],
      [
        "NAS and unified storage",
        2,
        "8–15",
        60,
        "Nov 2025 and May 2026"
      ],
      [
        "Cloud deployment models",
        5,
        "8",
        60,
        "The last two papers"
      ],
      [
        "Risk triad",
        4,
        "8",
        55,
        "Jul 2025 and Nov 2025; not in May 2026"
      ],
      [
        "Availability calculation",
        3,
        "8",
        55,
        "Jul 2025 and Nov 2025"
      ],
      [
        "Intelligent storage system cache",
        1,
        "8",
        40,
        "Only Nov 2025"
      ],
      [
        "Object storage and CAS",
        2,
        "8",
        40,
        "Only May 2025, but a syllabus topic"
      ]
    ],
    "callouts": []
  },
  "formulas": [
    {
      "title": "Availability",
      "lines": [
        "MTBF = total uptime ÷ number of failures;   MTTR = total downtime ÷ number of failures",
        "IA = MTBF ÷ (MTBF + MTTR) = uptime ÷ (uptime + downtime)",
        "Nov 2025: 24 h × 5 days = 120 h, down 3 + 2 + 4 + 3 = 12 h → IA = 108 / 120 = 90%",
        "MTBF 100,000 h, MTTR 30 min → about 2.6 minutes of downtime a year",
        "Per year: 99% = 3.65 days · 99.9% = 8.76 h · 99.99% = 52.6 min · 99.999% = 5.26 min"
      ]
    },
    {
      "title": "RAID",
      "lines": [
        "RAID 0 striping, no protection;  RAID 1 mirroring",
        "RAID 3 / 4 dedicated parity;  RAID 5 distributed parity (write penalty 4)",
        "RAID 6 double parity, survives two disk failures (write penalty 6)",
        "RAID 1+0 mirror then stripe (write penalty 2)"
      ]
    },
    {
      "title": "SAN, IP SAN and NAS",
      "lines": [
        "SAN = block I/O over Fibre Channel;  NAS = file I/O over TCP/IP;  DAS = directly attached",
        "FC-0 physical · FC-1 8b/10b encoding · FC-2 framing and flow control · FC-3 not implemented · FC-4 SCSI mapping",
        "WWN 64-bit;  FC address 24-bit;  FC-AL up to 126 ports",
        "iSCSI = SCSI over TCP/IP (port 3260);  FCIP = FC over IP tunnel;  FCoE = FC over Ethernet"
      ]
    },
    {
      "title": "Backup and recovery",
      "lines": [
        "RPO = acceptable data loss (point in time);  RTO = acceptable downtime",
        "Incremental restore = last full + every incremental after it",
        "Cumulative restore = last full + the last cumulative",
        "BMR = bare metal recovery;  best DR site = far away (another country / region)"
      ]
    },
    {
      "title": "Security and cloud",
      "lines": [
        "Goals: confidentiality, integrity, availability, accountability",
        "Risk = threat + vulnerability acting on an asset",
        "Domains: application access, management access, backup/replication/archive",
        "Cloud: 5 characteristics, 3 service models (IaaS, PaaS, SaaS), 4 deployment models",
        "Usage monitor types: monitoring agent, resource agent, polling agent"
      ]
    }
  ],
  "revision": {
    "must": [
      "Hospital scenario answer: elements, SLA challenges, data value over time, architecture",
      "FC SAN components, FC-AL vs switched fabric, FC layers",
      "Security domains and application / management access controls (draw the 3-domain figure)",
      "Logical network perimeter (two perimeters joined by VPN) and the three usage monitor agents",
      "Data categories and where each is stored",
      "Backup architecture with the backup and restore steps",
      "BC planning life cycle, BIA tasks and failure analysis",
      "Backup granularity with the incremental vs cumulative restore example",
      "iSCSI components and native vs bridged connectivity",
      "Availability formula with the 90% example and the nines"
    ],
    "ifTime": [
      "Risk triad with examples",
      "NAS I/O operation, NAS benefits and unified storage",
      "Deployment and service models with a comparison table",
      "Evolution of storage architecture",
      "Cache read hit/miss, write-back vs write-through",
      "Object storage and CAS features",
      "Open-source cloud tools comparison",
      "Information security framework in the cloud",
      "Storage management activities"
    ],
    "mcq": [
      "DAS is the most basic level; evolution began with DAS",
      "SAN does block I/O over Fibre Channel; NAS uses TCP/IP and suits shared access",
      "FC-4 maps SCSI commands into FC frames; FC-AL uses hubs",
      "LVM gives storage virtualization and efficient disk space management",
      "Port binding limits which devices attach to a switch port",
      "Incremental backup: fast to take, slow to restore; DR is part of BC",
      "The application is the data center element with the computing logic",
      "Journaling speeds file system recovery; buffer cache speeds reads and writes",
      "Vendor lock-in stops consumers changing providers; HaaS is not a service model here",
      "Cloud pools physical resources and presents them as virtual resources"
    ]
  },
  "tips": [
    {
      "title": "Start with the MCQ quiz",
      "text": "May 2026 reused 6 MCQs from May 2025 and Jul 2025. Run the quiz on all 80 questions once; it takes about 20 minutes and is worth 20 marks."
    },
    {
      "title": "Draw in every answer",
      "text": "FC topologies, iSCSI bridged setup, backup architecture, three security domains and the logical network perimeter all have standard figures that earn marks on their own."
    },
    {
      "title": "Write the concept, then the scenario",
      "text": "Questions are wrapped in hospital, college, e-commerce or Google Cloud stories. Answer the concept fully and add a few lines that apply it to the story."
    },
    {
      "title": "Pick Part C by the story",
      "text": "If Q26 is the hospital or any SLA scenario, take it: it is the most repeated. Otherwise take the backup or NAS question you can draw."
    },
    {
      "title": "Show the working for availability",
      "text": "Write total time, downtime, MTBF, MTTR and the formula before the percentage. For the nines, give the downtime per year."
    },
    {
      "title": "Budget your time",
      "text": "Part A ends at 40 minutes. Then about 18 minutes per Part B question and 35 minutes for Part C."
    }
  ],
  "helper": {
    "sem": 5,
    "name": "Information Storage and Management",
    "used": [
      "PYQ May 2025",
      "PYQ Jul 2025",
      "PYQ Nov 2025",
      "PYQ May 2026"
    ]
  },
  "mcq": {
    "papers": [
      "PYQ May 2025",
      "PYQ Jul 2025",
      "PYQ Nov 2025",
      "PYQ May 2026"
    ],
    "nExam": 4,
    "units": [
      "Storage basics",
      "SAN, IP SAN, NAS",
      "Business continuity and backup",
      "Security and management",
      "Cloud"
    ],
    "questions": [
      {
        "p": 3,
        "n": 1,
        "q": "Information Storage Management mainly deals with",
        "o": [
          "CPU scheduling",
          "Managing data storage infrastructure",
          "Compiler design",
          "Network routing"
        ],
        "a": 1,
        "unit": 1,
        "fam": "M4"
      },
      {
        "p": 3,
        "n": 2,
        "q": "Evolution of storage architecture began with",
        "o": [
          "DAS",
          "SAN",
          "NAS",
          "Cloud storage"
        ],
        "a": 0,
        "unit": 1,
        "fam": "M1"
      },
      {
        "p": 3,
        "n": 3,
        "q": "A key component of a data center",
        "o": [
          "Printer",
          "Scanner",
          "Keyboard",
          "Storage array"
        ],
        "a": 3,
        "unit": 1,
        "fam": "M4"
      },
      {
        "p": 3,
        "n": 4,
        "q": "RAID 0 provides",
        "o": [
          "Mirroring",
          "Parity",
          "Striping",
          "Backup"
        ],
        "a": 2,
        "unit": 1,
        "fam": "M4"
      },
      {
        "p": 3,
        "n": 5,
        "q": "Data storage technology used in the data center",
        "o": [
          "SAN",
          "DAS",
          "NAS",
          "iSCSI"
        ],
        "a": 0,
        "unit": 2,
        "fam": "M1"
      },
      {
        "p": 3,
        "n": 6,
        "q": "Three differences, SAN vs NAS: i) SAN costlier but faster ii) NAS uses TCP/IP iii) NAS needs an HBA on the host iv) SAN uses its own protocols to the fabric",
        "o": [
          "i, ii, iii",
          "i, ii, iv",
          "ii, iii, iv",
          "i, iii, iv"
        ],
        "a": 1,
        "unit": 2,
        "fam": "M1"
      },
      {
        "p": 3,
        "n": 7,
        "q": "I/O requests to disk storage on a SAN are called",
        "o": [
          "File I/Os",
          "SAN I/Os",
          "Block I/Os",
          "Disk I/Os"
        ],
        "a": 2,
        "unit": 2,
        "fam": "M1"
      },
      {
        "p": 3,
        "n": 8,
        "q": "FC SAN uses ___ for communication",
        "o": [
          "Wi-Fi",
          "Ethernet",
          "Bluetooth",
          "Fibre Channel"
        ],
        "a": 3,
        "unit": 2,
        "fam": "M2"
      },
      {
        "p": 3,
        "n": 9,
        "q": "Multipathing improves",
        "o": [
          "Availability",
          "CPU speed",
          "Printer access",
          "Monitor resolution"
        ],
        "a": 0,
        "unit": 3,
        "fam": "M6"
      },
      {
        "p": 3,
        "n": 10,
        "q": "Business continuity ensures the working of",
        "o": [
          "Business operations during failure",
          "Continuous CPU",
          "Network speed",
          "Power supply"
        ],
        "a": 0,
        "unit": 3,
        "fam": "M6"
      },
      {
        "p": 3,
        "n": 11,
        "q": "Backup granularity refers to",
        "o": [
          "Disk size",
          "CPU speed",
          "Backup speed",
          "Level of data selection"
        ],
        "a": 3,
        "unit": 3,
        "fam": "M5"
      },
      {
        "p": 3,
        "n": 12,
        "q": "Disaster recovery is a part of",
        "o": [
          "BC",
          "RAID",
          "NAS",
          "CAS"
        ],
        "a": 0,
        "unit": 3,
        "fam": "M6"
      },
      {
        "p": 3,
        "n": 13,
        "q": "A Logical Volume Manager helps in",
        "o": [
          "Virtualizing storage",
          "Direct access to underlying storage",
          "Both storage virtualization and efficient disk space management",
          "Managing disk space without knowing hardware details"
        ],
        "a": 2,
        "unit": 4,
        "fam": "M3"
      },
      {
        "p": 3,
        "n": 14,
        "q": "Incremental backup copies",
        "o": [
          "All data",
          "Cache",
          "OS only",
          "Data changed since the last backup"
        ],
        "a": 3,
        "unit": 4,
        "fam": "M5"
      },
      {
        "p": 3,
        "n": 15,
        "q": "Best disaster recovery site",
        "o": [
          "Same city",
          "Same campus",
          "Same country",
          "Different country"
        ],
        "a": 3,
        "unit": 4,
        "fam": "M6"
      },
      {
        "p": 3,
        "n": 16,
        "q": "Storage technology area with endless rules and regulations",
        "o": [
          "Data protection",
          "Data storage management",
          "Database management",
          "Metadata management"
        ],
        "a": 0,
        "unit": 4,
        "low": 1,
        "fam": "M7"
      },
      {
        "p": 3,
        "n": 17,
        "q": "___ computing: applications and services on a distributed network using virtualized resources",
        "o": [
          "Distributed",
          "Parallel",
          "Cloud",
          "Soft"
        ],
        "a": 2,
        "unit": 5,
        "fam": "M8"
      },
      {
        "p": 3,
        "n": 18,
        "q": "Cloud concept related to pooling and sharing of resources",
        "o": [
          "Abstraction",
          "Virtualization",
          "Encapsulation",
          "Polymorphism"
        ],
        "a": 1,
        "unit": 5,
        "fam": "M8"
      },
      {
        "p": 3,
        "n": 19,
        "q": "Cloud computing pools physical resources and presents them as a ___ resource",
        "o": [
          "Real",
          "Virtual",
          "Cloud",
          "Serial"
        ],
        "a": 1,
        "unit": 5,
        "fam": "M8"
      },
      {
        "p": 3,
        "n": 20,
        "q": "___ as a utility is a dream dating from the start of the computing industry",
        "o": [
          "Model",
          "Storage",
          "Software",
          "Computing"
        ],
        "a": 3,
        "unit": 5,
        "fam": "M8"
      },
      {
        "p": 2,
        "n": 1,
        "q": "Creates and controls host-level logical storage",
        "o": [
          "Storage array",
          "Logical unit number",
          "Meta LUN",
          "Logical Volume Manager"
        ],
        "a": 3,
        "unit": 1,
        "fam": "M3"
      },
      {
        "p": 2,
        "n": 2,
        "q": "Core element of a data center that provides the logic for computing operations",
        "o": [
          "Storage",
          "Server",
          "Network",
          "Application"
        ],
        "a": 3,
        "unit": 1,
        "note": "The course notes list five core elements: the application is the one that provides the logic for computing operations.",
        "fam": "M4"
      },
      {
        "p": 2,
        "n": 3,
        "q": "Organisations process ___ to derive the ___ needed for daily operations",
        "o": [
          "Information and storage",
          "Data and memory",
          "Raw facts and data",
          "Data and information"
        ],
        "a": 3,
        "unit": 1,
        "fam": "M4"
      },
      {
        "p": 2,
        "n": 4,
        "q": "Most expensive storage per GB",
        "o": [
          "Magnetic tape",
          "Hard disk drive",
          "Optical disk",
          "Solid state drive"
        ],
        "a": 3,
        "unit": 1,
        "fam": "M4"
      },
      {
        "p": 2,
        "n": 5,
        "q": "Modal dispersion occurs in",
        "o": [
          "Lucent connector",
          "Straight tip connector",
          "Multimode fiber",
          "Standard connector"
        ],
        "a": 2,
        "unit": 2,
        "fam": "M2"
      },
      {
        "p": 2,
        "n": 6,
        "q": "FC arbitrated loop occurs when ___ are used",
        "o": [
          "Routers",
          "Hubs",
          "Directors",
          "Switches"
        ],
        "a": 1,
        "unit": 2,
        "fam": "M2"
      },
      {
        "p": 2,
        "n": 7,
        "q": "FALSE statement",
        "o": [
          "iSCSI gateway enables communication between iSCSI host and FC storage",
          "iSCSI gateway is configured as an FC target",
          "iSCSI gateway bridges FC and IP networks",
          "iSCSI initiator is configured with the gateway's IP address"
        ],
        "a": 1,
        "unit": 2,
        "note": "The gateway looks like an iSCSI target to the host and an FC initiator to the array, so it is not an FC target.",
        "fam": "M2"
      },
      {
        "p": 2,
        "n": 8,
        "q": "Carries Fibre Channel traffic directly over Ethernet without separate cabling",
        "o": [
          "iSCSI",
          "FCoE",
          "FCIP",
          "CIFS"
        ],
        "a": 1,
        "unit": 2,
        "fam": "M2"
      },
      {
        "p": 2,
        "n": 9,
        "q": "Electronically Stored Information in legal proceedings",
        "o": [
          "Handwritten documents in a cabinet",
          "Digital data such as emails, documents, databases and metadata on electronic devices",
          "Scanned and printed contracts",
          "Physical storage media"
        ],
        "a": 1,
        "unit": 3,
        "fam": "M7"
      },
      {
        "p": 2,
        "n": 10,
        "q": "Downtime results in (i) loss of productivity (ii) loss of revenue (iii) poor financial performance",
        "o": [
          "Only (i)",
          "(i) and (ii)",
          "(i), (ii) and (iii)",
          "(ii) and (iii)"
        ],
        "a": 2,
        "unit": 3,
        "fam": "M6"
      },
      {
        "p": 2,
        "n": 11,
        "q": "BMR in backup means",
        "o": [
          "Backup mode recovery",
          "Bare model recovery",
          "Backup metal recovery",
          "Bare metal recovery"
        ],
        "a": 3,
        "unit": 3,
        "fam": "M5"
      },
      {
        "p": 2,
        "n": 12,
        "q": "___ backup is much faster than full backup but takes longer to restore",
        "o": [
          "Incremental",
          "Cumulative",
          "Replicative",
          "Non-cumulative"
        ],
        "a": 0,
        "unit": 3,
        "fam": "M5"
      },
      {
        "p": 2,
        "n": 13,
        "q": "RBAC means",
        "o": [
          "Rule based access control",
          "Role based access control",
          "Role based authentication control",
          "Rule based authentication control"
        ],
        "a": 1,
        "unit": 4,
        "fam": "M7"
      },
      {
        "p": 2,
        "n": 14,
        "q": "NOT a goal of the information security framework",
        "o": [
          "Confidentiality",
          "Accountability",
          "Scalability",
          "Integrity"
        ],
        "a": 2,
        "unit": 4,
        "fam": "M7"
      },
      {
        "p": 2,
        "n": 15,
        "q": "A data modification attack threatens",
        "o": [
          "Data storage",
          "Data scalability",
          "Data confidentiality",
          "Data integrity"
        ],
        "a": 3,
        "unit": 4,
        "fam": "M7"
      },
      {
        "p": 2,
        "n": 16,
        "q": "Limiting the devices that can attach to a particular switch port",
        "o": [
          "Port lockout",
          "Port binding",
          "Port lockdown",
          "Persistent port"
        ],
        "a": 1,
        "unit": 4,
        "fam": "M7"
      },
      {
        "p": 2,
        "n": 17,
        "q": "___ computing enables parallel computing and is best for large workloads",
        "o": [
          "Edge",
          "Grid",
          "Distributed",
          "Virtualization"
        ],
        "a": 1,
        "unit": 5,
        "fam": "M8"
      },
      {
        "p": 2,
        "n": 18,
        "q": "NOT a typical cloud service model",
        "o": [
          "Hardware as a Service",
          "Software as a Service",
          "Platform as a Service",
          "Infrastructure as a Service"
        ],
        "a": 0,
        "unit": 5,
        "fam": "M8"
      },
      {
        "p": 2,
        "n": 19,
        "q": "Small and medium businesses prefer",
        "o": [
          "Private cloud",
          "Public cloud",
          "Hybrid cloud",
          "Community cloud"
        ],
        "a": 1,
        "unit": 5,
        "fam": "M8"
      },
      {
        "p": 2,
        "n": 20,
        "q": "Consumers restricted from changing their cloud service provider",
        "o": [
          "Cloud latency",
          "Non-supportability",
          "Vendor lock-in",
          "Data confidentiality"
        ],
        "a": 2,
        "unit": 5,
        "fam": "M8"
      },
      {
        "p": 1,
        "n": 1,
        "q": "Large boxes that hold lots of hard disks",
        "o": [
          "Host",
          "Tape library",
          "Disk array",
          "Switch"
        ],
        "a": 2,
        "unit": 1,
        "fam": "M4"
      },
      {
        "p": 1,
        "n": 2,
        "q": "Device generally used for long-term (archival) storage",
        "o": [
          "Tape cartridges",
          "CD-ROM",
          "Floppy disk",
          "Hard disk"
        ],
        "a": 0,
        "unit": 1,
        "fam": "M4"
      },
      {
        "p": 1,
        "n": 3,
        "q": "A Logical Volume Manager helps in",
        "o": [
          "Virtualizing storage",
          "Direct access to underlying storage",
          "Managing disk space without knowing hardware details",
          "Both storage virtualization and efficient disk space management"
        ],
        "a": 3,
        "unit": 1,
        "fam": "M3"
      },
      {
        "p": 1,
        "n": 4,
        "q": "Ensures adherence to government regulations on integrity, access and retention of data",
        "o": [
          "HIPAA",
          "Data encryption",
          "Data compliance",
          "SOX"
        ],
        "a": 2,
        "unit": 1,
        "fam": "M7"
      },
      {
        "p": 1,
        "n": 5,
        "q": "I/O requests to disk storage on a SAN are called",
        "o": [
          "File I/Os",
          "SAN I/Os",
          "Block I/Os",
          "Disk I/Os"
        ],
        "a": 2,
        "unit": 2,
        "fam": "M1"
      },
      {
        "p": 1,
        "n": 6,
        "q": "SAS inherited the multi-channel concept from",
        "o": [
          "IDE",
          "iSCSI",
          "InfiniBand",
          "Fibre Channel"
        ],
        "a": 2,
        "unit": 2,
        "low": 1,
        "fam": "M2"
      },
      {
        "p": 1,
        "n": 7,
        "q": "Three differences, SAN vs NAS: i) SAN costlier but faster ii) NAS uses TCP/IP iii) NAS needs an HBA on the host iv) SAN uses its own protocols to the fabric",
        "o": [
          "i, ii, iii",
          "i, ii, iv",
          "ii, iii, iv",
          "i, ii, iii (printed twice)"
        ],
        "a": 1,
        "unit": 2,
        "fam": "M1"
      },
      {
        "p": 1,
        "n": 8,
        "q": "FC layer that maps SCSI block commands into FC frames",
        "o": [
          "FC-4",
          "FC-3",
          "FC-1",
          "FC-0"
        ],
        "a": 0,
        "unit": 2,
        "fam": "M2"
      },
      {
        "p": 1,
        "n": 9,
        "q": "Best disaster recovery (DR) site",
        "o": [
          "Same campus",
          "Same city",
          "Same country",
          "Different country"
        ],
        "a": 3,
        "unit": 3,
        "fam": "M6"
      },
      {
        "p": 1,
        "n": 10,
        "q": "Precautions taken so that the effects of a disaster are minimised",
        "o": [
          "Data retrieval",
          "Disaster recovery",
          "Archive",
          "Replication"
        ],
        "a": 1,
        "unit": 3,
        "fam": "M6"
      },
      {
        "p": 1,
        "n": 11,
        "q": "Mechanism with the highest level of data protection",
        "o": [
          "RAID 0",
          "RAID 1",
          "RAID 6",
          "RAID 5"
        ],
        "a": 2,
        "unit": 3,
        "fam": "M6"
      },
      {
        "p": 1,
        "n": 12,
        "q": "MTBF 100,000 h, MTTR 30 min: average downtime per year",
        "o": [
          "1.8 minutes",
          "2.6 minutes",
          "18 minutes",
          "30 minutes"
        ],
        "a": 1,
        "unit": 3,
        "note": "Downtime fraction = MTTR ÷ (MTBF + MTTR) = 0.5 ÷ 100,000.5; × 525,600 minutes a year ≈ 2.6 minutes.",
        "fam": "M6"
      },
      {
        "p": 1,
        "n": 13,
        "q": "Network-level virtualization in a SAN runs its engine in the",
        "o": [
          "HBA",
          "RAID array",
          "FC switch",
          "FC channel"
        ],
        "a": 2,
        "unit": 4
      },
      {
        "p": 1,
        "n": 14,
        "q": "Physical volumes are",
        "o": [
          "Space representing a logical volume",
          "Disks or disk partitions used to construct logical volumes",
          "A bunch of disks made into a logical volume",
          "The logical unit of an LVM system"
        ],
        "a": 1,
        "unit": 4,
        "fam": "M3"
      },
      {
        "p": 1,
        "n": 15,
        "q": "Concatenation is",
        "o": [
          "Adding physical volumes into a volume group",
          "Writing blocks alternately across disks",
          "Filling one physical volume completely before writing to the next",
          "Increasing volume size by adding disks"
        ],
        "a": 2,
        "unit": 4,
        "fam": "M3"
      },
      {
        "p": 1,
        "n": 16,
        "q": "Every file or directory has a unique",
        "o": [
          "Inode",
          "Directory",
          "Pathname",
          "Inode and pathname"
        ],
        "a": 3,
        "unit": 4,
        "low": 1,
        "fam": "M3"
      },
      {
        "p": 1,
        "n": 17,
        "q": "Essential concept related to cloud",
        "o": [
          "Reliability",
          "Productivity",
          "Abstraction",
          "Robustness"
        ],
        "a": 2,
        "unit": 5,
        "fam": "M8"
      },
      {
        "p": 1,
        "n": 18,
        "q": "___ has many characteristics of what is now called cloud computing",
        "o": [
          "Internet",
          "Software",
          "Web service",
          "Intranet"
        ],
        "a": 0,
        "unit": 5,
        "fam": "M8"
      },
      {
        "p": 1,
        "n": 19,
        "q": "Wrong statement",
        "o": [
          "Cloud computing has two distinct sets of models",
          "Amazon built a worldwide network of datacenters for its search engine",
          "Azure enables .NET applications to run over the Internet",
          "Physical volumes are the logical unit of an LVM system"
        ],
        "a": 1,
        "unit": 5,
        "low": 1,
        "note": "D is also false (physical volumes are not the logical unit of LVM), but the usual key for this question is B.",
        "fam": "M8"
      },
      {
        "p": 1,
        "n": 20,
        "q": "Number of security boundary values in the Cloud Cube model",
        "o": [
          "1",
          "2",
          "3",
          "4"
        ],
        "a": 1,
        "unit": 5,
        "fam": "M8"
      },
      {
        "p": 0,
        "n": 1,
        "q": "Most basic level of storage",
        "o": [
          "SAN",
          "DAS",
          "NAS",
          "iSCSI"
        ],
        "a": 1,
        "unit": 1,
        "fam": "M1"
      },
      {
        "p": 0,
        "n": 2,
        "q": "Data storage technology used in the data center",
        "o": [
          "NAS",
          "OSD",
          "DAS",
          "SAN"
        ],
        "a": 3,
        "unit": 1,
        "fam": "M1"
      },
      {
        "p": 0,
        "n": 3,
        "q": "Task manager is used to",
        "o": [
          "Manage devices",
          "Manage tasks",
          "Manage both tasks and devices",
          "Manage neither"
        ],
        "a": 1,
        "unit": 1,
        "low": 1,
        "fam": "M4"
      },
      {
        "p": 0,
        "n": 4,
        "q": "Reducing storage needs by eliminating redundant data",
        "o": [
          "Data snapshot",
          "Data compression",
          "Data de-duplication",
          "Data encryption"
        ],
        "a": 2,
        "unit": 1,
        "fam": "M4"
      },
      {
        "p": 0,
        "n": 5,
        "q": "Decoupling hosts and real targets in a data center is useful because it",
        "o": [
          "Allows dynamic configuration of targets without the host knowing",
          "Allows dynamic configuration of hosts without targets knowing",
          "Allows static configuration of targets with hosts knowing",
          "Allows static configuration of hosts with targets knowing"
        ],
        "a": 0,
        "unit": 2,
        "fam": "M2"
      },
      {
        "p": 0,
        "n": 6,
        "q": "Assigning storage (server disk space) to optimise SAN performance",
        "o": [
          "Storage provisioning",
          "Data mining",
          "Storage assignment",
          "Data warehousing"
        ],
        "a": 0,
        "unit": 2,
        "fam": "M4"
      },
      {
        "p": 0,
        "n": 7,
        "q": "A NAS solution suits which data environment",
        "o": [
          "Secured access",
          "Shared access",
          "Remote access",
          "Parallel access"
        ],
        "a": 1,
        "unit": 2,
        "fam": "M1"
      },
      {
        "p": 0,
        "n": 8,
        "q": "In the SAN storage model the OS views storage resources as ___ devices",
        "o": [
          "SCSI",
          "SAN",
          "NAS",
          "FC"
        ],
        "a": 0,
        "unit": 2,
        "fam": "M1"
      },
      {
        "p": 0,
        "n": 9,
        "q": "Without this practice, backing up data is virtually useless",
        "o": [
          "Data archival",
          "Data retrieval",
          "Data quality assurance",
          "Data recovery"
        ],
        "a": 3,
        "unit": 3,
        "low": 1,
        "fam": "M5"
      },
      {
        "p": 0,
        "n": 10,
        "q": "SAS port identifier is",
        "o": [
          "8 bit",
          "16 bit",
          "32 bit",
          "64 bit"
        ],
        "a": 3,
        "unit": 3,
        "fam": "M2"
      },
      {
        "p": 0,
        "n": 11,
        "q": "Most space-efficient backup technique",
        "o": [
          "Full",
          "Half",
          "Incremental",
          "Differential"
        ],
        "a": 2,
        "unit": 3,
        "fam": "M5"
      },
      {
        "p": 0,
        "n": 12,
        "q": "To decide a backup strategy you should consider",
        "o": [
          "RPO",
          "RTO",
          "Both RPO and RTO",
          "Neither"
        ],
        "a": 2,
        "unit": 3,
        "fam": "M5"
      },
      {
        "p": 0,
        "n": 13,
        "q": "MTBF measures",
        "o": [
          "Tolerance",
          "Life time",
          "Reliability",
          "Quality"
        ],
        "a": 2,
        "unit": 4,
        "fam": "M6"
      },
      {
        "p": 0,
        "n": 14,
        "q": "LVM is independent of device IDs because",
        "o": [
          "It uses its own device naming",
          "It stores volume management information on the disks to reconstruct volumes",
          "It is an abstraction layer that needs no device IDs",
          "Device IDs are used only by drivers"
        ],
        "a": 1,
        "unit": 4,
        "fam": "M3"
      },
      {
        "p": 0,
        "n": 15,
        "q": "Journaling is preferred for",
        "o": [
          "Faster file system recovery",
          "Faster writes",
          "Storing logs",
          "Storing metadata"
        ],
        "a": 0,
        "unit": 4,
        "fam": "M3"
      },
      {
        "p": 0,
        "n": 16,
        "q": "Buffer cache helps to",
        "o": [
          "Store data",
          "Update location",
          "Allocate memory",
          "Improve read/write performance"
        ],
        "a": 3,
        "unit": 4,
        "fam": "M3"
      },
      {
        "p": 0,
        "n": 17,
        "q": "Length of a Logical Unit Number",
        "o": [
          "8 bit",
          "16 bit",
          "32 bit",
          "64 bit"
        ],
        "a": 3,
        "unit": 5,
        "low": 1,
        "note": "SCSI logical unit numbers are 8-byte (64-bit) fields. Some older notes say 8 bit.",
        "fam": "M2"
      },
      {
        "p": 0,
        "n": 18,
        "q": "Cloud computing pools physical resources and presents them as a ___ resource",
        "o": [
          "Real",
          "Cloud",
          "Virtual",
          "Hypervisor"
        ],
        "a": 2,
        "unit": 5,
        "fam": "M8"
      },
      {
        "p": 0,
        "n": 19,
        "q": "___ refers to the location and management of the cloud's infrastructure",
        "o": [
          "Service",
          "Deployment",
          "Application",
          "Persistence"
        ],
        "a": 1,
        "unit": 5,
        "fam": "M8"
      },
      {
        "p": 0,
        "n": 20,
        "q": "Correct statement",
        "o": [
          "A deployment model defines the purpose of the cloud and how it is located",
          "A service model defines the purpose and location",
          "The Cloud Square Model shows the firewall boundary no longer applies",
          "The hybrid model defines the purpose and location"
        ],
        "a": 0,
        "unit": 5,
        "fam": "M8"
      }
    ],
    "families": [
      {
        "id": "M8",
        "title": "Cloud basics and models",
        "papers": [
          "PYQ May 2025",
          "PYQ Jul 2025",
          "PYQ Nov 2025",
          "PYQ May 2026"
        ],
        "count": 4,
        "questions": 15,
        "tip": "Cloud abstracts and virtualizes pooled resources; the deployment model says where and how the cloud runs; Cloud Cube has 2 boundary values; small businesses use public cloud; grid computing suits large parallel work; vendor lock-in; computing as a utility.",
        "unit": 5
      },
      {
        "id": "M4",
        "title": "Data center and storage devices",
        "papers": [
          "PYQ May 2025",
          "PYQ Jul 2025",
          "PYQ Nov 2025",
          "PYQ May 2026"
        ],
        "count": 4,
        "questions": 11,
        "tip": "Application holds the computing logic; storage arrays are boxes of disks; tape for archives; SSD costs most per GB; RAID 0 is striping; de-duplication removes redundant data; provisioning assigns storage.",
        "unit": 1
      },
      {
        "id": "M2",
        "title": "Fibre Channel, iSCSI and FCoE",
        "papers": [
          "PYQ May 2025",
          "PYQ Jul 2025",
          "PYQ Nov 2025",
          "PYQ May 2026"
        ],
        "count": 4,
        "questions": 10,
        "tip": "FC-4 maps SCSI into FC frames; FC-AL uses hubs; modal dispersion is a multimode-fiber effect; FCoE carries FC over Ethernet; an iSCSI gateway is not an FC target; SAS identifiers and LUNs are 64-bit.",
        "unit": 2
      },
      {
        "id": "M6",
        "title": "Business continuity, DR and availability",
        "papers": [
          "PYQ May 2025",
          "PYQ Jul 2025",
          "PYQ Nov 2025",
          "PYQ May 2026"
        ],
        "count": 4,
        "questions": 10,
        "tip": "Best DR site is in a different country; DR is part of BC; multipathing improves availability; MTBF measures reliability; downtime loses productivity, revenue and performance; MTBF 100,000 h with 30 min MTTR is about 2.6 min a year.",
        "unit": 3
      },
      {
        "id": "M3",
        "title": "LVM and file systems",
        "papers": [
          "PYQ May 2025",
          "PYQ Jul 2025",
          "PYQ Nov 2025",
          "PYQ May 2026"
        ],
        "count": 4,
        "questions": 9,
        "tip": "LVM = storage virtualization + efficient space management; physical volumes are disks or partitions; concatenation fills one volume before the next; journaling speeds recovery; buffer cache speeds reads and writes.",
        "unit": 1
      },
      {
        "id": "M1",
        "title": "SAN, NAS and DAS",
        "papers": [
          "PYQ May 2025",
          "PYQ Jul 2025",
          "PYQ May 2026"
        ],
        "count": 3,
        "questions": 10,
        "tip": "DAS is the most basic level and where the evolution began. SAN: block I/O over Fibre Channel, the data-center storage network, OS sees SCSI devices, costlier but faster. NAS: TCP/IP, shared file access. HBAs belong to SAN, not NAS.",
        "unit": 2
      },
      {
        "id": "M5",
        "title": "Backup and granularity",
        "papers": [
          "PYQ May 2025",
          "PYQ Nov 2025",
          "PYQ May 2026"
        ],
        "count": 3,
        "questions": 7,
        "tip": "Incremental is the most space-efficient and copies changes since the last backup (slow to restore). Choose strategy by both RPO and RTO. BMR = bare metal recovery. Granularity = level of data selected.",
        "unit": 3
      },
      {
        "id": "M7",
        "title": "Security and compliance",
        "papers": [
          "PYQ Jul 2025",
          "PYQ Nov 2025",
          "PYQ May 2026"
        ],
        "count": 3,
        "questions": 7,
        "tip": "Security goals: confidentiality, integrity, availability, accountability (not scalability). Modification attacks integrity. RBAC = role based access control. Port binding limits devices on a switch port. ESI = digital records usable in legal proceedings.",
        "unit": 1
      }
    ],
    "note": "Part A is 20 one-mark MCQs. The papers print no answer key: every answer here was worked out by hand, and the ones marked “check” are less certain."
  }
};
