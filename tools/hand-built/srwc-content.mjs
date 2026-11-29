// Short-Range Wireless Communication guide content. topicIds refer to the counted table (T1…T17)
// printed by build-guide.mjs. Three current-format end-semester papers are used, so counts are out of 3; the
// CLA-1 and CLA-2 class tests (Ramapuram, 2026) are used as extra hints and named where used.
export const raw = {
  summary: "Built from the three current-format end-semester papers (Nov 2024, Jul 2025, Nov 2025), with the CLA-1 and CLA-2 class tests as hints. Bluetooth, Zigbee and RF transmitters were in all three papers; receivers, millimetre wave, Wi-Fi, line coding, antennas, RFID, UROOF and MB-OFDM radio over fibre were in two. The old-format Nov 2022 paper and a mislabelled file on THE HELPER are not used.",
  examPattern: {
    totalMarks: 75,
    parts: [
      { part: "Part A", marks: "20 × 1 = 20", text: "20 MCQs on the OMR sheet in the first 40 minutes: Bluetooth/Wi-Fi/Zigbee facts, antenna terms (directivity, isotropic, aperture), receiver facts (IF stage, local oscillator), 60 GHz and UWB numbers, and optical terms (VCSEL, WDM). The superheterodyne (IF stage, RF amplifier, image rejection), Wi-Fi bands and VLC came up in more than one paper or class test." },
      { part: "Part B", marks: "5 × 8 = 40", text: "Q21–Q25, each with an either/or choice. Q21 was Bluetooth/Wi-Fi/Zigbee in all three papers; Q22 antennas, coding, QAM or RFID; Q23 RF transmitters, receivers or repeaters; Q24 millimetre wave, WPAN, OFDM/MSK or optical; Q25 UROOF, VLC or radio over fibre." },
      { part: "Part C", marks: "1 × 15 = 15", text: "Answer one of Q26 / Q27. Choices so far: Bluetooth architecture and modes or DSSS/FHSS (Nov 2024); antennas or Zigbee, and TRF/superheterodyne or VCSEL (Jul 2025); line-coding waveforms or a direct-conversion receiver (Nov 2025)." }
    ]
  },
  callouts: [
    { title: "Three topics were in every paper", text: "Bluetooth (piconet, modes, architecture), Zigbee (802.15.4 features, architecture, vs Wi-Fi) and RF transmitters (sources, RF amplifier, impedance matching) were asked in all three papers. Bluetooth was a full Part C in Nov 2024." },
    { title: "Prepare two Part C answers", text: "Part C has offered Bluetooth or spread spectrum (Nov 2024) and receivers in both 2025 papers, plus antennas, Zigbee, VCSEL or line coding. Have a receiver answer (superheterodyne / TRF / direct conversion) and a Bluetooth or DSSS/FHSS answer ready." }
  ],
  top: [
    { question: "TRF, superheterodyne and direct-conversion receivers — block diagram, working, output equations", unit: 3, marks: "15", importance: 5, topicIds: ["T10"] },
    { question: "Bluetooth — piconet with master–slave roles and time slots; modes of operation (active, sniff, hold, park)", unit: 1, marks: "8", importance: 5, topicIds: ["T1"] },
    { question: "Line / baseband coding — unipolar NRZ, NRZ-L, NRZ-I, Manchester, polar RZ, biphase mark, 2B1Q waveforms", unit: 2, marks: "8–15", importance: 5, topicIds: ["T7"] },
    { question: "Millimetre wave and the 60 GHz band — characteristics, applications, advantages and challenges", unit: 4, marks: "8", importance: 5, topicIds: ["T4"] },
    { question: "IEEE 802.11 Wi-Fi — architecture (BSS, ESS), features; Wi-Fi vs Zigbee comparison", unit: 1, marks: "8", importance: 5, topicIds: ["T5"] },
    { question: "Zigbee for sensor networks — architecture, topologies (star, tree, mesh), device types, applications", unit: 1, marks: "8–15", importance: 4, topicIds: ["T2"] },
    { question: "RF transmitter operation and its components; types of RF sources", unit: 3, marks: "8", importance: 4, topicIds: ["T3"] },
    { question: "Need for RF receivers; digital receivers with block diagram", unit: 3, marks: "8", importance: 4, topicIds: ["T9"] },
    { question: "MB-OFDM UWB radio-over-fibre system (and over multimode fibre)", unit: 5, marks: "8", importance: 4, topicIds: ["T12"] },
    { question: "Antenna parameters — impedance, bandwidth, antenna factor, directivity and gain", unit: 2, marks: "8", importance: 3, topicIds: ["T15"] },
    { question: "Dipole, monopole, loop and helical antennas for short-range devices", unit: 2, marks: "15", importance: 3, topicIds: ["T6"] },
    { question: "QAM definition and transmitter block diagram", unit: 2, marks: "8", importance: 3, topicIds: ["T16"] },
    { question: "RFID transceiver working", unit: 2, marks: "8", importance: 3, topicIds: ["T8"] },
    { question: "WPAN characteristics (and IEEE 802.15.3c usage models from CLA-2)", unit: 4, marks: "8", importance: 3, topicIds: ["T19"] },
    { question: "UROOF channel and its noise factors", unit: 5, marks: "8", importance: 3, topicIds: ["T11"] },
    { question: "Optical communication system — categories, applications, advantages of fibre", unit: 5, marks: "8", importance: 3, topicIds: ["T20"] },
    { question: "VCSEL — construction and working", unit: 5, marks: "15", importance: 3, topicIds: ["T21"] },
    { question: "DSSS and FHSS spread spectrum in detail", unit: 2, marks: "15", importance: 4, topicIds: ["T17"] },
    { question: "OFDM transmitter and receiver; MSK-based system in a LOS channel", unit: 4, marks: "8", importance: 3, topicIds: ["T13"] },
    { question: "Visible light communication link: transmitter, channel, receiver, modulation", unit: 5, marks: "8", importance: 3, topicIds: ["T22"] },
    { question: "Repeaters and their working", unit: 3, marks: "8", importance: 2, topicIds: ["T18"] },
    { question: "Factors behind the growth of wireless; characteristics of short-range radio", unit: 1, marks: "8", importance: 2, topicIds: ["T14"] }
  ],
  units: [
    { n: 1, title: "Short-Range Wireless Standards", weight: "Very High", topics: [
      { topic: "Bluetooth: IEEE 802.15.1, 2.4 GHz ISM, FHSS (1600 hops/s, 79 channels), piconet = 1 master + up to 7 active slaves, scatternet; 625 µs time slots (master transmits in even slots); SCO links for voice, ACL for data; modes active, sniff, hold, park (park saves most power); transceiver: RF, baseband, link manager", tag: "3/3" },
      { topic: "IEEE 802.11 Wi-Fi: BSS (one access point), ESS (several BSS), ad hoc IBSS; CSMA/CA; 2.4 and 5 GHz; architecture = station, AP, distribution system", tag: "2/3" },
      { topic: "Zigbee: IEEE 802.15.4 PHY/MAC, 2.4 GHz / 915 / 868 MHz, up to 250 kbps, very low power; coordinator (only one), router, end device; star, tree, mesh topologies; sensor networks, home automation", tag: "3/3" },
      { topic: "Wi-Fi vs Zigbee: Wi-Fi high data rate (Mbps–Gbps), high power, ~100 m; Zigbee low rate (250 kbps), very low power, 10–100 m, mesh", tag: "Nov 2025" },
      { topic: "Short-range radio: low power, small size, low cost, unlicensed ISM bands; growth driven by cheap chips, mobility and standards", tag: "1/3" }
    ]},
    { n: 2, title: "Antennas, Modulation and Coding", weight: "High", topics: [
      { topic: "Line coding: unipolar NRZ, NRZ-L (level), NRZ-I (invert on 1), polar RZ (0 = negative pulse for half the bit), Manchester (mid-bit transition), differential Manchester (combines RZ and NRZ-I), biphase mark, 2B1Q (2 bits → 4 levels)", tag: "2/3" },
      { topic: "Antenna parameters: directivity = max radiation intensity / average; gain = efficiency × directivity; aperture efficiency = effective / physical area; directivity ∝ effective aperture (D = 4πAe/λ²); input impedance, bandwidth, antenna factor", tag: "1/3" },
      { topic: "Antenna types: dipole (73 Ω, folded dipole 292 Ω), monopole (half of a dipole over ground), loop, helical, microstrip patch; isotropic = equal radiation in all directions; parabolic for high-gain satellite links", tag: "2/3" },
      { topic: "QAM: amplitude + phase; I and Q branches, mixers with cos and sin carriers, summed output; 16-QAM = 4 bits/symbol", tag: "1/3" },
      { topic: "RFID: reader (transceiver) + tag; passive tags powered by the reader field; inductive and backscatter coupling", tag: "2/3" },
      { topic: "Spread spectrum: interference rejection, multiple access, low probability of intercept; processing gain; fast hopping changes frequency several times per bit; DSSS spreads with a chip code, FHSS hops the carrier frequency", tag: "1/3" }
    ]},
    { n: 3, title: "RF Transmitters and Receivers", weight: "Very High", topics: [
      { topic: "Superheterodyne: RF amplifier → mixer + local oscillator → IF amplifier → detector → audio; selectivity comes from the IF stage; LO shifts the carrier to IF; RF stage improves image rejection", tag: "2/3" },
      { topic: "TRF receiver: tuned RF stages then detector; simple, low current (a few mA) but poor selectivity at high frequency and hard to tune; ASH receiver fixes this", tag: "2/3" },
      { topic: "Direct-conversion (zero-IF) receiver: LO at the carrier frequency, I/Q mixers give baseband directly; issues: DC offset, LO leakage, flicker noise", tag: "1/3" },
      { topic: "RF transmitter: oscillator (generates the carrier), modulator, power amplifier, filter, antenna; RF sources: LC, crystal, SAW resonator (surface acoustic wave), PLL synthesiser; RF amplifier and impedance matching", tag: "3/3" },
      { topic: "Digital and software-defined receivers: ADC close to the antenna, DSP does filtering and demodulation", tag: "2/3" },
      { topic: "Repeaters: receive, amplify or regenerate, and retransmit to extend range", tag: "1/3" }
    ]},
    { n: 4, title: "Millimetre-Wave and WPAN", weight: "High", topics: [
      { topic: "Millimetre wave: 30–300 GHz, wavelength 10 mm to 1 mm; huge bandwidth, small antennas; challenges: path loss, oxygen absorption around 60 GHz, blockage, short range", tag: "2/3" },
      { topic: "60 GHz band: unlicensed around 57–66 GHz; ISM band 61–61.5 GHz; used for WPAN (IEEE 802.15.3c), wireless HD video, kiosks", tag: "Jul 2025" },
      { topic: "WPAN characteristics: short range (~10 m), low power, ad hoc; standards IrDA, Bluetooth, IEEE 802.15; MAGNET = My personal Adaptive Global NET", tag: "1/3" },
      { topic: "OFDM: many orthogonal subcarriers, IFFT at the transmitter, FFT at the receiver, cyclic prefix against multipath; MSK = continuous-phase FSK (h = 0.5) used on LOS links", tag: "1/3" },
      { topic: "UWB: 3.1–10.6 GHz, very low power spectral density so it coexists with other systems; MB-OFDM splits the band into 528 MHz sub-bands", tag: "MCQ" }
    ]},
    { n: 5, title: "Optical Wireless and Radio over Fibre", weight: "High", topics: [
      { topic: "MB-OFDM UWB radio over fibre: UWB signal modulates a laser, carried over fibre, photodiode recovers it at the remote antenna", tag: "2/3" },
      { topic: "UROOF (UWB radio over optical fibre): mixed wireless–fibre channel; noise from the laser (RIN), photodiode shot noise, thermal noise, fibre dispersion", tag: "2/3" },
      { topic: "Optical systems: categories = point-to-point links, distributed networks, LANs; WDM increases capacity; receiver = photodiode, amplifier, signal-processing / decision circuit", tag: "1/3" },
      { topic: "VCSEL: light emitted perpendicular to the wafer surface; DBR mirrors above and below the active region; low threshold, circular beam, cheap testing on wafer", tag: "1/3" },
      { topic: "Visible light communication: LED transmitter, photodiode receiver, LED intensity modulation (OOK, PPM, OFDM), optical concentrator increases the receiving area; limitation: light does not pass through objects", tag: "1/3" }
    ]}
  ],
  shortAnswer: {
    title: "Most Repeated 8-Mark Questions (Part B)",
    strategy: "Part B is Q21–Q25, one question per unit with an either/or choice. All are theory with block diagrams, so learn one diagram-based answer per unit.",
    groups: [
      { label: "Q21", unit: 1, items: [
        "Bluetooth piconet: master–slave roles and time slots (Nov 2025); modes of operation of Bluetooth (Jul 2025); architecture, transceiver and modes as Part C (Nov 2024)",
        "Architecture and features of IEEE 802.11 with diagrams (Jul 2025)",
        "Compare Wi-Fi and Zigbee (Nov 2025); IEEE 802.15.4 Zigbee features and architecture (Nov 2024)",
        "Factors behind widespread wireless use and characteristics of short-range radio (Nov 2024)"
      ]},
      { label: "Q22", unit: 2, items: [
        "Antenna parameters: impedance, bandwidth, antenna factor, directivity and gain (Jul 2025)",
        "Baseband coding: NRZ, Manchester, biphase mark, PWM (Jul 2025)",
        "QAM definition and transmitter block diagram (Nov 2025)",
        "RFID transceiver working (Nov 2025); short note on RFID (Nov 2024)",
        "Types of antennas for short-range communication (Nov 2024)"
      ]},
      { label: "Q23 / Q25", unit: 3, items: [
        "Types of RF sources with diagrams (Nov 2025); RF transmitter operation and components (Jul 2025); RF amplifier and impedance matching (Nov 2024)",
        "Working of repeaters (Nov 2024)",
        "Need for RF receivers (Nov 2025); digital receivers with block diagram (Jul 2025)",
        "Superheterodyne receiver with block diagram; software radio receivers (CLA-2)"
      ]},
      { label: "Q24", unit: 4, items: [
        "Millimetre wave: advantages and challenges (Nov 2025); applications and services (Jul 2025)",
        "60 GHz band characteristics and applications (Jul 2025)",
        "Characteristics of WPAN (Nov 2025); IEEE 802.15.3c usage models (CLA-2)",
        "OFDM transmitter and receiver; MSK-based system in a LOS channel (Nov 2024)"
      ]},
      { label: "Q24 / Q25", unit: 5, items: [
        "MB-OFDM UWB radio over fibre (Nov 2025); MB-OFDM over multimode fibre (Jul 2025)",
        "Noise factors in UROOF (Nov 2025); mixed wireless-wired UROOF channel (Nov 2024, CLA-2)",
        "VLC link: transmitter, channel, receiver and modulation (Nov 2024)",
        "Optical communication system: categories, applications, fibre advantages (Jul 2025)"
      ]}
    ],
    tip: "Every answer here earns marks for the diagram: a piconet, the 802.11 architecture, a QAM transmitter, a receiver chain or a radio-over-fibre link. Draw it first, then explain each block in one or two lines."
  },
  longAnswer: {
    title: "Most Repeated 15-Mark Questions (Part C)",
    note: "Answer one of Q26 / Q27. Prepare a receiver answer and a Bluetooth answer: between them they covered a choice in every paper.",
    items: [
      { question: "Receivers: direct-conversion receiver with output equations, or TRF and superheterodyne receivers with diagrams", level: "Hot", note: "Nov 2025 Q27, Jul 2025 Q27(a); CLA-2 Part C (TRF/ASH)" },
      { question: "Bluetooth architecture, transceiver and operation modes", level: "Hot", note: "Nov 2024 Q26; Bluetooth in Part B of both 2025 papers" },
      { question: "DSSS and FHSS in detail", level: "High", note: "Nov 2024 Q27" },
      { question: "Line-coding waveforms for a bit sequence: unipolar NRZ, NRZ-L, NRZ-I, Manchester, polar RZ, 2B1Q", level: "High", note: "Nov 2025 Q26 (sequence 01001110); baseband coding also in Jul 2025 Q22(b)" },
      { question: "Dipole, monopole, loop and helical antennas for short-range devices", level: "Likely", note: "Jul 2025 Q26(a)" },
      { question: "Zigbee for sensor networks: architecture, topologies, transmissions, applications", level: "Likely", note: "Jul 2025 Q26(b)" },
      { question: "VCSEL construction and working", level: "Watch", note: "Jul 2025 Q27(b)" },
      { question: "Millimetre-wave advantages and challenges; VLC architecture; CEPD model", level: "Watch", note: "CLA-2 Part C" }
    ]
  },
  predictions: [
    { topic: "Bluetooth piconet, modes and architecture", unit: 1, type: "8–15", probability: 90, reason: "All 3 papers; Part C in Nov 2024" },
    { topic: "Receivers: superheterodyne, TRF, direct conversion", unit: 3, type: "8–15", probability: 85, reason: "Part C in both 2025 papers and CLA-2" },
    { topic: "Zigbee / Wi-Fi vs Zigbee", unit: 1, type: "8–15", probability: 85, reason: "All 3 papers" },
    { topic: "RF transmitter, RF sources, RF amplifier", unit: 3, type: "8", probability: 80, reason: "All 3 papers" },
    { topic: "Millimetre wave / 60 GHz", unit: 4, type: "8", probability: 75, reason: "Both 2025 papers and CLA-2" },
    { topic: "Line coding waveforms", unit: 2, type: "8–15", probability: 70, reason: "Both 2025 papers" },
    { topic: "UROOF channel and noise", unit: 5, type: "8", probability: 70, reason: "Nov 2024, Nov 2025 and CLA-2" },
    { topic: "MB-OFDM UWB radio over fibre", unit: 5, type: "8", probability: 65, reason: "Both 2025 papers" },
    { topic: "RFID", unit: 2, type: "8", probability: 60, reason: "Nov 2024 and Nov 2025" },
    { topic: "Antenna types and parameters", unit: 2, type: "8–15", probability: 60, reason: "Nov 2024 and Jul 2025" },
    { topic: "Spread spectrum: DSSS and FHSS", unit: 2, type: "15", probability: 50, reason: "Part C in Nov 2024; MCQs in every paper" },
    { topic: "VLC link and OFDM/MSK", unit: 4, type: "8", probability: 45, reason: "Nov 2024 and CLA-2" },
    { topic: "WPAN characteristics, QAM, VCSEL", unit: 4, type: "8", probability: 40, reason: "One paper each" }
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
    { title: "Teacher's important topics: Units 1 and 2", text: "From the handwritten important-topics sheet. Unit 1: elements of a wireless system (block diagram), IEEE 802.11 / Wi-Fi architecture and types, Zigbee architecture and protocol, Bluetooth architecture and protocol, UWB transmitter and receiver block diagram, reasons for and characteristics of short-range radio. Unit 2: radio link diagram and code hopping, RFID transceiver, line-coding waveforms (unipolar, RZ, NRZ, Manchester), DSSS and FHSS with diagrams, antenna characteristics (impedance, directivity, gain, effective area, polarization), wireless microphone system." },
    { title: "CLA-2 question bank: Units 3 to 5", text: "Superheterodyne receiver and image-frequency rejection, software radio, ASH and TRF receivers, digital and PLL frequency synthesizers, direct-conversion receiver, IEEE 802.15.3c usage models, WPAN characteristics, millimetre-wave advantages and challenges, CEPD model, UWB features, UROOF mixed channel, MB-OFDM radio over fibre, RoF architecture, VLC architecture." },
    { title: "Three papers, so cover every unit", text: "Only three current-format papers exist (Nov 2024, Jul 2025, Nov 2025). Topics seen in one paper can easily return, so skim every unit after the 3/3 and 2/3 topics." },
    { title: "Prepare two Part C answers", text: "Learn the superheterodyne, TRF and direct-conversion receivers (Part C in both 2025 papers) and Bluetooth architecture with modes (Part C in Nov 2024). DSSS vs FHSS is a good third." },
    { title: "Draw, then explain", text: "Almost every question is descriptive. A labelled block diagram (piconet, 802.11 architecture, receiver chain, radio-over-fibre link) earns a large share of the marks." },
    { title: "Line coding is free marks", text: "Practise drawing all waveforms for one 8-bit sequence (01001110 was asked). Mark bit boundaries first, then draw each scheme under the same timeline." },
    { title: "Use the class tests", text: "CLA-1 and CLA-2 repeat the end-semester style: MAGNET, IF-stage selectivity, folded-dipole 292 Ω, FHSS for Bluetooth. Do their MCQs in the quiz as well." },
    { title: "Budget your time", text: "Part A ends at 40 minutes. Then about 18 minutes per Part B question and 35 minutes for Part C." }
  ]
};
