const caseData = {
  "metadata": {
    "id": "cs2",
    "title": "CS2 — Ransomware intrusion with rich evidence",
    "shortTitle": "Ransomware intrusion with rich evidence",
    "description": "Inspired by MITRE ATT&CK Campaign C0015, this case study models an organization with a workstation (N1), used by an untrained user (U1), and a database server (N2) hosting client and employee data whose confidentiality and integrity are required (BR1, ASR1, and ASR2). A weaponized document delivers BazarLoader (TS1 and TS2). The attacker then discovers N2 (TS3), moves laterally through the SMB administrative shares exposed by a configuration vulnerability of N2 (TS4), and encrypts the data with Conti (TS5). The case study exercises human and configuration weaknesses, internal reachability, and the linkage between indicators and tool instances.",
    "references": [
      "https://attack.mitre.org/campaigns/C0015/"
    ],
    "subtitle": "Instance of the metamodel (Supplementary Material, Section S4). Click a threat step to inspect its precondition and feasibility outcome.",
    "source": "Supplementary Material, Section S4 (Figure and Table for CS2)",
    "determinants": [
      "D2",
      "D3",
      "D5",
      "D6",
      "D7"
    ],
    "patterns": [
      "P2",
      "P4",
      "P5"
    ],
    "variant": {
      "description": "SMB administrative shares are disabled on N2; the configuration inventory is declared complete",
      "affectedStep": "TS4 (T1021.002)",
      "outcome": "Not feasible",
      "explanation": "The configuration vulnerability is missing within a complete part of the instance"
    },
    "steps": [
      {
        "step": "TS1",
        "technique": "T1566.001",
        "precondition": "A user with an email account is affected by a phishing-related human vulnerability and uses a node; no control countering the technique protects the account",
        "satisfyingEntities": "U1, U1's email account, human vulnerability, N1",
        "original": "feasible",
        "variant": "feasible"
      },
      {
        "step": "TS2",
        "technique": "T1105",
        "precondition": "Foothold on a node with an outbound connection to the Internet",
        "satisfyingEntities": "N1, outbound connection",
        "original": "feasible",
        "variant": "feasible"
      },
      {
        "step": "TS3",
        "technique": "T1018",
        "precondition": "Foothold on a node",
        "satisfyingEntities": "N1",
        "original": "feasible",
        "variant": "feasible"
      },
      {
        "step": "TS4",
        "technique": "T1021.002",
        "precondition": "An internal connection from the foothold to the target node on port 445; a configuration vulnerability exposing the administrative shares affects the target node",
        "satisfyingEntities": "Connection N1→N2 on 445/TCP, configuration vulnerability, N2",
        "original": "feasible",
        "variant": "not-feasible"
      },
      {
        "step": "TS5",
        "technique": "T1486",
        "precondition": "Foothold on a node hosting the targeted information; no control countering the technique protects the node",
        "satisfyingEntities": "N2, client data, employee data",
        "original": "feasible",
        "variant": "not-feasible"
      }
    ]
  },
  "nodes": [
    {
      "data": {
        "id": "cs2-org",
        "name": "CS2Org",
        "label": "CS2Org",
        "metamodelEntity": "Organization",
        "description": "CS2Org is an instance of the Organization entity. The administrative domain under analysis. It manages one or more infrastructures, defines the business requirements that must be guaranteed, operates in one or more economic sectors, and is based in at least one country.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "possibleSourcesOfInformation": [
          "Organization registry",
          "Internal governance documents",
          "Organizational charts",
          "Asset ownership records",
          "Interviews with business and IT owners"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-org-hasBusinessRequirement-br",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "cs2-org",
            "target": "cs2-br",
            "sourceLabel": "CS2Org",
            "targetLabel": "BR1: Organization data must be protected",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "CS2Org hasBusinessRequirement BR1: Organization data must be protected.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* BusinessRequirement",
            "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-org-manages-infra",
            "label": "manages",
            "name": "manages",
            "kind": "relationship",
            "source": "cs2-org",
            "target": "cs2-infra",
            "sourceLabel": "CS2Org",
            "targetLabel": "Main-Infra",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Infrastructure",
            "description": "CS2Org manages Main-Infra.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* Infrastructure",
            "metamodelRelationship": "Organization manages Infrastructure",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": []
      },
      "position": {
        "x": 1506.0,
        "y": -972.2
      }
    },
    {
      "data": {
        "id": "cs2-br",
        "name": "BR1: Organization data must be protected",
        "label": "BR1: Organization data must be protected",
        "metamodelEntity": "BusinessRequirement",
        "description": "BR1: Organization data must be protected is an instance of the BusinessRequirement entity. Mission-critical requirement that the organization must guarantee (e.g., the confidentiality of the attachments and emails stored in users' inboxes). It drives one or more asset security requirements.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "possibleSourcesOfInformation": [
          "Business requirement catalogues",
          "Governance documents",
          "Risk registers",
          "Compliance obligations",
          "Interviews with business stakeholders"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-br-drivesSecurityRequirement-asr1",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs2-br",
            "target": "cs2-asr1",
            "sourceLabel": "BR1: Organization data must be protected",
            "targetLabel": "ASR1: Confidentiality of data",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR1: Organization data must be protected drivesSecurityRequirement ASR1: Confidentiality of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-br-drivesSecurityRequirement-asr2",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs2-br",
            "target": "cs2-asr2",
            "sourceLabel": "BR1: Organization data must be protected",
            "targetLabel": "ASR2: Integrity of data",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR1: Organization data must be protected drivesSecurityRequirement ASR2: Integrity of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-org-hasBusinessRequirement-br",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "cs2-org",
            "target": "cs2-br",
            "sourceLabel": "CS2Org",
            "targetLabel": "BR1: Organization data must be protected",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "CS2Org hasBusinessRequirement BR1: Organization data must be protected.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* BusinessRequirement",
            "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1553.7,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs2-asr1",
        "name": "ASR1: Confidentiality of data",
        "label": "ASR1: Confidentiality of data",
        "metamodelEntity": "AssetSecurityRequirement",
        "description": "ASR1: Confidentiality of data is an instance of the AssetSecurityRequirement entity. Application of a security requirement (confidentiality, integrity, or availability) to a mission-critical resource, i.e., an asset. Threat steps may compromise it, which links feasible steps to the business requirements they threaten (determinant D7, pattern P4).",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "possibleSourcesOfInformation": [
          "Risk assessment reports",
          "Security requirement catalogue",
          "Data classification policy",
          "Compliance control mapping",
          "Asset criticality analysis"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-asr1-implementationOf-conf",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs2-asr1",
            "target": "cs2-conf",
            "sourceLabel": "ASR1: Confidentiality of data",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR1: Confidentiality of data implementationOf Confidentiality.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-br-drivesSecurityRequirement-asr1",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs2-br",
            "target": "cs2-asr1",
            "sourceLabel": "BR1: Organization data must be protected",
            "targetLabel": "ASR1: Confidentiality of data",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR1: Organization data must be protected drivesSecurityRequirement ASR1: Confidentiality of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-cdata-hasSecurityRequirement-asr1",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs2-cdata",
            "target": "cs2-asr1",
            "sourceLabel": "Client Data",
            "targetLabel": "ASR1: Confidentiality of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Client Data hasSecurityRequirement ASR1: Confidentiality of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-edata-hasSecurityRequirement-asr1",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs2-edata",
            "target": "cs2-asr1",
            "sourceLabel": "Employees Data",
            "targetLabel": "ASR1: Confidentiality of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Employees Data hasSecurityRequirement ASR1: Confidentiality of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1462.0,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs2-asr2",
        "name": "ASR2: Integrity of data",
        "label": "ASR2: Integrity of data",
        "metamodelEntity": "AssetSecurityRequirement",
        "description": "ASR2: Integrity of data is an instance of the AssetSecurityRequirement entity. Application of a security requirement (confidentiality, integrity, or availability) to a mission-critical resource, i.e., an asset. Threat steps may compromise it, which links feasible steps to the business requirements they threaten (determinant D7, pattern P4).",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "possibleSourcesOfInformation": [
          "Risk assessment reports",
          "Security requirement catalogue",
          "Data classification policy",
          "Compliance control mapping",
          "Asset criticality analysis"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-asr2-implementationOf-integ",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs2-asr2",
            "target": "cs2-integ",
            "sourceLabel": "ASR2: Integrity of data",
            "targetLabel": "Integrity",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR2: Integrity of data implementationOf Integrity.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-br-drivesSecurityRequirement-asr2",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs2-br",
            "target": "cs2-asr2",
            "sourceLabel": "BR1: Organization data must be protected",
            "targetLabel": "ASR2: Integrity of data",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR1: Organization data must be protected drivesSecurityRequirement ASR2: Integrity of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-cdata-hasSecurityRequirement-asr2",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs2-cdata",
            "target": "cs2-asr2",
            "sourceLabel": "Client Data",
            "targetLabel": "ASR2: Integrity of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Client Data hasSecurityRequirement ASR2: Integrity of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-edata-hasSecurityRequirement-asr2",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs2-edata",
            "target": "cs2-asr2",
            "sourceLabel": "Employees Data",
            "targetLabel": "ASR2: Integrity of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Employees Data hasSecurityRequirement ASR2: Integrity of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts5-compromises-asr2",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs2-ts5",
            "target": "cs2-asr2",
            "sourceLabel": "TS5: Ransomware Execution",
            "targetLabel": "ASR2: Integrity of data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS5: Ransomware Execution compromises ASR2: Integrity of data.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
            "metamodelRelationship": "ThreatStep compromises AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2183.6,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs2-conf",
        "name": "Confidentiality",
        "label": "Confidentiality",
        "metamodelEntity": "SecurityRequirement",
        "description": "Confidentiality is an instance of the SecurityRequirement entity. Generic security property: confidentiality, integrity, or availability. Asset security requirements are implementations of it, and TTPs violate it.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "possibleSourcesOfInformation": [
          "ISO/IEC 27001",
          "NIST CSF or SP 800-53",
          "CIS Controls",
          "Internal security policies",
          "Regulatory or compliance frameworks"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-asr1-implementationOf-conf",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs2-asr1",
            "target": "cs2-conf",
            "sourceLabel": "ASR1: Confidentiality of data",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR1: Confidentiality of data implementationOf Confidentiality.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1462.0,
        "y": -31.6
      }
    },
    {
      "data": {
        "id": "cs2-integ",
        "name": "Integrity",
        "label": "Integrity",
        "metamodelEntity": "SecurityRequirement",
        "description": "Integrity is an instance of the SecurityRequirement entity. Generic security property: confidentiality, integrity, or availability. Asset security requirements are implementations of it, and TTPs violate it.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "possibleSourcesOfInformation": [
          "ISO/IEC 27001",
          "NIST CSF or SP 800-53",
          "CIS Controls",
          "Internal security policies",
          "Regulatory or compliance frameworks"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-asr2-implementationOf-integ",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs2-asr2",
            "target": "cs2-integ",
            "sourceLabel": "ASR2: Integrity of data",
            "targetLabel": "Integrity",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR2: Integrity of data implementationOf Integrity.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-t5-violates-integ",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs2-t5",
            "target": "cs2-integ",
            "sourceLabel": "T1486",
            "targetLabel": "Integrity",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1486 violates Integrity.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "TTP 1..* — 1 SecurityRequirement",
            "metamodelRelationship": "TTP violates SecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2286.6,
        "y": -31.6
      }
    },
    {
      "data": {
        "id": "cs2-infra",
        "name": "Main-Infra",
        "label": "Main-Infra",
        "metamodelEntity": "Infrastructure",
        "description": "Main-Infra is an instance of the Infrastructure entity. A technical environment managed by the organization (e.g., production or development). It aggregates the nodes it is made of and the users who use it.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Enterprise architecture diagrams",
          "CMDB",
          "Asset inventory",
          "Network topology",
          "Cloud inventory",
          "Infrastructure-as-code repositories"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-infra-usedBy-u1",
            "label": "usedBy",
            "name": "usedBy",
            "kind": "relationship",
            "source": "cs2-infra",
            "target": "cs2-u1",
            "sourceLabel": "Main-Infra",
            "targetLabel": "U1: Employee 1",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "User",
            "description": "Main-Infra usedBy U1: Employee 1.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* User",
            "metamodelRelationship": "Infrastructure usedBy User",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-infra-madeBy-n1",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs2-infra",
            "target": "cs2-n1",
            "sourceLabel": "Main-Infra",
            "targetLabel": "N1: Workstation",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Main-Infra madeBy N1: Workstation.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-infra-madeBy-n2",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs2-infra",
            "target": "cs2-n2",
            "sourceLabel": "Main-Infra",
            "targetLabel": "N2: Database Server",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Main-Infra madeBy N2: Database Server.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-org-manages-infra",
            "label": "manages",
            "name": "manages",
            "kind": "relationship",
            "source": "cs2-org",
            "target": "cs2-infra",
            "sourceLabel": "CS2Org",
            "targetLabel": "Main-Infra",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Infrastructure",
            "description": "CS2Org manages Main-Infra.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* Infrastructure",
            "metamodelRelationship": "Organization manages Infrastructure",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1121.0,
        "y": -821.5
      }
    },
    {
      "data": {
        "id": "cs2-u1",
        "name": "U1: Employee 1",
        "label": "U1: Employee 1",
        "metamodelEntity": "User",
        "description": "U1: Employee 1 is an instance of the User entity. Human actor with access to information and nodes, such as an employee. A user may have several accounts.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "IAM directory",
          "Active Directory or Entra ID",
          "HR records",
          "Privileged access management systems",
          "Application access-control lists",
          "Role assignment matrices"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-u1-hasAccount-acc",
            "label": "hasAccount",
            "name": "hasAccount",
            "kind": "relationship",
            "source": "cs2-u1",
            "target": "cs2-acc",
            "sourceLabel": "U1: Employee 1",
            "targetLabel": "U1 email account",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Account",
            "description": "U1: Employee 1 hasAccount U1 email account.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "User 1 — 0..* Account",
            "metamodelRelationship": "User hasAccount Account",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-u1-hasAccessTo-n1",
            "label": "hasAccessTo",
            "name": "hasAccessTo",
            "kind": "relationship",
            "source": "cs2-u1",
            "target": "cs2-n1",
            "sourceLabel": "U1: Employee 1",
            "targetLabel": "N1: Workstation",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Node",
            "description": "U1: Employee 1 hasAccessTo N1: Workstation.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "User 1..* — 1..* Node",
            "metamodelRelationship": "User hasAccessTo Node",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-infra-usedBy-u1",
            "label": "usedBy",
            "name": "usedBy",
            "kind": "relationship",
            "source": "cs2-infra",
            "target": "cs2-u1",
            "sourceLabel": "Main-Infra",
            "targetLabel": "U1: Employee 1",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "User",
            "description": "Main-Infra usedBy U1: Employee 1.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* User",
            "metamodelRelationship": "Infrastructure usedBy User",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-hv-affects-u1",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs2-hv",
            "target": "cs2-u1",
            "sourceLabel": "Prone to Phishing",
            "targetLabel": "U1: Employee 1",
            "sourceMetamodelEntity": "HumanVulnerability",
            "targetMetamodelEntity": "User",
            "description": "Prone to Phishing affects U1: Employee 1.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "HumanVulnerability 0..* — 1..* User",
            "metamodelRelationship": "HumanVulnerability affects User",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 771.3,
        "y": -670.2
      }
    },
    {
      "data": {
        "id": "cs2-acc",
        "name": "U1 email account",
        "label": "U1 email account",
        "metamodelEntity": "Account",
        "description": "U1 email account is an instance of the Account entity. Identity through which a user authenticates. Each account has an account type and grants access to specific nodes and resources. Many attack steps target identities rather than nodes (credential phishing, reuse of valid accounts, theft of session cookies); credentials and sessions obtained by an attacker are represented as derived facts on the account.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "IAM directory",
          "Active Directory or Entra ID",
          "SaaS and cloud administration consoles",
          "Privileged access management systems",
          "Local account inventories"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-u1-hasAccount-acc",
            "label": "hasAccount",
            "name": "hasAccount",
            "kind": "relationship",
            "source": "cs2-u1",
            "target": "cs2-acc",
            "sourceLabel": "U1: Employee 1",
            "targetLabel": "U1 email account",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Account",
            "description": "U1: Employee 1 hasAccount U1 email account.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "User 1 — 0..* Account",
            "metamodelRelationship": "User hasAccount Account",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 587.1,
        "y": -519.6
      }
    },
    {
      "data": {
        "id": "cs2-hv",
        "name": "Prone to Phishing",
        "label": "Prone to Phishing",
        "metamodelEntity": "HumanVulnerability",
        "description": "Prone to Phishing is an instance of the HumanVulnerability entity. Weakness attributable to user behavior or practice, such as susceptibility to phishing or unsafe interaction patterns. Discovered in the specific environment, e.g., through phishing simulations.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Phishing simulation results",
          "Awareness assessment reports",
          "IAM reviews",
          "Incident postmortems",
          "Social-engineering findings"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-hv-affects-u1",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs2-hv",
            "target": "cs2-u1",
            "sourceLabel": "Prone to Phishing",
            "targetLabel": "U1: Employee 1",
            "sourceMetamodelEntity": "HumanVulnerability",
            "targetMetamodelEntity": "User",
            "description": "Prone to Phishing affects U1: Employee 1.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "HumanVulnerability 0..* — 1..* User",
            "metamodelRelationship": "HumanVulnerability affects User",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-ts1-exploits-hv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs2-ts1",
            "target": "cs2-hv",
            "sourceLabel": "TS1: Phishing with Weaponized Document",
            "targetLabel": "Prone to Phishing",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "TS1: Phishing with Weaponized Document exploits Prone to Phishing.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-t1-exploitsVulnerability-hv",
            "label": "exploitsVulnerability",
            "name": "exploitsVulnerability",
            "kind": "relationship",
            "source": "cs2-t1",
            "target": "cs2-hv",
            "sourceLabel": "T1566.001",
            "targetLabel": "Prone to Phishing",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "T1566.001 exploitsVulnerability Prone to Phishing.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..1",
            "cardinality": "TTP 1..* — 0..1 Vulnerability",
            "metamodelRelationship": "TTP exploitsVulnerability Vulnerability",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 952.3,
        "y": -821.5
      }
    },
    {
      "data": {
        "id": "cs2-n1",
        "name": "N1: Workstation",
        "label": "N1: Workstation",
        "metamodelEntity": "Node",
        "description": "N1: Workstation is an instance of the Node entity. Addressable computational or networked unit, such as a host, virtual machine, or container. It hosts resources, exposes ports, runs an operating system instance, and is the source or destination of connections. An attacker foothold on a node is a derived (inferred) fact produced by earlier threat steps.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "CMDB",
          "Network discovery scans",
          "EDR or endpoint inventory",
          "Cloud asset exports",
          "Server inventory"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-n1-hasNodeType-nt1",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs2-n1",
            "target": "cs2-nt1",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "Desktop Computer",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "N1: Workstation hasNodeType Desktop Computer.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Node 1..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-n1-isSource-cdb",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs2-n1",
            "target": "cs2-cdb",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "N1 → N2 (DB) (scope: internal)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Workstation isSource N1 → N2 (DB) (scope: internal).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-n1-isSource-csmb",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs2-n1",
            "target": "cs2-csmb",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "N1 → N2 (SMB) (scope: internal)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Workstation isSource N1 → N2 (SMB) (scope: internal).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-n1-isSource-cout",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs2-n1",
            "target": "cs2-cout",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "N1 → Internet (scope: outbound)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Workstation isSource N1 → Internet (scope: outbound).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-infra-madeBy-n1",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs2-infra",
            "target": "cs2-n1",
            "sourceLabel": "Main-Infra",
            "targetLabel": "N1: Workstation",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Main-Infra madeBy N1: Workstation.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-u1-hasAccessTo-n1",
            "label": "hasAccessTo",
            "name": "hasAccessTo",
            "kind": "relationship",
            "source": "cs2-u1",
            "target": "cs2-n1",
            "sourceLabel": "U1: Employee 1",
            "targetLabel": "N1: Workstation",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Node",
            "description": "U1: Employee 1 hasAccessTo N1: Workstation.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "User 1..* — 1..* Node",
            "metamodelRelationship": "User hasAccessTo Node",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 738.4,
        "y": -519.6
      }
    },
    {
      "data": {
        "id": "cs2-nt1",
        "name": "Desktop Computer",
        "label": "Desktop Computer",
        "metamodelEntity": "NodeType",
        "description": "Desktop Computer is an instance of the NodeType entity. Generic category of node, such as workstation, server, or container. Can be derived from general knowledge and frameworks such as MITRE D3FEND.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "CMDB classification schema",
          "Infrastructure architecture standards",
          "Cloud service catalogues",
          "Enterprise reference architecture"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-n1-hasNodeType-nt1",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs2-n1",
            "target": "cs2-nt1",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "Desktop Computer",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "N1: Workstation hasNodeType Desktop Computer.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Node 1..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 283.3,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs2-n2",
        "name": "N2: Database Server",
        "label": "N2: Database Server",
        "metamodelEntity": "Node",
        "description": "N2: Database Server is an instance of the Node entity. Addressable computational or networked unit, such as a host, virtual machine, or container. It hosts resources, exposes ports, runs an operating system instance, and is the source or destination of connections. An attacker foothold on a node is a derived (inferred) fact produced by earlier threat steps.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "CMDB",
          "Network discovery scans",
          "EDR or endpoint inventory",
          "Cloud asset exports",
          "Server inventory"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-n2-hasNodeType-nt2",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-nt2",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "Database Server",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "N2: Database Server hasNodeType Database Server.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Node 1..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-n2-isDestination-cdb",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-cdb",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "N1 → N2 (DB) (scope: internal)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Database Server isDestination N1 → N2 (DB) (scope: internal).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isDestination Connection",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-n2-exposesPort-p5432",
            "label": "exposesPort",
            "name": "exposesPort",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-p5432",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "5432/TCP",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Port",
            "description": "N2: Database Server exposesPort 5432/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "Node 1..* — 0..* Port",
            "metamodelRelationship": "Node exposesPort Port",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-n2-isDestination-csmb",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-csmb",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "N1 → N2 (SMB) (scope: internal)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Database Server isDestination N1 → N2 (SMB) (scope: internal).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isDestination Connection",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-n2-exposesPort-p445",
            "label": "exposesPort",
            "name": "exposesPort",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-p445",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "445/TCP",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Port",
            "description": "N2: Database Server exposesPort 445/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "Node 1..* — 0..* Port",
            "metamodelRelationship": "Node exposesPort Port",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-n2-hostsResource-smb",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-smb",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "SMB Service",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N2: Database Server hostsResource SMB Service.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-n2-hostsResource-cdata",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-cdata",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "Client Data",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N2: Database Server hostsResource Client Data.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-n2-hostsResource-edata",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-edata",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "Employees Data",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N2: Database Server hostsResource Employees Data.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-infra-madeBy-n2",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs2-infra",
            "target": "cs2-n2",
            "sourceLabel": "Main-Infra",
            "targetLabel": "N2: Database Server",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Main-Infra madeBy N2: Database Server.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1121.0,
        "y": -519.6
      }
    },
    {
      "data": {
        "id": "cs2-nt2",
        "name": "Database Server",
        "label": "Database Server",
        "metamodelEntity": "NodeType",
        "description": "Database Server is an instance of the NodeType entity. Generic category of node, such as workstation, server, or container. Can be derived from general knowledge and frameworks such as MITRE D3FEND.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "CMDB classification schema",
          "Infrastructure architecture standards",
          "Cloud service catalogues",
          "Enterprise reference architecture"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-n2-hasNodeType-nt2",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-nt2",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "Database Server",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "N2: Database Server hasNodeType Database Server.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Node 1..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1165.0,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs2-cdb",
        "name": "N1 → N2 (DB) (scope: internal)",
        "label": "N1 → N2 (DB) (scope: internal)",
        "metamodelEntity": "Connection",
        "description": "N1 → N2 (DB) (scope: internal) is an instance of the Connection entity. Logical communication between endpoints, defining reachability. Each connection has a destination port and a scope: an internal connection links two nodes of the infrastructure; an inbound connection has only a destination node and represents reachability from outside (e.g., the Internet); an outbound connection has only a source node and represents the ability to reach external endpoints. The boundary of the infrastructure is therefore represented without a dedicated entity: an exposed port is reachable from outside only if an inbound connection targets it.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Network topology maps",
          "Firewall rules",
          "Security groups",
          "NetFlow or IPFIX records",
          "Cloud flow logs",
          "Service dependency maps",
          "Perimeter firewall and proxy policies and external attack-surface scans for inbound and outbound connections"
        ],
        "attributes": [
          "scope = internal"
        ],
        "outgoingRelations": [
          {
            "id": "cs2-cdb-hasDestinationPort-p5432",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs2-cdb",
            "target": "cs2-p5432",
            "sourceLabel": "N1 → N2 (DB) (scope: internal)",
            "targetLabel": "5432/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 → N2 (DB) (scope: internal) hasDestinationPort 5432/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Connection 1..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-n1-isSource-cdb",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs2-n1",
            "target": "cs2-cdb",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "N1 → N2 (DB) (scope: internal)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Workstation isSource N1 → N2 (DB) (scope: internal).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-n2-isDestination-cdb",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-cdb",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "N1 → N2 (DB) (scope: internal)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Database Server isDestination N1 → N2 (DB) (scope: internal).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isDestination Connection",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 478.0,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs2-p5432",
        "name": "5432/TCP",
        "label": "5432/TCP",
        "metamodelEntity": "Port",
        "description": "5432/TCP is an instance of the Port entity. Addressable service access point exposed by a node, through which communication can be directed to a process or service. Required to represent preconditions involving exposure.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Network scan results",
          "Vulnerability scanner output",
          "Firewall rules",
          "Security group configurations",
          "Host listening-service inspection"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-n2-exposesPort-p5432",
            "label": "exposesPort",
            "name": "exposesPort",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-p5432",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "5432/TCP",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Port",
            "description": "N2: Database Server exposesPort 5432/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "Node 1..* — 0..* Port",
            "metamodelRelationship": "Node exposesPort Port",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-cdb-hasDestinationPort-p5432",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs2-cdb",
            "target": "cs2-p5432",
            "sourceLabel": "N1 → N2 (DB) (scope: internal)",
            "targetLabel": "5432/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 → N2 (DB) (scope: internal) hasDestinationPort 5432/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Connection 1..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 541.3,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs2-csmb",
        "name": "N1 → N2 (SMB) (scope: internal)",
        "label": "N1 → N2 (SMB) (scope: internal)",
        "metamodelEntity": "Connection",
        "description": "N1 → N2 (SMB) (scope: internal) is an instance of the Connection entity. Logical communication between endpoints, defining reachability. Each connection has a destination port and a scope: an internal connection links two nodes of the infrastructure; an inbound connection has only a destination node and represents reachability from outside (e.g., the Internet); an outbound connection has only a source node and represents the ability to reach external endpoints. The boundary of the infrastructure is therefore represented without a dedicated entity: an exposed port is reachable from outside only if an inbound connection targets it.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Network topology maps",
          "Firewall rules",
          "Security groups",
          "NetFlow or IPFIX records",
          "Cloud flow logs",
          "Service dependency maps",
          "Perimeter firewall and proxy policies and external attack-surface scans for inbound and outbound connections"
        ],
        "attributes": [
          "scope = internal"
        ],
        "outgoingRelations": [
          {
            "id": "cs2-csmb-hasDestinationPort-p445",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs2-csmb",
            "target": "cs2-p445",
            "sourceLabel": "N1 → N2 (SMB) (scope: internal)",
            "targetLabel": "445/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 → N2 (SMB) (scope: internal) hasDestinationPort 445/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Connection 1..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-n1-isSource-csmb",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs2-n1",
            "target": "cs2-csmb",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "N1 → N2 (SMB) (scope: internal)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Workstation isSource N1 → N2 (SMB) (scope: internal).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-n2-isDestination-csmb",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-csmb",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "N1 → N2 (SMB) (scope: internal)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Database Server isDestination N1 → N2 (SMB) (scope: internal).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isDestination Connection",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 836.4,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs2-p445",
        "name": "445/TCP",
        "label": "445/TCP",
        "metamodelEntity": "Port",
        "description": "445/TCP is an instance of the Port entity. Addressable service access point exposed by a node, through which communication can be directed to a process or service. Required to represent preconditions involving exposure.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Network scan results",
          "Vulnerability scanner output",
          "Firewall rules",
          "Security group configurations",
          "Host listening-service inspection"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-n2-exposesPort-p445",
            "label": "exposesPort",
            "name": "exposesPort",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-p445",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "445/TCP",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Port",
            "description": "N2: Database Server exposesPort 445/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "Node 1..* — 0..* Port",
            "metamodelRelationship": "Node exposesPort Port",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-csmb-hasDestinationPort-p445",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs2-csmb",
            "target": "cs2-p445",
            "sourceLabel": "N1 → N2 (SMB) (scope: internal)",
            "targetLabel": "445/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 → N2 (SMB) (scope: internal) hasDestinationPort 445/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Connection 1..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 877.9,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs2-cout",
        "name": "N1 → Internet (scope: outbound)",
        "label": "N1 → Internet (scope: outbound)",
        "metamodelEntity": "Connection",
        "description": "N1 → Internet (scope: outbound) is an instance of the Connection entity. Logical communication between endpoints, defining reachability. Each connection has a destination port and a scope: an internal connection links two nodes of the infrastructure; an inbound connection has only a destination node and represents reachability from outside (e.g., the Internet); an outbound connection has only a source node and represents the ability to reach external endpoints. The boundary of the infrastructure is therefore represented without a dedicated entity: an exposed port is reachable from outside only if an inbound connection targets it.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Network topology maps",
          "Firewall rules",
          "Security groups",
          "NetFlow or IPFIX records",
          "Cloud flow logs",
          "Service dependency maps",
          "Perimeter firewall and proxy policies and external attack-surface scans for inbound and outbound connections"
        ],
        "attributes": [
          "scope = outbound"
        ],
        "outgoingRelations": [
          {
            "id": "cs2-cout-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs2-cout",
            "target": "cs2-p443",
            "sourceLabel": "N1 → Internet (scope: outbound)",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 → Internet (scope: outbound) hasDestinationPort 443/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Connection 1..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-n1-isSource-cout",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs2-n1",
            "target": "cs2-cout",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "N1 → Internet (scope: outbound)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Workstation isSource N1 → Internet (scope: outbound).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 88.7,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs2-p443",
        "name": "443/TCP",
        "label": "443/TCP",
        "metamodelEntity": "Port",
        "description": "443/TCP is an instance of the Port entity. Addressable service access point exposed by a node, through which communication can be directed to a process or service. Required to represent preconditions involving exposure.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Network scan results",
          "Vulnerability scanner output",
          "Firewall rules",
          "Security group configurations",
          "Host listening-service inspection"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-cout-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs2-cout",
            "target": "cs2-p443",
            "sourceLabel": "N1 → Internet (scope: outbound)",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 → Internet (scope: outbound) hasDestinationPort 443/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Connection 1..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 88.7,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs2-smb",
        "name": "SMB Service",
        "label": "SMB Service",
        "metamodelEntity": "ApplicationInstance",
        "description": "SMB Service is an instance of the ApplicationInstance entity. Specific installed or deployed instance of an application (e.g., the mail client running on a workstation, a JBoss server on a web server). The fact that a software vulnerability affects it is inferred by matching affected versions against the inventory.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Application inventory",
          "CMDB",
          "Deployment manifests",
          "Kubernetes or container metadata",
          "Cloud service inventory",
          "Endpoint software inventory"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-n2-hostsResource-smb",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-smb",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "SMB Service",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N2: Database Server hostsResource SMB Service.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-cv-affects-smb",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs2-cv",
            "target": "cs2-smb",
            "sourceLabel": "Admin shares exposed",
            "targetLabel": "SMB Service",
            "sourceMetamodelEntity": "ConfigVulnerability",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "Admin shares exposed affects SMB Service.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "ConfigVulnerability 0..* — 1..* Code",
            "metamodelRelationship": "ConfigVulnerability affects Code",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2081.3,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs2-cv",
        "name": "Admin shares exposed",
        "label": "Admin shares exposed",
        "metamodelEntity": "ConfigVulnerability",
        "description": "Admin shares exposed is an instance of the ConfigVulnerability entity. Weakness arising from insecure or erroneous configuration settings (e.g., SMB administrative shares enabled, users allowed to authorize third-party apps). Discovered in the specific environment, e.g., through audits.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Configuration audit results",
          "CIS benchmark scans",
          "Cloud security posture management findings",
          "Vulnerability scanner misconfiguration checks",
          "Hardening reports"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-cv-affects-smb",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs2-cv",
            "target": "cs2-smb",
            "sourceLabel": "Admin shares exposed",
            "targetLabel": "SMB Service",
            "sourceMetamodelEntity": "ConfigVulnerability",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "Admin shares exposed affects SMB Service.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "ConfigVulnerability 0..* — 1..* Code",
            "metamodelRelationship": "ConfigVulnerability affects Code",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-ts4-exploits-cv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs2-ts4",
            "target": "cs2-cv",
            "sourceLabel": "TS4: Lateral Movement via Admin Shares",
            "targetLabel": "Admin shares exposed",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ConfigVulnerability",
            "description": "TS4: Lateral Movement via Admin Shares exploits Admin shares exposed.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2160.1,
        "y": -519.6
      }
    },
    {
      "data": {
        "id": "cs2-cdata",
        "name": "Client Data",
        "label": "Client Data",
        "metamodelEntity": "Asset",
        "description": "Client Data is an instance of the Asset entity. A resource with an associated asset security requirement, i.e., a mission-critical resource (e.g., the emails stored on the mail server).",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "CMDB",
          "Business impact analysis",
          "Asset ownership catalogue",
          "Data or service ownership records",
          "Enterprise architecture documentation"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-cdata-hasSecurityRequirement-asr1",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs2-cdata",
            "target": "cs2-asr1",
            "sourceLabel": "Client Data",
            "targetLabel": "ASR1: Confidentiality of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Client Data hasSecurityRequirement ASR1: Confidentiality of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-cdata-hasSecurityRequirement-asr2",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs2-cdata",
            "target": "cs2-asr2",
            "sourceLabel": "Client Data",
            "targetLabel": "ASR2: Integrity of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Client Data hasSecurityRequirement ASR2: Integrity of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-n2-hostsResource-cdata",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-cdata",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "Client Data",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N2: Database Server hostsResource Client Data.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts5-targetsResource-cdata",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs2-ts5",
            "target": "cs2-cdata",
            "sourceLabel": "TS5: Ransomware Execution",
            "targetLabel": "Client Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS5: Ransomware Execution targetsResource Client Data.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1 — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1768.2,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs2-edata",
        "name": "Employees Data",
        "label": "Employees Data",
        "metamodelEntity": "Asset",
        "description": "Employees Data is an instance of the Asset entity. A resource with an associated asset security requirement, i.e., a mission-critical resource (e.g., the emails stored on the mail server).",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "CMDB",
          "Business impact analysis",
          "Asset ownership catalogue",
          "Data or service ownership records",
          "Enterprise architecture documentation"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-edata-hasSecurityRequirement-asr1",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs2-edata",
            "target": "cs2-asr1",
            "sourceLabel": "Employees Data",
            "targetLabel": "ASR1: Confidentiality of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Employees Data hasSecurityRequirement ASR1: Confidentiality of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-edata-hasSecurityRequirement-asr2",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs2-edata",
            "target": "cs2-asr2",
            "sourceLabel": "Employees Data",
            "targetLabel": "ASR2: Integrity of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Employees Data hasSecurityRequirement ASR2: Integrity of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-n2-hostsResource-edata",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs2-n2",
            "target": "cs2-edata",
            "sourceLabel": "N2: Database Server",
            "targetLabel": "Employees Data",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N2: Database Server hostsResource Employees Data.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts5-targetsResource-edata",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs2-ts5",
            "target": "cs2-edata",
            "sourceLabel": "TS5: Ransomware Execution",
            "targetLabel": "Employees Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS5: Ransomware Execution targetsResource Employees Data.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1 — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1341.7,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs2-actor",
        "name": "Unknown",
        "label": "Unknown",
        "metamodelEntity": "ThreatActor",
        "description": "Unknown is an instance of the ThreatActor entity. The entity that originated the threat (e.g., Star Blizzard). It may have aliases, may be related to an adversary group, initiates threats, and has an expertise.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "CTI reports",
          "Actor profiles",
          "CERT or government advisories",
          "Incident reports",
          "Threat intelligence platforms"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-actor-initiates-threat",
            "label": "initiates",
            "name": "initiates",
            "kind": "relationship",
            "source": "cs2-actor",
            "target": "cs2-threat",
            "sourceLabel": "Unknown",
            "targetLabel": "Ransomware Attack",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Threat",
            "description": "Unknown initiates Ransomware Attack.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "ThreatActor 1 — 1..* Threat",
            "metamodelRelationship": "ThreatActor initiates Threat",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": []
      },
      "position": {
        "x": 1608.9,
        "y": -1414.2
      }
    },
    {
      "data": {
        "id": "cs2-threat",
        "name": "Ransomware Attack",
        "label": "Ransomware Attack",
        "metamodelEntity": "Threat",
        "description": "Ransomware Attack is an instance of the Threat entity. Threat initiated by a threat actor (e.g., a phishing attack). A threat is a sequence of atomic threat steps and starts with its first step.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Threat intelligence reports",
          "Campaign assessments",
          "Incident timelines",
          "Risk or threat assessments",
          "Adversary activity reports"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-threat-startsWith-ts1",
            "label": "startsWith",
            "name": "startsWith",
            "kind": "relationship",
            "source": "cs2-threat",
            "target": "cs2-ts1",
            "sourceLabel": "Ransomware Attack",
            "targetLabel": "TS1: Phishing with Weaponized Document",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "ThreatStep",
            "description": "Ransomware Attack startsWith TS1: Phishing with Weaponized Document.",
            "sourceCardinality": "1",
            "targetCardinality": "1",
            "cardinality": "Threat 1 — 1 ThreatStep",
            "metamodelRelationship": "Threat startsWith ThreatStep",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-actor-initiates-threat",
            "label": "initiates",
            "name": "initiates",
            "kind": "relationship",
            "source": "cs2-actor",
            "target": "cs2-threat",
            "sourceLabel": "Unknown",
            "targetLabel": "Ransomware Attack",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Threat",
            "description": "Unknown initiates Ransomware Attack.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "ThreatActor 1 — 1..* Threat",
            "metamodelRelationship": "ThreatActor initiates Threat",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1608.9,
        "y": -1274.1
      }
    },
    {
      "data": {
        "id": "cs2-ts1",
        "name": "TS1: Phishing with Weaponized Document",
        "label": "TS1: Phishing with Weaponized Document",
        "metamodelEntity": "ThreatStep",
        "description": "TS1: Phishing with Weaponized Document is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. Effects of feasible steps are added as derived facts.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Incident timeline reconstruction",
          "CTI reports describing concrete actions",
          "SIEM or EDR detections",
          "Forensic evidence",
          "Investigation notes"
        ],
        "attributes": [],
        "feasibility": {
          "step": "TS1",
          "technique": "T1566.001",
          "precondition": "A user with an email account is affected by a phishing-related human vulnerability and uses a node; no control countering the technique protects the account",
          "satisfyingEntities": "U1, U1's email account, human vulnerability, N1",
          "original": "feasible",
          "variant": "feasible"
        },
        "outgoingRelations": [
          {
            "id": "cs2-ts1-exploits-hv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs2-ts1",
            "target": "cs2-hv",
            "sourceLabel": "TS1: Phishing with Weaponized Document",
            "targetLabel": "Prone to Phishing",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "TS1: Phishing with Weaponized Document exploits Prone to Phishing.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts1-followedBy-ts2",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs2-ts1",
            "target": "cs2-ts2",
            "sourceLabel": "TS1: Phishing with Weaponized Document",
            "targetLabel": "TS2: BazarLoader Execution",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS1: Phishing with Weaponized Document followedBy TS2: BazarLoader Execution.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts1-implements-t1",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs2-ts1",
            "target": "cs2-t1",
            "sourceLabel": "TS1: Phishing with Weaponized Document",
            "targetLabel": "T1566.001",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS1: Phishing with Weaponized Document implements T1566.001.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts1-employs-wdi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs2-ts1",
            "target": "cs2-wdi",
            "sourceLabel": "TS1: Phishing with Weaponized Document",
            "targetLabel": "Weaponized Document",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS1: Phishing with Weaponized Document employs Weaponized Document.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-threat-startsWith-ts1",
            "label": "startsWith",
            "name": "startsWith",
            "kind": "relationship",
            "source": "cs2-threat",
            "target": "cs2-ts1",
            "sourceLabel": "Ransomware Attack",
            "targetLabel": "TS1: Phishing with Weaponized Document",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "ThreatStep",
            "description": "Ransomware Attack startsWith TS1: Phishing with Weaponized Document.",
            "sourceCardinality": "1",
            "targetCardinality": "1",
            "cardinality": "Threat 1 — 1 ThreatStep",
            "metamodelRelationship": "Threat startsWith ThreatStep",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1608.9,
        "y": -1123.4
      }
    },
    {
      "data": {
        "id": "cs2-ts2",
        "name": "TS2: BazarLoader Execution",
        "label": "TS2: BazarLoader Execution",
        "metamodelEntity": "ThreatStep",
        "description": "TS2: BazarLoader Execution is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. Effects of feasible steps are added as derived facts.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Incident timeline reconstruction",
          "CTI reports describing concrete actions",
          "SIEM or EDR detections",
          "Forensic evidence",
          "Investigation notes"
        ],
        "attributes": [],
        "feasibility": {
          "step": "TS2",
          "technique": "T1105",
          "precondition": "Foothold on a node with an outbound connection to the Internet",
          "satisfyingEntities": "N1, outbound connection",
          "original": "feasible",
          "variant": "feasible"
        },
        "outgoingRelations": [
          {
            "id": "cs2-ts2-followedBy-ts3",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs2-ts2",
            "target": "cs2-ts3",
            "sourceLabel": "TS2: BazarLoader Execution",
            "targetLabel": "TS3: Infrastructure Discovery",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS2: BazarLoader Execution followedBy TS3: Infrastructure Discovery.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts2-implements-t2",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs2-ts2",
            "target": "cs2-t2",
            "sourceLabel": "TS2: BazarLoader Execution",
            "targetLabel": "T1105",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS2: BazarLoader Execution implements T1105.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts2-employs-bli",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs2-ts2",
            "target": "cs2-bli",
            "sourceLabel": "TS2: BazarLoader Execution",
            "targetLabel": "BazarLoader Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS2: BazarLoader Execution employs BazarLoader Instance.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-ts1-followedBy-ts2",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs2-ts1",
            "target": "cs2-ts2",
            "sourceLabel": "TS1: Phishing with Weaponized Document",
            "targetLabel": "TS2: BazarLoader Execution",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS1: Phishing with Weaponized Document followedBy TS2: BazarLoader Execution.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2033.0,
        "y": -972.2
      }
    },
    {
      "data": {
        "id": "cs2-ts3",
        "name": "TS3: Infrastructure Discovery",
        "label": "TS3: Infrastructure Discovery",
        "metamodelEntity": "ThreatStep",
        "description": "TS3: Infrastructure Discovery is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. Effects of feasible steps are added as derived facts.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Incident timeline reconstruction",
          "CTI reports describing concrete actions",
          "SIEM or EDR detections",
          "Forensic evidence",
          "Investigation notes"
        ],
        "attributes": [],
        "feasibility": {
          "step": "TS3",
          "technique": "T1018",
          "precondition": "Foothold on a node",
          "satisfyingEntities": "N1",
          "original": "feasible",
          "variant": "feasible"
        },
        "outgoingRelations": [
          {
            "id": "cs2-ts3-followedBy-ts4",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs2-ts3",
            "target": "cs2-ts4",
            "sourceLabel": "TS3: Infrastructure Discovery",
            "targetLabel": "TS4: Lateral Movement via Admin Shares",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS3: Infrastructure Discovery followedBy TS4: Lateral Movement via Admin Shares.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts3-implements-t3",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs2-ts3",
            "target": "cs2-t3",
            "sourceLabel": "TS3: Infrastructure Discovery",
            "targetLabel": "T1018",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS3: Infrastructure Discovery implements T1018.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-ts2-followedBy-ts3",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs2-ts2",
            "target": "cs2-ts3",
            "sourceLabel": "TS2: BazarLoader Execution",
            "targetLabel": "TS3: Infrastructure Discovery",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS2: BazarLoader Execution followedBy TS3: Infrastructure Discovery.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1971.6,
        "y": -821.5
      }
    },
    {
      "data": {
        "id": "cs2-ts4",
        "name": "TS4: Lateral Movement via Admin Shares",
        "label": "TS4: Lateral Movement via Admin Shares",
        "metamodelEntity": "ThreatStep",
        "description": "TS4: Lateral Movement via Admin Shares is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. Effects of feasible steps are added as derived facts.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Incident timeline reconstruction",
          "CTI reports describing concrete actions",
          "SIEM or EDR detections",
          "Forensic evidence",
          "Investigation notes"
        ],
        "attributes": [],
        "feasibility": {
          "step": "TS4",
          "technique": "T1021.002",
          "precondition": "An internal connection from the foothold to the target node on port 445; a configuration vulnerability exposing the administrative shares affects the target node",
          "satisfyingEntities": "Connection N1→N2 on 445/TCP, configuration vulnerability, N2",
          "original": "feasible",
          "variant": "not-feasible"
        },
        "outgoingRelations": [
          {
            "id": "cs2-ts4-exploits-cv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs2-ts4",
            "target": "cs2-cv",
            "sourceLabel": "TS4: Lateral Movement via Admin Shares",
            "targetLabel": "Admin shares exposed",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ConfigVulnerability",
            "description": "TS4: Lateral Movement via Admin Shares exploits Admin shares exposed.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts4-followedBy-ts5",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs2-ts4",
            "target": "cs2-ts5",
            "sourceLabel": "TS4: Lateral Movement via Admin Shares",
            "targetLabel": "TS5: Ransomware Execution",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS4: Lateral Movement via Admin Shares followedBy TS5: Ransomware Execution.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts4-implements-t4",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs2-ts4",
            "target": "cs2-t4",
            "sourceLabel": "TS4: Lateral Movement via Admin Shares",
            "targetLabel": "T1021.002",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS4: Lateral Movement via Admin Shares implements T1021.002.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-ts3-followedBy-ts4",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs2-ts3",
            "target": "cs2-ts4",
            "sourceLabel": "TS3: Infrastructure Discovery",
            "targetLabel": "TS4: Lateral Movement via Admin Shares",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS3: Infrastructure Discovery followedBy TS4: Lateral Movement via Admin Shares.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1974.1,
        "y": -670.2
      }
    },
    {
      "data": {
        "id": "cs2-ts5",
        "name": "TS5: Ransomware Execution",
        "label": "TS5: Ransomware Execution",
        "metamodelEntity": "ThreatStep",
        "description": "TS5: Ransomware Execution is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. Effects of feasible steps are added as derived facts.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Incident timeline reconstruction",
          "CTI reports describing concrete actions",
          "SIEM or EDR detections",
          "Forensic evidence",
          "Investigation notes"
        ],
        "attributes": [],
        "feasibility": {
          "step": "TS5",
          "technique": "T1486",
          "precondition": "Foothold on a node hosting the targeted information; no control countering the technique protects the node",
          "satisfyingEntities": "N2, client data, employee data",
          "original": "feasible",
          "variant": "not-feasible"
        },
        "outgoingRelations": [
          {
            "id": "cs2-ts5-compromises-asr2",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs2-ts5",
            "target": "cs2-asr2",
            "sourceLabel": "TS5: Ransomware Execution",
            "targetLabel": "ASR2: Integrity of data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS5: Ransomware Execution compromises ASR2: Integrity of data.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
            "metamodelRelationship": "ThreatStep compromises AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts5-targetsResource-cdata",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs2-ts5",
            "target": "cs2-cdata",
            "sourceLabel": "TS5: Ransomware Execution",
            "targetLabel": "Client Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS5: Ransomware Execution targetsResource Client Data.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1 — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts5-targetsResource-edata",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs2-ts5",
            "target": "cs2-edata",
            "sourceLabel": "TS5: Ransomware Execution",
            "targetLabel": "Employees Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS5: Ransomware Execution targetsResource Employees Data.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1 — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts5-implements-t5",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs2-ts5",
            "target": "cs2-t5",
            "sourceLabel": "TS5: Ransomware Execution",
            "targetLabel": "T1486",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS5: Ransomware Execution implements T1486.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-ts5-employs-cti",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs2-ts5",
            "target": "cs2-cti",
            "sourceLabel": "TS5: Ransomware Execution",
            "targetLabel": "Conti Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS5: Ransomware Execution employs Conti Instance.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-ts4-followedBy-ts5",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs2-ts4",
            "target": "cs2-ts5",
            "sourceLabel": "TS4: Lateral Movement via Admin Shares",
            "targetLabel": "TS5: Ransomware Execution",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS4: Lateral Movement via Admin Shares followedBy TS5: Ransomware Execution.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1974.1,
        "y": -519.6
      }
    },
    {
      "data": {
        "id": "cs2-t1",
        "name": "T1566.001",
        "label": "T1566.001",
        "metamodelEntity": "TTP",
        "description": "T1566.001 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. Preconditions are defined once per TTP and reused across organizations. A TTP violates a security requirement and may exploit a vulnerability.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "MITRE ATT&CK",
          "CAPEC",
          "CTI reports",
          "Red-team playbooks",
          "Incident-response reports describing adversary behavior"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-t1-exploitsVulnerability-hv",
            "label": "exploitsVulnerability",
            "name": "exploitsVulnerability",
            "kind": "relationship",
            "source": "cs2-t1",
            "target": "cs2-hv",
            "sourceLabel": "T1566.001",
            "targetLabel": "Prone to Phishing",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "T1566.001 exploitsVulnerability Prone to Phishing.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..1",
            "cardinality": "TTP 1..* — 0..1 Vulnerability",
            "metamodelRelationship": "TTP exploitsVulnerability Vulnerability",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-ts1-implements-t1",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs2-ts1",
            "target": "cs2-t1",
            "sourceLabel": "TS1: Phishing with Weaponized Document",
            "targetLabel": "T1566.001",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS1: Phishing with Weaponized Document implements T1566.001.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1258.6,
        "y": -972.2
      }
    },
    {
      "data": {
        "id": "cs2-t2",
        "name": "T1105",
        "label": "T1105",
        "metamodelEntity": "TTP",
        "description": "T1105 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. Preconditions are defined once per TTP and reused across organizations. A TTP violates a security requirement and may exploit a vulnerability.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "MITRE ATT&CK",
          "CAPEC",
          "CTI reports",
          "Red-team playbooks",
          "Incident-response reports describing adversary behavior"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-ts2-implements-t2",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs2-ts2",
            "target": "cs2-t2",
            "sourceLabel": "TS2: BazarLoader Execution",
            "targetLabel": "T1105",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS2: BazarLoader Execution implements T1105.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2127.2,
        "y": -821.5
      }
    },
    {
      "data": {
        "id": "cs2-t3",
        "name": "T1018",
        "label": "T1018",
        "metamodelEntity": "TTP",
        "description": "T1018 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. Preconditions are defined once per TTP and reused across organizations. A TTP violates a security requirement and may exploit a vulnerability.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "MITRE ATT&CK",
          "CAPEC",
          "CTI reports",
          "Red-team playbooks",
          "Incident-response reports describing adversary behavior"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-ts3-implements-t3",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs2-ts3",
            "target": "cs2-t3",
            "sourceLabel": "TS3: Infrastructure Discovery",
            "targetLabel": "T1018",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS3: Infrastructure Discovery implements T1018.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2137.8,
        "y": -670.2
      }
    },
    {
      "data": {
        "id": "cs2-t4",
        "name": "T1021.002",
        "label": "T1021.002",
        "metamodelEntity": "TTP",
        "description": "T1021.002 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. Preconditions are defined once per TTP and reused across organizations. A TTP violates a security requirement and may exploit a vulnerability.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "MITRE ATT&CK",
          "CAPEC",
          "CTI reports",
          "Red-team playbooks",
          "Incident-response reports describing adversary behavior"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-ts4-implements-t4",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs2-ts4",
            "target": "cs2-t4",
            "sourceLabel": "TS4: Lateral Movement via Admin Shares",
            "targetLabel": "T1021.002",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS4: Lateral Movement via Admin Shares implements T1021.002.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2319.4,
        "y": -519.6
      }
    },
    {
      "data": {
        "id": "cs2-t5",
        "name": "T1486",
        "label": "T1486",
        "metamodelEntity": "TTP",
        "description": "T1486 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. Preconditions are defined once per TTP and reused across organizations. A TTP violates a security requirement and may exploit a vulnerability.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "MITRE ATT&CK",
          "CAPEC",
          "CTI reports",
          "Red-team playbooks",
          "Incident-response reports describing adversary behavior"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-t5-violates-integ",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs2-t5",
            "target": "cs2-integ",
            "sourceLabel": "T1486",
            "targetLabel": "Integrity",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1486 violates Integrity.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "TTP 1..* — 1 SecurityRequirement",
            "metamodelRelationship": "TTP violates SecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-ts5-implements-t5",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs2-ts5",
            "target": "cs2-t5",
            "sourceLabel": "TS5: Ransomware Execution",
            "targetLabel": "T1486",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS5: Ransomware Execution implements T1486.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2462.0,
        "y": -270.3
      }
    },
    {
      "data": {
        "id": "cs2-wdi",
        "name": "Weaponized Document",
        "label": "Weaponized Document",
        "metamodelEntity": "AttackToolInstance",
        "description": "Weaponized Document is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Incident-response reports",
          "Malware sandbox output",
          "EDR or SIEM telemetry",
          "Forensic artifacts",
          "Command-line or configuration evidence"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-wdi-instanceOf-wd",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs2-wdi",
            "target": "cs2-wd",
            "sourceLabel": "Weaponized Document",
            "targetLabel": "Office Document",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Weaponized Document instanceOf Office Document.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 1..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-wdi-deploys-bli",
            "label": "deploys",
            "name": "deploys",
            "kind": "relationship",
            "source": "cs2-wdi",
            "target": "cs2-bli",
            "sourceLabel": "Weaponized Document",
            "targetLabel": "BazarLoader Instance",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "Weaponized Document deploys BazarLoader Instance.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "AttackToolInstance deploys AttackToolInstance",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-ts1-employs-wdi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs2-ts1",
            "target": "cs2-wdi",
            "sourceLabel": "TS1: Phishing with Weaponized Document",
            "targetLabel": "Weaponized Document",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS1: Phishing with Weaponized Document employs Weaponized Document.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2332.4,
        "y": -972.2
      }
    },
    {
      "data": {
        "id": "cs2-wd",
        "name": "Office Document",
        "label": "Office Document",
        "metamodelEntity": "AttackTool",
        "description": "Office Document is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "MITRE ATT&CK software entries",
          "CTI tool or malware profiles",
          "Malware repositories",
          "Sandbox reports",
          "CERT or vendor advisories"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-wdi-instanceOf-wd",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs2-wdi",
            "target": "cs2-wd",
            "sourceLabel": "Weaponized Document",
            "targetLabel": "Office Document",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Weaponized Document instanceOf Office Document.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 1..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2446.5,
        "y": -821.5
      }
    },
    {
      "data": {
        "id": "cs2-bli",
        "name": "BazarLoader Instance",
        "label": "BazarLoader Instance",
        "metamodelEntity": "AttackToolInstance",
        "description": "BazarLoader Instance is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Incident-response reports",
          "Malware sandbox output",
          "EDR or SIEM telemetry",
          "Forensic artifacts",
          "Command-line or configuration evidence"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-bli-instanceOf-bl",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs2-bli",
            "target": "cs2-bl",
            "sourceLabel": "BazarLoader Instance",
            "targetLabel": "BazarLoader",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "BazarLoader Instance instanceOf BazarLoader.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 1..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-ts2-employs-bli",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs2-ts2",
            "target": "cs2-bli",
            "sourceLabel": "TS2: BazarLoader Execution",
            "targetLabel": "BazarLoader Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS2: BazarLoader Execution employs BazarLoader Instance.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs2-wdi-deploys-bli",
            "label": "deploys",
            "name": "deploys",
            "kind": "relationship",
            "source": "cs2-wdi",
            "target": "cs2-bli",
            "sourceLabel": "Weaponized Document",
            "targetLabel": "BazarLoader Instance",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "Weaponized Document deploys BazarLoader Instance.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "AttackToolInstance deploys AttackToolInstance",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2264.9,
        "y": -821.5
      }
    },
    {
      "data": {
        "id": "cs2-bl",
        "name": "BazarLoader",
        "label": "BazarLoader",
        "metamodelEntity": "AttackTool",
        "description": "BazarLoader is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "MITRE ATT&CK software entries",
          "CTI tool or malware profiles",
          "Malware repositories",
          "Sandbox reports",
          "CERT or vendor advisories"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-bli-instanceOf-bl",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs2-bli",
            "target": "cs2-bl",
            "sourceLabel": "BazarLoader Instance",
            "targetLabel": "BazarLoader",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "BazarLoader Instance instanceOf BazarLoader.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 1..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2264.9,
        "y": -670.2
      }
    },
    {
      "data": {
        "id": "cs2-cti",
        "name": "Conti Instance",
        "label": "Conti Instance",
        "metamodelEntity": "AttackToolInstance",
        "description": "Conti Instance is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Incident-response reports",
          "Malware sandbox output",
          "EDR or SIEM telemetry",
          "Forensic artifacts",
          "Command-line or configuration evidence"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs2-cti-instanceOf-ct",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs2-cti",
            "target": "cs2-ct",
            "sourceLabel": "Conti Instance",
            "targetLabel": "Conti",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Conti Instance instanceOf Conti.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 1..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs2-ts5-employs-cti",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs2-ts5",
            "target": "cs2-cti",
            "sourceLabel": "TS5: Ransomware Execution",
            "targetLabel": "Conti Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS5: Ransomware Execution employs Conti Instance.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2571.1,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs2-ct",
        "name": "Conti",
        "label": "Conti",
        "metamodelEntity": "AttackTool",
        "description": "Conti is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "MITRE ATT&CK software entries",
          "CTI tool or malware profiles",
          "Malware repositories",
          "Sandbox reports",
          "CERT or vendor advisories"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs2-cti-instanceOf-ct",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs2-cti",
            "target": "cs2-ct",
            "sourceLabel": "Conti Instance",
            "targetLabel": "Conti",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Conti Instance instanceOf Conti.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 1..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 2571.1,
        "y": -171.7
      }
    }
  ],
  "edges": [
    {
      "data": {
        "id": "cs2-org-hasBusinessRequirement-br",
        "label": "hasBusinessRequirement",
        "name": "hasBusinessRequirement",
        "kind": "relationship",
        "source": "cs2-org",
        "target": "cs2-br",
        "sourceLabel": "CS2Org",
        "targetLabel": "BR1: Organization data must be protected",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "BusinessRequirement",
        "description": "CS2Org hasBusinessRequirement BR1: Organization data must be protected.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Organization 1 — 1..* BusinessRequirement",
        "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-org-manages-infra",
        "label": "manages",
        "name": "manages",
        "kind": "relationship",
        "source": "cs2-org",
        "target": "cs2-infra",
        "sourceLabel": "CS2Org",
        "targetLabel": "Main-Infra",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "Infrastructure",
        "description": "CS2Org manages Main-Infra.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Organization 1 — 1..* Infrastructure",
        "metamodelRelationship": "Organization manages Infrastructure",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-br-drivesSecurityRequirement-asr1",
        "label": "drivesSecurityRequirement",
        "name": "drivesSecurityRequirement",
        "kind": "relationship",
        "source": "cs2-br",
        "target": "cs2-asr1",
        "sourceLabel": "BR1: Organization data must be protected",
        "targetLabel": "ASR1: Confidentiality of data",
        "sourceMetamodelEntity": "BusinessRequirement",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "BR1: Organization data must be protected drivesSecurityRequirement ASR1: Confidentiality of data.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-br-drivesSecurityRequirement-asr2",
        "label": "drivesSecurityRequirement",
        "name": "drivesSecurityRequirement",
        "kind": "relationship",
        "source": "cs2-br",
        "target": "cs2-asr2",
        "sourceLabel": "BR1: Organization data must be protected",
        "targetLabel": "ASR2: Integrity of data",
        "sourceMetamodelEntity": "BusinessRequirement",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "BR1: Organization data must be protected drivesSecurityRequirement ASR2: Integrity of data.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-asr1-implementationOf-conf",
        "label": "implementationOf",
        "name": "implementationOf",
        "kind": "relationship",
        "source": "cs2-asr1",
        "target": "cs2-conf",
        "sourceLabel": "ASR1: Confidentiality of data",
        "targetLabel": "Confidentiality",
        "sourceMetamodelEntity": "AssetSecurityRequirement",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "ASR1: Confidentiality of data implementationOf Confidentiality.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
        "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-asr2-implementationOf-integ",
        "label": "implementationOf",
        "name": "implementationOf",
        "kind": "relationship",
        "source": "cs2-asr2",
        "target": "cs2-integ",
        "sourceLabel": "ASR2: Integrity of data",
        "targetLabel": "Integrity",
        "sourceMetamodelEntity": "AssetSecurityRequirement",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "ASR2: Integrity of data implementationOf Integrity.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
        "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-infra-usedBy-u1",
        "label": "usedBy",
        "name": "usedBy",
        "kind": "relationship",
        "source": "cs2-infra",
        "target": "cs2-u1",
        "sourceLabel": "Main-Infra",
        "targetLabel": "U1: Employee 1",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "User",
        "description": "Main-Infra usedBy U1: Employee 1.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Infrastructure 1 — 1..* User",
        "metamodelRelationship": "Infrastructure usedBy User",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-infra-madeBy-n1",
        "label": "madeBy",
        "name": "madeBy",
        "kind": "relationship",
        "source": "cs2-infra",
        "target": "cs2-n1",
        "sourceLabel": "Main-Infra",
        "targetLabel": "N1: Workstation",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "Node",
        "description": "Main-Infra madeBy N1: Workstation.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Infrastructure 1 — 1..* Node",
        "metamodelRelationship": "Infrastructure madeBy Node",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-infra-madeBy-n2",
        "label": "madeBy",
        "name": "madeBy",
        "kind": "relationship",
        "source": "cs2-infra",
        "target": "cs2-n2",
        "sourceLabel": "Main-Infra",
        "targetLabel": "N2: Database Server",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "Node",
        "description": "Main-Infra madeBy N2: Database Server.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Infrastructure 1 — 1..* Node",
        "metamodelRelationship": "Infrastructure madeBy Node",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-u1-hasAccount-acc",
        "label": "hasAccount",
        "name": "hasAccount",
        "kind": "relationship",
        "source": "cs2-u1",
        "target": "cs2-acc",
        "sourceLabel": "U1: Employee 1",
        "targetLabel": "U1 email account",
        "sourceMetamodelEntity": "User",
        "targetMetamodelEntity": "Account",
        "description": "U1: Employee 1 hasAccount U1 email account.",
        "sourceCardinality": "1",
        "targetCardinality": "0..*",
        "cardinality": "User 1 — 0..* Account",
        "metamodelRelationship": "User hasAccount Account",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-u1-hasAccessTo-n1",
        "label": "hasAccessTo",
        "name": "hasAccessTo",
        "kind": "relationship",
        "source": "cs2-u1",
        "target": "cs2-n1",
        "sourceLabel": "U1: Employee 1",
        "targetLabel": "N1: Workstation",
        "sourceMetamodelEntity": "User",
        "targetMetamodelEntity": "Node",
        "description": "U1: Employee 1 hasAccessTo N1: Workstation.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "User 1..* — 1..* Node",
        "metamodelRelationship": "User hasAccessTo Node",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-hv-affects-u1",
        "label": "affects",
        "name": "affects",
        "kind": "relationship",
        "source": "cs2-hv",
        "target": "cs2-u1",
        "sourceLabel": "Prone to Phishing",
        "targetLabel": "U1: Employee 1",
        "sourceMetamodelEntity": "HumanVulnerability",
        "targetMetamodelEntity": "User",
        "description": "Prone to Phishing affects U1: Employee 1.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "HumanVulnerability 0..* — 1..* User",
        "metamodelRelationship": "HumanVulnerability affects User",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-n1-hasNodeType-nt1",
        "label": "hasNodeType",
        "name": "hasNodeType",
        "kind": "relationship",
        "source": "cs2-n1",
        "target": "cs2-nt1",
        "sourceLabel": "N1: Workstation",
        "targetLabel": "Desktop Computer",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "NodeType",
        "description": "N1: Workstation hasNodeType Desktop Computer.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "Node 1..* — 1 NodeType",
        "metamodelRelationship": "Node hasNodeType NodeType",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-n1-isSource-cdb",
        "label": "isSource",
        "name": "isSource",
        "kind": "relationship",
        "source": "cs2-n1",
        "target": "cs2-cdb",
        "sourceLabel": "N1: Workstation",
        "targetLabel": "N1 → N2 (DB) (scope: internal)",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N1: Workstation isSource N1 → N2 (DB) (scope: internal).",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "metamodelRelationship": "Node isSource Connection",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-n1-isSource-csmb",
        "label": "isSource",
        "name": "isSource",
        "kind": "relationship",
        "source": "cs2-n1",
        "target": "cs2-csmb",
        "sourceLabel": "N1: Workstation",
        "targetLabel": "N1 → N2 (SMB) (scope: internal)",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N1: Workstation isSource N1 → N2 (SMB) (scope: internal).",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "metamodelRelationship": "Node isSource Connection",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-n1-isSource-cout",
        "label": "isSource",
        "name": "isSource",
        "kind": "relationship",
        "source": "cs2-n1",
        "target": "cs2-cout",
        "sourceLabel": "N1: Workstation",
        "targetLabel": "N1 → Internet (scope: outbound)",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N1: Workstation isSource N1 → Internet (scope: outbound).",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "metamodelRelationship": "Node isSource Connection",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-n2-hasNodeType-nt2",
        "label": "hasNodeType",
        "name": "hasNodeType",
        "kind": "relationship",
        "source": "cs2-n2",
        "target": "cs2-nt2",
        "sourceLabel": "N2: Database Server",
        "targetLabel": "Database Server",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "NodeType",
        "description": "N2: Database Server hasNodeType Database Server.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "Node 1..* — 1 NodeType",
        "metamodelRelationship": "Node hasNodeType NodeType",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-n2-isDestination-cdb",
        "label": "isDestination",
        "name": "isDestination",
        "kind": "relationship",
        "source": "cs2-n2",
        "target": "cs2-cdb",
        "sourceLabel": "N2: Database Server",
        "targetLabel": "N1 → N2 (DB) (scope: internal)",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N2: Database Server isDestination N1 → N2 (DB) (scope: internal).",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "metamodelRelationship": "Node isDestination Connection",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-n2-exposesPort-p5432",
        "label": "exposesPort",
        "name": "exposesPort",
        "kind": "relationship",
        "source": "cs2-n2",
        "target": "cs2-p5432",
        "sourceLabel": "N2: Database Server",
        "targetLabel": "5432/TCP",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Port",
        "description": "N2: Database Server exposesPort 5432/TCP.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "Node 1..* — 0..* Port",
        "metamodelRelationship": "Node exposesPort Port",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-n2-isDestination-csmb",
        "label": "isDestination",
        "name": "isDestination",
        "kind": "relationship",
        "source": "cs2-n2",
        "target": "cs2-csmb",
        "sourceLabel": "N2: Database Server",
        "targetLabel": "N1 → N2 (SMB) (scope: internal)",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N2: Database Server isDestination N1 → N2 (SMB) (scope: internal).",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "metamodelRelationship": "Node isDestination Connection",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-n2-exposesPort-p445",
        "label": "exposesPort",
        "name": "exposesPort",
        "kind": "relationship",
        "source": "cs2-n2",
        "target": "cs2-p445",
        "sourceLabel": "N2: Database Server",
        "targetLabel": "445/TCP",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Port",
        "description": "N2: Database Server exposesPort 445/TCP.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "Node 1..* — 0..* Port",
        "metamodelRelationship": "Node exposesPort Port",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-n2-hostsResource-smb",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs2-n2",
        "target": "cs2-smb",
        "sourceLabel": "N2: Database Server",
        "targetLabel": "SMB Service",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "N2: Database Server hostsResource SMB Service.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "Node 1..* — 1..* Resource",
        "metamodelRelationship": "Node hostsResource Resource",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-n2-hostsResource-cdata",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs2-n2",
        "target": "cs2-cdata",
        "sourceLabel": "N2: Database Server",
        "targetLabel": "Client Data",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Asset",
        "description": "N2: Database Server hostsResource Client Data.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "Node 1..* — 1..* Resource",
        "metamodelRelationship": "Node hostsResource Resource",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-n2-hostsResource-edata",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs2-n2",
        "target": "cs2-edata",
        "sourceLabel": "N2: Database Server",
        "targetLabel": "Employees Data",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Asset",
        "description": "N2: Database Server hostsResource Employees Data.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "Node 1..* — 1..* Resource",
        "metamodelRelationship": "Node hostsResource Resource",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-cdb-hasDestinationPort-p5432",
        "label": "hasDestinationPort",
        "name": "hasDestinationPort",
        "kind": "relationship",
        "source": "cs2-cdb",
        "target": "cs2-p5432",
        "sourceLabel": "N1 → N2 (DB) (scope: internal)",
        "targetLabel": "5432/TCP",
        "sourceMetamodelEntity": "Connection",
        "targetMetamodelEntity": "Port",
        "description": "N1 → N2 (DB) (scope: internal) hasDestinationPort 5432/TCP.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "Connection 1..* — 1 Port",
        "metamodelRelationship": "Connection hasDestinationPort Port",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-csmb-hasDestinationPort-p445",
        "label": "hasDestinationPort",
        "name": "hasDestinationPort",
        "kind": "relationship",
        "source": "cs2-csmb",
        "target": "cs2-p445",
        "sourceLabel": "N1 → N2 (SMB) (scope: internal)",
        "targetLabel": "445/TCP",
        "sourceMetamodelEntity": "Connection",
        "targetMetamodelEntity": "Port",
        "description": "N1 → N2 (SMB) (scope: internal) hasDestinationPort 445/TCP.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "Connection 1..* — 1 Port",
        "metamodelRelationship": "Connection hasDestinationPort Port",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-cout-hasDestinationPort-p443",
        "label": "hasDestinationPort",
        "name": "hasDestinationPort",
        "kind": "relationship",
        "source": "cs2-cout",
        "target": "cs2-p443",
        "sourceLabel": "N1 → Internet (scope: outbound)",
        "targetLabel": "443/TCP",
        "sourceMetamodelEntity": "Connection",
        "targetMetamodelEntity": "Port",
        "description": "N1 → Internet (scope: outbound) hasDestinationPort 443/TCP.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "Connection 1..* — 1 Port",
        "metamodelRelationship": "Connection hasDestinationPort Port",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-cv-affects-smb",
        "label": "affects",
        "name": "affects",
        "kind": "relationship",
        "source": "cs2-cv",
        "target": "cs2-smb",
        "sourceLabel": "Admin shares exposed",
        "targetLabel": "SMB Service",
        "sourceMetamodelEntity": "ConfigVulnerability",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "Admin shares exposed affects SMB Service.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "ConfigVulnerability 0..* — 1..* Code",
        "metamodelRelationship": "ConfigVulnerability affects Code",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-cdata-hasSecurityRequirement-asr1",
        "label": "hasSecurityRequirement",
        "name": "hasSecurityRequirement",
        "kind": "relationship",
        "source": "cs2-cdata",
        "target": "cs2-asr1",
        "sourceLabel": "Client Data",
        "targetLabel": "ASR1: Confidentiality of data",
        "sourceMetamodelEntity": "Asset",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Client Data hasSecurityRequirement ASR1: Confidentiality of data.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-cdata-hasSecurityRequirement-asr2",
        "label": "hasSecurityRequirement",
        "name": "hasSecurityRequirement",
        "kind": "relationship",
        "source": "cs2-cdata",
        "target": "cs2-asr2",
        "sourceLabel": "Client Data",
        "targetLabel": "ASR2: Integrity of data",
        "sourceMetamodelEntity": "Asset",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Client Data hasSecurityRequirement ASR2: Integrity of data.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-edata-hasSecurityRequirement-asr1",
        "label": "hasSecurityRequirement",
        "name": "hasSecurityRequirement",
        "kind": "relationship",
        "source": "cs2-edata",
        "target": "cs2-asr1",
        "sourceLabel": "Employees Data",
        "targetLabel": "ASR1: Confidentiality of data",
        "sourceMetamodelEntity": "Asset",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Employees Data hasSecurityRequirement ASR1: Confidentiality of data.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-edata-hasSecurityRequirement-asr2",
        "label": "hasSecurityRequirement",
        "name": "hasSecurityRequirement",
        "kind": "relationship",
        "source": "cs2-edata",
        "target": "cs2-asr2",
        "sourceLabel": "Employees Data",
        "targetLabel": "ASR2: Integrity of data",
        "sourceMetamodelEntity": "Asset",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Employees Data hasSecurityRequirement ASR2: Integrity of data.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-actor-initiates-threat",
        "label": "initiates",
        "name": "initiates",
        "kind": "relationship",
        "source": "cs2-actor",
        "target": "cs2-threat",
        "sourceLabel": "Unknown",
        "targetLabel": "Ransomware Attack",
        "sourceMetamodelEntity": "ThreatActor",
        "targetMetamodelEntity": "Threat",
        "description": "Unknown initiates Ransomware Attack.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "ThreatActor 1 — 1..* Threat",
        "metamodelRelationship": "ThreatActor initiates Threat",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-threat-startsWith-ts1",
        "label": "startsWith",
        "name": "startsWith",
        "kind": "relationship",
        "source": "cs2-threat",
        "target": "cs2-ts1",
        "sourceLabel": "Ransomware Attack",
        "targetLabel": "TS1: Phishing with Weaponized Document",
        "sourceMetamodelEntity": "Threat",
        "targetMetamodelEntity": "ThreatStep",
        "description": "Ransomware Attack startsWith TS1: Phishing with Weaponized Document.",
        "sourceCardinality": "1",
        "targetCardinality": "1",
        "cardinality": "Threat 1 — 1 ThreatStep",
        "metamodelRelationship": "Threat startsWith ThreatStep",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts1-exploits-hv",
        "label": "exploits",
        "name": "exploits",
        "kind": "relationship",
        "source": "cs2-ts1",
        "target": "cs2-hv",
        "sourceLabel": "TS1: Phishing with Weaponized Document",
        "targetLabel": "Prone to Phishing",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "HumanVulnerability",
        "description": "TS1: Phishing with Weaponized Document exploits Prone to Phishing.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 1..* — 0..* Vulnerability",
        "metamodelRelationship": "ThreatStep exploits Vulnerability",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts1-followedBy-ts2",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs2-ts1",
        "target": "cs2-ts2",
        "sourceLabel": "TS1: Phishing with Weaponized Document",
        "targetLabel": "TS2: BazarLoader Execution",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS1: Phishing with Weaponized Document followedBy TS2: BazarLoader Execution.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
        "metamodelRelationship": "ThreatStep followedBy ThreatStep",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts1-implements-t1",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs2-ts1",
        "target": "cs2-t1",
        "sourceLabel": "TS1: Phishing with Weaponized Document",
        "targetLabel": "T1566.001",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS1: Phishing with Weaponized Document implements T1566.001.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 1..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts1-employs-wdi",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "cs2-ts1",
        "target": "cs2-wdi",
        "sourceLabel": "TS1: Phishing with Weaponized Document",
        "targetLabel": "Weaponized Document",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "TS1: Phishing with Weaponized Document employs Weaponized Document.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 1..* — 0..* AttackToolInstance",
        "metamodelRelationship": "ThreatStep employs AttackToolInstance",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts2-followedBy-ts3",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs2-ts2",
        "target": "cs2-ts3",
        "sourceLabel": "TS2: BazarLoader Execution",
        "targetLabel": "TS3: Infrastructure Discovery",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS2: BazarLoader Execution followedBy TS3: Infrastructure Discovery.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
        "metamodelRelationship": "ThreatStep followedBy ThreatStep",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts2-implements-t2",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs2-ts2",
        "target": "cs2-t2",
        "sourceLabel": "TS2: BazarLoader Execution",
        "targetLabel": "T1105",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS2: BazarLoader Execution implements T1105.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 1..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts2-employs-bli",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "cs2-ts2",
        "target": "cs2-bli",
        "sourceLabel": "TS2: BazarLoader Execution",
        "targetLabel": "BazarLoader Instance",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "TS2: BazarLoader Execution employs BazarLoader Instance.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 1..* — 0..* AttackToolInstance",
        "metamodelRelationship": "ThreatStep employs AttackToolInstance",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts3-followedBy-ts4",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs2-ts3",
        "target": "cs2-ts4",
        "sourceLabel": "TS3: Infrastructure Discovery",
        "targetLabel": "TS4: Lateral Movement via Admin Shares",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS3: Infrastructure Discovery followedBy TS4: Lateral Movement via Admin Shares.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
        "metamodelRelationship": "ThreatStep followedBy ThreatStep",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts3-implements-t3",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs2-ts3",
        "target": "cs2-t3",
        "sourceLabel": "TS3: Infrastructure Discovery",
        "targetLabel": "T1018",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS3: Infrastructure Discovery implements T1018.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 1..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts4-exploits-cv",
        "label": "exploits",
        "name": "exploits",
        "kind": "relationship",
        "source": "cs2-ts4",
        "target": "cs2-cv",
        "sourceLabel": "TS4: Lateral Movement via Admin Shares",
        "targetLabel": "Admin shares exposed",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ConfigVulnerability",
        "description": "TS4: Lateral Movement via Admin Shares exploits Admin shares exposed.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 1..* — 0..* Vulnerability",
        "metamodelRelationship": "ThreatStep exploits Vulnerability",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts4-followedBy-ts5",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs2-ts4",
        "target": "cs2-ts5",
        "sourceLabel": "TS4: Lateral Movement via Admin Shares",
        "targetLabel": "TS5: Ransomware Execution",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS4: Lateral Movement via Admin Shares followedBy TS5: Ransomware Execution.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
        "metamodelRelationship": "ThreatStep followedBy ThreatStep",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts4-implements-t4",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs2-ts4",
        "target": "cs2-t4",
        "sourceLabel": "TS4: Lateral Movement via Admin Shares",
        "targetLabel": "T1021.002",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS4: Lateral Movement via Admin Shares implements T1021.002.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 1..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts5-compromises-asr2",
        "label": "compromises",
        "name": "compromises",
        "kind": "relationship",
        "source": "cs2-ts5",
        "target": "cs2-asr2",
        "sourceLabel": "TS5: Ransomware Execution",
        "targetLabel": "ASR2: Integrity of data",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "TS5: Ransomware Execution compromises ASR2: Integrity of data.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
        "metamodelRelationship": "ThreatStep compromises AssetSecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts5-targetsResource-cdata",
        "label": "targetsResource",
        "name": "targetsResource",
        "kind": "relationship",
        "source": "cs2-ts5",
        "target": "cs2-cdata",
        "sourceLabel": "TS5: Ransomware Execution",
        "targetLabel": "Client Data",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "Asset",
        "description": "TS5: Ransomware Execution targetsResource Client Data.",
        "sourceCardinality": "1",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 1 — 0..* Resource",
        "metamodelRelationship": "ThreatStep targetsResource Resource",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts5-targetsResource-edata",
        "label": "targetsResource",
        "name": "targetsResource",
        "kind": "relationship",
        "source": "cs2-ts5",
        "target": "cs2-edata",
        "sourceLabel": "TS5: Ransomware Execution",
        "targetLabel": "Employees Data",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "Asset",
        "description": "TS5: Ransomware Execution targetsResource Employees Data.",
        "sourceCardinality": "1",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 1 — 0..* Resource",
        "metamodelRelationship": "ThreatStep targetsResource Resource",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts5-implements-t5",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs2-ts5",
        "target": "cs2-t5",
        "sourceLabel": "TS5: Ransomware Execution",
        "targetLabel": "T1486",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS5: Ransomware Execution implements T1486.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 1..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-ts5-employs-cti",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "cs2-ts5",
        "target": "cs2-cti",
        "sourceLabel": "TS5: Ransomware Execution",
        "targetLabel": "Conti Instance",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "TS5: Ransomware Execution employs Conti Instance.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 1..* — 0..* AttackToolInstance",
        "metamodelRelationship": "ThreatStep employs AttackToolInstance",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-t1-exploitsVulnerability-hv",
        "label": "exploitsVulnerability",
        "name": "exploitsVulnerability",
        "kind": "relationship",
        "source": "cs2-t1",
        "target": "cs2-hv",
        "sourceLabel": "T1566.001",
        "targetLabel": "Prone to Phishing",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "HumanVulnerability",
        "description": "T1566.001 exploitsVulnerability Prone to Phishing.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..1",
        "cardinality": "TTP 1..* — 0..1 Vulnerability",
        "metamodelRelationship": "TTP exploitsVulnerability Vulnerability",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-t5-violates-integ",
        "label": "violates",
        "name": "violates",
        "kind": "relationship",
        "source": "cs2-t5",
        "target": "cs2-integ",
        "sourceLabel": "T1486",
        "targetLabel": "Integrity",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "T1486 violates Integrity.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "TTP 1..* — 1 SecurityRequirement",
        "metamodelRelationship": "TTP violates SecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-wdi-instanceOf-wd",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs2-wdi",
        "target": "cs2-wd",
        "sourceLabel": "Weaponized Document",
        "targetLabel": "Office Document",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "Weaponized Document instanceOf Office Document.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "AttackToolInstance 1..* — 1 AttackTool",
        "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-wdi-deploys-bli",
        "label": "deploys",
        "name": "deploys",
        "kind": "relationship",
        "source": "cs2-wdi",
        "target": "cs2-bli",
        "sourceLabel": "Weaponized Document",
        "targetLabel": "BazarLoader Instance",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "Weaponized Document deploys BazarLoader Instance.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "AttackToolInstance 0..* — 0..* AttackToolInstance",
        "metamodelRelationship": "AttackToolInstance deploys AttackToolInstance",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-bli-instanceOf-bl",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs2-bli",
        "target": "cs2-bl",
        "sourceLabel": "BazarLoader Instance",
        "targetLabel": "BazarLoader",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "BazarLoader Instance instanceOf BazarLoader.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "AttackToolInstance 1..* — 1 AttackTool",
        "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs2-cti-instanceOf-ct",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs2-cti",
        "target": "cs2-ct",
        "sourceLabel": "Conti Instance",
        "targetLabel": "Conti",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "Conti Instance instanceOf Conti.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "AttackToolInstance 1..* — 1 AttackTool",
        "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
        "matchedMetamodelRelationship": true
      }
    }
  ]
};
