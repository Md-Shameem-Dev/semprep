// Hand-built from the past papers (see tools/hand-built/). Shipped as a built-in guide.
window.SEMPREP = window.SEMPREP || { guides: {} };
window.SEMPREP.guides["gen-21eco101t"] = {
  "code": "21ECO101T",
  "name": "Short-Range Wireless Communication",
  "short": "SRWC",
  "tagline": "Year 3 · Semester 5 · SRMIST — B.Tech (2021 Regulation)",
  "summary": "Built from the three current-format end-semester papers (Nov 2024, Jul 2025, Nov 2025), with the CLA-1 and CLA-2 class tests as hints. Bluetooth, Zigbee and RF transmitters were in all three papers; receivers, millimetre wave, Wi-Fi, line coding, antennas, RFID, UROOF and MB-OFDM radio over fibre were in two. The old-format Nov 2022 paper and a mislabelled file on THE HELPER are not used.",
  "papers": [
    "PYQ Nov 2024",
    "PYQ Jul 2025",
    "PYQ Nov 2025"
  ],
  "totalMarks": 75,
  "basis": "papers",
  "generated": {
    "at": "2026-11-29T17:16:25.185Z",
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
      "name": "Bluetooth: piconet, modes of operation",
      "unit": 1,
      "papers": [
        "PYQ Nov 2024",
        "PYQ Jul 2025",
        "PYQ Nov 2025"
      ],
      "marks": [
        8,
        15
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2024",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Bluetooth architecture, transceiver and operation modes"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Modes of operation of Bluetooth"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Bluetooth piconet operation: master–slave roles and time-slot usage"
        }
      ]
    },
    {
      "id": "T2",
      "name": "Zigbee and sensor-network technology",
      "unit": 1,
      "papers": [
        "PYQ Nov 2024",
        "PYQ Jul 2025",
        "PYQ Nov 2025"
      ],
      "marks": [
        8,
        15
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2024",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Distinguishing features of IEEE 802.15.4 Zigbee and its architecture"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "26b",
          "part": "C",
          "marks": 15,
          "text": "Short-range technology for sensor networks (Zigbee): architecture, topologies, transmissions, applications"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Compare Wi-Fi and Zigbee: data rate, power, range, applications"
        }
      ]
    },
    {
      "id": "T3",
      "name": "RF transmitters and RF sources",
      "unit": 3,
      "papers": [
        "PYQ Nov 2024",
        "PYQ Jul 2025",
        "PYQ Nov 2025"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2024",
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "RF amplifier and impedance matching with the RF transmitter block diagram"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Operation of an RF transmitter and its components"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "Types of RF sources with diagrams"
        }
      ]
    },
    {
      "id": "T4",
      "name": "Millimetre-wave and 60 GHz band",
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
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "Millimetre wave applications and services"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "60 GHz band characteristics and applications"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "Millimetre wave: advantages and challenges for high-speed wireless"
        }
      ]
    },
    {
      "id": "T5",
      "name": "IEEE 802.11 Wi-Fi architecture and features",
      "unit": 1,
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
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Architecture and features of the IEEE 802.11 standard with diagrams"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Compare Wi-Fi and Zigbee: data rate, power, range, applications"
        }
      ]
    },
    {
      "id": "T6",
      "name": "Antenna types for short-range devices",
      "unit": 2,
      "papers": [
        "PYQ Nov 2024",
        "PYQ Jul 2025"
      ],
      "marks": [
        8,
        15
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2024",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "Types of antennas used for short-range wireless communication"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "26a",
          "part": "C",
          "marks": 15,
          "text": "Dipole, monopole, loop and helical antennas for short range devices: characteristics and applications"
        }
      ]
    },
    {
      "id": "T7",
      "name": "Line and baseband coding",
      "unit": 2,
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
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Baseband coding: NRZ, Manchester, biphase mark, pulse width modulation"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Line coding waveforms for 01001110: unipolar NRZ, NRZ-L, NRZ-I, Manchester, polar RZ, 2B1Q"
        }
      ]
    },
    {
      "id": "T8",
      "name": "RFID transceivers",
      "unit": 2,
      "papers": [
        "PYQ Nov 2024",
        "PYQ Nov 2025"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2024",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Short note on RFID"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Working of an RFID transceiver in detail"
        }
      ]
    },
    {
      "id": "T9",
      "name": "RF and digital receivers",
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
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "Digital receivers with diagram"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "Need for RF receivers in a communication system"
        }
      ]
    },
    {
      "id": "T10",
      "name": "TRF, superheterodyne and direct-conversion receivers",
      "unit": 3,
      "papers": [
        "PYQ Jul 2025",
        "PYQ Nov 2025"
      ],
      "marks": [
        15
      ],
      "questions": [
        {
          "paper": "PYQ Jul 2025",
          "number": "27a",
          "part": "C",
          "marks": 15,
          "text": "Tuned radio frequency receiver and superheterodyne receiver: characteristics and operation"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "27",
          "part": "C",
          "marks": 15,
          "text": "Direct conversion receiver: block diagram and output equations"
        }
      ]
    },
    {
      "id": "T11",
      "name": "UROOF channel and noise",
      "unit": 5,
      "papers": [
        "PYQ Nov 2024",
        "PYQ Nov 2025"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2024",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Mixed wireless-wired UROOF channel: combining wireless and fibre"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Noise factors in UROOF technology"
        }
      ]
    },
    {
      "id": "T12",
      "name": "MB-OFDM UWB radio over fibre",
      "unit": 5,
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
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "MB-OFDM over multimode fibre with diagrams"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "MB-OFDM UWB radio-over-fibre system: diagram and explanation"
        }
      ]
    },
    {
      "id": "T13",
      "name": "OFDM and MSK systems",
      "unit": 4,
      "papers": [
        "PYQ Nov 2024"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2024",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "Architecture of an MSK-based system in a LOS channel"
        },
        {
          "paper": "PYQ Nov 2024",
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "OFDM: transmitter and receiver with neat diagram"
        }
      ]
    },
    {
      "id": "T14",
      "name": "Short-range radio: characteristics and growth of wireless",
      "unit": 1,
      "papers": [
        "PYQ Nov 2024"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2024",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Factors behind widespread wireless use; characteristics of short-range radio"
        }
      ]
    },
    {
      "id": "T15",
      "name": "Antenna parameters",
      "unit": 2,
      "papers": [
        "PYQ Jul 2025"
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
          "text": "Antenna parameters: impedance, bandwidth, antenna factor, directivity and gain"
        }
      ]
    },
    {
      "id": "T16",
      "name": "Digital modulation: QAM",
      "unit": 2,
      "papers": [
        "PYQ Nov 2025"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2025",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "Define QAM and draw the QAM transmitter block diagram"
        }
      ]
    },
    {
      "id": "T17",
      "name": "Spread spectrum: DSSS and FHSS",
      "unit": 2,
      "papers": [
        "PYQ Nov 2024"
      ],
      "marks": [
        15
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2024",
          "number": "27",
          "part": "C",
          "marks": 15,
          "text": "DSSS and FHSS in detail"
        }
      ]
    },
    {
      "id": "T18",
      "name": "Repeaters",
      "unit": 3,
      "papers": [
        "PYQ Nov 2024"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2024",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "Working of repeaters"
        }
      ]
    },
    {
      "id": "T19",
      "name": "WPAN characteristics",
      "unit": 4,
      "papers": [
        "PYQ Nov 2025"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2025",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "Characteristics of WPAN"
        }
      ]
    },
    {
      "id": "T20",
      "name": "Optical and fibre communication systems",
      "unit": 5,
      "papers": [
        "PYQ Jul 2025"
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
          "text": "Optical communication system: categories, applications and advantages of fibre"
        }
      ]
    },
    {
      "id": "T21",
      "name": "VCSEL lasers",
      "unit": 5,
      "papers": [
        "PYQ Jul 2025"
      ],
      "marks": [
        15
      ],
      "questions": [
        {
          "paper": "PYQ Jul 2025",
          "number": "27b",
          "part": "C",
          "marks": 15,
          "text": "Construction and working of VCSEL technologies"
        }
      ]
    },
    {
      "id": "T22",
      "name": "Visible light communication (VLC)",
      "unit": 5,
      "papers": [
        "PYQ Nov 2024"
      ],
      "marks": [
        8
      ],
      "questions": [
        {
          "paper": "PYQ Nov 2024",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "VLC link components: transmitter, channel, receiver, modulation"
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
      "Short-Range Wireless Standards",
      "Antennas, Modulation and Coding",
      "RF Transmitters and Receivers",
      "Millimetre-Wave and WPAN",
      "Optical Wireless and Radio over Fibre"
    ],
    "source": "",
    "key": "21ECO101T",
    "custom": false
  },
  "format": [
    {
      "part": "Part A",
      "marks": "20 × 1 = 20",
      "text": "20 MCQs on the OMR sheet in the first 40 minutes: Bluetooth/Wi-Fi/Zigbee facts, antenna terms (directivity, isotropic, aperture), receiver facts (IF stage, local oscillator), 60 GHz and UWB numbers, and optical terms (VCSEL, WDM). The superheterodyne (IF stage, RF amplifier, image rejection), Wi-Fi bands and VLC came up in more than one paper or class test."
    },
    {
      "part": "Part B",
      "marks": "5 × 8 = 40",
      "text": "Q21–Q25, each with an either/or choice. Q21 was Bluetooth/Wi-Fi/Zigbee in all three papers; Q22 antennas, coding, QAM or RFID; Q23 RF transmitters, receivers or repeaters; Q24 millimetre wave, WPAN, OFDM/MSK or optical; Q25 UROOF, VLC or radio over fibre."
    },
    {
      "part": "Part C",
      "marks": "1 × 15 = 15",
      "text": "Answer one of Q26 / Q27. Choices so far: Bluetooth architecture and modes or DSSS/FHSS (Nov 2024); antennas or Zigbee, and TRF/superheterodyne or VCSEL (Jul 2025); line-coding waveforms or a direct-conversion receiver (Nov 2025)."
    }
  ],
  "callouts": [
    {
      "tone": "hot",
      "title": "Three topics were in every paper",
      "text": "Bluetooth (piconet, modes, architecture), Zigbee (802.15.4 features, architecture, vs Wi-Fi) and RF transmitters (sources, RF amplifier, impedance matching) were asked in all three papers. Bluetooth was a full Part C in Nov 2024."
    },
    {
      "tone": "star",
      "title": "Prepare two Part C answers",
      "text": "Part C has offered Bluetooth or spread spectrum (Nov 2024) and receivers in both 2025 papers, plus antennas, Zigbee, VCSEL or line coding. Have a receiver answer (superheterodyne / TRF / direct conversion) and a Bluetooth or DSSS/FHSS answer ready."
    }
  ],
  "top": [
    {
      "q": "Bluetooth — piconet with master–slave roles and time slots; modes of operation (active, sniff, hold, park)",
      "seen": "Appeared in: PYQ Nov 2024, PYQ Jul 2025, PYQ Nov 2025",
      "freq": 3,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2024",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Bluetooth architecture, transceiver and operation modes"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Modes of operation of Bluetooth"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Bluetooth piconet operation: master–slave roles and time-slot usage"
        }
      ],
      "importance": 5,
      "marks": "8",
      "unit": 1
    },
    {
      "q": "Zigbee for sensor networks — architecture, topologies (star, tree, mesh), device types, applications",
      "seen": "Appeared in: PYQ Nov 2024, PYQ Jul 2025, PYQ Nov 2025",
      "freq": 3,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2024",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Distinguishing features of IEEE 802.15.4 Zigbee and its architecture"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "26b",
          "part": "C",
          "marks": 15,
          "text": "Short-range technology for sensor networks (Zigbee): architecture, topologies, transmissions, applications"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Compare Wi-Fi and Zigbee: data rate, power, range, applications"
        }
      ],
      "importance": 4,
      "marks": "8–15",
      "unit": 1
    },
    {
      "q": "RF transmitter operation and its components; types of RF sources",
      "seen": "Appeared in: PYQ Nov 2024, PYQ Jul 2025, PYQ Nov 2025",
      "freq": 3,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2024",
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "RF amplifier and impedance matching with the RF transmitter block diagram"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Operation of an RF transmitter and its components"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "Types of RF sources with diagrams"
        }
      ],
      "importance": 4,
      "marks": "8",
      "unit": 3
    },
    {
      "q": "TRF, superheterodyne and direct-conversion receivers — block diagram, working, output equations",
      "seen": "Appeared in: PYQ Jul 2025, PYQ Nov 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "27a",
          "part": "C",
          "marks": 15,
          "text": "Tuned radio frequency receiver and superheterodyne receiver: characteristics and operation"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "27",
          "part": "C",
          "marks": 15,
          "text": "Direct conversion receiver: block diagram and output equations"
        }
      ],
      "importance": 5,
      "marks": "15",
      "unit": 3
    },
    {
      "q": "Line / baseband coding — unipolar NRZ, NRZ-L, NRZ-I, Manchester, polar RZ, biphase mark, 2B1Q waveforms",
      "seen": "Appeared in: PYQ Jul 2025, PYQ Nov 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Baseband coding: NRZ, Manchester, biphase mark, pulse width modulation"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "26",
          "part": "C",
          "marks": 15,
          "text": "Line coding waveforms for 01001110: unipolar NRZ, NRZ-L, NRZ-I, Manchester, polar RZ, 2B1Q"
        }
      ],
      "importance": 5,
      "marks": "8–15",
      "unit": 2
    },
    {
      "q": "Millimetre wave and the 60 GHz band — characteristics, applications, advantages and challenges",
      "seen": "Appeared in: PYQ Jul 2025, PYQ Nov 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "23a",
          "part": "B",
          "marks": 8,
          "text": "Millimetre wave applications and services"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "60 GHz band characteristics and applications"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "Millimetre wave: advantages and challenges for high-speed wireless"
        }
      ],
      "importance": 5,
      "marks": "8",
      "unit": 4
    },
    {
      "q": "IEEE 802.11 Wi-Fi — architecture (BSS, ESS), features; Wi-Fi vs Zigbee comparison",
      "seen": "Appeared in: PYQ Jul 2025, PYQ Nov 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Architecture and features of the IEEE 802.11 standard with diagrams"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "21b",
          "part": "B",
          "marks": 8,
          "text": "Compare Wi-Fi and Zigbee: data rate, power, range, applications"
        }
      ],
      "importance": 5,
      "marks": "8",
      "unit": 1
    },
    {
      "q": "Need for RF receivers; digital receivers with block diagram",
      "seen": "Appeared in: PYQ Jul 2025, PYQ Nov 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "Digital receivers with diagram"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "Need for RF receivers in a communication system"
        }
      ],
      "importance": 4,
      "marks": "8",
      "unit": 3
    },
    {
      "q": "MB-OFDM UWB radio-over-fibre system (and over multimode fibre)",
      "seen": "Appeared in: PYQ Jul 2025, PYQ Nov 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "MB-OFDM over multimode fibre with diagrams"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "MB-OFDM UWB radio-over-fibre system: diagram and explanation"
        }
      ],
      "importance": 4,
      "marks": "8",
      "unit": 5
    },
    {
      "q": "Dipole, monopole, loop and helical antennas for short-range devices",
      "seen": "Appeared in: PYQ Nov 2024, PYQ Jul 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2024",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "Types of antennas used for short-range wireless communication"
        },
        {
          "paper": "PYQ Jul 2025",
          "number": "26a",
          "part": "C",
          "marks": 15,
          "text": "Dipole, monopole, loop and helical antennas for short range devices: characteristics and applications"
        }
      ],
      "importance": 3,
      "marks": "15",
      "unit": 2
    },
    {
      "q": "RFID transceiver working",
      "seen": "Appeared in: PYQ Nov 2024, PYQ Nov 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2024",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Short note on RFID"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "22b",
          "part": "B",
          "marks": 8,
          "text": "Working of an RFID transceiver in detail"
        }
      ],
      "importance": 3,
      "marks": "8",
      "unit": 2
    },
    {
      "q": "UROOF channel and its noise factors",
      "seen": "Appeared in: PYQ Nov 2024, PYQ Nov 2025",
      "freq": 2,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2024",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Mixed wireless-wired UROOF channel: combining wireless and fibre"
        },
        {
          "paper": "PYQ Nov 2025",
          "number": "25a",
          "part": "B",
          "marks": 8,
          "text": "Noise factors in UROOF technology"
        }
      ],
      "importance": 3,
      "marks": "8",
      "unit": 5
    },
    {
      "q": "DSSS and FHSS spread spectrum in detail",
      "seen": "Appeared in: PYQ Nov 2024",
      "freq": 1,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2024",
          "number": "27",
          "part": "C",
          "marks": 15,
          "text": "DSSS and FHSS in detail"
        }
      ],
      "importance": 4,
      "marks": "15",
      "unit": 2
    },
    {
      "q": "Antenna parameters — impedance, bandwidth, antenna factor, directivity and gain",
      "seen": "Appeared in: PYQ Jul 2025",
      "freq": 1,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "Antenna parameters: impedance, bandwidth, antenna factor, directivity and gain"
        }
      ],
      "importance": 3,
      "marks": "8",
      "unit": 2
    },
    {
      "q": "QAM definition and transmitter block diagram",
      "seen": "Appeared in: PYQ Nov 2025",
      "freq": 1,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2025",
          "number": "22a",
          "part": "B",
          "marks": 8,
          "text": "Define QAM and draw the QAM transmitter block diagram"
        }
      ],
      "importance": 3,
      "marks": "8",
      "unit": 2
    },
    {
      "q": "WPAN characteristics (and IEEE 802.15.3c usage models from CLA-2)",
      "seen": "Appeared in: PYQ Nov 2025",
      "freq": 1,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2025",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "Characteristics of WPAN"
        }
      ],
      "importance": 3,
      "marks": "8",
      "unit": 4
    },
    {
      "q": "Optical communication system — categories, applications, advantages of fibre",
      "seen": "Appeared in: PYQ Jul 2025",
      "freq": 1,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "Optical communication system: categories, applications and advantages of fibre"
        }
      ],
      "importance": 3,
      "marks": "8",
      "unit": 5
    },
    {
      "q": "VCSEL — construction and working",
      "seen": "Appeared in: PYQ Jul 2025",
      "freq": 1,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Jul 2025",
          "number": "27b",
          "part": "C",
          "marks": 15,
          "text": "Construction and working of VCSEL technologies"
        }
      ],
      "importance": 3,
      "marks": "15",
      "unit": 5
    },
    {
      "q": "OFDM transmitter and receiver; MSK-based system in a LOS channel",
      "seen": "Appeared in: PYQ Nov 2024",
      "freq": 1,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2024",
          "number": "24a",
          "part": "B",
          "marks": 8,
          "text": "Architecture of an MSK-based system in a LOS channel"
        },
        {
          "paper": "PYQ Nov 2024",
          "number": "24b",
          "part": "B",
          "marks": 8,
          "text": "OFDM: transmitter and receiver with neat diagram"
        }
      ],
      "importance": 3,
      "marks": "8",
      "unit": 4
    },
    {
      "q": "Visible light communication link: transmitter, channel, receiver, modulation",
      "seen": "Appeared in: PYQ Nov 2024",
      "freq": 1,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2024",
          "number": "25b",
          "part": "B",
          "marks": 8,
          "text": "VLC link components: transmitter, channel, receiver, modulation"
        }
      ],
      "importance": 3,
      "marks": "8",
      "unit": 5
    },
    {
      "q": "Repeaters and their working",
      "seen": "Appeared in: PYQ Nov 2024",
      "freq": 1,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2024",
          "number": "23b",
          "part": "B",
          "marks": 8,
          "text": "Working of repeaters"
        }
      ],
      "importance": 2,
      "marks": "8",
      "unit": 3
    },
    {
      "q": "Factors behind the growth of wireless; characteristics of short-range radio",
      "seen": "Appeared in: PYQ Nov 2024",
      "freq": 1,
      "counted": true,
      "evidence": [
        {
          "paper": "PYQ Nov 2024",
          "number": "21a",
          "part": "B",
          "marks": 8,
          "text": "Factors behind widespread wireless use; characteristics of short-range radio"
        }
      ],
      "importance": 2,
      "marks": "8",
      "unit": 1
    }
  ],
  "units": [
    {
      "n": 1,
      "title": "Short-Range Wireless Standards",
      "weight": "Very High",
      "topics": [
        {
          "t": "Bluetooth: IEEE 802.15.1, 2.4 GHz ISM, FHSS (1600 hops/s, 79 channels), piconet = 1 master + up to 7 active slaves, scatternet; 625 µs time slots (master transmits in even slots); SCO links for voice, ACL for data; modes active, sniff, hold, park (park saves most power); transceiver: RF, baseband, link manager",
          "tag": "3/3"
        },
        {
          "t": "IEEE 802.11 Wi-Fi: BSS (one access point), ESS (several BSS), ad hoc IBSS; CSMA/CA; 2.4 and 5 GHz; architecture = station, AP, distribution system",
          "tag": "2/3"
        },
        {
          "t": "Zigbee: IEEE 802.15.4 PHY/MAC, 2.4 GHz / 915 / 868 MHz, up to 250 kbps, very low power; coordinator (only one), router, end device; star, tree, mesh topologies; sensor networks, home automation",
          "tag": "3/3"
        },
        {
          "t": "Wi-Fi vs Zigbee: Wi-Fi high data rate (Mbps–Gbps), high power, ~100 m; Zigbee low rate (250 kbps), very low power, 10–100 m, mesh",
          "tag": "Nov 2025"
        },
        {
          "t": "Short-range radio: low power, small size, low cost, unlicensed ISM bands; growth driven by cheap chips, mobility and standards",
          "tag": "1/3"
        }
      ]
    },
    {
      "n": 2,
      "title": "Antennas, Modulation and Coding",
      "weight": "High",
      "topics": [
        {
          "t": "Line coding: unipolar NRZ, NRZ-L (level), NRZ-I (invert on 1), polar RZ (0 = negative pulse for half the bit), Manchester (mid-bit transition), differential Manchester (combines RZ and NRZ-I), biphase mark, 2B1Q (2 bits → 4 levels)",
          "tag": "2/3"
        },
        {
          "t": "Antenna parameters: directivity = max radiation intensity / average; gain = efficiency × directivity; aperture efficiency = effective / physical area; directivity ∝ effective aperture (D = 4πAe/λ²); input impedance, bandwidth, antenna factor",
          "tag": "1/3"
        },
        {
          "t": "Antenna types: dipole (73 Ω, folded dipole 292 Ω), monopole (half of a dipole over ground), loop, helical, microstrip patch; isotropic = equal radiation in all directions; parabolic for high-gain satellite links",
          "tag": "2/3"
        },
        {
          "t": "QAM: amplitude + phase; I and Q branches, mixers with cos and sin carriers, summed output; 16-QAM = 4 bits/symbol",
          "tag": "1/3"
        },
        {
          "t": "RFID: reader (transceiver) + tag; passive tags powered by the reader field; inductive and backscatter coupling",
          "tag": "2/3"
        },
        {
          "t": "Spread spectrum: interference rejection, multiple access, low probability of intercept; processing gain; fast hopping changes frequency several times per bit; DSSS spreads with a chip code, FHSS hops the carrier frequency",
          "tag": "1/3"
        }
      ]
    },
    {
      "n": 3,
      "title": "RF Transmitters and Receivers",
      "weight": "Very High",
      "topics": [
        {
          "t": "Superheterodyne: RF amplifier → mixer + local oscillator → IF amplifier → detector → audio; selectivity comes from the IF stage; LO shifts the carrier to IF; RF stage improves image rejection",
          "tag": "2/3"
        },
        {
          "t": "TRF receiver: tuned RF stages then detector; simple, low current (a few mA) but poor selectivity at high frequency and hard to tune; ASH receiver fixes this",
          "tag": "2/3"
        },
        {
          "t": "Direct-conversion (zero-IF) receiver: LO at the carrier frequency, I/Q mixers give baseband directly; issues: DC offset, LO leakage, flicker noise",
          "tag": "1/3"
        },
        {
          "t": "RF transmitter: oscillator (generates the carrier), modulator, power amplifier, filter, antenna; RF sources: LC, crystal, SAW resonator (surface acoustic wave), PLL synthesiser; RF amplifier and impedance matching",
          "tag": "3/3"
        },
        {
          "t": "Digital and software-defined receivers: ADC close to the antenna, DSP does filtering and demodulation",
          "tag": "2/3"
        },
        {
          "t": "Repeaters: receive, amplify or regenerate, and retransmit to extend range",
          "tag": "1/3"
        }
      ]
    },
    {
      "n": 4,
      "title": "Millimetre-Wave and WPAN",
      "weight": "High",
      "topics": [
        {
          "t": "Millimetre wave: 30–300 GHz, wavelength 10 mm to 1 mm; huge bandwidth, small antennas; challenges: path loss, oxygen absorption around 60 GHz, blockage, short range",
          "tag": "2/3"
        },
        {
          "t": "60 GHz band: unlicensed around 57–66 GHz; ISM band 61–61.5 GHz; used for WPAN (IEEE 802.15.3c), wireless HD video, kiosks",
          "tag": "Jul 2025"
        },
        {
          "t": "WPAN characteristics: short range (~10 m), low power, ad hoc; standards IrDA, Bluetooth, IEEE 802.15; MAGNET = My personal Adaptive Global NET",
          "tag": "1/3"
        },
        {
          "t": "OFDM: many orthogonal subcarriers, IFFT at the transmitter, FFT at the receiver, cyclic prefix against multipath; MSK = continuous-phase FSK (h = 0.5) used on LOS links",
          "tag": "1/3"
        },
        {
          "t": "UWB: 3.1–10.6 GHz, very low power spectral density so it coexists with other systems; MB-OFDM splits the band into 528 MHz sub-bands",
          "tag": "MCQ"
        }
      ]
    },
    {
      "n": 5,
      "title": "Optical Wireless and Radio over Fibre",
      "weight": "High",
      "topics": [
        {
          "t": "MB-OFDM UWB radio over fibre: UWB signal modulates a laser, carried over fibre, photodiode recovers it at the remote antenna",
          "tag": "2/3"
        },
        {
          "t": "UROOF (UWB radio over optical fibre): mixed wireless–fibre channel; noise from the laser (RIN), photodiode shot noise, thermal noise, fibre dispersion",
          "tag": "2/3"
        },
        {
          "t": "Optical systems: categories = point-to-point links, distributed networks, LANs; WDM increases capacity; receiver = photodiode, amplifier, signal-processing / decision circuit",
          "tag": "1/3"
        },
        {
          "t": "VCSEL: light emitted perpendicular to the wafer surface; DBR mirrors above and below the active region; low threshold, circular beam, cheap testing on wafer",
          "tag": "1/3"
        },
        {
          "t": "Visible light communication: LED transmitter, photodiode receiver, LED intensity modulation (OOK, PPM, OFDM), optical concentrator increases the receiving area; limitation: light does not pass through objects",
          "tag": "1/3"
        }
      ]
    }
  ],
  "eight": {
    "title": "Most Repeated 8-Mark Questions (Part B)",
    "strategy": "Part B is Q21–Q25, one question per unit with an either/or choice. All are theory with block diagrams, so learn one diagram-based answer per unit.",
    "groups": [
      {
        "q": "Q21",
        "unit": 1,
        "items": [
          "Bluetooth piconet: master–slave roles and time slots (Nov 2025); modes of operation of Bluetooth (Jul 2025); architecture, transceiver and modes as Part C (Nov 2024)",
          "Architecture and features of IEEE 802.11 with diagrams (Jul 2025)",
          "Compare Wi-Fi and Zigbee (Nov 2025); IEEE 802.15.4 Zigbee features and architecture (Nov 2024)",
          "Factors behind widespread wireless use and characteristics of short-range radio (Nov 2024)"
        ]
      },
      {
        "q": "Q22",
        "unit": 2,
        "items": [
          "Antenna parameters: impedance, bandwidth, antenna factor, directivity and gain (Jul 2025)",
          "Baseband coding: NRZ, Manchester, biphase mark, PWM (Jul 2025)",
          "QAM definition and transmitter block diagram (Nov 2025)",
          "RFID transceiver working (Nov 2025); short note on RFID (Nov 2024)",
          "Types of antennas for short-range communication (Nov 2024)"
        ]
      },
      {
        "q": "Q23 / Q25",
        "unit": 3,
        "items": [
          "Types of RF sources with diagrams (Nov 2025); RF transmitter operation and components (Jul 2025); RF amplifier and impedance matching (Nov 2024)",
          "Working of repeaters (Nov 2024)",
          "Need for RF receivers (Nov 2025); digital receivers with block diagram (Jul 2025)",
          "Superheterodyne receiver with block diagram; software radio receivers (CLA-2)"
        ]
      },
      {
        "q": "Q24",
        "unit": 4,
        "items": [
          "Millimetre wave: advantages and challenges (Nov 2025); applications and services (Jul 2025)",
          "60 GHz band characteristics and applications (Jul 2025)",
          "Characteristics of WPAN (Nov 2025); IEEE 802.15.3c usage models (CLA-2)",
          "OFDM transmitter and receiver; MSK-based system in a LOS channel (Nov 2024)"
        ]
      },
      {
        "q": "Q24 / Q25",
        "unit": 5,
        "items": [
          "MB-OFDM UWB radio over fibre (Nov 2025); MB-OFDM over multimode fibre (Jul 2025)",
          "Noise factors in UROOF (Nov 2025); mixed wireless-wired UROOF channel (Nov 2024, CLA-2)",
          "VLC link: transmitter, channel, receiver and modulation (Nov 2024)",
          "Optical communication system: categories, applications, fibre advantages (Jul 2025)"
        ]
      }
    ],
    "tip": "Every answer here earns marks for the diagram: a piconet, the 802.11 architecture, a QAM transmitter, a receiver chain or a radio-over-fibre link. Draw it first, then explain each block in one or two lines."
  },
  "fifteen": {
    "title": "Most Repeated 15-Mark Questions (Part C)",
    "note": "Answer one of Q26 / Q27. Prepare a receiver answer and a Bluetooth answer: between them they covered a choice in every paper.",
    "items": [
      {
        "q": "Receivers: direct-conversion receiver with output equations, or TRF and superheterodyne receivers with diagrams",
        "seen": "Nov 2025 Q27, Jul 2025 Q27(a); CLA-2 Part C (TRF/ASH)",
        "level": "Hot"
      },
      {
        "q": "Bluetooth architecture, transceiver and operation modes",
        "seen": "Nov 2024 Q26; Bluetooth in Part B of both 2025 papers",
        "level": "Hot"
      },
      {
        "q": "DSSS and FHSS in detail",
        "seen": "Nov 2024 Q27",
        "level": "High"
      },
      {
        "q": "Line-coding waveforms for a bit sequence: unipolar NRZ, NRZ-L, NRZ-I, Manchester, polar RZ, 2B1Q",
        "seen": "Nov 2025 Q26 (sequence 01001110); baseband coding also in Jul 2025 Q22(b)",
        "level": "High"
      },
      {
        "q": "Dipole, monopole, loop and helical antennas for short-range devices",
        "seen": "Jul 2025 Q26(a)",
        "level": "Likely"
      },
      {
        "q": "Zigbee for sensor networks: architecture, topologies, transmissions, applications",
        "seen": "Jul 2025 Q26(b)",
        "level": "Likely"
      },
      {
        "q": "VCSEL construction and working",
        "seen": "Jul 2025 Q27(b)",
        "level": "Watch"
      },
      {
        "q": "Millimetre-wave advantages and challenges; VLC architecture; CEPD model",
        "seen": "CLA-2 Part C",
        "level": "Watch"
      }
    ]
  },
  "predict": {
    "note": "Based on topic rotation across your 3 paper(s).",
    "rows": [
      [
        "Bluetooth piconet, modes and architecture",
        1,
        "8–15",
        90,
        "All 3 papers; Part C in Nov 2024"
      ],
      [
        "Receivers: superheterodyne, TRF, direct conversion",
        3,
        "8–15",
        85,
        "Part C in both 2025 papers and CLA-2"
      ],
      [
        "Zigbee / Wi-Fi vs Zigbee",
        1,
        "8–15",
        85,
        "All 3 papers"
      ],
      [
        "RF transmitter, RF sources, RF amplifier",
        3,
        "8",
        80,
        "All 3 papers"
      ],
      [
        "Millimetre wave / 60 GHz",
        4,
        "8",
        75,
        "Both 2025 papers and CLA-2"
      ],
      [
        "Line coding waveforms",
        2,
        "8–15",
        70,
        "Both 2025 papers"
      ],
      [
        "UROOF channel and noise",
        5,
        "8",
        70,
        "Nov 2024, Nov 2025 and CLA-2"
      ],
      [
        "MB-OFDM UWB radio over fibre",
        5,
        "8",
        65,
        "Both 2025 papers"
      ],
      [
        "RFID",
        2,
        "8",
        60,
        "Nov 2024 and Nov 2025"
      ],
      [
        "Antenna types and parameters",
        2,
        "8–15",
        60,
        "Nov 2024 and Jul 2025"
      ],
      [
        "Spread spectrum: DSSS and FHSS",
        2,
        "15",
        50,
        "Part C in Nov 2024; MCQs in every paper"
      ],
      [
        "VLC link and OFDM/MSK",
        4,
        "8",
        45,
        "Nov 2024 and CLA-2"
      ],
      [
        "WPAN characteristics, QAM, VCSEL",
        4,
        "8",
        40,
        "One paper each"
      ]
    ],
    "callouts": []
  },
  "formulas": [
    {
      "title": "Bluetooth, Wi-Fi, Zigbee",
      "lines": [
        "Bluetooth: 2.4 GHz ISM, FHSS 79 × 1 MHz channels, 1600 hops/s, slot = 625 µs",
        "Piconet: 1 master + up to 7 active slaves (255 parked); scatternet = linked piconets",
        "Modes: active > sniff > hold > park (park saves the most power, not directly addressable)",
        "SCO = synchronous voice links; ACL = asynchronous data links",
        "802.11: BSS = one AP + stations; ESS = several BSS; access CSMA/CA",
        "Zigbee: 802.15.4, ≤ 250 kbps, one coordinator per network; star / tree / mesh"
      ]
    },
    {
      "title": "Antennas",
      "lines": [
        "Directivity D = U_max / U_avg = 4π U_max / P_rad",
        "Gain G = efficiency × D",
        "Effective aperture Ae = D λ² / 4π  (directly proportional to D)",
        "Aperture efficiency = Ae / A_physical",
        "Half-wave dipole ≈ 73 Ω;  folded dipole ≈ 292 Ω;  quarter-wave monopole ≈ 36.5 Ω",
        "Isotropic radiator: equal power in all directions (reference, D = 1)"
      ]
    },
    {
      "title": "Line coding",
      "lines": [
        "Unipolar NRZ: 1 = +V, 0 = 0 for the whole bit",
        "NRZ-L: level depends on the bit;  NRZ-I: invert the level on each 1",
        "Polar RZ: 1 = +V for half the bit, 0 = −V for half the bit, then 0",
        "Manchester: transition in the middle of every bit (IEEE: 0 = high→low, 1 = low→high)",
        "Differential Manchester: always a mid-bit transition; extra transition at start for 0",
        "2B1Q (ANSI table): 00 → −3, 01 → −1, 10 → +3, 11 → +1. Forouzan uses a table that depends on the previous level; follow the one in your class notes"
      ]
    },
    {
      "title": "Receivers",
      "lines": [
        "Superheterodyne: f_IF = |f_LO − f_RF|;  image frequency f_image = f_RF ± 2 f_IF",
        "Selectivity mainly from the IF stage; RF stage improves image rejection",
        "TRF: tuned RF amplifiers + detector; poor selectivity at high frequency",
        "Direct conversion: f_LO = f_RF, I/Q mixers → baseband;  y_I = (A/2) cos φ,  y_Q = (A/2) sin φ",
        "Oscillator generates the carrier; demodulation recovers the information"
      ]
    },
    {
      "title": "Millimetre wave, UWB and optical",
      "lines": [
        "mm wave: 30–300 GHz, wavelength 10 mm to 1 mm",
        "60 GHz: strong oxygen absorption; ISM band 61–61.5 GHz",
        "UWB: 3.1–10.6 GHz, very low PSD; MB-OFDM sub-bands of 528 MHz",
        "WDM increases fibre capacity; VCSEL emits perpendicular to the surface",
        "Optical system categories: point-to-point, distributed networks, LANs"
      ]
    }
  ],
  "revision": {
    "must": [
      "Superheterodyne receiver block diagram and each stage",
      "TRF receiver and its disadvantages",
      "Direct-conversion receiver and its output equations",
      "Bluetooth piconet, time slots and power modes",
      "Line-coding waveforms for an 8-bit sequence",
      "Millimetre-wave advantages, challenges and 60 GHz band",
      "IEEE 802.11 architecture and Wi-Fi vs Zigbee table",
      "MB-OFDM UWB radio over fibre",
      "RF transmitter blocks and RF sources",
      "Zigbee topologies and device types"
    ],
    "ifTime": [
      "Antenna parameters (directivity, gain, aperture)",
      "Dipole, monopole, loop, helical antennas",
      "QAM transmitter block diagram",
      "RFID reader and tag",
      "WPAN characteristics and 802.15.3c usage models",
      "UROOF noise sources",
      "VCSEL construction",
      "Digital / software radio receivers",
      "Optical communication categories"
    ],
    "mcq": [
      "Zigbee network has only 1 coordinator",
      "BSS = Basic Service Set; Wi-Fi uses CSMA/CA",
      "Bluetooth uses FHSS; SCO links carry voice; park mode saves the most power",
      "Superheterodyne selectivity comes from the IF stage",
      "Local oscillator shifts the carrier to the IF band",
      "60 GHz is absorbed by oxygen; mm wave is 30–300 GHz",
      "UWB is 3.1–10.6 GHz and coexists because of very low power spectral density",
      "MAGNET = My personal Adaptive Global NET",
      "Folded dipole ≈ 292 Ω; directivity ∝ effective aperture",
      "VCSEL emits perpendicular to the surface; WDM increases fibre capacity"
    ]
  },
  "tips": [
    {
      "title": "Three papers, so cover every unit",
      "text": "Only three current-format papers exist (Nov 2024, Jul 2025, Nov 2025). Topics seen in one paper can easily return, so skim every unit after the 3/3 and 2/3 topics."
    },
    {
      "title": "Prepare two Part C answers",
      "text": "Learn the superheterodyne, TRF and direct-conversion receivers (Part C in both 2025 papers) and Bluetooth architecture with modes (Part C in Nov 2024). DSSS vs FHSS is a good third."
    },
    {
      "title": "Draw, then explain",
      "text": "Almost every question is descriptive. A labelled block diagram (piconet, 802.11 architecture, receiver chain, radio-over-fibre link) earns a large share of the marks."
    },
    {
      "title": "Line coding is free marks",
      "text": "Practise drawing all waveforms for one 8-bit sequence (01001110 was asked). Mark bit boundaries first, then draw each scheme under the same timeline."
    },
    {
      "title": "Use the class tests",
      "text": "CLA-1 and CLA-2 repeat the end-semester style: MAGNET, IF-stage selectivity, folded-dipole 292 Ω, FHSS for Bluetooth. Do their MCQs in the quiz as well."
    },
    {
      "title": "Budget your time",
      "text": "Part A ends at 40 minutes. Then about 18 minutes per Part B question and 35 minutes for Part C."
    }
  ],
  "helper": {
    "sem": 5,
    "name": "Short-Range Wireless Communication",
    "used": [
      "PYQ Nov 2024",
      "PYQ Jul 2025",
      "PYQ Nov 2025"
    ]
  },
  "mcq": {
    "papers": [
      "CLA-1 (2026)",
      "CLA-2 (2026)",
      "PYQ Nov 2024",
      "PYQ Jul 2025",
      "PYQ Nov 2025"
    ],
    "units": [
      "Short-range standards",
      "Antennas, modulation, coding",
      "RF transmitters and receivers",
      "Millimetre wave and WPAN",
      "Optical and radio over fibre"
    ],
    "questions": [
      {
        "p": 4,
        "n": 1,
        "q": "Maximum number of coordinators in a Zigbee network",
        "o": [
          "1",
          "7",
          "16",
          "255"
        ],
        "a": 0,
        "unit": 1,
        "fam": "W3"
      },
      {
        "p": 4,
        "n": 2,
        "q": "BSS in Wi-Fi stands for",
        "o": [
          "Basic Security Set",
          "Basic Service Set",
          "Broadband Service System",
          "Base Station Service"
        ],
        "a": 1,
        "unit": 1,
        "fam": "W1"
      },
      {
        "p": 4,
        "n": 3,
        "q": "Bluetooth SCO links are mainly used for",
        "o": [
          "File transfer",
          "Real-time voice communication",
          "Bulk data transfer",
          "Image sharing"
        ],
        "a": 1,
        "unit": 1,
        "fam": "W2"
      },
      {
        "p": 4,
        "n": 4,
        "q": "UWB property that lets it coexist with other systems without interference",
        "o": [
          "High transmission power",
          "Very low power spectral density",
          "Narrow bandwidth",
          "Long pulse duration"
        ],
        "a": 1,
        "unit": 4,
        "fam": "W9"
      },
      {
        "p": 4,
        "n": 5,
        "q": "Aperture efficiency of an antenna",
        "o": [
          "Max effective area to physical area",
          "Ratio of effective area to physical area",
          "Physical area to effective area",
          "None"
        ],
        "a": 1,
        "unit": 2,
        "fam": "W4"
      },
      {
        "p": 4,
        "n": 6,
        "q": "NOT a property of spread spectrum techniques",
        "o": [
          "Interference rejection capability",
          "Multipath fading",
          "Frequency planning elimination",
          "Multiple users, multiple access interface"
        ],
        "a": 1,
        "unit": 2,
        "low": 1,
        "fam": "W9"
      },
      {
        "p": 4,
        "n": 7,
        "q": "In polar RZ coding, symbol 0 is represented by",
        "o": [
          "Zero voltage",
          "Negative voltage",
          "Pulse for half the duration",
          "Negative pulse for half the duration"
        ],
        "a": 3,
        "unit": 2,
        "fam": "W10"
      },
      {
        "p": 4,
        "n": 8,
        "q": "Radiation intensity in a direction ÷ average radiation intensity over all directions",
        "o": [
          "Directivity",
          "Radiation power density",
          "Gain",
          "Array factor"
        ],
        "a": 0,
        "unit": 1,
        "fam": "W4"
      },
      {
        "p": 4,
        "n": 9,
        "q": "Tuned radio frequency receivers have current consumption of the order of",
        "o": [
          "3 to 5 mA",
          "500 mA",
          "5 A",
          "100 A"
        ],
        "a": 0,
        "unit": 3,
        "low": 1,
        "fam": "W5"
      },
      {
        "p": 4,
        "n": 10,
        "q": "Role of the transmitter in a communication system",
        "o": [
          "Decode a signal",
          "Convert one form of energy into another",
          "Detect and amplify information",
          "Produce radio waves to transmit data"
        ],
        "a": 3,
        "unit": 3,
        "low": 1,
        "fam": "W6"
      },
      {
        "p": 4,
        "n": 11,
        "q": "In SAW resonator, SAW stands for",
        "o": [
          "Surface acoustic wave",
          "Sensitive acoustic wave",
          "Surface analog wave",
          "Selective analog wave"
        ],
        "a": 0,
        "unit": 3,
        "fam": "W6"
      },
      {
        "p": 4,
        "n": 12,
        "q": "The superheterodyne principle provides selectivity at the",
        "o": [
          "RF stage",
          "IF stage",
          "Demodulating stage",
          "Audio stage"
        ],
        "a": 1,
        "unit": 3,
        "fam": "W5"
      },
      {
        "p": 4,
        "n": 13,
        "q": "Frequencies around 60 GHz suffer significant absorption due to",
        "o": [
          "Oxygen",
          "Nitrogen",
          "Carbon dioxide",
          "Oxygen and nitrogen"
        ],
        "a": 0,
        "unit": 4,
        "fam": "W8"
      },
      {
        "p": 4,
        "n": 14,
        "q": "The project acronym MAGNET stands for",
        "o": [
          "My personal Adaptive Global NET",
          "Magnet and Global Network",
          "Mega and Giga Network",
          "My Personal Adaptive Giga Network"
        ],
        "a": 0,
        "unit": 4,
        "fam": "W7"
      },
      {
        "p": 4,
        "n": 15,
        "q": "___ evaluates the radio environment for wireless communication",
        "o": [
          "Channel coding",
          "Channel encoding",
          "Channel sounding",
          "Channel decoding"
        ],
        "a": 2,
        "unit": 1,
        "fam": "W13"
      },
      {
        "p": 4,
        "n": 16,
        "q": "Frequency band called the millimetre-wave band",
        "o": [
          "3–30 GHz",
          "30–300 GHz",
          "300–3000 MHz",
          "3000–30000 MHz"
        ],
        "a": 1,
        "unit": 4,
        "fam": "W8"
      },
      {
        "p": 4,
        "n": 17,
        "q": "Laser noise: dominant contribution from two diffusion coefficients, others nearly",
        "o": [
          "One",
          "Zero",
          "Non-zero",
          "Infinity"
        ],
        "a": 1,
        "unit": 5,
        "low": 1,
        "fam": "W11"
      },
      {
        "p": 4,
        "n": 18,
        "q": "Slope of the transfer function varies ___ due to nonlinear electro-absorption",
        "o": [
          "Point-to-point",
          "Gradient",
          "Line",
          "Intercept"
        ],
        "a": 0,
        "unit": 4,
        "low": 1,
        "fam": "W11"
      },
      {
        "p": 4,
        "n": 19,
        "q": "Edge-coupled photodiodes: optical propagation and carrier transport directions are",
        "o": [
          "Parallel",
          "Along the axis",
          "Direction of propagation",
          "Perpendicular"
        ],
        "a": 3,
        "unit": 5,
        "low": 1,
        "fam": "W11"
      },
      {
        "p": 4,
        "n": 20,
        "q": "Optical receiver component that regenerates the data signal with minimum error",
        "o": [
          "Photodiode",
          "Signal processing circuits",
          "Linear circuitry",
          "Photocell"
        ],
        "a": 1,
        "unit": 5,
        "low": 1,
        "fam": "W11"
      },
      {
        "p": 3,
        "n": 1,
        "q": "IEEE specification for wireless LAN (physical and data link layers)",
        "o": [
          "IEEE 802.3",
          "IEEE 802.11",
          "IEEE 802.5",
          "IEEE 802.2"
        ],
        "a": 1,
        "unit": 1,
        "fam": "W1"
      },
      {
        "p": 3,
        "n": 2,
        "q": "Frequency Wi-Fi works on",
        "o": [
          "2.4 MHz",
          "5 MHz",
          "5 GHz",
          "10 GHz"
        ],
        "a": 2,
        "unit": 1,
        "fam": "W1"
      },
      {
        "p": 3,
        "n": 3,
        "q": "ZigBee is a ___ task group",
        "o": [
          "Body Area Network",
          "Personal Area Network",
          "Mesh Area Network",
          "Coexistence Area Network"
        ],
        "a": 1,
        "unit": 1,
        "fam": "W3"
      },
      {
        "p": 3,
        "n": 4,
        "q": "Multiple access technique used by IEEE 802.11 wireless LAN",
        "o": [
          "CDMA",
          "ALOHA",
          "CSMA/CA",
          "CSMA/CD"
        ],
        "a": 2,
        "unit": 1,
        "fam": "W1"
      },
      {
        "p": 3,
        "n": 5,
        "q": "Radiation intensity in a direction ÷ average radiation intensity over all directions",
        "o": [
          "Radiation power density",
          "Directivity",
          "Gain",
          "Antenna factor"
        ],
        "a": 1,
        "unit": 1,
        "fam": "W4"
      },
      {
        "p": 3,
        "n": 6,
        "q": "How directivity and effective aperture are related",
        "o": [
          "Inversely proportional",
          "Independent",
          "Directly proportional",
          "Depends on input power"
        ],
        "a": 2,
        "unit": 2,
        "fam": "W4"
      },
      {
        "p": 3,
        "n": 7,
        "q": "Antenna type where a patch is created during fabrication",
        "o": [
          "Horn",
          "Microstrip",
          "Wire",
          "Lens"
        ],
        "a": 1,
        "unit": 2,
        "fam": "W4"
      },
      {
        "p": 3,
        "n": 8,
        "q": "Ideal source radiating power equally in all directions",
        "o": [
          "Isotropic",
          "Omni-directional",
          "Directional",
          "Transducer"
        ],
        "a": 0,
        "unit": 1,
        "fam": "W4"
      },
      {
        "p": 3,
        "n": 9,
        "q": "Selectivity of most receivers is determined largely by",
        "o": [
          "Sensitivity",
          "Characteristics of the IF section",
          "Antenna direction",
          "Polarization"
        ],
        "a": 1,
        "unit": 3,
        "fam": "W5"
      },
      {
        "p": 3,
        "n": 10,
        "q": "Advantage of superheterodyne over tuned radio frequency receivers",
        "o": [
          "High gain and better sensitivity",
          "Better selectivity at high frequencies",
          "Stability",
          "Noise suppression"
        ],
        "a": 1,
        "unit": 3,
        "low": 1,
        "fam": "W5"
      },
      {
        "p": 3,
        "n": 11,
        "q": "In a radio receiver, if the intermediate frequency is too low",
        "o": [
          "Image-frequency rejection will improve",
          "Selectivity will be too sharp",
          "Local oscillator selectivity must be lowered",
          "Gain will be high"
        ],
        "a": 1,
        "unit": 3,
        "low": 1,
        "fam": "W5"
      },
      {
        "p": 3,
        "n": 12,
        "q": "The RF (printed FM) amplifier in a superheterodyne receiver",
        "o": [
          "Increases selectivity",
          "Suppresses noise",
          "Provides improved tracking",
          "Improves the rejection of the image frequency"
        ],
        "a": 3,
        "unit": 3,
        "low": 1,
        "fam": "W5"
      },
      {
        "p": 3,
        "n": 13,
        "q": "WPAN frequency range per 60 GHz regulation status",
        "o": [
          "53.2–56 GHz",
          "56.2–57 GHz",
          "58.2–62 GHz",
          "54.25–58.2 GHz"
        ],
        "a": 2,
        "unit": 4,
        "low": 1,
        "fam": "W8"
      },
      {
        "p": 3,
        "n": 14,
        "q": "ISM frequency range per 60 GHz regulation status",
        "o": [
          "63.2–66 GHz",
          "61–61.5 GHz",
          "68.2–72 GHz",
          "64.25–68.2 GHz"
        ],
        "a": 1,
        "unit": 4,
        "fam": "W8"
      },
      {
        "p": 3,
        "n": 15,
        "q": "Electromagnetic wave propagation cannot be attributed to",
        "o": [
          "Reflection",
          "Diffraction",
          "Scattering",
          "Sectoring"
        ],
        "a": 3,
        "unit": 4,
        "fam": "W13"
      },
      {
        "p": 3,
        "n": 16,
        "q": "Impulse response of an FIR filter is of ___ duration",
        "o": [
          "Finite",
          "Infinite",
          "Both",
          "Time variable"
        ],
        "a": 0,
        "unit": 3
      },
      {
        "p": 3,
        "n": 17,
        "q": "Key characteristic of a VCSEL",
        "o": [
          "High power output",
          "Light from the side",
          "Light emitted perpendicular to the surface",
          "Very long coherence length"
        ],
        "a": 2,
        "unit": 5,
        "fam": "W11"
      },
      {
        "p": 3,
        "n": 18,
        "q": "UWB radio systems operate at",
        "o": [
          "3.1 kHz–10.6 kHz",
          "3.1 MHz–10.6 MHz",
          "3.1 GHz–10.6 GHz",
          "3.1 Hz–10 GHz"
        ],
        "a": 2,
        "unit": 4,
        "fam": "W9"
      },
      {
        "p": 3,
        "n": 19,
        "q": "Capacity increase in optical communication comes from",
        "o": [
          "FDM",
          "Wavelength Division Multiplexing",
          "TDM",
          "Amplitude Division Multiplexing"
        ],
        "a": 1,
        "unit": 5,
        "fam": "W11"
      },
      {
        "p": 3,
        "n": 20,
        "q": "NOT a category of fibre optic communication systems",
        "o": [
          "Point-to-point links",
          "Lumped network",
          "Distributed networks",
          "Local area networks"
        ],
        "a": 1,
        "unit": 5,
        "fam": "W11"
      },
      {
        "p": 2,
        "n": 1,
        "q": "Operating frequencies of Wi-Fi",
        "o": [
          "2.4 GHz and 5 GHz",
          "2.9 GHz and 5 GHz",
          "3.4 GHz and 5 GHz",
          "4.4 GHz and 5 GHz"
        ],
        "a": 0,
        "unit": 1,
        "fam": "W1"
      },
      {
        "p": 2,
        "n": 2,
        "q": "Main purpose of modulation",
        "o": [
          "Combine two waves of different frequencies",
          "Waveshaping of the carrier",
          "Transmit low-frequency information over long distance efficiently",
          "Reduce sidebands"
        ],
        "a": 2,
        "unit": 1,
        "fam": "W6"
      },
      {
        "p": 2,
        "n": 3,
        "q": "Organisation with authority over interstate and international communication commerce in the US",
        "o": [
          "ITU-T",
          "IEEE",
          "FCC",
          "ISOC"
        ],
        "a": 2,
        "unit": 1
      },
      {
        "p": 2,
        "n": 4,
        "q": "Name of the 300 MHz of unlicensed spectrum allocated by the FCC",
        "o": [
          "UNII",
          "Unlicensed PCS",
          "mm wave",
          "Bluetooth"
        ],
        "a": 0,
        "unit": 1
      },
      {
        "p": 2,
        "n": 5,
        "q": "Folded dipole antenna belongs to which type",
        "o": [
          "Reflector",
          "Aperture",
          "Lens",
          "Wire"
        ],
        "a": 3,
        "unit": 2,
        "fam": "W4"
      },
      {
        "p": 2,
        "n": 6,
        "q": "Bandwidth of the channel used in the hopset",
        "o": [
          "Hopping bandwidth",
          "Total hopping bandwidth",
          "Instantaneous bandwidth",
          "3 dB bandwidth"
        ],
        "a": 2,
        "unit": 1,
        "low": 1,
        "fam": "W9"
      },
      {
        "p": 2,
        "n": 7,
        "q": "Antenna often used for satellite communication due to high gain",
        "o": [
          "Loop",
          "Dipole",
          "Parabolic",
          "Log-periodic"
        ],
        "a": 2,
        "unit": 2,
        "fam": "W4"
      },
      {
        "p": 2,
        "n": 8,
        "q": "Part of the electromagnetic spectrum RF frequencies occupy",
        "o": [
          "Infrared",
          "Microwave",
          "Ultraviolet",
          "Radio"
        ],
        "a": 3,
        "unit": 4,
        "fam": "W13"
      },
      {
        "p": 2,
        "n": 9,
        "q": "Superheterodyne: mixing 550 kHz and 1050 kHz generates a new signal at",
        "o": [
          "550 kHz",
          "1050 kHz",
          "1000 kHz",
          "1600 kHz"
        ],
        "a": 3,
        "unit": 3,
        "fam": "W5"
      },
      {
        "p": 2,
        "n": 10,
        "q": "Main function of the RF amplifier in a superheterodyne receiver",
        "o": [
          "Improved tracking",
          "Better adjacent-channel rejection",
          "Increase tuning range",
          "Improve rejection of the image frequency"
        ],
        "a": 3,
        "unit": 3,
        "fam": "W5"
      },
      {
        "p": 2,
        "n": 11,
        "q": "Primary function of a repeater",
        "o": [
          "Multiply signals",
          "Convert analog to digital",
          "Extend the range by retransmitting signals",
          "Cut received signals"
        ],
        "a": 2,
        "unit": 1,
        "fam": "W6"
      },
      {
        "p": 2,
        "n": 12,
        "q": "TRF stands for",
        "o": [
          "Tuned Radio Frequency",
          "Transmitted Radio Frequency",
          "Time-Resolved Fluorescence",
          "Transmission Rate Factor"
        ],
        "a": 0,
        "unit": 1,
        "fam": "W5"
      },
      {
        "p": 2,
        "n": 13,
        "q": "Signal distorts if its bandwidth is greater than the bandwidth of the",
        "o": [
          "Receiver",
          "Radio channel",
          "Multipath channel",
          "Transceiver"
        ],
        "a": 2,
        "unit": 1,
        "low": 1,
        "fam": "W13"
      },
      {
        "p": 2,
        "n": 14,
        "q": "Lowest frequency among",
        "o": [
          "Infrared",
          "X-rays",
          "Gamma rays",
          "UV rays"
        ],
        "a": 0,
        "unit": 1,
        "fam": "W13"
      },
      {
        "p": 2,
        "n": 15,
        "q": "Typical range of a WPAN",
        "o": [
          "Up to 10 m",
          "Up to 100 m",
          "Up to 1 km",
          "Up to 10 km"
        ],
        "a": 0,
        "unit": 4,
        "fam": "W3"
      },
      {
        "p": 2,
        "n": 16,
        "q": "Multipath propagation is",
        "o": [
          "Many signals on one frequency",
          "Scattering by obstacles giving multiple signal paths",
          "Encoding digital data",
          "Multiple antennas"
        ],
        "a": 1,
        "unit": 2,
        "fam": "W13"
      },
      {
        "p": 2,
        "n": 17,
        "q": "Modulation technique typically used in VLC (options as printed)",
        "o": [
          "AM",
          "FM",
          "PM",
          "OFDM"
        ],
        "a": 3,
        "unit": 5,
        "low": 1,
        "fam": "W12"
      },
      {
        "p": 2,
        "n": 18,
        "q": "Example of line-of-sight communication",
        "o": [
          "Indoor",
          "Outdoor",
          "Satellite transmission",
          "Underwater"
        ],
        "a": 2,
        "unit": 1,
        "low": 1,
        "fam": "W13"
      },
      {
        "p": 2,
        "n": 19,
        "q": "Converts the electrical signal to an optical signal",
        "o": [
          "Optical photodetector",
          "Demultiplexer",
          "Multiplexer",
          "Light emitting diode"
        ],
        "a": 3,
        "unit": 5,
        "fam": "W12"
      },
      {
        "p": 2,
        "n": 20,
        "q": "Limitation of VLC technology",
        "o": [
          "Does not pass through objects",
          "Network coverage is high",
          "High reliability",
          "Line of sight not required"
        ],
        "a": 0,
        "unit": 5,
        "fam": "W12"
      },
      {
        "p": 1,
        "n": 1,
        "q": "Stage at which the superheterodyne principle provides selectivity",
        "o": [
          "RF stage",
          "IF stage",
          "Demodulating stage",
          "Audio stage"
        ],
        "a": 1,
        "unit": 3,
        "fam": "W5"
      },
      {
        "p": 1,
        "n": 2,
        "q": "Process of recovering the information signal from the received carrier",
        "o": [
          "Sensitivity",
          "Selectivity",
          "Demodulation",
          "Fidelity"
        ],
        "a": 2,
        "unit": 1,
        "fam": "W5"
      },
      {
        "p": 1,
        "n": 3,
        "q": "Function of the local oscillator in a superheterodyne receiver",
        "o": [
          "Detect the modulating signal",
          "Amplify the carrier",
          "Shift the received carrier to the IF band",
          "Improve image rejection"
        ],
        "a": 2,
        "unit": 3,
        "fam": "W5"
      },
      {
        "p": 1,
        "n": 4,
        "q": "Part of the transmitter that generates the carrier frequency",
        "o": [
          "Oscillator",
          "Filter",
          "Amplifier",
          "Tuning circuit"
        ],
        "a": 0,
        "unit": 3,
        "fam": "W6"
      },
      {
        "p": 1,
        "n": 5,
        "q": "Wavelength range of the millimetre-wave spectrum",
        "o": [
          "10 mm to 1 mm",
          "100 mm to 1000 mm",
          "10000 mm to 100000 mm",
          "All of the above"
        ],
        "a": 0,
        "unit": 4,
        "fam": "W8"
      },
      {
        "p": 1,
        "n": 6,
        "q": "Wireless standards used to implement WPAN",
        "o": [
          "IrDA",
          "Bluetooth",
          "IEEE 802.15",
          "All of the above"
        ],
        "a": 3,
        "unit": 4,
        "fam": "W3"
      },
      {
        "p": 1,
        "n": 7,
        "q": "Acronym MAGNET",
        "o": [
          "My personal Adaptive Global NET",
          "Magnet and Global Network",
          "Mega and Giga Network",
          "My Personal Adaptive Giga Network"
        ],
        "a": 0,
        "unit": 4,
        "fam": "W7"
      },
      {
        "p": 1,
        "n": 8,
        "q": "Modulation scheme used in VLC (options as printed)",
        "o": [
          "OFDM",
          "FSK",
          "PPM",
          "ASK"
        ],
        "a": 0,
        "unit": 5,
        "low": 1,
        "fam": "W12"
      },
      {
        "p": 1,
        "n": 10,
        "q": "Use of the optical concentrator",
        "o": [
          "Improve the effective signal-receiving area",
          "Provide noise-free gain",
          "Decrease reception gain",
          "Increase reception gain"
        ],
        "a": 0,
        "unit": 5,
        "low": 1,
        "fam": "W12"
      },
      {
        "p": 0,
        "n": 1,
        "q": "IEEE communications standard for WLAN",
        "o": [
          "802.11",
          "802.3",
          "802.15.4",
          "802.14"
        ],
        "a": 0,
        "unit": 1,
        "fam": "W1"
      },
      {
        "p": 0,
        "n": 2,
        "q": "Power-saving mode: not directly addressable in the piconet but greatest power saving",
        "o": [
          "Sniff",
          "Park",
          "Hold",
          "Sleep"
        ],
        "a": 1,
        "unit": 1,
        "fam": "W2"
      },
      {
        "p": 0,
        "n": 3,
        "q": "Significance of circuit miniaturization in wireless communication",
        "o": [
          "Analog and digital functions on one chip",
          "Fast data transmission",
          "Higher frequency",
          "Good battery backup"
        ],
        "a": 0,
        "unit": 1,
        "low": 1
      },
      {
        "p": 0,
        "n": 4,
        "q": "Concept on which Bluetooth works",
        "o": [
          "FHSS",
          "TDMA",
          "DSSS",
          "OFDM"
        ],
        "a": 0,
        "unit": 1,
        "fam": "W2"
      },
      {
        "p": 0,
        "n": 5,
        "q": "Channel access method used in WLAN",
        "o": [
          "CSMA/CA",
          "CSMA/CD",
          "CSGC/CA",
          "CSGC/CD"
        ],
        "a": 0,
        "unit": 1,
        "fam": "W1"
      },
      {
        "p": 0,
        "n": 6,
        "q": "Coding scheme that combines the NRZ-I and RZ ideas",
        "o": [
          "Manchester",
          "Differential Manchester",
          "Alternate Mark Inversion",
          "Line coding"
        ],
        "a": 1,
        "unit": 2,
        "fam": "W10"
      },
      {
        "p": 0,
        "n": 7,
        "q": "Transmission technique that changes frequency one or more times per data bit",
        "o": [
          "Slow hopping",
          "Fast hopping",
          "Moderate hopping",
          "Null hopping"
        ],
        "a": 1,
        "unit": 1,
        "fam": "W9"
      },
      {
        "p": 0,
        "n": 8,
        "q": "Radiation resistance of a two-wire folded dipole",
        "o": [
          "73 Ω",
          "292 Ω",
          "100 Ω",
          "50 Ω"
        ],
        "a": 1,
        "unit": 2,
        "fam": "W4"
      },
      {
        "p": 0,
        "n": 9,
        "q": "Performance factor associated with spread-spectrum techniques",
        "o": [
          "Temporal gain",
          "Fidelity",
          "Process gain",
          "Sensitivity"
        ],
        "a": 2,
        "unit": 2,
        "fam": "W9"
      }
    ],
    "families": [
      {
        "id": "W5",
        "title": "Superheterodyne and receivers",
        "papers": [
          "CLA-2 (2026)",
          "PYQ Nov 2024",
          "PYQ Jul 2025",
          "PYQ Nov 2025"
        ],
        "count": 4,
        "questions": 12,
        "tip": "Selectivity comes from the IF stage; the LO shifts the carrier to IF; the RF amplifier improves image rejection; demodulation recovers the information; TRF receivers draw only a few mA; too low an IF makes selectivity too sharp; mixing 550 and 1050 kHz gives 1600 kHz (sum) and 500 kHz (difference); TRF = Tuned Radio Frequency.",
        "unit": 3
      },
      {
        "id": "W4",
        "title": "Directivity and antenna terms",
        "papers": [
          "CLA-1 (2026)",
          "PYQ Nov 2024",
          "PYQ Jul 2025",
          "PYQ Nov 2025"
        ],
        "count": 4,
        "questions": 9,
        "tip": "Directivity = radiation intensity in a direction ÷ average intensity; directivity ∝ effective aperture; aperture efficiency = effective ÷ physical area; isotropic radiates equally; patch → microstrip; folded dipole 292 Ω and is a wire antenna; parabolic antennas give high gain for satellites.",
        "unit": 2
      },
      {
        "id": "W1",
        "title": "Wi-Fi and WLAN",
        "papers": [
          "CLA-1 (2026)",
          "PYQ Nov 2024",
          "PYQ Jul 2025",
          "PYQ Nov 2025"
        ],
        "count": 4,
        "questions": 7,
        "tip": "WLAN = IEEE 802.11; BSS = Basic Service Set; Wi-Fi works at 2.4 and 5 GHz; access method CSMA/CA.",
        "unit": 1
      },
      {
        "id": "W9",
        "title": "UWB and spread spectrum",
        "papers": [
          "CLA-1 (2026)",
          "PYQ Nov 2024",
          "PYQ Jul 2025",
          "PYQ Nov 2025"
        ],
        "count": 4,
        "questions": 6,
        "tip": "UWB = 3.1–10.6 GHz with very low power spectral density; spread spectrum resists multipath fading and interference; fast hopping changes frequency within a bit; performance measure = processing gain; the bandwidth of one hop channel is the instantaneous bandwidth.",
        "unit": 1
      },
      {
        "id": "W3",
        "title": "Zigbee and WPAN standards",
        "papers": [
          "CLA-2 (2026)",
          "PYQ Nov 2024",
          "PYQ Jul 2025",
          "PYQ Nov 2025"
        ],
        "count": 4,
        "questions": 4,
        "tip": "Zigbee is a Personal Area Network task group (802.15.4) with only 1 coordinator; WPAN standards: IrDA, Bluetooth, IEEE 802.15; WPAN range is about 10 m.",
        "unit": 4
      },
      {
        "id": "W13",
        "title": "Propagation and spectrum",
        "papers": [
          "PYQ Nov 2024",
          "PYQ Jul 2025",
          "PYQ Nov 2025"
        ],
        "count": 3,
        "questions": 7,
        "tip": "RF = radio part of the spectrum; infrared has the lowest frequency of IR, UV, X-ray, gamma; multipath = scattered copies along several paths; a signal distorts when its bandwidth exceeds the multipath channel bandwidth; satellite links are line of sight; channel sounding measures the radio channel.",
        "unit": 4
      },
      {
        "id": "W6",
        "title": "Transmitter, modulation and repeaters",
        "papers": [
          "CLA-2 (2026)",
          "PYQ Nov 2024",
          "PYQ Nov 2025"
        ],
        "count": 3,
        "questions": 5,
        "tip": "The oscillator generates the carrier; the transmitter produces radio waves to carry data; SAW = surface acoustic wave; modulation lets low-frequency information travel far; a repeater extends range by retransmitting.",
        "unit": 3
      },
      {
        "id": "W8",
        "title": "Millimetre wave and 60 GHz",
        "papers": [
          "CLA-2 (2026)",
          "PYQ Jul 2025",
          "PYQ Nov 2025"
        ],
        "count": 3,
        "questions": 5,
        "tip": "mm wave = 30–300 GHz, wavelength 10 mm to 1 mm; 60 GHz is absorbed by oxygen; ISM at 60 GHz = 61–61.5 GHz.",
        "unit": 4
      },
      {
        "id": "W11",
        "title": "Optical and VCSEL",
        "papers": [
          "PYQ Jul 2025",
          "PYQ Nov 2025"
        ],
        "count": 2,
        "questions": 7,
        "tip": "VCSEL emits perpendicular to the surface; WDM increases capacity; fibre system categories are point-to-point, distributed and LAN; edge-coupled photodiode: light and carriers move perpendicular; an LED converts electrical to optical signals.",
        "unit": 5
      },
      {
        "id": "W12",
        "title": "Visible light communication",
        "papers": [
          "CLA-2 (2026)",
          "PYQ Nov 2024"
        ],
        "count": 2,
        "questions": 5,
        "tip": "VLC uses LEDs (intensity modulation; OFDM in these papers); light does not pass through objects; an optical concentrator enlarges the receiving area.",
        "unit": 5
      },
      {
        "id": "W2",
        "title": "Bluetooth",
        "papers": [
          "CLA-1 (2026)",
          "PYQ Nov 2025"
        ],
        "count": 2,
        "questions": 3,
        "tip": "Bluetooth uses FHSS; SCO links carry real-time voice; park mode is not directly addressable and saves the most power.",
        "unit": 1
      },
      {
        "id": "W7",
        "title": "MAGNET",
        "papers": [
          "CLA-2 (2026)",
          "PYQ Nov 2025"
        ],
        "count": 2,
        "questions": 2,
        "tip": "MAGNET = My personal Adaptive Global NET.",
        "unit": 4
      },
      {
        "id": "W10",
        "title": "Line coding",
        "papers": [
          "CLA-1 (2026)",
          "PYQ Nov 2025"
        ],
        "count": 2,
        "questions": 2,
        "tip": "Polar RZ: 0 = negative pulse for half the bit; differential Manchester combines NRZ-I and RZ ideas.",
        "unit": 2
      }
    ],
    "note": "Part A is 20 one-mark MCQs. The papers print no answer key: every answer here was worked out by hand, and the ones marked “check” are less certain."
  }
};
