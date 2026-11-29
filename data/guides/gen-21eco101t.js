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
    "at": "2026-11-29T18:06:19.619Z",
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
      "title": "Teacher's important topics: Units 1 and 2",
      "text": "From the handwritten important-topics sheet. Unit 1: elements of a wireless system (block diagram), IEEE 802.11 / Wi-Fi architecture and types, Zigbee architecture and protocol, Bluetooth architecture and protocol, UWB transmitter and receiver block diagram, reasons for and characteristics of short-range radio. Unit 2: radio link diagram and code hopping, RFID transceiver, line-coding waveforms (unipolar, RZ, NRZ, Manchester), DSSS and FHSS with diagrams, antenna characteristics (impedance, directivity, gain, effective area, polarization), wireless microphone system."
    },
    {
      "title": "CLA-2 question bank: Units 3 to 5",
      "text": "Superheterodyne receiver and image-frequency rejection, software radio, ASH and TRF receivers, digital and PLL frequency synthesizers, direct-conversion receiver, IEEE 802.15.3c usage models, WPAN characteristics, millimetre-wave advantages and challenges, CEPD model, UWB features, UROOF mixed channel, MB-OFDM radio over fibre, RoF architecture, VLC architecture."
    },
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
      "Question bank – Unit 1",
      "Question bank – Unit 2",
      "Question bank – Unit 3",
      "Question bank – Unit 4",
      "Question bank – Unit 5",
      "CLA-1 (2026)",
      "CLA-2 (2026)",
      "PYQ Nov 2024",
      "PYQ Jul 2025",
      "PYQ Nov 2025"
    ],
    "nExam": 5,
    "units": [
      "Short-range standards",
      "Antennas, modulation, coding",
      "RF transmitters and receivers",
      "Millimetre wave and WPAN",
      "Optical and radio over fibre"
    ],
    "questions": [
      {
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 9,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
        "n": 10,
        "q": "Advantage of superheterodyne over tuned radio frequency receivers",
        "o": [
          "High gain and better sensitivity",
          "Better selectivity at high frequencies",
          "Stability",
          "Noise suppression"
        ],
        "a": 0,
        "unit": 3,
        "low": 1,
        "fam": "W5"
      },
      {
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 8,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 7,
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
        "p": 6,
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
        "p": 6,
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
        "p": 6,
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
        "p": 6,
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
        "p": 6,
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
        "p": 6,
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
        "p": 6,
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
        "p": 6,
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
        "p": 6,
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
        "p": 5,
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
        "p": 5,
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
        "p": 5,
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
        "p": 5,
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
        "p": 5,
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
        "p": 5,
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
        "p": 5,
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
        "p": 5,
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
        "p": 5,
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
      },
      {
        "p": 4,
        "n": 1,
        "q": "What does UROOF stand for?",
        "o": [
          "Ultra-Reliable Optical Over Fiber",
          "Ultra-wideband Radio-over-Optical Fiber",
          "Unified RF-Optical Over Fiber",
          "Ultra-Resilient Optical Fusion"
        ],
        "a": 1,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 2,
        "q": "A key advantage of UROOF technology is:",
        "o": [
          "Increased wireless interference",
          "Lower data rates",
          "Enhanced bandwidth over optical links",
          "Use of copper wires"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 3,
        "q": "In RF to optical conversion, the RF signal modulates:",
        "o": [
          "A capacitor",
          "An antenna",
          "An optical carrier",
          "A microwave amplifier"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 4,
        "q": "Which device is primarily used for converting optical signals back to RF?",
        "o": [
          "Laser diode",
          "Photodetector",
          "Modulator",
          "Mixer"
        ],
        "a": 1,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 5,
        "q": "Microwave mixing in the optical domain enables:",
        "o": [
          "Digital-to-analog conversion",
          "Frequency multiplication",
          "UWB signal up/down conversion",
          "Modulation suppression"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 6,
        "q": "Which optical device can perform microwave mixing?",
        "o": [
          "Photodiode",
          "Mach-Zehnder Modulator",
          "LED",
          "Circulator"
        ],
        "a": 1,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 7,
        "q": "An Integrated UROOF Transceiver includes:",
        "o": [
          "Only laser sources",
          "Wireless-only components",
          "Both optical and RF components",
          "Analog-to-digital converters only"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 8,
        "q": "The function of IUT is to:",
        "o": [
          "Demultiplex fiber signals only",
          "Perform baseband filtering",
          "Enable bidirectional RF-optical conversion",
          "Increase noise"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 9,
        "q": "Mixed wireless-wired UROOF systems combine:",
        "o": [
          "Only optical components",
          "Fiber and copper cables",
          "Wireless links and fiber optics",
          "Lasers and LEDs only"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 10,
        "q": "Main challenge in mixed UROOF channels:",
        "o": [
          "Excessive data rates",
          "Seamless transition between domains",
          "Lack of photodetectors",
          "Low power consumption"
        ],
        "a": 1,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 11,
        "q": "Carrier-to-noise ratio is defined as:",
        "o": [
          "Ratio of signal to interference",
          "Signal strength to total bandwidth",
          "Signal power to noise power",
          "Modulation index to noise"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 12,
        "q": "Improving CNR results in:",
        "o": [
          "Increased BER",
          "Lower transmission rates",
          "Better signal quality",
          "Lower optical efficiency"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 13,
        "q": "Which of the following contributes to photodetector noise?",
        "o": [
          "Mode hopping",
          "Shot noise",
          "Interference fading",
          "Gain compression"
        ],
        "a": 1,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 14,
        "q": "Laser noise can be categorized as:",
        "o": [
          "Electrical and magnetic",
          "Amplitude and phase noise",
          "Linear and exponential",
          "Temporal and spatial"
        ],
        "a": 1,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 15,
        "q": "Clipping distortion occurs when:",
        "o": [
          "RF signal has low gain",
          "Signal exceeds dynamic range",
          "Noise is filtered out",
          "Optical power is minimized"
        ],
        "a": 1,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 16,
        "q": "Main impact of clipping distortion:",
        "o": [
          "Reduced laser lifespan",
          "Increased data rate",
          "Signal distortion and BER increase",
          "Optical attenuation"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 17,
        "q": "Latency in UROOF systems refers to:",
        "o": [
          "Optical amplification",
          "Delay in signal propagation and processing",
          "Data compression delay",
          "Beamforming delay"
        ],
        "a": 1,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 18,
        "q": "Reducing latency improves:",
        "o": [
          "Bit rate",
          "BER",
          "Real-time application performance",
          "Optical modulation"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 19,
        "q": "Modal dispersion in multimode fiber results in:",
        "o": [
          "Faster data rates",
          "Reduced latency",
          "Signal broadening",
          "Improved CNR"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 20,
        "q": "Which modeling technique is used in fiber propagation?",
        "o": [
          "Rayleigh scattering",
          "Split-step Fourier method",
          "Modulation index model",
          "Shannon capacity theorem"
        ],
        "a": 1,
        "unit": 5,
        "low": 1,
        "qb": 1
      },
      {
        "p": 4,
        "n": 21,
        "q": "Ultra-wideband (UWB) signals occupy:",
        "o": [
          "< 100 kHz",
          "500 MHz or more",
          "Narrowband frequencies",
          "Audio frequency range"
        ],
        "a": 1,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 22,
        "q": "UWB is suitable for:",
        "o": [
          "Long-range underwater communication",
          "Low-data-rate medical implants",
          "Short-range high-speed wireless applications",
          "Power line communication"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 23,
        "q": "MB-OFDM divides:",
        "o": [
          "Modulation into phases",
          "Time into channels",
          "UWB spectrum into sub-bands",
          "Fiber length into segments"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 24,
        "q": "Multimode fiber limits performance due to:",
        "o": [
          "High cost",
          "Modal dispersion",
          "Narrow bandwidth",
          "High BER"
        ],
        "a": 1,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 25,
        "q": "All-optical UWB generation avoids:",
        "o": [
          "Lasers",
          "Photonic devices",
          "Electronic bottlenecks",
          "RF antennas"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 26,
        "q": "Technique used in all-optical UWB pulse generation:",
        "o": [
          "Time gating",
          "Sampling",
          "Frequency shifting",
          "Filtering"
        ],
        "a": 0,
        "unit": 5,
        "low": 1,
        "qb": 1
      },
      {
        "p": 4,
        "n": 27,
        "q": "VLC stands for:",
        "o": [
          "Variable Link Control",
          "Visible Light Communication",
          "Visual Line Channel",
          "Video Light Carrier"
        ],
        "a": 1,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 28,
        "q": "Main VLC transmitter is a:",
        "o": [
          "Microwave antenna",
          "LED",
          "Laser diode",
          "Mixer"
        ],
        "a": 1,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 29,
        "q": "A commonly used VLC modulation scheme is:",
        "o": [
          "QPSK",
          "OFDM",
          "ASK",
          "FSK"
        ],
        "a": 1,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 4,
        "n": 30,
        "q": "Major challenge in VLC systems:",
        "o": [
          "Poor BER",
          "Low brightness",
          "Line-of-sight requirement",
          "Fiber attenuation"
        ],
        "a": 2,
        "unit": 5,
        "qb": 1
      },
      {
        "p": 3,
        "n": 1,
        "q": "The 60 GHz millimetre-wave is ----------------",
        "o": [
          "Unlicensed spectrum band",
          "Licensed spectrum band",
          "Both a and b",
          "High band spectrum"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 2,
        "q": "Frequencies around 60 GHz experience the significant of------------------",
        "o": [
          "Absorption by Oxygen",
          "Absorption by nitrogen",
          "Absorption by carbon di oxide",
          "Absorption by both oxygen and nitrogen"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 3,
        "q": "The 60 GHz multipath propagation channel has been investigated by",
        "o": [
          "France Telecom R&D through the RNRT COMMINDOR project",
          "IST-MAGNET project and IEEE802.15.3c TG",
          "both a and b",
          "ECMA"
        ],
        "a": 2,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 4,
        "q": "France Telecom has carried out many measurements to characterize the 60 GHz multipath channel in the-------------------------- domains.",
        "o": [
          "Time domains",
          "Time and spatial/angular domains",
          "Time and frequency domains",
          "Both b and c"
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 5,
        "q": "The RMS delay spread is the ---------------------------------",
        "o": [
          "Square root of third central moment of the power delay profile",
          "Multiplication of power delay profile and distance",
          "Square root of the second central moment of the power delay profile",
          "Both a and c"
        ],
        "a": 2,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 6,
        "q": "France Telecom carried out measurements to specify---------------",
        "o": [
          "Attenuation loss",
          "Path-loss attenuation",
          "Radio signal path loss",
          "All of the above."
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 7,
        "q": "CEPD model is a ----------------------------",
        "o": [
          "Single path propagation model",
          "Multipath propagation model",
          "Both a and b",
          "Statistical propagation model"
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 8,
        "q": "--------are examples of line-of-sight communication",
        "o": [
          "FM radio",
          "FM radio, microwave and satellite transmission",
          "Microwave",
          "Satellite transmission and communication"
        ],
        "a": 1,
        "unit": 4,
        "low": 1,
        "qb": 1
      },
      {
        "p": 3,
        "n": 9,
        "q": "A ----------consisting of personal devices in the close physical vicinity of a user including devices moving around with him or her.",
        "o": [
          "core PAN",
          "WAN",
          "MAN",
          "WLAN"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 10,
        "q": "Millimeter wave (MM wave), also known as millimeter band, is the band of spectrum with wavelengths between -----------------",
        "o": [
          "10 millimeters and 1 millimeter",
          "100 millimeters and 1000 millimeter",
          "10000 millimeters and 100000 millimeters",
          "All the above"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 11,
        "q": "A ---------------is a federation of several PAN networks based on peer-to-peer architectures, flexible air interfaces (AI) to cover a large bit rate range.",
        "o": [
          "Personal Network",
          "Core PAN",
          "BAN",
          "Foreign devices"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 12,
        "q": "A ---------------is core PAN associated to a user enabled to establish communications with dynamic/static collection of personal devices around a person?",
        "o": [
          "Private PAN (P-PAN)",
          "PN",
          "WAN",
          "MAN"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 13,
        "q": "A --------------is a communication system where several PAN communicate together using the FEDNET concept.",
        "o": [
          "multi-PAN",
          "PN",
          "WAN",
          "MAN"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 14,
        "q": "The mandatory usage models issued from the IEEE802.15.3.c TG is -----------",
        "o": [
          "UM1 and UM5",
          "UM2 and UM5",
          "UM3 and UM4",
          "UM2 and UM3"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 15,
        "q": "The wireless standards used in implementing WPAN is -----------",
        "o": [
          "IrDA",
          "Bluetooth",
          "IEEE 802.15.",
          "All of the above"
        ],
        "a": 3,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 16,
        "q": "The project acronym MAGNET stands for -----------",
        "o": [
          "My personal Adaptive Global NET",
          "Magnet and Global Network",
          "Mega and Giga Network",
          "My Personal Adaptive Giga Network"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 17,
        "q": "According to CEPT recommendation TR 22-03, the {58.2–59} and {64–65} GHz bands of the {54.25–66} GHz band is allocated to-------------",
        "o": [
          "military applications",
          "WPAN",
          "WiFi",
          "ISM"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 18,
        "q": "A --------------interval is added to each symbol to minimize the channel delay spread and intersymbol interference.",
        "o": [
          "Sequence",
          "Guard",
          "Bit",
          "Byte"
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 19,
        "q": "The characteristics of a WPAN are-----------------",
        "o": [
          "short-range communication",
          "Communication of devices within a personal space",
          "Low power consumption",
          "All of the above"
        ],
        "a": 3,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 20,
        "q": "-----------is a type of propagation that can transmit and receive data only where transmit and receive stations are in view of each other without any sort of an obstacle between them.",
        "o": [
          "Line of sight",
          "Scattering",
          "Reflection",
          "Adsorption"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 21,
        "q": "-----------is defined as the noise arising from the rapid, short term, random phase fluctuations that occur in a signal.",
        "o": [
          "Phase noise",
          "Shot noise",
          "Atmospheric noise",
          "Thermal noise"
        ],
        "a": 0,
        "unit": 4,
        "low": 1,
        "qb": 1,
        "note": "Not marked in the bank; answered by me."
      },
      {
        "p": 3,
        "n": 22,
        "q": "------------------is the process of extracting timing information from a serial data stream to allow the receiving circuit to decode the transmitted symbols.",
        "o": [
          "clock and data recovery",
          "Frequency recovery",
          "Amplitude recovery",
          "Phase recovery"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 23,
        "q": "--------------is the propagation phenomenon that results in radio signals reaching the receiving antenna by two or more paths.",
        "o": [
          "multipath",
          "narrow path",
          "Single path",
          "None of the above"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 24,
        "q": "----------is a technique that evaluates the radio environment for wireless communication.",
        "o": [
          "Channel sounding",
          "Channel coding",
          "Channel encoding",
          "Channel decoding"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 25,
        "q": "In multipath propagation, delay spread refers to ----------",
        "o": [
          "The spreading of a signal in time due to multiple reflections",
          "The time difference between the original signal and its reflections",
          "The reduction of signal bandwidth",
          "The Doppler shift experienced by the signal"
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 26,
        "q": "The common method to mitigate the effects of multipath fading ----------",
        "o": [
          "Increasing the transmission power",
          "Frequency hopping",
          "Using diversity techniques such as MIMO",
          "Reducing the transmission frequency"
        ],
        "a": 2,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 27,
        "q": "The primary consequence of multipath propagation is ----------",
        "o": [
          "Increased bandwidth",
          "Interference patterns and signal fading",
          "Improved signal-to-noise ratio",
          "Elimination of signal loss"
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 28,
        "q": "The primary objective of the IST-FP6 MAGNET project is ----------",
        "o": [
          "To develop high-speed wired communication standards",
          "To create a personal network environment for seamless communication across different devices and contexts",
          "To design satellite communication systems",
          "To enhance security protocols for internet communication"
        ],
        "a": 1,
        "unit": 4,
        "low": 1,
        "qb": 1,
        "note": "Not marked in the bank; answered by me."
      },
      {
        "p": 3,
        "n": 29,
        "q": "The key feature of the personal networks developed under the MAGNET project ------",
        "o": [
          "Low-bandwidth communication only",
          "Exclusive use in rural areas",
          "Mobility, user-centric customization, and secure interconnectivity between personal devices",
          "High dependency on fibre optic cables for data transmission"
        ],
        "a": 2,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 30,
        "q": "In the MAGNET project, the role of \"ambient intelligence\" ----------",
        "o": [
          "To reduce power consumption of network devices",
          "To facilitate communication with satellites",
          "To enable the environment to sense and adapt to the presence and needs of users in a personalized manner",
          "To improve internet speed"
        ],
        "a": 2,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 31,
        "q": "The MAGNET project was a part of which Framework Program (FP) of the European Commission ----------",
        "o": [
          "FP4",
          "FP5",
          "FP6",
          "FP7"
        ],
        "a": 2,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 32,
        "q": "\"CC Regulations\" commonly refer to in wireless communication as----------",
        "o": [
          "Circuit Continuity",
          "Cross-Correlation",
          "Conformity Compliance",
          "Call Control"
        ],
        "a": 2,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 33,
        "q": "The main objective of Wireless Personal Area Networks (WPAN) ----------",
        "o": [
          "Long-range communication over 5 kilometres",
          "Short-range, high-speed data transfer",
          "High power consumption communication",
          "Connecting devices through Ethernet cables"
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 34,
        "q": "The following is a key European standardization body responsible for regulating wireless communication ----------",
        "o": [
          "IEEE",
          "ETSI",
          "FCC",
          "ITU"
        ],
        "a": 1,
        "unit": 4,
        "low": 1,
        "qb": 1,
        "note": "Not marked in the bank; answered by me."
      },
      {
        "p": 3,
        "n": 35,
        "q": "Frequency band is typically referred to as the millimetre-wave band ----------",
        "o": [
          "3–30 GHz",
          "30–300 GHz",
          "300–3000 MHz",
          "3000–30000 MHz"
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 36,
        "q": "The IST MAGNET project focuses on ----------",
        "o": [
          "Wide Area Network (WAN) implementation",
          "Personal Networks (PN) and wireless networking scenarios",
          "Fiber optic communications",
          "Cellular 5G communications"
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 37,
        "q": "Low Data Rate (LDR) services are typically used for ----------",
        "o": [
          "Streaming 4K video",
          "Sensor networks and simple data transfer",
          "Real-time online gaming",
          "High-frequency financial trading"
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 38,
        "q": "The 60 GHz frequency band is classified under regulatory category ----------",
        "o": [
          "Licensed band",
          "Unlicensed band",
          "Reserved band for military",
          "Band for medical applications only"
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 39,
        "q": "IEEE 802.15.3c focuses on which type of wireless communication----------",
        "o": [
          "Wi-Fi networks",
          "Ultra-Wideband (UWB) communication",
          "High data rate, short-range communication at 60 GHz",
          "Bluetooth Low Energy"
        ],
        "a": 2,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 40,
        "q": "The primary advantage of flexible antenna gains in wireless communication ----------",
        "o": [
          "Increased interference",
          "Higher power consumption",
          "Improved signal coverage and directivity",
          "Slower data transfer rates"
        ],
        "a": 2,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 41,
        "q": "A key characteristic of millimetre-wave propagation ----------",
        "o": [
          "High penetration through walls",
          "High susceptibility to attenuation and blockage",
          "Low data rates",
          "Low latency in communication"
        ],
        "a": 1,
        "unit": 4,
        "low": 1,
        "qb": 1,
        "note": "Not marked in the bank; answered by me."
      },
      {
        "p": 3,
        "n": 42,
        "q": "The regulatory body responsible for frequency allocation in Europe for wireless communications is ----------",
        "o": [
          "Federal Communications Commission (FCC)",
          "European Conference of Postal and Telecommunications Administrations (CEPT)",
          "International Telecommunications Union (ITU)",
          "National Institute of Standards and Technology (NIST)"
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 43,
        "q": "The primary advantage of Low Data Rate (LDR) communication in personal area networks is ----------",
        "o": [
          "Higher bandwidth for multimedia streaming",
          "Lower energy consumption, ideal for battery-powered devices",
          "Long-range communication",
          "Faster response times"
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 44,
        "q": "IEEE 802.15.3c focuses on communication in frequency range of ----------",
        "o": [
          "900 MHz",
          "60 GHz",
          "2.4 GHz",
          "5 GHz"
        ],
        "a": 1,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 3,
        "n": 45,
        "q": "The International Telecommunication Union (ITU) is responsible for ----------",
        "o": [
          "Setting international frequency allocation and standardization",
          "Developing software for mobile communication systems",
          "Monitoring satellite networks",
          "Manufacturing wireless communication equipment"
        ],
        "a": 0,
        "unit": 4,
        "qb": 1
      },
      {
        "p": 2,
        "n": 1,
        "q": "TRF receivers have low current consumption, on the order of __________",
        "o": [
          "3 to 5 mA",
          "500mA",
          "5A",
          "100A"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 2,
        "q": "Modulation is done in ________",
        "o": [
          "Receiver",
          "Transducer",
          "Between transmitter and radio receiver",
          "Transmitter"
        ],
        "a": 3,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 3,
        "q": "What is the role of the transmitter in the communication system?",
        "o": [
          "to decode a signal to be transmitted",
          "to convert one form of energy into other",
          "to detect and amplify information signal from the carrier",
          "to produce radio waves to transmit data"
        ],
        "a": 3,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 4,
        "q": "Medium which sends information from source to receiver is called ________",
        "o": [
          "Transmitter",
          "Transducer",
          "Loudspeaker",
          "Channel"
        ],
        "a": 3,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 5,
        "q": "The ability of receivers to select the wanted signals among various incoming signal is called ________",
        "o": [
          "Selectivity",
          "Fidelity",
          "Sensitivity",
          "Modulation"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 6,
        "q": "In SAW resonator, SAW stands for",
        "o": [
          "Surface acoustic wave",
          "Sensitive acoustic wave",
          "Surface analog wave",
          "Selective analog wave"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 7,
        "q": "Demodulation is done in ________",
        "o": [
          "Channel",
          "Receiver",
          "Receiving antenna",
          "Transducer"
        ],
        "a": 1,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 8,
        "q": "What is Fidelity?",
        "o": [
          "Equally amplifies all the signal frequencies at receiver",
          "Ability of receiver to select wanted signal from various incoming signal",
          "Minimum magnitude of input signal required to produce a specified output",
          "Ability to amplify weak signals"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 9,
        "q": "Process of recovering information signal from received carrier is known as ________",
        "o": [
          "Sensitivity",
          "Selectivity",
          "Demodulation",
          "Fidelity"
        ],
        "a": 2,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 10,
        "q": "What is the function of radio receiver?",
        "o": [
          "to detect and amplify information signal from the carrier",
          "to modulate a message signal",
          "to produce radio waves",
          "to convert one form of energy into other"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 11,
        "q": "Superheterodyne principle provides selectivity at ________",
        "o": [
          "RF stage",
          "IF stage",
          "Demodulating Stage",
          "Audio Stage"
        ],
        "a": 1,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 12,
        "q": "---------------------is defined as the minimum signal power level required at the receiver to achieve a certain BER performance.",
        "o": [
          "Sensitivity",
          "Selectivity",
          "Demodulation",
          "Fidelity"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 13,
        "q": "--------------------------- is the capability of providing reception of sufficient duration without the need for additional manual operations such as tuning or switching.",
        "o": [
          "Sensitivity",
          "Selectivity",
          "Demodulation",
          "Stability"
        ],
        "a": 3,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 14,
        "q": "The --------------of a radio receiver is defined as the range of input levels over which the radio receiver can successfully receive the required signals.",
        "o": [
          "Sensitivity",
          "Dynamic Range",
          "Demodulation",
          "Stability"
        ],
        "a": 1,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 15,
        "q": "As compared to tuned radio frequency receivers which of the following is the advantage of using superheterodyne receivers?",
        "o": [
          "High gain and better sensitivity",
          "Better selectivity at high frequencies",
          "Stability",
          "Noise suppression"
        ],
        "a": 0,
        "unit": 3,
        "low": 1,
        "qb": 1
      },
      {
        "p": 2,
        "n": 16,
        "q": "In a radio receiver, if the intermediate frequency is too low",
        "o": [
          "Image-frequency rejection will improve",
          "Selectivity will be too sharp",
          "The frequency selectivity of the local oscillator will have to be lowered",
          "All of the above"
        ],
        "a": 1,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 17,
        "q": "Which of the following statement about receivers is false?",
        "o": [
          "Double conversion is used to improve image rejection",
          "Double conversion is used to improve selectivity",
          "Variable sensitivity is used to improve selectivity",
          "Variable sensitivity is used to eliminate selective fading"
        ],
        "a": 3,
        "unit": 3,
        "low": 1,
        "qb": 1
      },
      {
        "p": 2,
        "n": 18,
        "q": "In superheterodyne receivers, the local oscillator is used to",
        "o": [
          "detect the modulating signal",
          "amplify the received modulated carrier",
          "shift the frequency of the received modulated carrier to the IF band",
          "none of the above"
        ],
        "a": 2,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 19,
        "q": "In a superheterodyne receiver---------------------",
        "o": [
          "the IF stage has better selectivity than RF stage",
          "the RF stage has better selectivity than IF stage",
          "the RF stage has same selectivity than IF stage",
          "none of the above"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 20,
        "q": "RF amplifiers are used in radio receivers for",
        "o": [
          "improved image frequency rejection",
          "improved rejection of adjacent unwanted signals",
          "prevention of re-radiation of the local oscillator through the antenna of the receiver",
          "all of the above"
        ],
        "a": 3,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 21,
        "q": "In a radio receiver, if the intermediate frequency is too high",
        "o": [
          "Selectivity will be poor",
          "Tracking difficulties will be least",
          "Adjacent channel rejection will improve",
          "All of the above will occur"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 22,
        "q": "The sensitivity of a superheterodyne receiver is determined by",
        "o": [
          "the gain of IF amplifier",
          "the gain of RF amplifier",
          "the noise figure",
          "all of the above"
        ],
        "a": 3,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 23,
        "q": "In a radio receiver",
        "o": [
          "the local oscillator frequency is made higher than the incoming signal frequency",
          "the local oscillator frequency is made lower than the incoming signal frequency",
          "the local oscillator frequency is made equal to the incoming signal frequency",
          "none of the above"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 24,
        "q": "In a superheterodyne receiver, the IF stage has better selectivity than RF stage because",
        "o": [
          "of higher frequency",
          "of lower frequency",
          "of high L/C ratio",
          "of constant passband"
        ],
        "a": 3,
        "unit": 3,
        "low": 1,
        "qb": 1
      },
      {
        "p": 2,
        "n": 25,
        "q": "In a receiver, which of the following device has RF input but IF output?",
        "o": [
          "Loudspeaker",
          "Frequency changer",
          "Demodulator",
          "Audio amplifier"
        ],
        "a": 1,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 26,
        "q": "RF amplifiers are used in radio receivers for",
        "o": [
          "better sensitivity",
          "improved signal-to-noise ratio",
          "better coupling of receiver to the antenna",
          "all of the above"
        ],
        "a": 3,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 27,
        "q": "The ------------------ controls the amplifier gain of a super regenerative receiver",
        "o": [
          "Quenching circuit",
          "Bypass circuit",
          "Capacitor",
          "Inductor"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 28,
        "q": "In a super regenerative receiver, -----------------is a combination of an amplifier and a band-pass filter forming a positive feedback loop.",
        "o": [
          "the oscillator",
          "filter",
          "amplifier",
          "tuning circuit"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 29,
        "q": "Which part of the transmitter generates the carrier frequency?",
        "o": [
          "the oscillator",
          "filter",
          "amplifier",
          "tuning circuit"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 30,
        "q": "A high Q tuned circuit will permit an amplifier to have high ……………",
        "o": [
          "Fidelity",
          "Frequency range",
          "Sensitivity",
          "Selectivity"
        ],
        "a": 3,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 31,
        "q": "Most of the amplification in a superhetrodyne receiver occurs at ………. stage",
        "o": [
          "IF",
          "RF amplifier",
          "Audio amplifier",
          "Detector"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 32,
        "q": "In superheterodyne receiver, the input at mixer stage is ……….",
        "o": [
          "IF and RF",
          "RF and AF",
          "IF and AF",
          "RF and local oscillator signal"
        ],
        "a": 3,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 33,
        "q": "The IF is 455 kHz. If the radio receiver is tuned to 855 kHz, the local oscillator frequency is ………….",
        "o": [
          "455 kHz",
          "1310 kHz",
          "1500 kHz",
          "1520 kHz"
        ],
        "a": 1,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 34,
        "q": "In a TRF radio receiver, the RF and detection stages are tuned to …………",
        "o": [
          "Radio frequency",
          "IF",
          "Audio frequency",
          "None of the above"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 35,
        "q": "To vary the frequency of the voltage-controlled oscillator a --------------is used.",
        "o": [
          "Varactor diode",
          "PN Junction diode",
          "Zener diode",
          "PIN diode"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 36,
        "q": "The -------------determines the stability of the PLL, its speed of response, and the rejection of spurious output frequencies and noise.",
        "o": [
          "low-pass filter",
          "high pass filter",
          "band pass filter",
          "band reject filter"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 37,
        "q": "The ------------is inserted in the PLL circuit when frequency resolution smaller than the value of the crystal is needed.",
        "o": [
          "reference divider",
          "prescaler",
          "amplifier",
          "low pass filter"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 38,
        "q": "-----------are transformed into surface acoustic waves with the help of piezoelectric materials in SAW resonators.",
        "o": [
          "Electrical signals",
          "Sound signals",
          "Thermal signals",
          "Light signals"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 39,
        "q": "Frequency shift keying of a SAW oscillator can be achieved by --------in and out of the tuned circuit in step with the modulation.",
        "o": [
          "switching a capacitance",
          "Switching an inductance",
          "Switching a diode",
          "Switching a resistor"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 40,
        "q": "In a transmitter------------------stages needed to step up the frequency to UHF and to increase the deviation.",
        "o": [
          "frequency multiplier",
          "frequency summer",
          "frequency divider",
          "frequency subtractor"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 41,
        "q": "Proper input and output ------------is very important for achieving maximum power gain from an amplifier.",
        "o": [
          "impedance matching",
          "transistor matching",
          "RF matching",
          "Oscillations"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 42,
        "q": "----------------------are used to mitigate the effects of the image spectrum, heterodyne receivers.",
        "o": [
          "Image-reject filters.",
          "Band pass filters",
          "Low pass filters",
          "High pass filters"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 43,
        "q": "The direct conversion receiver is similar to the superhetrodyne in that a local oscillator and mixer are used, but the IF frequency is --------------",
        "o": [
          "zero.",
          "high",
          "Low",
          "Same as RF"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 44,
        "q": "In the-------------------, two separate RF gain stages are used, each of them switched on at a different time to prevent positive feedback.",
        "o": [
          "ASH receiver",
          "TRF receiver",
          "Superhet receiver",
          "Direct receiver"
        ],
        "a": 0,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 2,
        "n": 45,
        "q": "The repeater is a ------------------",
        "o": [
          "Amplifier",
          "Regenerator",
          "Modifier",
          "Buffer"
        ],
        "a": 1,
        "unit": 3,
        "qb": 1
      },
      {
        "p": 1,
        "n": 1,
        "q": "Aperture efficiency of antenna is:",
        "o": [
          "Ratio of gp and gd",
          "Maximum effective area to physical area",
          "Effective area to physical area",
          "Physical area to effective area"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 2,
        "q": "For frequency independent antenna bandwidth is:",
        "o": [
          "0",
          "Infinite",
          "Finite",
          "Moderate"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 3,
        "q": "Units of radiation intensity is:",
        "o": [
          "Watts/unit Solid angle",
          "Watts/m²",
          "Watts-m²",
          "Watts"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 4,
        "q": "The ratio of radiation intensity in a given direction from antenna to the radiation intensity over all directions is called as:",
        "o": [
          "Directivity",
          "Radiation power density",
          "Gain of antenna",
          "Array Factor"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 5,
        "q": "The Directive gain is ______ on input power to antenna and _____ on power due to ohmic losses.",
        "o": [
          "Independent, independent",
          "Dependent, independent",
          "Independent, dependent",
          "Dependent, dependent"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 6,
        "q": "The radiation lobe containing the direction of maximum radiation is called as:",
        "o": [
          "Major lobe",
          "Minor lobe",
          "Side lobe",
          "Back lobe"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 7,
        "q": "Linear polarization can be obtained only if the wave consists of:",
        "o": [
          "Ex only",
          "Ey only",
          "Both Ex & Ey & in phase",
          "Both Ex & Ey & out of phase"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 8,
        "q": "The loop antenna is popular for hand-held transmitters particularly because:",
        "o": [
          "It can be printed on a small circuit board",
          "Equality of directional patterns",
          "Equality of effective lengths",
          "All of the above"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 9,
        "q": "Polarization of helical antenna operating in axial mode is:",
        "o": [
          "Circular",
          "Elliptical",
          "Linear",
          "Nonlinear"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 10,
        "q": "For a dipole antenna:",
        "o": [
          "The radiation intensity is maximum along normal to axis",
          "Current distribution is uniform",
          "Effective length equals physical length",
          "Input impedance is independent of feed-point location"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1,
        "note": "The bank marks D, but D is false: a dipole's input impedance depends on where it is fed. A (radiation is maximum normal to the axis) is correct."
      },
      {
        "p": 1,
        "n": 11,
        "q": "An antenna when radiating has a highly directional radiation pattern. When receiving, its pattern is:",
        "o": [
          "More directive",
          "Less directive",
          "The same",
          "Exhibits no directivity"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 12,
        "q": "Relation between Quality factor (Q), Bandwidth (BW), and resonant frequency (f₀) is:",
        "o": [
          "Q = BW / f₀",
          "Q = f₀ / BW",
          "Q = BW × f₀",
          "Q = (BW + f₀) / (BW - f₀)"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 13,
        "q": "What is the Bandwidth of an antenna operating at resonant frequency 200 MHz with Quality factor 20?",
        "o": [
          "10 Hz",
          "5 MHz",
          "10 MHz",
          "0.1 MHz"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 14,
        "q": "What is the Quality factor of an antenna operating at 650 MHz and having a bandwidth of 10 MHz?",
        "o": [
          "65",
          "0.65",
          "15",
          "55"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 15,
        "q": "Which of the following is the most common version of the printed antenna?",
        "o": [
          "Horn antenna",
          "Microstrip antenna",
          "Wire antenna",
          "Lens antenna"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 16,
        "q": "The antenna most commonly used for TV broadcasting in the UHF band is:",
        "o": [
          "Helical antenna",
          "Dipole antenna",
          "Yagi antenna",
          "Monopole antenna"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 17,
        "q": "Radiation resistance of a two-wire folded dipole is:",
        "o": [
          "73 Ω",
          "292 Ω",
          "100 Ω",
          "50 Ω"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 18,
        "q": "In a uni-polar RZ format:",
        "o": [
          "Waveform has zero value for symbol '0'",
          "Waveform has A volts for symbol '1'",
          "Positive and negative values for '1' & '0'",
          "Both a and b are correct"
        ],
        "a": 3,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 19,
        "q": "The line encoding converts:",
        "o": [
          "Digital data to analog data",
          "Analog data to digital data",
          "Digital data to electrical signal/waveform",
          "None of the above"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 20,
        "q": "The process where users share available spectrum in the frequency band is called:",
        "o": [
          "Traffic channel",
          "Congestion channel",
          "Noise",
          "Disturbance"
        ],
        "a": 0,
        "unit": 2,
        "low": 1,
        "qb": 1
      },
      {
        "p": 1,
        "n": 21,
        "q": "Which of the following processes are used while communicating information over a radio link?",
        "o": [
          "Coding",
          "Modulation",
          "Demodulation",
          "Coding and modulation"
        ],
        "a": 3,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 22,
        "q": "In polar RZ format for coding, symbol '0' is represented by:",
        "o": [
          "Zero voltage",
          "Negative voltage",
          "Pulse transmitted for half duration",
          "Negative pulse for half duration"
        ],
        "a": 3,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 23,
        "q": "The polarities in NRZ format use:",
        "o": [
          "Complete pulse duration",
          "Half duration",
          "Both positive and negative values",
          "Twice the pulse duration"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 24,
        "q": "Which of the following encoding methods does not provide for self-synchronization?",
        "o": [
          "NRZ-L",
          "RZ",
          "Manchester",
          "AMI"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 25,
        "q": "Which encoding method uses alternating positive and negative pulses for binary 1s?",
        "o": [
          "NRZ-L",
          "RZ",
          "Manchester",
          "AMI"
        ],
        "a": 3,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 26,
        "q": "Which encoding method is referred to as differential encoding?",
        "o": [
          "NRZ-L",
          "NRZ-M",
          "Manchester",
          "AMI"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 27,
        "q": "Source encoding procedure primarily performs:",
        "o": [
          "Sampling",
          "Filtering",
          "Redundancy reduction",
          "Modulation"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1,
        "note": "The bank marks 'Modulation'. Source encoding actually reduces redundancy (C)."
      },
      {
        "p": 1,
        "n": 28,
        "q": "In differential encoding, the _________ difference between two waveforms is measured.",
        "o": [
          "Magnitude",
          "Frequency",
          "Phase",
          "Time period"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 29,
        "q": "The microphone that picks up sound equally from front and back is called:",
        "o": [
          "Omni-directional",
          "Bi-directional",
          "Shotgun",
          "Lapel"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 30,
        "q": "Human hearing dynamic range is approximately:",
        "o": [
          "140 dB",
          "500 dB",
          "250 dB",
          "1000 dB"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 31,
        "q": "The ------------- microphones use the principle of electromagnetic induction.",
        "o": [
          "Dynamic microphone",
          "Lapel microphone",
          "Ribbon microphone",
          "Shotgun microphone"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 32,
        "q": "The FCC is responsible to regulate advertising to ensure that it is fair and accurate (True/False)",
        "o": [
          "True",
          "False"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 33,
        "q": "The geometric shape for patch antennas can be:",
        "o": [
          "Rectangular",
          "Circular",
          "Elliptical",
          "All of the above"
        ],
        "a": 3,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 34,
        "q": "The number of bits in the address field in baseband transmission depends on:",
        "o": [
          "Number of transmitters",
          "Number of bits",
          "Number of receivers",
          "Parity bit"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 35,
        "q": "A short cable temporarily connected between the receiver and transmitter enables:",
        "o": [
          "Wireless 'learn' mode",
          "Infrared transmission",
          "Direct key in",
          "None of the above"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 36,
        "q": "Many security systems minimize the risk of undetected transmitter failure by periodic sending of:",
        "o": [
          "Supervisory signal",
          "Clock signal",
          "User data",
          "Master clock"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 37,
        "q": "Code hopping security mechanism is also known as:",
        "o": [
          "Rolling code",
          "Rounding code",
          "Synchronous code",
          "Linear code"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 38,
        "q": "The signal rate in digital transmission is sometimes called the:",
        "o": [
          "Bit rate",
          "Baud rate",
          "Signal rate",
          "Symbol rate"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 39,
        "q": "The minimum bandwidth of Manchester and differential Manchester coding is ______ that of NRZ.",
        "o": [
          "Same as",
          "Twice",
          "Thrice",
          "Half"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 40,
        "q": "________ is the process of converting digital data to a digital signal.",
        "o": [
          "Line coding",
          "Block coding",
          "Scrambling",
          "Modulation"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 41,
        "q": "In decoding a digital signal, the receiver calculates a running average of the received signal power called:",
        "o": [
          "Base power",
          "Line power",
          "Baseline",
          "Reference power"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 42,
        "q": "Channel coding in digital communication involves:",
        "o": [
          "Adding parity/redundant bits",
          "Modulating analog carrier",
          "Removing redundancy",
          "Securing transmission"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 43,
        "q": "Which binary waveform format uses three voltage levels (+V, 0, -V)?",
        "o": [
          "Bipolar RZ",
          "RZ-AMI",
          "Bipolar RZ & RZ-AMI",
          "None of the above"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 44,
        "q": "Which line coding waveform possesses an inherent clocking/synchronization feature?",
        "o": [
          "Manchester coding",
          "NRZ-M",
          "Delay modulation",
          "NRZ-L"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 45,
        "q": "Identify the alternative name for Amplitude Shift Keying (ASK):",
        "o": [
          "Phase reversal keying",
          "On-Off Keying (OOK)",
          "Flat line keying",
          "Swift keying"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 46,
        "q": "Which modulation method is simplest and cheapest for low-cost wireless security systems?",
        "o": [
          "ASK",
          "PSK",
          "FSK",
          "QAM"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 47,
        "q": "Identify the operating frequency of standard High-Frequency (HF) RFID modules:",
        "o": [
          "20 MHz",
          "10 MHz",
          "13.56 MHz",
          "12 MHz"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 48,
        "q": "When RFID tags rely entirely on external RF energy from the reader to become active, they are called:",
        "o": [
          "Active RFID",
          "Passive RFID",
          "Semi-Passive RFID",
          "General RFID"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 49,
        "q": "A DSSS system spreads the baseband signal by _____ the baseband pulses with a pseudo-noise (PN) sequence.",
        "o": [
          "Adding",
          "Multiplying",
          "Dividing",
          "Subtracting"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 50,
        "q": "A Frequency Hopping Spread Spectrum (FHSS) system involves periodic changing of transmission _____:",
        "o": [
          "Signal amplitude",
          "Phase",
          "Frequency",
          "Bandwidth"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 51,
        "q": "On a 16-QAM constellation diagram, each constellation point represents a symbol of:",
        "o": [
          "Dibit (2 bits)",
          "Tribit (3 bits)",
          "Quadbit (4 bits)",
          "Pentabit (5 bits)"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 52,
        "q": "In M-ary FSK modulation, as the modulation order M increases, the probability of error:",
        "o": [
          "Increases",
          "Decreases",
          "Remains unaffected",
          "Cannot be determined"
        ],
        "a": 1,
        "unit": 2,
        "low": 1,
        "qb": 1
      },
      {
        "p": 1,
        "n": 53,
        "q": "Which modulation technique is commonly used in point-to-point microwave links for high-speed data?",
        "o": [
          "M-ary PSK",
          "M-ary FSK",
          "M-ary ASK",
          "M-ary QAM"
        ],
        "a": 1,
        "unit": 2,
        "low": 1,
        "qb": 1,
        "note": "The bank says M-ary FSK; most textbooks say M-ary QAM for high-speed microwave links. Write the bank's answer only if your teacher uses it."
      },
      {
        "p": 1,
        "n": 54,
        "q": "Which of the following is NOT a characteristic property of spread spectrum techniques?",
        "o": [
          "Interference rejection capability",
          "Multipath fading vulnerability",
          "Frequency planning elimination",
          "Multiple access capability"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 55,
        "q": "License-free short-range applications utilize radio frequency bands known as:",
        "o": [
          "ISM bands",
          "GSM bands",
          "MSI bands",
          "FSI bands"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 56,
        "q": "Which spread spectrum technique is superior for avoiding intentional narrowband jamming?",
        "o": [
          "Direct Sequence (DSSS)",
          "Frequency Hopping (FHSS)",
          "Time Hopping (THSS)",
          "Chirp Spread Spectrum"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 57,
        "q": "Which filter is utilized to extract the final frequency-hopped signal in an FHSS transmitter?",
        "o": [
          "Low Pass Filter",
          "High Pass Filter",
          "Band Pass Filter",
          "Band Stop Filter"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 58,
        "q": "Which digital modulation scheme is preferred for Direct Sequence Spread Spectrum (DSSS) systems?",
        "o": [
          "BPSK",
          "QPSK",
          "BPSK & QPSK",
          "ASK"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 59,
        "q": "For generation of an FSK signal, the input binary data pattern is typically formatted as:",
        "o": [
          "RZ pattern",
          "NRZ pattern",
          "Split-phase Manchester",
          "AMI pattern"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 60,
        "q": "Which digital modulation scheme yields the lowest probability of bit error for a given SNR?",
        "o": [
          "Amplitude Shift Keying",
          "Frequency Shift Keying",
          "Phase Shift Keying",
          "Differential PSK"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 61,
        "q": "What is the typical operational range of High Frequency (HF) RFID tags?",
        "o": [
          "Up to 10 cm",
          "Up to 80 cm",
          "Up to 1 meter",
          "Up to 5 meters"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 62,
        "q": "In Phase Shift Keying (PSK), what phase shift is imparted when transitioning from bit 0 to bit 1?",
        "o": [
          "45°",
          "90°",
          "180°",
          "270°"
        ],
        "a": 2,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 63,
        "q": "In Quadrature Phase Shift Keying (QPSK), the incoming bitstream is divided into ____ streams.",
        "o": [
          "Four",
          "Eight",
          "Three",
          "Two"
        ],
        "a": 3,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 64,
        "q": "When a constellation has 4 bits per carrier symbol (16-QAM), the maximum number of amplitude/phase levels is:",
        "o": [
          "12",
          "16",
          "8",
          "4"
        ],
        "a": 1,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 65,
        "q": "The despreading process at a DSSS receiver concentrates the total received spread signal power into a:",
        "o": [
          "Narrow-band high peak power signal",
          "Pass-band high peak power signal",
          "Wide-band high peak power signal",
          "Stop-band signal"
        ],
        "a": 0,
        "unit": 2,
        "qb": 1
      },
      {
        "p": 1,
        "n": 66,
        "q": "In ____, bandwidth is spread directly by modulating signal amplitude at a rate defined by frequency content.",
        "o": [
          "Low pass FM",
          "Narrowband FM",
          "Stop band FM",
          "Wideband FM"
        ],
        "a": 3,
        "unit": 2,
        "low": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 1,
        "q": "Which of the following is a short-range wireless communication technology?",
        "o": [
          "LTE",
          "Bluetooth",
          "WiMAX",
          "Satellite"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 2,
        "q": "Which protocol is used for Wireless LAN?",
        "o": [
          "IEEE 802.11",
          "IEEE 802.15.4",
          "IEEE 802.16",
          "IEEE 802.3"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 3,
        "q": "Zigbee is based on which IEEE standard?",
        "o": [
          "802.11",
          "802.15.1",
          "802.15.4",
          "802.16"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 4,
        "q": "Which of the following is NOT a mode of Bluetooth operation?",
        "o": [
          "Sniff",
          "Sleep",
          "Park",
          "Hold"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 5,
        "q": "UWB stands for:",
        "o": [
          "Ultra Wide Bit",
          "Ultra Wave Band",
          "Ultra Wideband",
          "Unified Wideband"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 6,
        "q": "Which layer does Wi-Fi operate in the OSI model?",
        "o": [
          "Network Layer",
          "Data Link Layer",
          "Transport Layer",
          "Application Layer"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 7,
        "q": "In a WLAN, the central device is called:",
        "o": [
          "Base Station",
          "Router",
          "Access Point",
          "Gateway"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 8,
        "q": "Which of the following frequencies is used by Bluetooth?",
        "o": [
          "1.8 GHz",
          "2.4 GHz",
          "5.8 GHz",
          "900 MHz"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 9,
        "q": "What is the maximum typical range of Zigbee?",
        "o": [
          "1–10 meters",
          "10–100 meters",
          "100–1000 meters",
          "1–2 kilometers"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 10,
        "q": "Which of the following is NOT a component of a wireless communication system?",
        "o": [
          "Modulator",
          "Antenna",
          "Decoder",
          "Oscilloscope"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 11,
        "q": "Which modulation technique allows multiplication of communication channels in a given bandwidth?",
        "o": [
          "Digital Modulation",
          "Analog modulation",
          "Phase modulation",
          "Angle modulation"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 12,
        "q": "In wireless communication, why do circuit miniaturizations matter?",
        "o": [
          "Analog/digital functions on one chip",
          "Fast data transmission",
          "For higher frequency",
          "Good battery backup"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 13,
        "q": "Which of the following is NOT a typical characteristic of short-range radios?",
        "o": [
          "Unlicensed operation",
          "UHF operation",
          "Principally indoor operation",
          "RF output up to 10000 milliwatts"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 14,
        "q": "What is the primary direction/objective of short-range applications?",
        "o": [
          "High-rate data",
          "Mass production",
          "Eliminating wires",
          "All of the above"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 15,
        "q": "Arrange the elements of a communication system in correct order:",
        "o": [
          "Data Source, Transmitter, Channel, Receiver",
          "Channel, Data Source, Transmitter, Receiver",
          "Transmitter, Receiver, Channel, Data Source",
          "Transmitter, Data Source, Channel, Receiver"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 16,
        "q": "For detecting an error message, which bits are appended to a message frame?",
        "o": [
          "Data field",
          "Address field",
          "Parity bits",
          "Frame control"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 17,
        "q": "Signals in modulation are superimposed on which type of carrier signals?",
        "o": [
          "High-frequency",
          "Low-frequency",
          "Medium-frequency",
          "Very Low frequency"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 18,
        "q": "In order to overcome circuit noise, weak signals intercepted by the antenna are amplified by:",
        "o": [
          "Low noise amplifier (LNA)",
          "Band pass filter",
          "Low pass filter",
          "Instrumentation amplifier"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 19,
        "q": "Identify the parameter NOT used to improve system performance in the receiver:",
        "o": [
          "Improving sensitivity",
          "Reducing interference",
          "Increasing bandwidth unnecessarily",
          "Limiting power"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 20,
        "q": "The IEEE communication standard for wireless local area networks (WLAN) is:",
        "o": [
          "802.11",
          "802.12a",
          "802.11h",
          "802.11d"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 21,
        "q": "IEEE 802.11 is concerned only with which OSI layers?",
        "o": [
          "Physical and Network",
          "Data link and Network",
          "Data link and Application",
          "Physical and Data link"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 22,
        "q": "Which function is considered the brain of the WLAN?",
        "o": [
          "Medium access control (MAC)",
          "Logical link control (LLC)",
          "Ethernet control",
          "IEEE control"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 23,
        "q": "In wireless communication, which of the following is NOT a basic modulation/access scheme?",
        "o": [
          "DSSS",
          "FSSS",
          "IR",
          "MAC"
        ],
        "a": 1,
        "unit": 1,
        "low": 1,
        "qb": 1,
        "note": "'FSSS' is not a real scheme (the 802.11 PHYs are DSSS, FHSS and IR), so it is the odd one out as the bank says."
      },
      {
        "p": 0,
        "n": 24,
        "q": "IEEE 802.11 specifies wireless communication between which frequencies?",
        "o": [
          "2.4 – 2.41 GHz",
          "2.4 – 2.48 GHz",
          "2.4 – 2.56 GHz",
          "2.4 – 2.62 GHz"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 25,
        "q": "IEEE 802.11b wireless standard operates at:",
        "o": [
          "1.5 GHz",
          "2.4 GHz",
          "5 GHz",
          "6 GHz"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 26,
        "q": "A terminal within a station's range that can communicate with other terminals is designated as:",
        "o": [
          "Access point",
          "Media point",
          "Hub",
          "Station"
        ],
        "a": 0,
        "unit": 1,
        "low": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 27,
        "q": "A community of station nodes maintained across a complex structure is known as:",
        "o": [
          "Basic service set (BSS)",
          "Extended service set (ESS)",
          "Station Set",
          "Portal"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 28,
        "q": "The gateway among the WLAN and a wired LAN for data transfer is called a:",
        "o": [
          "Channel",
          "Station",
          "Hub",
          "Portal"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 29,
        "q": "Which algorithm applies coding to prevent an eavesdropper from intercepting data?",
        "o": [
          "Encryption",
          "Decryption",
          "Plain text",
          "Cipher text"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 30,
        "q": "The hardware link between network endpoints and transmission medium is represented by:",
        "o": [
          "Physical layer",
          "Data link layer",
          "Network layer",
          "Application layer"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 31,
        "q": "Software of which OSI layer is wholly independent of the transmission medium?",
        "o": [
          "Physical layer",
          "Data link layer",
          "Network layer",
          "Application layer"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 32,
        "q": "The Data Link layer in IEEE 802.11 consists of which sublayers?",
        "o": [
          "MAC sublayer and LLC sublayer",
          "PHY and MAC",
          "IP and TCP",
          "LLC and PHY"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 33,
        "q": "In OSI, Medium Access Control (MAC) is a sublayer of:",
        "o": [
          "Physical layer",
          "Data link layer",
          "Network layer",
          "Application layer"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 34,
        "q": "Relationship between physical and MAC layers with upper-layer applications is interfaced through:",
        "o": [
          "MAC layer",
          "LLC layer",
          "Physical layer",
          "Network layer"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 35,
        "q": "The WLAN's component implementing high-level digital logic circuits is called:",
        "o": [
          "MAC function",
          "LLC function",
          "PHY function",
          "NETWORK function"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 36,
        "q": "Determine the security services provided by the main MAC functions:",
        "o": [
          "Authentication & Confidentiality",
          "Availability & Integrity",
          "Encryption & Key Management",
          "All of the above"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 37,
        "q": "Which of the following does NOT represent the MAC sublayer's core duties?",
        "o": [
          "Control of access",
          "Addressing",
          "Frame delimiting",
          "Non-Transparent transfer of data"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 38,
        "q": "In IEEE 802.11, DCF stands for Distributed Coordination Function and uses:",
        "o": [
          "CSMA/CD",
          "CDMA",
          "CSMA/CA",
          "TDMA"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 39,
        "q": "When multiple stations desire to transmit, each station waits a random amount of time known as:",
        "o": [
          "DIFS",
          "SIFS",
          "Back-off interval",
          "RTS"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 40,
        "q": "Before sending a frame, the station senses the medium idle and waits for a duration called:",
        "o": [
          "DIFS",
          "SIFS",
          "RTS",
          "CTS"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 41,
        "q": "The radio frequency band of Bluetooth is around:",
        "o": [
          "2.1 GHz",
          "2.2 GHz",
          "2.3 GHz",
          "2.4 GHz"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 42,
        "q": "A single Bluetooth Piconet is formed by:",
        "o": [
          "One master and one slave",
          "One master and multiple slaves (up to 7 active)",
          "Multiple masters and one slave",
          "Multiple masters and multiple slaves"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 43,
        "q": "Multiple interconnected piconets form a structure known as a:",
        "o": [
          "Supernet",
          "Scatternet",
          "Meshnet",
          "Subnet"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 44,
        "q": "Bluetooth devices use which spread spectrum technique?",
        "o": [
          "DSSS",
          "Frequency Hopping Spread Spectrum (FHSS)",
          "OFDM",
          "CDMA"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 45,
        "q": "How many RF channels are defined for Bluetooth operating in the 2.4 GHz band?",
        "o": [
          "79 channels",
          "89 channels",
          "99 channels",
          "69 channels"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 46,
        "q": "Which of the following is a recognized drawback of Bluetooth technology?",
        "o": [
          "High power consumption",
          "Complex setup",
          "Low bandwidth",
          "Short battery life"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 47,
        "q": "What is the typical maximum coverage range of standard Class 2 Bluetooth?",
        "o": [
          "10 meters",
          "50 meters",
          "100 meters",
          "1 kilometer"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 48,
        "q": "Bluetooth technology is categorized as a:",
        "o": [
          "Wired LAN",
          "Wireless Personal Area Network (WPAN)",
          "Wireless WAN",
          "Satellite Network"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 49,
        "q": "In a piconet, each master can connect to how many active and inactive (parked) slaves?",
        "o": [
          "7 active and 255 parked",
          "6 active and 200 parked",
          "7 active and 50 parked",
          "8 active and 100 parked"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 50,
        "q": "Which statement regarding Bluetooth role assignment is TRUE?",
        "o": [
          "A device can act as both master and slave",
          "A device can be master in multiple piconets simultaneously",
          "Two masters can exist in a single piconet",
          "A slave can never become a master"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 51,
        "q": "To prevent eavesdropping/tampering, Bluetooth transceivers change channels using:",
        "o": [
          "Frequency hopping across 79 channels",
          "Time division multiplexing only",
          "Static channel encryption",
          "Direct sequence spectrum"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 52,
        "q": "Which function is NOT performed by the Bluetooth Baseband layer?",
        "o": [
          "Packet construction and decoding",
          "Error correction and management",
          "Encryption and decryption",
          "Analog RF modulation and upconversion"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 53,
        "q": "If a superheterodyne configuration is selected in a Bluetooth transceiver, the IF filter is a:",
        "o": [
          "Lowpass filter",
          "Bandpass filter",
          "Highpass filter",
          "Bandreject filter"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 54,
        "q": "What is the nominal duration of a single time slot in the Bluetooth protocol?",
        "o": [
          "625 microseconds",
          "625 milliseconds",
          "366 microseconds",
          "1250 microseconds"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 55,
        "q": "Considering a single-slot Bluetooth transmission burst lasts 366 μs, the remaining 259 μs is reserved for:",
        "o": [
          "Changing frequency (synthesizer settling)",
          "Guard time for phase shift",
          "Data retransmission",
          "Error checking"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 56,
        "q": "What does the acronym ISM stand for in wireless regulations?",
        "o": [
          "International Scientific Medical",
          "Industrial, Scientific, and Medical",
          "Indian Scientific Medical",
          "Industrial Science Media"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 57,
        "q": "Bluetooth Low Energy (BLE) operates in which frequency band?",
        "o": [
          "1.4 GHz ISM",
          "2.4 GHz ISM",
          "5.8 GHz ISM",
          "900 MHz ISM"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 58,
        "q": "Which Bluetooth power-saving mode provides the maximum energy conservation?",
        "o": [
          "Sniff mode",
          "Hold mode",
          "Park mode",
          "Sleep mode"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 59,
        "q": "In addition to saving power, Park mode allows a piconet to virtually expand capacity from:",
        "o": [
          "8 to 255 devices",
          "7 to 150 devices",
          "6 to 100 devices",
          "8 to 1000 devices"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 60,
        "q": "The master puts a slave in which mode when data transfer is suspended for a specific duration?",
        "o": [
          "Hold mode",
          "Park mode",
          "Sniff mode",
          "Standby mode"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 61,
        "q": "In which mode does a slave sleep except during periodic beacon slots to listen for master headers?",
        "o": [
          "Sniff mode",
          "Park mode",
          "Hold mode",
          "Deep sleep"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 62,
        "q": "Which of the following is NOT a characteristic of a Zigbee network?",
        "o": [
          "Low power consumption",
          "Easy installation",
          "High data rate",
          "Unlicensed radio operation"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 63,
        "q": "Which IEEE standard specifies the Physical and MAC layers for Zigbee?",
        "o": [
          "IEEE 802.11",
          "IEEE 802.15.1",
          "IEEE 802.15.4",
          "IEEE 802.16"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 64,
        "q": "Which of the following is NOT a supported network topology in Zigbee?",
        "o": [
          "Star",
          "Tree",
          "Mesh",
          "Ring"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 65,
        "q": "Which device type is capable of serving as a Zigbee Network Coordinator?",
        "o": [
          "Reduced-Function Device (RFD)",
          "Full-Function Device (FFD)",
          "End Device only",
          "Passive Sensor"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 66,
        "q": "What is the typical coverage range of a standard Zigbee node?",
        "o": [
          "5 meters",
          "10 to 100 meters",
          "500 meters",
          "5 kilometers"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 67,
        "q": "Security and Application layers in Zigbee specifications are defined by:",
        "o": [
          "Zigbee Alliance (CSA)",
          "IEEE",
          "IETE",
          "FCC"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 68,
        "q": "Which of the following is NOT an intended application of Zigbee technology?",
        "o": [
          "Remote monitoring",
          "Home automation control",
          "Voice call / real-time streaming",
          "Multi-sensor telemetry"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 69,
        "q": "What modulation scheme is used by Zigbee operating in the 2.4 GHz band?",
        "o": [
          "GFSK",
          "O-QPSK (Offset QPSK)",
          "ASK",
          "FSK"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 70,
        "q": "In which of the following frequency bands does Zigbee NOT operate?",
        "o": [
          "2.4 GHz",
          "915 MHz",
          "868 MHz",
          "5.1 GHz"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 71,
        "q": "How many total operational channels are defined across all bands in IEEE 802.15.4 / Zigbee?",
        "o": [
          "16 channels",
          "27 channels (1 at 868MHz, 10 at 915MHz, 16 at 2.4GHz)",
          "79 channels",
          "36 channels"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 72,
        "q": "What is the channel bandwidth / spacing for Zigbee in the 2.4 GHz band?",
        "o": [
          "600 kHz",
          "2 MHz",
          "5 MHz",
          "12 MHz"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 73,
        "q": "What is the required minimum power radiation capability for Zigbee transmitters?",
        "o": [
          "-3 dBm",
          "3 dBm",
          "-2 dBm",
          "0 dBm"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 74,
        "q": "What is the minimum receiver sensitivity specified for Zigbee at 868/915 MHz?",
        "o": [
          "-92 dBm",
          "-85 dBm",
          "-104 dBm",
          "-70 dBm"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 75,
        "q": "What is the maximum PHY Service Data Unit (PSDU) payload length in IEEE 802.15.4?",
        "o": [
          "8 bytes",
          "32 bytes",
          "127 bytes",
          "512 bytes"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 76,
        "q": "In Zigbee MAC, direct acknowledgement frames are transmitted without backoff delay (True/False)",
        "o": [
          "TRUE",
          "FALSE"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 77,
        "q": "Which of the following is NOT a technique used for Bluetooth and Wi-Fi coexistence?",
        "o": [
          "Adaptive Frequency Hopping (AFH)",
          "Time Division Multiplexing",
          "Packet fragmentation",
          "Static channel reservation"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 78,
        "q": "UWB signals operate across a narrow frequency bandwidth (True/False)",
        "o": [
          "True",
          "False"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 79,
        "q": "Ultra-Wideband (UWB) technology is also known as:",
        "o": [
          "Impulse or zero-carrier radio",
          "Narrowband FM",
          "Carrier-aggregated LTE",
          "Spread Spectrum FM"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 80,
        "q": "Identify an operational issue/challenge associated with UWB technology:",
        "o": [
          "Small spectrum",
          "Power limited & strict jitter requirements",
          "High power consumption",
          "Inability to pass through obstacles"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 81,
        "q": "Which statement is NOT true regarding UWB technology?",
        "o": [
          "Large spectrum (>500 MHz)",
          "Low power spectral density",
          "Short pulse generation",
          "High interference to narrow-band systems"
        ],
        "a": 3,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 82,
        "q": "Which IEEE standard covers Bluetooth WPANs?",
        "o": [
          "IEEE 802.11",
          "IEEE 802.15.1",
          "IEEE 802.15.4",
          "IEEE 802.16"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 83,
        "q": "Which frequency band does Zigbee utilize worldwide for global communication?",
        "o": [
          "868 MHz",
          "915 MHz",
          "2.4 GHz",
          "5.8 GHz"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 84,
        "q": "Zigbee technology is best suited for which class of applications?",
        "o": [
          "High-speed video streaming",
          "Low-power, low-data-rate sensor networks",
          "Cellular telephony",
          "High-throughput file sharing"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 85,
        "q": "What is the maximum raw data rate of Zigbee operating at 2.4 GHz?",
        "o": [
          "1 Mbps",
          "250 kbps",
          "20 kbps",
          "54 Mbps"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 86,
        "q": "Which Zigbee network topology provides maximum robustness and self-healing multi-hop pathing?",
        "o": [
          "Star",
          "Tree",
          "Mesh",
          "Ring"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 87,
        "q": "What modulation spectrum technique is employed by Bluetooth systems?",
        "o": [
          "DSSS",
          "FHSS",
          "OFDM",
          "BPSK"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 88,
        "q": "In a Zigbee Star topology, which device serves as the central node?",
        "o": [
          "Router",
          "End Device",
          "Coordinator",
          "Repeater"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 89,
        "q": "Which Zigbee topology supports multi-hop mesh routing between nodes?",
        "o": [
          "Star",
          "Bus",
          "Mesh",
          "Ring"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 90,
        "q": "Zigbee's primary design goal is to provide:",
        "o": [
          "High data rates over long range",
          "Low-power, low-cost, short-range wireless communication",
          "High-definition media streaming",
          "Satellite positioning"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 91,
        "q": "Which of the following is NOT a supported network topology in Zigbee standard?",
        "o": [
          "Star",
          "Mesh",
          "Bus",
          "Tree"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 92,
        "q": "What is the frequency band designated by FCC for unlicensed UWB operations?",
        "o": [
          "1 – 2 GHz",
          "3.1 – 10.6 GHz",
          "900 MHz – 2.4 GHz",
          "20 – 30 GHz"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 93,
        "q": "UWB is primarily deployed for which type of application?",
        "o": [
          "Long-distance cellular communication",
          "High-speed, short-range data transmission & precision ranging",
          "Satellite broadcasting",
          "Submarine communication"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 94,
        "q": "What is a major advantage of UWB technology?",
        "o": [
          "High data rate with very low power spectral density",
          "Narrow bandwidth requirements",
          "Long distance coverage",
          "High transmission power"
        ],
        "a": 0,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 95,
        "q": "Which regulatory organization in the USA approved UWB for unlicensed commercial deployment?",
        "o": [
          "IEEE",
          "FCC (Federal Communications Commission)",
          "ITU",
          "ISO"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 96,
        "q": "UWB communication relies primarily on which modulation technique?",
        "o": [
          "Frequency modulation",
          "Phase modulation",
          "Short pulse-based modulation (IR-UWB)",
          "Amplitude modulation"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 97,
        "q": "What is the minimum bandwidth required for a signal to be classified as UWB under FCC rules?",
        "o": [
          "100 kHz",
          "1 MHz",
          "500 MHz or fractional bandwidth > 20%",
          "2.4 GHz"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 98,
        "q": "Why does UWB cause minimal interference to existing narrowband systems?",
        "o": [
          "Exceptionally high power levels",
          "Extremely wide bandwidth spread with low power spectral density (< -41.3 dBm/MHz)",
          "Copper shielding",
          "Dedicated spectrum isolation"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 99,
        "q": "Which of the following best describes the UWB waveform used for data encoding?",
        "o": [
          "Continuous sine waves",
          "Long-duration modulated pulses",
          "Extremely short sub-nanosecond pulses in the time domain",
          "High-power carrier bursts"
        ],
        "a": 2,
        "unit": 1,
        "qb": 1
      },
      {
        "p": 0,
        "n": 100,
        "q": "UWB technology is highly suitable for which specialised non-communication applications?",
        "o": [
          "Mobile broadband",
          "Indoor precision radar, localization and imaging",
          "Satellite TV",
          "AM radio broadcasting"
        ],
        "a": 1,
        "unit": 1,
        "qb": 1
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
    "note": "Part A is 20 one-mark MCQs. Question-bank answers come from your department's question banks (a few corrected, with a note). Past-paper answers were worked out by hand; the ones marked “check” are less certain."
  }
};
