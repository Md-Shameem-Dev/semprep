// Short-Range Wireless Communication (21ECO101T): Part B / Part C questions from the three current-format
// end-semester papers (Nov 2024 from the student's Drive folder; Jul 2025 and Nov 2025 from THE HELPER), read by hand.
// Not used: THE HELPER "PYQ May 2025" (a Composite Materials paper) and the Nov 2022 18ECO101T paper (old format). Entry: [number, marks, [topic numbers], condensed text].
export const TOPICS = [
  ["S1", "Bluetooth: piconet, modes of operation", 1],
  ["S2", "IEEE 802.11 Wi-Fi architecture and features", 1],
  ["S3", "Zigbee and sensor-network technology", 1],
  ["S4", "Antenna types for short-range devices", 2],
  ["S5", "Antenna parameters", 2],
  ["S6", "Digital modulation: QAM", 2],
  ["S7", "Line and baseband coding", 2],
  ["S8", "RFID transceivers", 2],
  ["S9", "RF transmitters and RF sources", 3],
  ["S10", "RF and digital receivers", 3],
  ["S11", "TRF, superheterodyne and direct-conversion receivers", 3],
  ["S12", "WPAN characteristics", 4],
  ["S13", "Millimetre-wave and 60 GHz band", 4],
  ["S14", "Optical and fibre communication systems", 5],
  ["S15", "UROOF channel and noise", 5],
  ["S16", "MB-OFDM UWB radio over fibre", 5],
  ["S17", "VCSEL lasers", 5],
  ["S18", "Spread spectrum: DSSS and FHSS", 2],
  ["S19", "OFDM and MSK systems", 4],
  ["S20", "Visible light communication (VLC)", 5],
  ["S21", "Repeaters", 3],
  ["S22", "Short-range radio: characteristics and growth of wireless", 1]
];

const PATTERN = "Part A 20×1 MCQ (OMR); Part B 5×8 either/or, one per unit (Q21–Q25); Part C 1×15 choose one of Q26/Q27; 75 marks, 3 hours";

export const PAPERS = [
  ["PYQ Nov 2024", [
    ["21a", 8, [22], "Factors behind widespread wireless use; characteristics of short-range radio"],
    ["21b", 8, [3], "Distinguishing features of IEEE 802.15.4 Zigbee and its architecture"],
    ["22a", 8, [4], "Types of antennas used for short-range wireless communication"],
    ["22b", 8, [8], "Short note on RFID"],
    ["23a", 8, [9], "RF amplifier and impedance matching with the RF transmitter block diagram"],
    ["23b", 8, [21], "Working of repeaters"],
    ["24a", 8, [19], "Architecture of an MSK-based system in a LOS channel"],
    ["24b", 8, [19], "OFDM: transmitter and receiver with neat diagram"],
    ["25a", 8, [15], "Mixed wireless-wired UROOF channel: combining wireless and fibre"],
    ["25b", 8, [20], "VLC link components: transmitter, channel, receiver, modulation"],
    ["26", 15, [1], "Bluetooth architecture, transceiver and operation modes"],
    ["27", 15, [18], "DSSS and FHSS in detail"]
  ]],
  ["PYQ Jul 2025", [
    ["21a", 8, [1], "Modes of operation of Bluetooth"],
    ["21b", 8, [2], "Architecture and features of the IEEE 802.11 standard with diagrams"],
    ["22a", 8, [5], "Antenna parameters: impedance, bandwidth, antenna factor, directivity and gain"],
    ["22b", 8, [7], "Baseband coding: NRZ, Manchester, biphase mark, pulse width modulation"],
    ["23a", 8, [13], "Millimetre wave applications and services"],
    ["23b", 8, [13], "60 GHz band characteristics and applications"],
    ["24a", 8, [14], "Optical communication system: categories, applications and advantages of fibre"],
    ["24b", 8, [16], "MB-OFDM over multimode fibre with diagrams"],
    ["25a", 8, [9], "Operation of an RF transmitter and its components"],
    ["25b", 8, [10], "Digital receivers with diagram"],
    ["26a", 15, [4], "Dipole, monopole, loop and helical antennas for short range devices: characteristics and applications"],
    ["26b", 15, [3], "Short-range technology for sensor networks (Zigbee): architecture, topologies, transmissions, applications"],
    ["27a", 15, [11], "Tuned radio frequency receiver and superheterodyne receiver: characteristics and operation"],
    ["27b", 15, [17], "Construction and working of VCSEL technologies"]
  ]],
  ["PYQ Nov 2025", [
    ["21a", 8, [1], "Bluetooth piconet operation: master–slave roles and time-slot usage"],
    ["21b", 8, [2, 3], "Compare Wi-Fi and Zigbee: data rate, power, range, applications"],
    ["22a", 8, [6], "Define QAM and draw the QAM transmitter block diagram"],
    ["22b", 8, [8], "Working of an RFID transceiver in detail"],
    ["23a", 8, [9], "Types of RF sources with diagrams"],
    ["23b", 8, [10], "Need for RF receivers in a communication system"],
    ["24a", 8, [12], "Characteristics of WPAN"],
    ["24b", 8, [13], "Millimetre wave: advantages and challenges for high-speed wireless"],
    ["25a", 8, [15], "Noise factors in UROOF technology"],
    ["25b", 8, [16], "MB-OFDM UWB radio-over-fibre system: diagram and explanation"],
    ["26", 15, [7], "Line coding waveforms for 01001110: unipolar NRZ, NRZ-L, NRZ-I, Manchester, polar RZ, 2B1Q"],
    ["27", 15, [11], "Direct conversion receiver: block diagram and output equations"]
  ]]
];

export const LABELS = PAPERS.map(([l]) => l);

export function asExtraction() {
  const unitOf = new Map(TOPICS.map(([id, , u]) => [id, u]));
  return {
    topicList: TOPICS.map(([id, name, unit]) => ({ id, name, unit })),
    papers: PAPERS.map(([label, qs]) => ({
      label, pattern: PATTERN, partBQuestions: 5, partBMarksEach: 8, partBEitherOr: "yes",
      questions: qs.map(([number, marks, ids, text]) => ({
        number, part: parseInt(number, 10) >= 26 ? "C" : "B", marks,
        unit: unitOf.get("S" + ids[0]) || 1, topicIds: ids.map((n) => "S" + n), text
      }))
    }))
  };
}

export const SUBJECT = {
  id: "gen-21eco101t",
  key: "21ECO101T",
  subject: { name: "Short-Range Wireless Communication", code: "21ECO101T", short: "SRWC", credits: 3, source: "" },
  units: ["Short-Range Wireless Standards", "Antennas, Modulation and Coding", "RF Transmitters and Receivers", "Millimetre-Wave and WPAN", "Optical Wireless and Radio over Fibre"],
  year: 3, sem: 5,
  helper: { sem: 5, name: "Short-Range Wireless Communication" }
};
