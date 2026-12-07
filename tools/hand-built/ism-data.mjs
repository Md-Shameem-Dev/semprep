// Information Storage and Management (21CSE359T): Part B / Part C questions from four papers
// (May 2025, Nov 2025 from the student's files and THE HELPER; Jul 2025 and May 2026 from the
// student's photos), read by hand. Entry: [number, marks, [topic numbers], condensed text].
export const TOPICS = [
  ["I1", "Data, information and storage mechanisms for types of data", 1],
  ["I2", "Storage architecture evolution and data center core elements", 1],
  ["I3", "Physical and logical components: disks, volumes, LUNs, file systems, VMs", 1],
  ["I4", "Intelligent storage system and cache read/write", 1],
  ["I5", "Storage management challenges and SLAs (hospital scenarios)", 1],
  ["I6", "Fibre Channel SAN: architecture, connectivity, topologies", 2],
  ["I7", "IP SAN: iSCSI, FCIP and FCoE", 2],
  ["I8", "NAS and unified storage", 2],
  ["I9", "Object-based storage and CAS", 2],
  ["I10", "Backup and recovery: architecture, operations, topologies", 3],
  ["I11", "Backup granularity: full, incremental, cumulative", 3],
  ["I12", "Business continuity, BIA and failure analysis", 3],
  ["I13", "Information availability and downtime", 3],
  ["I14", "Information security framework and monitoring", 4],
  ["I15", "Risk triad", 4],
  ["I16", "Storage security domains and access control", 4],
  ["I17", "Storage infrastructure management activities", 4],
  ["I18", "Cloud service models and characteristics", 5],
  ["I19", "Cloud deployment models", 5],
  ["I20", "Cloud mechanisms: logical network perimeter, usage monitor, monitoring", 5],
  ["I21", "Cloud applications and open-source cloud tools", 5]
];

const PATTERN = "Part A 20×1 MCQ (OMR); Part B 5×8 either/or, one per unit (Q21–Q25); Part C 1×15 choose one of Q26/Q27; 75 marks, 3 hours";

export const PAPERS = [
  ["PYQ May 2025", [
    ["21a", 8, [1], "Categories of data and information; key requirements of storage systems"],
    ["21b", 8, [3], "Process of sharing files between host and virtual machine"],
    ["22a", 8, [6], "FC connectivity in SAN architecture for a hospital server storage"],
    ["22b", 8, [9], "Object-based storage architecture for college storage management"],
    ["23a", 8, [10], "Architecture of backup and recovery and the backup topologies"],
    ["23b", 8, [11], "Backup granularity and frequency of backup for an e-commerce site"],
    ["24a", 8, [17], "Storage infrastructure management activities for a college office"],
    ["24b", 8, [16], "Storage security domains; their working in a safe-home application"],
    ["25a", 8, [18], "Compare cloud service models; benefits of cloud computing in Google Cloud"],
    ["25b", 8, [20], "Cloud monitoring compared with a physical server of a university data management system"],
    ["26", 15, [5], "Challenges a data centre faces in storage management for hospital data to meet service-level demands"],
    ["27", 15, [14], "Information security framework for monitoring parameters in Google Cloud networks"]
  ]],
  ["PYQ Jul 2025", [
    ["21a", 8, [1], "Data storage mechanism with respect to varieties of data"],
    ["21b", 8, [2], "Evolution of storage architecture; key data center elements"],
    ["22a", 8, [7, 6], "Relate the components of FC in iSCSI working"],
    ["22b", 8, [6], "Overview of Fibre Channel and its working in SAN"],
    ["23a", 8, [13], "Impact of downtime; how information availability is measured"],
    ["23b", 8, [12], "Advantages of business continuity from the view of backup planning"],
    ["24a", 8, [15], "Risk triad and its elements from a storage security view"],
    ["24b", 8, [16], "Data access control and management in a storage security domain"],
    ["25a", 8, [20], "Cloud usage monitor and its characteristics in cloud storage"],
    ["25b", 8, [21, 18], "Compare cloud computing characteristics across open-source cloud tools"],
    ["26", 15, [1, 2], "Information and its evolution in a Google data centre heterogeneous environment"],
    ["27", 15, [10], "Backup processes in AWS for a virtual environment with sensitive information"]
  ]],
  ["PYQ Nov 2025", [
    ["21a", 8, [3], "Physical devices (HDD/SSD) and logical components (volumes, LUNs, file systems); effect of mismatches"],
    ["21b", 8, [4], "Importance of cache in an intelligent storage system; READ and WRITE operations with cache"],
    ["22a", 8, [6], "FC arbitrated loop vs FC switched fabric: pros and cons"],
    ["22b", 8, [8], "General purpose server vs NAS device; benefits of NAS"],
    ["23a", 8, [13], "Calculate information availability of component 1 from the weekly failures; meaning of 'four 9s'"],
    ["23b", 8, [12], "Business impact analysis tasks and why each is needed"],
    ["24a", 8, [15], "What is the risk triad; discuss its three elements"],
    ["24b", 8, [16], "Application access domain and the controls to safeguard it, with illustration"],
    ["25a", 8, [19], "E-commerce migration with sensitive data and peak scaling: which deployment model and why"],
    ["25b", 8, [20], "Logical network perimeter between cloud provider and consumer, with illustration"],
    ["26", 15, [2, 5], "Hospital X-ray application (Oracle, UNIX, CLARiiON): core elements, SLA challenges, changing value of patient data"],
    ["27", 15, [11], "Backup granularity levels; incremental vs cumulative restore (full Monday, changes Tue–Thu, restore Friday)"]
  ]],
  ["PYQ May 2026", [
    ["21a", 8, [1], "Define data; categories of data with examples"],
    ["21b", 8, [1], "Data storage mechanism with respect to varieties of data"],
    ["22a", 8, [7], "Overview of IP in SAN implementation"],
    ["22b", 8, [7, 6], "Components of FC in an iSCSI working environment"],
    ["23a", 8, [10], "Steps in backup and restore operations with diagram"],
    ["23b", 8, [12], "Compare failure analysis and business impact analysis"],
    ["24a", 8, [16, 14], "Monitoring parameters in secured storage environments; access control using an SSH client"],
    ["24b", 8, [14], "Information security framework in Google Cloud networks"],
    ["25a", 8, [20, 21], "Deploy cloud applications for safe-home automation in a logical network perimeter"],
    ["25b", 8, [19], "Cloud deployment models and their remote storage functionality"],
    ["26", 15, [5], "Hospital management system with patient records and imaging: SLA challenges; suggest a storage architecture"],
    ["27", 15, [8], "College office with a USRobotics Mini NAS: storage needs; improvements using unified storage"]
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
        unit: unitOf.get("I" + ids[0]) || 1, topicIds: ids.map((n) => "I" + n), text
      }))
    }))
  };
}

export const SUBJECT = {
  id: "gen-21cse359t",
  key: "21CSE359T",
  subject: { name: "Information Storage and Management", code: "21CSE359T", short: "ISM", credits: 3, source: "" },
  units: ["Introduction to Information Storage", "SAN, IP SAN, NAS and CAS", "Electronic Information, Business Continuity and Backup", "Storage Security and Management", "Cloud Storage"],
  year: 3, sem: 5,
  helper: { sem: 5, name: "Information Storage and Management" }
};
