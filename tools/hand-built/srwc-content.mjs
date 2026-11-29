// Short-Range Wireless Communication guide content. topicIds refer to the counted table (T1…T17)
// printed by build-guide.mjs. Only two end-semester papers exist, so counts are out of 2; the
// CLA-1 and CLA-2 class tests (Ramapuram, 2026) are used as extra hints and named where used.
export const raw = {
  summary: "Built from the only two end-semester papers on THE HELPER (Jul 2025 and Nov 2025), plus the CLA-1 and CLA-2 class tests as hints. With two papers, '2/2' means a topic was in both. Nine topics were asked in both papers: Bluetooth, Wi-Fi, Zigbee, line coding, RF transmitters, RF receivers, TRF/superheterodyne receivers, millimetre wave / 60 GHz and MB-OFDM radio over fibre.",
  examPattern: {
    totalMarks: 75,
    parts: [
      { part: "Part A", marks: "20 × 1 = 20", text: "20 MCQs on the OMR sheet in the first 40 minutes: Bluetooth/Wi-Fi/Zigbee facts, antenna terms (directivity, isotropic, aperture), receiver facts (IF stage, local oscillator), 60 GHz and UWB numbers, and optical terms (VCSEL, WDM). MAGNET and the superheterodyne IF stage came up in both the Nov 2025 paper and CLA-2." },
      { part: "Part B", marks: "5 × 8 = 40", text: "Q21–Q25, each with an either/or choice, one question per unit: Q21 Bluetooth/Wi-Fi/Zigbee, Q22 antennas, coding, QAM or RFID, Q23 RF transmitters and receivers (Nov 2025) or millimetre wave (Jul 2025), Q24 WPAN / millimetre wave / optical, Q25 radio over fibre or RF transmitter/receiver." },
      { part: "Part C", marks: "1 × 15 = 15", text: "Answer one of Q26 / Q27. Receivers appeared in both papers (direct-conversion receiver in Nov 2025, TRF and superheterodyne in Jul 2025). The other choice was line-coding waveforms (Nov 2025) or antennas / Zigbee / VCSEL (Jul 2025)." }
    ]
  },
  callouts: [
    { title: "Receivers are the safest Part C", text: "Both papers had a receiver question in Part C (direct conversion in Nov 2025; TRF and superheterodyne in Jul 2025), and CLA-2 asked about the superheterodyne and TRF/ASH receivers too. Learn the block diagrams and the working of TRF, superheterodyne and direct-conversion receivers." },
    { title: "Nine topics were asked twice", text: "Bluetooth, Wi-Fi (802.11), Zigbee, line coding, RF transmitters, RF/digital receivers, TRF/superheterodyne receivers, millimetre wave / 60 GHz and MB-OFDM UWB over fibre were in both papers. With only two papers, treat every other topic as possible too." }
  ],
  top: [
    { question: "TRF, superheterodyne and direct-conversion receivers — block diagram, working, output equations", unit: 3, marks: "15", importance: 5, topicIds: ["T8"] },
    { question: "Bluetooth — piconet with master–slave roles and time slots; modes of operation (active, sniff, hold, park)", unit: 1, marks: "8", importance: 5, topicIds: ["T2"] },
    { question: "Line / baseband coding — unipolar NRZ, NRZ-L, NRZ-I, Manchester, polar RZ, biphase mark, 2B1Q waveforms", unit: 2, marks: "8–15", importance: 5, topicIds: ["T5"] },
    { question: "Millimetre wave and the 60 GHz band — characteristics, applications, advantages and challenges", unit: 4, marks: "8", importance: 5, topicIds: ["T1"] },
    { question: "IEEE 802.11 Wi-Fi — architecture (BSS, ESS), features; Wi-Fi vs Zigbee comparison", unit: 1, marks: "8", importance: 5, topicIds: ["T3"] },
    { question: "Zigbee for sensor networks — architecture, topologies (star, tree, mesh), device types, applications", unit: 1, marks: "8–15", importance: 4, topicIds: ["T4"] },
    { question: "RF transmitter operation and its components; types of RF sources", unit: 3, marks: "8", importance: 4, topicIds: ["T6"] },
    { question: "Need for RF receivers; digital receivers with block diagram", unit: 3, marks: "8", importance: 4, topicIds: ["T7"] },
    { question: "MB-OFDM UWB radio-over-fibre system (and over multimode fibre)", unit: 5, marks: "8", importance: 4, topicIds: ["T9"] },
    { question: "Antenna parameters — impedance, bandwidth, antenna factor, directivity and gain", unit: 2, marks: "8", importance: 3, topicIds: ["T11"] },
    { question: "Dipole, monopole, loop and helical antennas for short-range devices", unit: 2, marks: "15", importance: 3, topicIds: ["T10"] },
    { question: "QAM definition and transmitter block diagram", unit: 2, marks: "8", importance: 3, topicIds: ["T12"] },
    { question: "RFID transceiver working", unit: 2, marks: "8", importance: 3, topicIds: ["T13"] },
    { question: "WPAN characteristics (and IEEE 802.15.3c usage models from CLA-2)", unit: 4, marks: "8", importance: 3, topicIds: ["T14"] },
    { question: "UROOF channel and its noise factors", unit: 5, marks: "8", importance: 3, topicIds: ["T16"] },
    { question: "Optical communication system — categories, applications, advantages of fibre", unit: 5, marks: "8", importance: 3, topicIds: ["T15"] },
    { question: "VCSEL — construction and working", unit: 5, marks: "15", importance: 3, topicIds: ["T17"] }
  ],
  units: [
    { n: 1, title: "Short-Range Wireless Standards", weight: "Very High", topics: [
      { topic: "Bluetooth: IEEE 802.15.1, 2.4 GHz ISM, FHSS (1600 hops/s, 79 channels), piconet = 1 master + up to 7 active slaves, scatternet; 625 µs time slots (master transmits in even slots); SCO links for voice, ACL for data; modes active, sniff, hold, park (park saves most power)", tag: "2/2" },
      { topic: "IEEE 802.11 Wi-Fi: BSS (one access point), ESS (several BSS), ad hoc IBSS; CSMA/CA; 2.4 and 5 GHz; architecture = station, AP, distribution system", tag: "2/2" },
      { topic: "Zigbee: IEEE 802.15.4 PHY/MAC, 2.4 GHz / 915 / 868 MHz, up to 250 kbps, very low power; coordinator (only one), router, end device; star, tree, mesh topologies; sensor networks, home automation", tag: "2/2" },
      { topic: "Wi-Fi vs Zigbee: Wi-Fi high data rate (Mbps–Gbps), high power, ~100 m; Zigbee low rate (250 kbps), very low power, 10–100 m, mesh", tag: "Nov 2025" }
    ]},
    { n: 2, title: "Antennas, Modulation and Coding", weight: "High", topics: [
      { topic: "Line coding: unipolar NRZ, NRZ-L (level), NRZ-I (invert on 1), polar RZ (0 = negative pulse for half the bit), Manchester (mid-bit transition), differential Manchester (combines RZ and NRZ-I), biphase mark, 2B1Q (2 bits → 4 levels)", tag: "2/2" },
      { topic: "Antenna parameters: directivity = max radiation intensity / average; gain = efficiency × directivity; aperture efficiency = effective / physical area; directivity ∝ effective aperture (D = 4πAe/λ²); input impedance, bandwidth, antenna factor", tag: "Jul 2025" },
      { topic: "Antenna types: dipole (73 Ω, folded dipole 292 Ω), monopole (half of a dipole over ground), loop, helical, microstrip patch; isotropic = equal radiation in all directions", tag: "Jul 2025" },
      { topic: "QAM: amplitude + phase; I and Q branches, mixers with cos and sin carriers, summed output; 16-QAM = 4 bits/symbol", tag: "Nov 2025" },
      { topic: "RFID: reader (transceiver) + tag; passive tags powered by the reader field; inductive and backscatter coupling", tag: "Nov 2025" },
      { topic: "Spread spectrum: interference rejection, multiple access, low probability of intercept; processing gain; fast hopping changes frequency several times per bit", tag: "MCQ" }
    ]},
    { n: 3, title: "RF Transmitters and Receivers", weight: "Very High", topics: [
      { topic: "Superheterodyne: RF amplifier → mixer + local oscillator → IF amplifier → detector → audio; selectivity comes from the IF stage; LO shifts the carrier to IF; RF stage improves image rejection", tag: "2/2" },
      { topic: "TRF receiver: tuned RF stages then detector; simple, low current (a few mA) but poor selectivity at high frequency and hard to tune; ASH receiver fixes this", tag: "2/2" },
      { topic: "Direct-conversion (zero-IF) receiver: LO at the carrier frequency, I/Q mixers give baseband directly; issues: DC offset, LO leakage, flicker noise", tag: "Nov 2025" },
      { topic: "RF transmitter: oscillator (generates the carrier), modulator, power amplifier, filter, antenna; RF sources: LC, crystal, SAW resonator (surface acoustic wave), PLL synthesiser", tag: "2/2" },
      { topic: "Digital and software-defined receivers: ADC close to the antenna, DSP does filtering and demodulation", tag: "2/2" }
    ]},
    { n: 4, title: "Millimetre-Wave and WPAN", weight: "High", topics: [
      { topic: "Millimetre wave: 30–300 GHz, wavelength 10 mm to 1 mm; huge bandwidth, small antennas; challenges: path loss, oxygen absorption around 60 GHz, blockage, short range", tag: "2/2" },
      { topic: "60 GHz band: unlicensed around 57–66 GHz; ISM band 61–61.5 GHz; used for WPAN (IEEE 802.15.3c), wireless HD video, kiosks", tag: "2/2" },
      { topic: "WPAN characteristics: short range (~10 m), low power, ad hoc; standards IrDA, Bluetooth, IEEE 802.15; MAGNET = My personal Adaptive Global NET", tag: "Nov 2025" },
      { topic: "UWB: 3.1–10.6 GHz, very low power spectral density so it coexists with other systems; MB-OFDM splits the band into 528 MHz sub-bands", tag: "MCQ" }
    ]},
    { n: 5, title: "Optical Wireless and Radio over Fibre", weight: "High", topics: [
      { topic: "MB-OFDM UWB radio over fibre: UWB signal modulates a laser, carried over fibre, photodiode recovers it at the remote antenna", tag: "2/2" },
      { topic: "UROOF (UWB radio over optical fibre): mixed wireless–fibre channel; noise from the laser (RIN), photodiode shot noise, thermal noise, fibre dispersion", tag: "Nov 2025" },
      { topic: "Optical systems: categories = point-to-point links, distributed networks, LANs; WDM increases capacity; receiver = photodiode, amplifier, signal-processing / decision circuit", tag: "Jul 2025" },
      { topic: "VCSEL: light emitted perpendicular to the wafer surface; DBR mirrors above and below the active region; low threshold, circular beam, cheap testing on wafer", tag: "Jul 2025" },
      { topic: "Visible light communication: LED transmitter, photodiode receiver, optical concentrator increases the effective receiving area (CLA-2)", tag: "CLA" }
    ]}
  ],
  shortAnswer: {
    title: "Most Repeated 8-Mark Questions (Part B)",
    strategy: "Part B is Q21–Q25, one question per unit with an either/or choice. All are theory with block diagrams, so learn one diagram-based answer per unit.",
    groups: [
      { label: "Q21", unit: 1, items: [
        "Bluetooth piconet: master–slave roles and time slots (Nov 2025); modes of operation of Bluetooth (Jul 2025)",
        "Architecture and features of IEEE 802.11 with diagrams (Jul 2025)",
        "Compare Wi-Fi and Zigbee: data rate, power, range, applications (Nov 2025)"
      ]},
      { label: "Q22", unit: 2, items: [
        "Antenna parameters: impedance, bandwidth, antenna factor, directivity and gain (Jul 2025)",
        "Baseband coding: NRZ, Manchester, biphase mark, PWM (Jul 2025)",
        "QAM definition and transmitter block diagram (Nov 2025)",
        "RFID transceiver working (Nov 2025)"
      ]},
      { label: "Q23 / Q25", unit: 3, items: [
        "Types of RF sources with diagrams (Nov 2025); RF transmitter operation and components (Jul 2025)",
        "Need for RF receivers (Nov 2025); digital receivers with block diagram (Jul 2025)",
        "Superheterodyne receiver with block diagram; software radio receivers (CLA-2)"
      ]},
      { label: "Q24", unit: 4, items: [
        "Millimetre wave: advantages and challenges (Nov 2025); applications and services (Jul 2025)",
        "60 GHz band characteristics and applications (Jul 2025)",
        "Characteristics of WPAN (Nov 2025); IEEE 802.15.3c usage models (CLA-2)"
      ]},
      { label: "Q24 / Q25", unit: 5, items: [
        "MB-OFDM UWB radio over fibre (Nov 2025); MB-OFDM over multimode fibre (Jul 2025)",
        "Noise factors in UROOF (Nov 2025); UROOF channel combining wireless and fibre (CLA-2)",
        "Optical communication system: categories, applications, fibre advantages (Jul 2025)"
      ]}
    ],
    tip: "Every answer here earns marks for the diagram: a piconet, the 802.11 architecture, a QAM transmitter, a receiver chain or a radio-over-fibre link. Draw it first, then explain each block in one or two lines."
  },
  longAnswer: {
    title: "Most Repeated 15-Mark Questions (Part C)",
    note: "Answer one of Q26 / Q27. A receiver question was offered in both papers, so make that your prepared answer.",
    items: [
      { question: "Receivers: direct-conversion receiver with output equations, or TRF and superheterodyne receivers with diagrams", level: "Hot", note: "Nov 2025 Q27, Jul 2025 Q27(a); CLA-2 Part C (TRF/ASH)" },
      { question: "Line-coding waveforms for a bit sequence: unipolar NRZ, NRZ-L, NRZ-I, Manchester, polar RZ, 2B1Q", level: "High", note: "Nov 2025 Q26 (sequence 01001110); baseband coding also in Jul 2025 Q22(b)" },
      { question: "Dipole, monopole, loop and helical antennas for short-range devices", level: "Likely", note: "Jul 2025 Q26(a)" },
      { question: "Zigbee for sensor networks: architecture, topologies, transmissions, applications", level: "Likely", note: "Jul 2025 Q26(b)" },
      { question: "VCSEL construction and working", level: "Watch", note: "Jul 2025 Q27(b)" },
      { question: "Millimetre-wave advantages and challenges; VLC architecture; CEPD model", level: "Watch", note: "CLA-2 Part C" }
    ]
  },
  predictions: [
    { topic: "Receivers: superheterodyne, TRF, direct conversion", unit: 3, type: "8–15", probability: 90, reason: "In both papers' Part C and in CLA-2" },
    { topic: "Bluetooth piconet and modes", unit: 1, type: "8", probability: 85, reason: "Both papers" },
    { topic: "Millimetre wave / 60 GHz", unit: 4, type: "8", probability: 85, reason: "Both papers and CLA-2" },
    { topic: "Line coding waveforms", unit: 2, type: "8–15", probability: 80, reason: "Both papers" },
    { topic: "IEEE 802.11 / Wi-Fi vs Zigbee", unit: 1, type: "8", probability: 80, reason: "Both papers" },
    { topic: "MB-OFDM UWB radio over fibre", unit: 5, type: "8", probability: 75, reason: "Both papers" },
    { topic: "RF transmitter and RF sources", unit: 3, type: "8", probability: 70, reason: "Both papers" },
    { topic: "UROOF channel and noise", unit: 5, type: "8", probability: 60, reason: "Nov 2025 and CLA-2" },
    { topic: "WPAN characteristics / 802.15.3c", unit: 4, type: "8", probability: 60, reason: "Nov 2025 and CLA-2" },
    { topic: "Antenna parameters and types", unit: 2, type: "8–15", probability: 55, reason: "Jul 2025 Part B and Part C" },
    { topic: "Zigbee sensor-network architecture", unit: 1, type: "8–15", probability: 55, reason: "Jul 2025 Part C; compared with Wi-Fi in Nov 2025" },
    { topic: "QAM transmitter and RFID", unit: 2, type: "8", probability: 45, reason: "Nov 2025" },
    { topic: "VCSEL and optical systems", unit: 5, type: "8–15", probability: 45, reason: "Jul 2025" }
  ],
  formulas: [
    { title: "Bluetooth, Wi-Fi, Zigbee", lines: [
      "Bluetooth: 2.4 GHz ISM, FHSS 79 × 1 MHz channels, 1600 hops/s, slot = 625 µs",
      "Piconet: 1 master + up to 7 active slaves (255 parked); scatternet = linked piconets",
      "Modes: active > sniff > hold > park (park saves the most power, not directly addressable)",
      "SCO = synchronous voice links; ACL = asynchronous data links",
      "802.11: BSS = one AP + stations; ESS = several BSS; access CSMA/CA",
      "Zigbee: 802.15.4, ≤ 250 kbps, one coordinator per network; star / tree / mesh"
    ]},
    { title: "Antennas", lines: [
      "Directivity D = U_max / U_avg = 4π U_max / P_rad",
      "Gain G = efficiency × D",
      "Effective aperture Ae = D λ² / 4π  (directly proportional to D)",
      "Aperture efficiency = Ae / A_physical",
      "Half-wave dipole ≈ 73 Ω;  folded dipole ≈ 292 Ω;  quarter-wave monopole ≈ 36.5 Ω",
      "Isotropic radiator: equal power in all directions (reference, D = 1)"
    ]},
    { title: "Line coding", lines: [
      "Unipolar NRZ: 1 = +V, 0 = 0 for the whole bit",
      "NRZ-L: level depends on the bit;  NRZ-I: invert the level on each 1",
      "Polar RZ: 1 = +V for half the bit, 0 = −V for half the bit, then 0",
      "Manchester: transition in the middle of every bit (IEEE: 0 = high→low, 1 = low→high)",
      "Differential Manchester: always a mid-bit transition; extra transition at start for 0",
      "2B1Q (ANSI table): 00 → −3, 01 → −1, 10 → +3, 11 → +1. Forouzan uses a table that depends on the previous level; follow the one in your class notes"
    ]},
    { title: "Receivers", lines: [
      "Superheterodyne: f_IF = |f_LO − f_RF|;  image frequency f_image = f_RF ± 2 f_IF",
      "Selectivity mainly from the IF stage; RF stage improves image rejection",
      "TRF: tuned RF amplifiers + detector; poor selectivity at high frequency",
      "Direct conversion: f_LO = f_RF, I/Q mixers → baseband;  y_I = (A/2) cos φ,  y_Q = (A/2) sin φ",
      "Oscillator generates the carrier; demodulation recovers the information"
    ]},
    { title: "Millimetre wave, UWB and optical", lines: [
      "mm wave: 30–300 GHz, wavelength 10 mm to 1 mm",
      "60 GHz: strong oxygen absorption; ISM band 61–61.5 GHz",
      "UWB: 3.1–10.6 GHz, very low PSD; MB-OFDM sub-bands of 528 MHz",
      "WDM increases fibre capacity; VCSEL emits perpendicular to the surface",
      "Optical system categories: point-to-point, distributed networks, LANs"
    ]}
  ],
  revision: {
    must: [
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
    ifTime: [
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
    quickFacts: [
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
  tips: [
    { title: "Only two papers exist", text: "THE HELPER has two real end-semester papers (Jul and Nov 2025); its 'May 2025' file is a Composite Materials paper. Counts are out of 2, so cover every unit rather than betting on one topic." },
    { title: "Prepare one receiver answer fully", text: "A receiver question was in Part C of both papers. Learn the superheterodyne, TRF and direct-conversion block diagrams; one of them can fill a 15-mark answer." },
    { title: "Draw, then explain", text: "Almost every question is descriptive. A labelled block diagram (piconet, 802.11 architecture, receiver chain, radio-over-fibre link) earns a large share of the marks." },
    { title: "Line coding is free marks", text: "Practise drawing all waveforms for one 8-bit sequence (01001110 was asked). Mark bit boundaries first, then draw each scheme under the same timeline." },
    { title: "Use the class tests", text: "CLA-1 and CLA-2 repeat the end-semester style: MAGNET, IF-stage selectivity, folded-dipole 292 Ω, FHSS for Bluetooth. Do their MCQs in the quiz as well." },
    { title: "Budget your time", text: "Part A ends at 40 minutes. Then about 18 minutes per Part B question and 35 minutes for Part C." }
  ]
};
