// Information Storage and Management guide content. topicIds refer to the counted table (T1…T21)
// printed by build-guide.mjs. Answer points follow the course unit notes on THE HELPER
// (Units 1–4) and the usual EMC / Erl textbook wording for Unit 5.
export const raw = {
  summary: "Built from four papers: May 2025, Jul 2025, Nov 2025 and May 2026. Three topics were in all four (Fibre Channel SAN, storage security domains and access control, and cloud mechanisms), and the 15-mark Q26 was a hospital storage scenario in three of them. The unit-wise section gives the points to write for each answer.",
  examPattern: {
    totalMarks: 75,
    parts: [
      { part: "Part A", marks: "20 × 1 = 20", text: "20 MCQs on the OMR sheet in the first 40 minutes. They repeat: 6 of the 20 in May 2026 were word-for-word from May 2025 or Jul 2025 (SAN vs NAS statements, block I/O, LVM, best DR site, SAN as data-center storage, pooled resources shown as virtual). Do the quiz first." },
      { part: "Part B", marks: "5 × 8 = 40", text: "Q21–Q25, each with an either/or choice, one question per unit: Q21 data and storage basics, Q22 FC / iSCSI / NAS, Q23 backup, business continuity and availability, Q24 security, Q25 cloud." },
      { part: "Part C", marks: "1 × 15 = 15", text: "Answer one of Q26 / Q27. Q26 was a hospital storage scenario in May 2025, Nov 2025 and May 2026. Q27 has been a security framework, AWS backup, backup granularity and a NAS / unified storage case." }
    ]
  },
  callouts: [
    { title: "Q26: learn the hospital answer", text: "Core data center elements applied to a hospital, the storage management challenges in meeting the SLA, how the value of patient data changes over time, and a suggested architecture (SAN plus archive tier, backup and a DR site). One prepared answer covers three of the last four Q26s." },
    { title: "Three topics in every paper", text: "Fibre Channel SAN (Q22), storage security domains and access control (Q24) and a cloud mechanism such as logical network perimeter or cloud usage monitor (Q25). Prepare these and you have a safe choice in three Part B questions." }
  ],
  top: [
    { question: "Fibre Channel SAN — components, connectivity (point-to-point, FC-AL, switched fabric), FC layers, working", unit: 2, marks: "8", importance: 5, topicIds: ["T1"] },
    { question: "Storage security domains (application, management, backup/replication/archive) and access controls", unit: 4, marks: "8", importance: 5, topicIds: ["T2"] },
    { question: "Cloud mechanisms — logical network perimeter, cloud usage monitor, cloud monitoring", unit: 5, marks: "8", importance: 5, topicIds: ["T3"] },
    { question: "Hospital storage scenario — challenges in meeting service levels; suggest an architecture", unit: 1, marks: "15", importance: 5, topicIds: ["T5"] },
    { question: "Categories of data and the storage mechanism for each; data vs information", unit: 1, marks: "8", importance: 5, topicIds: ["T4"] },
    { question: "Backup architecture, backup and restore operation steps, backup topologies (incl. virtual and AWS backup)", unit: 3, marks: "8–15", importance: 5, topicIds: ["T6"] },
    { question: "Business continuity — BC planning life cycle, business impact analysis vs failure analysis", unit: 3, marks: "8", importance: 5, topicIds: ["T7"] },
    { question: "Evolution of storage architecture and the five core elements of a data center", unit: 1, marks: "8–15", importance: 4, topicIds: ["T8"] },
    { question: "IP SAN — iSCSI components and connectivity, FCIP, FCoE; FC components in iSCSI", unit: 2, marks: "8", importance: 4, topicIds: ["T9"] },
    { question: "Backup granularity — full, incremental, cumulative; restore example and e-commerce frequency", unit: 3, marks: "8–15", importance: 4, topicIds: ["T13"] },
    { question: "Information availability — downtime impact, MTBF, MTTR, availability calculation and the nines", unit: 3, marks: "8", importance: 4, topicIds: ["T14"] },
    { question: "Risk triad — assets, threats, vulnerabilities and the controls", unit: 4, marks: "8", importance: 4, topicIds: ["T15"] },
    { question: "Information security framework (CIA + accountability) and monitoring parameters in cloud / storage", unit: 4, marks: "8–15", importance: 4, topicIds: ["T10"] },
    { question: "NAS vs general purpose server, NAS benefits, I/O operation and unified storage", unit: 2, marks: "8–15", importance: 4, topicIds: ["T12"] },
    { question: "Cloud deployment models — public, private, hybrid, community; choose one for a scenario", unit: 5, marks: "8", importance: 4, topicIds: ["T17"] },
    { question: "Cloud service models (IaaS, PaaS, SaaS), characteristics and benefits", unit: 5, marks: "8", importance: 3, topicIds: ["T16"] },
    { question: "Physical and logical storage — HDD/SSD, volumes, LUNs, file systems; host–VM file sharing", unit: 1, marks: "8", importance: 3, topicIds: ["T11"] },
    { question: "Cloud applications and open-source tools (OpenStack, Eucalyptus, OpenNebula)", unit: 5, marks: "8", importance: 3, topicIds: ["T18"] },
    { question: "Intelligent storage system — cache, read hit / miss, write-back and write-through", unit: 1, marks: "8", importance: 3, topicIds: ["T19"] },
    { question: "Object-based storage and content addressed storage (CAS)", unit: 2, marks: "8", importance: 3, topicIds: ["T20"] }
  ],
  units: [
    { n: 1, title: "Introduction to Information Storage", weight: "Very High", topics: [
      { topic: "Data types (your notes give two): STRUCTURED (rows and columns in a rigid format, stored in a DBMS: bank records) and UNSTRUCTURED (cannot be stored in rows and columns, hard to query: e-mail, images, video, documents; most enterprise data). You may add semi-structured (XML, JSON, logs) as an extra. Storage: databases on block storage (SAN/DAS); files on NAS; large unstructured and fixed content on object storage / CAS. Information = knowledge derived by processing data", tag: "3/4" },
      { topic: "Evolution: DAS (server-centric) → RAID → NAS → SAN (FC) → IP SAN → object and cloud storage; the shift is from storage tied to one server to shared, networked, information-centric storage", tag: "2/4" },
      { topic: "Five core elements of a data center: APPLICATION (logic for computing), DBMS, SERVER and OS, NETWORK, STORAGE ARRAY. Key requirements: availability, security, scalability, performance, data integrity, capacity, manageability", tag: "2/4" },
      { topic: "Storage management challenges: exploding data, 24×7 availability, performance within the SLA, security and compliance (HIPAA for health), backup window, cost, complexity. Information value changes over time → information lifecycle management (move old data to cheaper tiers or archive)", tag: "3/4" },
      { topic: "Physical vs logical: HDD/SSD → RAID set → LUN → volume group → logical volume → file system. LVM virtualizes disks (physical volumes, volume group, logical volume). Poor alignment or wrong RAID level for the workload wastes capacity and slows I/O", tag: "2/4" },
      { topic: "Host–VM file sharing: shared folders through VM tools / guest additions, network shares (SMB/CIFS, NFS), drag-and-drop or clipboard, attaching a virtual disk, USB pass-through; VM disks live as files on a datastore", tag: "May 2025" },
      { topic: "Intelligent storage system: front end, CACHE, back end, physical disks. Read hit (served from cache) / read miss (from disk), prefetch. Write-back (acknowledge once in cache: fast, needs mirroring or vaulting) vs write-through (written to disk first: safe, slower). Flushing: idle, high-watermark, forced; LRU replacement", tag: "1/4" }
    ]},
    { n: 2, title: "SAN, IP SAN, NAS and CAS", weight: "Very High", topics: [
      { topic: "FC SAN components: host bus adapters, node ports, cables and connectors (multimode: short distance, modal dispersion; single-mode: long), interconnects (hubs, switches, directors), storage arrays, management software", tag: "4/4" },
      { topic: "FC connectivity: point-to-point; arbitrated loop FC-AL (hubs, shared bandwidth, up to 126 ports, cheap, one failure or new node disturbs the loop); switched fabric (dedicated bandwidth, scalable to millions of addresses, higher cost). Ports: N, F, E, G, NL, FL. WWN is 64-bit; FC address is 24-bit", tag: "4/4" },
      { topic: "FC layers: FC-4 upper-layer mapping (SCSI → FC frames), FC-3 not implemented, FC-2 framing, sequences, exchanges and flow control, FC-1 encoding, FC-0 physical. Zoning and LUN masking control who sees what", tag: "4/4" },
      { topic: "IP SAN — iSCSI: SCSI over TCP/IP; initiator (NIC, TOE card or iSCSI HBA), target (array or gateway), IP network. Native (all IP) vs bridged (gateway: iSCSI target to the host, FC initiator to the array). Naming IQN / EUI, discovery by SendTargets or iSNS. FCIP tunnels FC frames over IP to join distant SANs", tag: "2/4" },
      { topic: "FCoE: FC frames directly over lossless Ethernet; converged network adapter (CNA) and FCoE switch; fewer cables and adapters", tag: "MCQ" },
      { topic: "NAS: dedicated file server (NAS head + storage) with an optimised OS, NFS (UNIX) and CIFS/SMB (Windows). I/O: client file request → NAS head turns it into block I/O → storage → file response. Benefits: cross-platform sharing, centralised storage, easy management, scalability, high availability, lower cost. A general purpose server runs many applications on a general OS", tag: "2/4" },
      { topic: "Unified storage: one array serving block (FC, iSCSI), file (NFS, CIFS) and object access. Object storage: data + metadata + object ID in a flat address space (node, internal network, disks). CAS: fixed content addressed by a hash; authenticity, integrity, single-instance storage, retention enforcement", tag: "May 2025, May 2026" }
    ]},
    { n: 3, title: "Electronic Information, Business Continuity and Backup", weight: "Very High", topics: [
      { topic: "Backup architecture: backup server (with catalog), backup clients, storage node, backup device. Backup: server starts the job → reads catalog → tells storage node to load media → clients send data to storage node and metadata to server → node writes to device → catalog updated. Restore: server looks up catalog → loads media → storage node reads and sends data to the client → catalog updated", tag: "3/4" },
      { topic: "Topologies: direct-attached, LAN-based, SAN-based (LAN-free), mixed; NDMP for NAS. Virtual machines: agent inside the guest, or image-level backup of VM snapshots through a proxy. Sensitive data: encrypt in flight and at rest, access control, off-site copy", tag: "3/4" },
      { topic: "Granularity: FULL (everything); INCREMENTAL (changes since the last backup of any type: fast backup, slow restore); CUMULATIVE / differential (changes since the last full: slower backup, restore needs only 2 sets). E-commerce: weekly full, daily cumulative, frequent log backups, driven by RPO and RTO", tag: "2/4" },
      { topic: "BC terms: disaster recovery, RPO (how much data can be lost), RTO (how fast to recover), hot / warm / cold site, single point of failure. BC planning life cycle: establish objectives → analyse (BIA, risk) → design and develop → implement → train, test, assess, maintain", tag: "3/4" },
      { topic: "BIA tasks (all 9, from your notes): (1) determine the business areas; (2) for each, identify the key processes critical to operation; (3) determine their applications, databases, hardware and software needs; (4) estimate the cost of failure for each; (5) calculate maximum tolerable outage and define RTO and RPO; (6) establish minimum resources required; (7) determine recovery strategies and their cost; (8) optimise backup and recovery strategy by business priority; (9) analyse current BC readiness and optimise future planning. FAILURE ANALYSIS: analyse physical and virtual components to find single points of failure and add fault tolerance (redundancy, multipathing, RAID, clustering)", tag: "3/4" },
      { topic: "Availability: downtime costs productivity, revenue, financial performance and reputation. IA = MTBF / (MTBF + MTTR) = uptime / (uptime + downtime). Four nines = 99.99% = about 52.6 minutes of downtime a year", tag: "2/4" },
      { topic: "Electronically stored information: any digital data (e-mail, documents, databases, metadata) discoverable under the Federal Rules of Civil Procedure; Federal Rules of Evidence; data ownership and control; spoliation = destroying or altering evidence", tag: "MCQ" }
    ]},
    { n: 4, title: "Storage Security and Management", weight: "High", topics: [
      { topic: "Information security framework — four goals: CONFIDENTIALITY, INTEGRITY, AVAILABILITY, ACCOUNTABILITY. In cloud networks add identity and access management, encryption, network security, logging and monitoring, compliance", tag: "2/4" },
      { topic: "Risk triad: ASSETS (information, hardware, software), THREATS (passive: unauthorised access; active: modification, denial of service, repudiation), VULNERABILITIES (attack surface, attack vector, work factor). Controls: technical or non-technical; preventive, detective, corrective", tag: "2/4" },
      { topic: "Security domains: APPLICATION ACCESS, MANAGEMENT ACCESS, BACKUP / REPLICATION / ARCHIVE. Application access controls: authentication (CHAP, Kerberos), authorisation (ACLs), zoning, LUN masking, port binding, port lockdown / lockout, persistent port disable, iSNS discovery domains, IPSec and encryption at rest", tag: "4/4" },
      { topic: "Management access: strong / multi-factor authentication, role-based access control (RBAC), separation of duties, SSH and SSL instead of Telnet, private management network, audit logs. SSH access: generate a key pair, put the public key on the server, connect with the private key", tag: "4/4" },
      { topic: "Monitoring parameters: ACCESSIBILITY, CAPACITY, PERFORMANCE, SECURITY, for hosts, network and arrays; alerts are information, warning or fatal", tag: "2/4" },
      { topic: "Management activities: availability, capacity, performance and security management, reporting, and storage provisioning (assigning storage to servers)", tag: "May 2025" },
      { topic: "Access data and acquisition: privileged, sensitive and inaccessible data; proving ownership and integrity with hashes; legally and forensically sound acquisition keeps a chain of custody", tag: "MCQ" }
    ]},
    { n: 5, title: "Cloud Storage", weight: "High", topics: [
      { topic: "Characteristics (NIST): on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service. Benefits: less capital cost, scalability, availability, access from anywhere, managed backups", tag: "2/4" },
      { topic: "Service models: IaaS (virtual machines, storage, network: Compute Engine, EC2), PaaS (runtime to build apps: App Engine), SaaS (ready application: Gmail, Docs). Control by the consumer falls from IaaS to SaaS", tag: "2/4" },
      { topic: "Deployment models: PUBLIC (shared, cheap, elastic; small businesses), PRIVATE (one organisation, most control), COMMUNITY (shared concern), HYBRID (private for sensitive data + public for peaks and non-sensitive work: the answer for an e-commerce with payment data)", tag: "2/4" },
      { topic: "LOGICAL NETWORK PERIMETER: isolates a network environment from the rest of the network, drawn as a dashed boundary around related cloud resources. Purposes: keep out non-authorised users, non-users and other consumers; control bandwidth. Built with a VIRTUAL FIREWALL (filters traffic to and from the isolated network) and a VIRTUAL NETWORK (usually VLANs). Provider and consumer figure: TWO perimeters, one around the consumer's on-premise environment and one around the provider's cloud environment, connected by a VPN that encrypts the traffic", tag: "2/4" },
      { topic: "CLOUD USAGE MONITOR: lightweight, autonomous program that collects and processes IT resource usage data and sends it to a log database. MONITORING AGENT: event-driven intermediary on the communication path (network traffic, message metrics). RESOURCE AGENT: event-driven, gets events from resource software (start, suspend, resume, vertical scaling). POLLING AGENT: polls resources at intervals (uptime and downtime). Compared with a physical server: elastic, metered, agent-based", tag: "2/4" },
      { topic: "Other mechanisms: virtual server, cloud storage device, resource replication, ready-made environment. Cloud storage levels: files, blocks, datasets, objects; interfaces: network storage (SCSI, SMB/CIFS, NFS), object (REST over HTTP), database (SQL or NoSQL). Cloud storage gateway turns cloud APIs into iSCSI / NFS / CIFS. Adoption: suitability, cost, provider trust, SLA, security, vendor lock-in", tag: "MCQ" },
      { topic: "Open-source cloud tools: OpenStack (modular: Nova compute, Swift object, Cinder block), Eucalyptus (AWS-compatible private/hybrid), OpenNebula (simple data-center virtualization). Compare on architecture, APIs, storage support, ease of setup", tag: "2/4" }
    ]}
  ],
  shortAnswer: {
    title: "Most Repeated 8-Mark Questions (Part B)",
    strategy: "Part B is Q21–Q25, one question per unit with an either/or choice. Draw the diagram first, then 6–8 points. Two questions came back almost word for word: 'data storage mechanism for varieties of data' and 'components of FC in iSCSI'.",
    groups: [
      { label: "Q21", unit: 1, items: [
        "Categories of data with examples; data vs information (May 2025, May 2026)",
        "Data storage mechanism with respect to varieties of data (Jul 2025, May 2026)",
        "Evolution of storage architecture and key data center elements (Jul 2025)",
        "Physical devices vs volumes, LUNs and file systems; host–VM file sharing (May 2025, Nov 2025)",
        "Cache in an intelligent storage system: read and write operations (Nov 2025)"
      ]},
      { label: "Q22", unit: 2, items: [
        "Components of FC in iSCSI working (Jul 2025, May 2026)",
        "FC connectivity in SAN; overview of Fibre Channel (May 2025, Jul 2025)",
        "FC arbitrated loop vs switched fabric, pros and cons (Nov 2025)",
        "Overview of IP in SAN implementation (May 2026)",
        "General purpose server vs NAS, benefits of NAS (Nov 2025); object-based storage architecture (May 2025)"
      ]},
      { label: "Q23", unit: 3, items: [
        "Business continuity and backup planning; BIA tasks; failure analysis vs BIA (Jul 2025, Nov 2025, May 2026)",
        "Backup architecture, topologies, backup and restore steps with diagram (May 2025, May 2026)",
        "Impact of downtime and measuring availability; calculate availability and explain four 9s (Jul 2025, Nov 2025)",
        "Backup granularity and backup frequency for an e-commerce site (May 2025)"
      ]},
      { label: "Q24", unit: 4, items: [
        "Storage security domains; application access domain and its controls (May 2025, Nov 2025)",
        "Data access control and management; SSH access and monitoring parameters (Jul 2025, May 2026)",
        "Risk triad and its three elements (Jul 2025, Nov 2025)",
        "Information security framework in Google Cloud networks (May 2026; Part C in May 2025)",
        "Storage infrastructure management activities for a college office (May 2025)"
      ]},
      { label: "Q25", unit: 5, items: [
        "Logical network perimeter with illustration; deploy a safe-home application inside it (Nov 2025, May 2026)",
        "Cloud usage monitor; cloud monitoring vs a physical server (May 2025, Jul 2025)",
        "Deployment models; choose one for an e-commerce migration; remote storage (Nov 2025, May 2026)",
        "Service models and benefits; characteristics across open-source tools (May 2025, Jul 2025)"
      ]}
    ],
    tip: "For scenario wording (hospital, college, e-commerce, safe home), answer the concept first and then add two or three lines applying it to that scenario. The same concept keeps coming back with a new story."
  },
  longAnswer: {
    title: "Most Repeated 15-Mark Questions (Part C)",
    note: "Answer one of Q26 / Q27. Prepare the hospital answer: it was Q26 in May 2025, Nov 2025 and May 2026.",
    items: [
      { question: "Hospital storage scenario: (i) data center core elements for the application, (ii) challenges meeting the service levels, (iii) how patient data value changes over time, (iv) suggested architecture with reasons", level: "Hot", note: "May 2025, Nov 2025, May 2026 Q26" },
      { question: "Backup granularity: three levels; restore Friday data with incremental (Mon full + Tue, Wed, Thu = 4 sets) vs cumulative (Mon full + Thu = 2 sets)", level: "High", note: "Nov 2025 Q27" },
      { question: "Backup processes in AWS / virtual environments for sensitive information", level: "Likely", note: "Jul 2025 Q27" },
      { question: "College office NAS: storage needs and improvements using unified storage", level: "Likely", note: "May 2026 Q27" },
      { question: "Information security framework and monitoring parameters in Google Cloud networks", level: "Watch", note: "May 2025 Q27" },
      { question: "Information and its evolution in a heterogeneous data centre", level: "Watch", note: "Jul 2025 Q26" }
    ]
  },
  predictions: [
    { topic: "Fibre Channel SAN and topologies", unit: 2, type: "8", probability: 95, reason: "In all 4 papers" },
    { topic: "Security domains and access control", unit: 4, type: "8", probability: 95, reason: "In all 4 papers" },
    { topic: "Logical network perimeter / usage monitor", unit: 5, type: "8", probability: 90, reason: "A cloud mechanism in all 4 papers (perimeter twice, usage monitoring twice)" },
    { topic: "Hospital / SLA storage scenario", unit: 1, type: "15", probability: 85, reason: "Q26 in 3 of 4 papers, including the last two" },
    { topic: "BC planning, BIA and failure analysis", unit: 3, type: "8", probability: 85, reason: "Q23 option in the last three papers" },
    { topic: "Data categories and storage mechanisms", unit: 1, type: "8", probability: 80, reason: "3 of 4 papers" },
    { topic: "Backup operations, topologies, virtual / cloud backup", unit: 3, type: "8–15", probability: 80, reason: "3 of 4 papers" },
    { topic: "iSCSI / IP SAN / FCoE", unit: 2, type: "8", probability: 65, reason: "Jul 2025 and May 2026" },
    { topic: "Backup granularity and restore example", unit: 3, type: "8–15", probability: 60, reason: "May 2025 and Nov 2025" },
    { topic: "NAS and unified storage", unit: 2, type: "8–15", probability: 60, reason: "Nov 2025 and May 2026" },
    { topic: "Cloud deployment models", unit: 5, type: "8", probability: 60, reason: "The last two papers" },
    { topic: "Risk triad", unit: 4, type: "8", probability: 55, reason: "Jul 2025 and Nov 2025; not in May 2026" },
    { topic: "Availability calculation", unit: 3, type: "8", probability: 55, reason: "Jul 2025 and Nov 2025" },
    { topic: "Intelligent storage system cache", unit: 1, type: "8", probability: 40, reason: "Only Nov 2025" },
    { topic: "Object storage and CAS", unit: 2, type: "8", probability: 40, reason: "Only May 2025, but a syllabus topic" }
  ],
  formulas: [
    { title: "Availability", lines: [
      "MTBF = total uptime ÷ number of failures;   MTTR = total downtime ÷ number of failures",
      "IA = MTBF ÷ (MTBF + MTTR) = uptime ÷ (uptime + downtime)",
      "Nov 2025: 24 h × 5 days = 120 h, down 3 + 2 + 4 + 3 = 12 h → IA = 108 / 120 = 90%",
      "MTBF 100,000 h, MTTR 30 min → about 2.6 minutes of downtime a year",
      "Per year: 99% = 3.65 days · 99.9% = 8.76 h · 99.99% = 52.6 min · 99.999% = 5.26 min"
    ]},
    { title: "RAID", lines: [
      "RAID 0 striping, no protection;  RAID 1 mirroring",
      "RAID 3 / 4 dedicated parity;  RAID 5 distributed parity (write penalty 4)",
      "RAID 6 double parity, survives two disk failures (write penalty 6)",
      "RAID 1+0 mirror then stripe (write penalty 2)"
    ]},
    { title: "SAN, IP SAN and NAS", lines: [
      "SAN = block I/O over Fibre Channel;  NAS = file I/O over TCP/IP;  DAS = directly attached",
      "FC-0 physical · FC-1 8b/10b encoding · FC-2 framing and flow control · FC-3 not implemented · FC-4 SCSI mapping",
      "WWN 64-bit;  FC address 24-bit;  FC-AL up to 126 ports",
      "iSCSI = SCSI over TCP/IP (port 3260);  FCIP = FC over IP tunnel;  FCoE = FC over Ethernet"
    ]},
    { title: "Backup and recovery", lines: [
      "RPO = acceptable data loss (point in time);  RTO = acceptable downtime",
      "Incremental restore = last full + every incremental after it",
      "Cumulative restore = last full + the last cumulative",
      "BMR = bare metal recovery;  best DR site = far away (another country / region)"
    ]},
    { title: "Security and cloud", lines: [
      "Goals: confidentiality, integrity, availability, accountability",
      "Risk = threat + vulnerability acting on an asset",
      "Domains: application access, management access, backup/replication/archive",
      "Cloud: 5 characteristics, 3 service models (IaaS, PaaS, SaaS), 4 deployment models",
      "Usage monitor types: monitoring agent, resource agent, polling agent"
    ]}
  ],
  revision: {
    must: [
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
    ifTime: [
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
    quickFacts: [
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
  tips: [
    { title: "Start with the MCQ quiz", text: "May 2026 reused 6 MCQs from May 2025 and Jul 2025. Run the quiz on all 80 questions once; it takes about 20 minutes and is worth 20 marks." },
    { title: "Draw in every answer", text: "FC topologies, iSCSI bridged setup, backup architecture, three security domains and the logical network perimeter all have standard figures that earn marks on their own." },
    { title: "Write the concept, then the scenario", text: "Questions are wrapped in hospital, college, e-commerce or Google Cloud stories. Answer the concept fully and add a few lines that apply it to the story." },
    { title: "Pick Part C by the story", text: "If Q26 is the hospital or any SLA scenario, take it: it is the most repeated. Otherwise take the backup or NAS question you can draw." },
    { title: "Show the working for availability", text: "Write total time, downtime, MTBF, MTTR and the formula before the percentage. For the nines, give the downtime per year." },
    { title: "Budget your time", text: "Part A ends at 40 minutes. Then about 18 minutes per Part B question and 35 minutes for Part C." }
  ]
};
