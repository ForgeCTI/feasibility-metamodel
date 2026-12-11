const caseData = {
  "metadata": {
    "id": "cs4",
    "title": "CS4 — Attack against government data and services",
    "shortTitle": "Attack against government data and services",
    "description": "Inspired by MITRE ATT&CK Campaign C0038, attributed to the Iranian state-sponsored group HomeLand Justice, this case study models an attack against a government organization. The actor exploits a vulnerability of a public-facing SharePoint instance on N1 (TS1), installs a web shell (TS2), reaches the mail server (N2) to exfiltrate sensitive emails (TS3), and deploys ransomware on N1 (TS4). Hence, the attack compromises both confidentiality (BR1 and ASR1) and availability (BR2 and ASR3), exercising threat steps that target multiple security requirements.",
    "references": [
      "https://attack.mitre.org/campaigns/C0038/"
    ],
    "subtitle": "Instance of the metamodel (Supplementary Material, Section S4). Click a threat step to inspect its precondition and feasibility outcome.",
    "source": "Supplementary Material, Section S4 (Figure and Table for CS4)",
    "determinants": [
      "D1",
      "D2",
      "D4",
      "D6",
      "D7"
    ],
    "patterns": [
      "P1",
      "P2",
      "P3",
      "P4"
    ],
    "variant": {
      "description": "The external exposure of N1 is not inventoried",
      "affectedStep": "TS1 (T1190)",
      "outcome": "Undetermined",
      "changedSteps": 4,
      "explanation": "The inbound connection is missing within an incomplete part of the instance"
    },
    "steps": [
      {
        "step": "TS1",
        "technique": "T1190",
        "precondition": "An application instance whose version is in the range affected by a software vulnerability runs on a node targeted by an inbound connection on a port it uses",
        "satisfyingEntities": "SharePoint instance, CVE-2019-0604, N1, inbound connection",
        "original": "feasible",
        "variant": "undetermined"
      },
      {
        "step": "TS2",
        "technique": "T1505.003",
        "precondition": "Foothold on a node running a web server application instance",
        "satisfyingEntities": "N1, SharePoint instance",
        "original": "feasible",
        "variant": "undetermined"
      },
      {
        "step": "TS3",
        "technique": "T1048.003",
        "precondition": "Foothold on a node with an internal connection to the node hosting the targeted data, which has an outbound connection to the Internet",
        "satisfyingEntities": "N1, connection N1→N2, N2, emails, outbound connection",
        "original": "feasible",
        "variant": "undetermined"
      },
      {
        "step": "TS4",
        "technique": "T1486",
        "precondition": "Foothold on a node hosting the targeted data; no control countering the technique protects the node",
        "satisfyingEntities": "N1, Data",
        "original": "feasible",
        "variant": "undetermined"
      }
    ]
  },
  "nodes": [
    {
      "data": {
        "id": "cs4-org",
        "name": "Government of Albania",
        "label": "Government of Albania",
        "metamodelEntity": "Organization",
        "description": "Government of Albania is an instance of the Organization entity. The administrative domain under analysis. It manages one or more infrastructures, defines the business requirements that must be guaranteed, operates in one or more economic sectors, and is based in at least one country.",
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
            "id": "cs4-org-basedIn-al",
            "label": "basedIn",
            "name": "basedIn",
            "kind": "relationship",
            "source": "cs4-org",
            "target": "cs4-al",
            "sourceLabel": "Government of Albania",
            "targetLabel": "Albania",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "HomeCountry",
            "description": "Government of Albania basedIn Albania.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* HomeCountry",
            "metamodelRelationship": "Organization basedIn HomeCountry",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-org-operatesIn-gov",
            "label": "operatesIn",
            "name": "operatesIn",
            "kind": "relationship",
            "source": "cs4-org",
            "target": "cs4-gov",
            "sourceLabel": "Government of Albania",
            "targetLabel": "Government",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Sector",
            "description": "Government of Albania operatesIn Government.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* Sector",
            "metamodelRelationship": "Organization operatesIn Sector",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-org-hasBusinessRequirement-br1",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "cs4-org",
            "target": "cs4-br1",
            "sourceLabel": "Government of Albania",
            "targetLabel": "BR1: Sensitive data must remain secure",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "Government of Albania hasBusinessRequirement BR1: Sensitive data must remain secure.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* BusinessRequirement",
            "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-org-hasBusinessRequirement-br2",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "cs4-org",
            "target": "cs4-br2",
            "sourceLabel": "Government of Albania",
            "targetLabel": "BR2: Services and data must remain available 24/7",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "Government of Albania hasBusinessRequirement BR2: Services and data must remain available 24/7.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* BusinessRequirement",
            "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-org-manages-infra",
            "label": "manages",
            "name": "manages",
            "kind": "relationship",
            "source": "cs4-org",
            "target": "cs4-infra",
            "sourceLabel": "Government of Albania",
            "targetLabel": "Service Infra",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Infrastructure",
            "description": "Government of Albania manages Service Infra.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* Infrastructure",
            "metamodelRelationship": "Organization manages Infrastructure",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": []
      },
      "position": {
        "x": 848.8,
        "y": -1122.2
      }
    },
    {
      "data": {
        "id": "cs4-al",
        "name": "Albania",
        "label": "Albania",
        "metamodelEntity": "HomeCountry",
        "description": "Albania is an instance of the HomeCountry entity. Country in which the organization is based (e.g., the UK). Matched against the countries on which a campaign focuses to assess campaign relevance.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "possibleSourcesOfInformation": [
          "ISO 3166 country codes",
          "Official institutional sources. The basedIn relation of the organization is instance-specific and can be derived from official company records and regulatory filings"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs4-org-basedIn-al",
            "label": "basedIn",
            "name": "basedIn",
            "kind": "relationship",
            "source": "cs4-org",
            "target": "cs4-al",
            "sourceLabel": "Government of Albania",
            "targetLabel": "Albania",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "HomeCountry",
            "description": "Government of Albania basedIn Albania.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* HomeCountry",
            "metamodelRelationship": "Organization basedIn HomeCountry",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-camp-focusesOn-al",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "cs4-camp",
            "target": "cs4-al",
            "sourceLabel": "Campaign against the Albanian government",
            "targetLabel": "Albania",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "HomeCountry",
            "description": "Campaign against the Albanian government focusesOn Albania.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* HomeCountry",
            "metamodelRelationship": "Campaign focusesOn HomeCountry",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 663.4,
        "y": -959.1
      }
    },
    {
      "data": {
        "id": "cs4-gov",
        "name": "Government",
        "label": "Government",
        "metamodelEntity": "Sector",
        "description": "Government is an instance of the Sector entity. Economic sector in which the organization operates (e.g., defense, finance). Matched against the sectors on which a campaign focuses to assess campaign relevance (determinant D1).",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "possibleSourcesOfInformation": [
          "NACE, NAICS, or SIC taxonomies",
          "Sector reports",
          "Regulatory guidance",
          "CTI reports about sector targeting",
          "ISAC or CERT advisories"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs4-org-operatesIn-gov",
            "label": "operatesIn",
            "name": "operatesIn",
            "kind": "relationship",
            "source": "cs4-org",
            "target": "cs4-gov",
            "sourceLabel": "Government of Albania",
            "targetLabel": "Government",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Sector",
            "description": "Government of Albania operatesIn Government.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* Sector",
            "metamodelRelationship": "Organization operatesIn Sector",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-camp-focusesOn-gov",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "cs4-camp",
            "target": "cs4-gov",
            "sourceLabel": "Campaign against the Albanian government",
            "targetLabel": "Government",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "Sector",
            "description": "Campaign against the Albanian government focusesOn Government.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* Sector",
            "metamodelRelationship": "Campaign focusesOn Sector",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 479.3,
        "y": -959.1
      }
    },
    {
      "data": {
        "id": "cs4-br1",
        "name": "BR1: Sensitive data must remain secure",
        "label": "BR1: Sensitive data must remain secure",
        "metamodelEntity": "BusinessRequirement",
        "description": "BR1: Sensitive data must remain secure is an instance of the BusinessRequirement entity. Mission-critical requirement that the organization must guarantee (e.g., the confidentiality of the attachments and emails stored in users' inboxes). It drives one or more asset security requirements.",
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
            "id": "cs4-br1-drivesSecurityRequirement-asr1",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs4-br1",
            "target": "cs4-asr1",
            "sourceLabel": "BR1: Sensitive data must remain secure",
            "targetLabel": "ASR1: Data confidentiality",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR1: Sensitive data must remain secure drivesSecurityRequirement ASR1: Data confidentiality.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-org-hasBusinessRequirement-br1",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "cs4-org",
            "target": "cs4-br1",
            "sourceLabel": "Government of Albania",
            "targetLabel": "BR1: Sensitive data must remain secure",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "Government of Albania hasBusinessRequirement BR1: Sensitive data must remain secure.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* BusinessRequirement",
            "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 954.2,
        "y": -850
      }
    },
    {
      "data": {
        "id": "cs4-br2",
        "name": "BR2: Services and data must remain available 24/7",
        "label": "BR2: Services and data must remain available 24/7",
        "metamodelEntity": "BusinessRequirement",
        "description": "BR2: Services and data must remain available 24/7 is an instance of the BusinessRequirement entity. Mission-critical requirement that the organization must guarantee (e.g., the confidentiality of the attachments and emails stored in users' inboxes). It drives one or more asset security requirements.",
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
            "id": "cs4-br2-drivesSecurityRequirement-asr2",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs4-br2",
            "target": "cs4-asr2",
            "sourceLabel": "BR2: Services and data must remain available 24/7",
            "targetLabel": "ASR2: Availability of services",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR2: Services and data must remain available 24/7 drivesSecurityRequirement ASR2: Availability of services.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-br2-drivesSecurityRequirement-asr3",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs4-br2",
            "target": "cs4-asr3",
            "sourceLabel": "BR2: Services and data must remain available 24/7",
            "targetLabel": "ASR3: Availability of data",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR2: Services and data must remain available 24/7 drivesSecurityRequirement ASR3: Availability of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-org-hasBusinessRequirement-br2",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "cs4-org",
            "target": "cs4-br2",
            "sourceLabel": "Government of Albania",
            "targetLabel": "BR2: Services and data must remain available 24/7",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "Government of Albania hasBusinessRequirement BR2: Services and data must remain available 24/7.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* BusinessRequirement",
            "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1203.4,
        "y": -380.7
      }
    },
    {
      "data": {
        "id": "cs4-asr1",
        "name": "ASR1: Data confidentiality",
        "label": "ASR1: Data confidentiality",
        "metamodelEntity": "AssetSecurityRequirement",
        "description": "ASR1: Data confidentiality is an instance of the AssetSecurityRequirement entity. Application of a security requirement (confidentiality, integrity, or availability) to a mission-critical resource, i.e., an asset. Threat steps may compromise it, which links feasible steps to the business requirements they threaten (determinant D7, pattern P4).",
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
            "id": "cs4-asr1-implementationOf-conf",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs4-asr1",
            "target": "cs4-conf",
            "sourceLabel": "ASR1: Data confidentiality",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR1: Data confidentiality implementationOf Confidentiality.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-br1-drivesSecurityRequirement-asr1",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs4-br1",
            "target": "cs4-asr1",
            "sourceLabel": "BR1: Sensitive data must remain secure",
            "targetLabel": "ASR1: Data confidentiality",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR1: Sensitive data must remain secure drivesSecurityRequirement ASR1: Data confidentiality.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-emails-hasSecurityRequirement-asr1",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs4-emails",
            "target": "cs4-asr1",
            "sourceLabel": "Emails",
            "targetLabel": "ASR1: Data confidentiality",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Emails hasSecurityRequirement ASR1: Data confidentiality.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts3-compromises-asr1",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs4-ts3",
            "target": "cs4-asr1",
            "sourceLabel": "TS3: Email exfiltration",
            "targetLabel": "ASR1: Data confidentiality",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS3: Email exfiltration compromises ASR1: Data confidentiality. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
            "metamodelRelationship": "ThreatStep compromises AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": true
          }
        ]
      },
      "position": {
        "x": 951.7,
        "y": -380.7
      }
    },
    {
      "data": {
        "id": "cs4-asr2",
        "name": "ASR2: Availability of services",
        "label": "ASR2: Availability of services",
        "metamodelEntity": "AssetSecurityRequirement",
        "description": "ASR2: Availability of services is an instance of the AssetSecurityRequirement entity. Application of a security requirement (confidentiality, integrity, or availability) to a mission-critical resource, i.e., an asset. Threat steps may compromise it, which links feasible steps to the business requirements they threaten (determinant D7, pattern P4).",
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
            "id": "cs4-asr2-implementationOf-avail",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs4-asr2",
            "target": "cs4-avail",
            "sourceLabel": "ASR2: Availability of services",
            "targetLabel": "Availability",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR2: Availability of services implementationOf Availability.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-br2-drivesSecurityRequirement-asr2",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs4-br2",
            "target": "cs4-asr2",
            "sourceLabel": "BR2: Services and data must remain available 24/7",
            "targetLabel": "ASR2: Availability of services",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR2: Services and data must remain available 24/7 drivesSecurityRequirement ASR2: Availability of services.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-svc-hasSecurityRequirement-asr2",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs4-svc",
            "target": "cs4-asr2",
            "sourceLabel": "Government services",
            "targetLabel": "ASR2: Availability of services",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Government services hasSecurityRequirement ASR2: Availability of services.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1124.7,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs4-asr3",
        "name": "ASR3: Availability of data",
        "label": "ASR3: Availability of data",
        "metamodelEntity": "AssetSecurityRequirement",
        "description": "ASR3: Availability of data is an instance of the AssetSecurityRequirement entity. Application of a security requirement (confidentiality, integrity, or availability) to a mission-critical resource, i.e., an asset. Threat steps may compromise it, which links feasible steps to the business requirements they threaten (determinant D7, pattern P4).",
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
            "id": "cs4-asr3-implementationOf-avail",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs4-asr3",
            "target": "cs4-avail",
            "sourceLabel": "ASR3: Availability of data",
            "targetLabel": "Availability",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR3: Availability of data implementationOf Availability.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-br2-drivesSecurityRequirement-asr3",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs4-br2",
            "target": "cs4-asr3",
            "sourceLabel": "BR2: Services and data must remain available 24/7",
            "targetLabel": "ASR3: Availability of data",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR2: Services and data must remain available 24/7 drivesSecurityRequirement ASR3: Availability of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-data-hasSecurityRequirement-asr3",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs4-data",
            "target": "cs4-asr3",
            "sourceLabel": "Data",
            "targetLabel": "ASR3: Availability of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Data hasSecurityRequirement ASR3: Availability of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts4-compromises-asr3",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs4-ts4",
            "target": "cs4-asr3",
            "sourceLabel": "TS4: File encryption",
            "targetLabel": "ASR3: Availability of data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS4: File encryption compromises ASR3: Availability of data. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
            "metamodelRelationship": "ThreatStep compromises AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": true
          }
        ]
      },
      "position": {
        "x": 1643,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs4-conf",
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
            "id": "cs4-asr1-implementationOf-conf",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs4-asr1",
            "target": "cs4-conf",
            "sourceLabel": "ASR1: Data confidentiality",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR1: Data confidentiality implementationOf Confidentiality.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-t3-violates-conf",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs4-t3",
            "target": "cs4-conf",
            "sourceLabel": "T1048.003",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1048.003 violates Confidentiality.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "TTP 0..* — 0..* SecurityRequirement",
            "metamodelRelationship": "TTP violates SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1341.1,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs4-avail",
        "name": "Availability",
        "label": "Availability",
        "metamodelEntity": "SecurityRequirement",
        "description": "Availability is an instance of the SecurityRequirement entity. Generic security property: confidentiality, integrity, or availability. Asset security requirements are implementations of it, and TTPs violate it.",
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
            "id": "cs4-asr2-implementationOf-avail",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs4-asr2",
            "target": "cs4-avail",
            "sourceLabel": "ASR2: Availability of services",
            "targetLabel": "Availability",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR2: Availability of services implementationOf Availability.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-asr3-implementationOf-avail",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs4-asr3",
            "target": "cs4-avail",
            "sourceLabel": "ASR3: Availability of data",
            "targetLabel": "Availability",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR3: Availability of data implementationOf Availability.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-t4-violates-avail",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs4-t4",
            "target": "cs4-avail",
            "sourceLabel": "T1486",
            "targetLabel": "Availability",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1486 violates Availability.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "TTP 0..* — 0..* SecurityRequirement",
            "metamodelRelationship": "TTP violates SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1643,
        "y": -31.6
      }
    },
    {
      "data": {
        "id": "cs4-infra",
        "name": "Service Infra",
        "label": "Service Infra",
        "metamodelEntity": "Infrastructure",
        "description": "Service Infra is an instance of the Infrastructure entity. A technical environment managed by the organization (e.g., production or development). It aggregates the nodes it is made of and the users who use it.",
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
            "id": "cs4-infra-madeBy-n1",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs4-infra",
            "target": "cs4-n1",
            "sourceLabel": "Service Infra",
            "targetLabel": "N1: Web Server",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Service Infra madeBy N1: Web Server.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-infra-madeBy-n2",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs4-infra",
            "target": "cs4-n2",
            "sourceLabel": "Service Infra",
            "targetLabel": "N2: Mail Server",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Service Infra madeBy N2: Mail Server.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-infra-usedBy-u1",
            "label": "usedBy",
            "name": "usedBy",
            "kind": "relationship",
            "source": "cs4-infra",
            "target": "cs4-u1",
            "sourceLabel": "Service Infra",
            "targetLabel": "U1: Employee",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "User",
            "description": "Service Infra usedBy U1: Employee.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1..* — 1..* User",
            "metamodelRelationship": "Infrastructure usedBy User",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-org-manages-infra",
            "label": "manages",
            "name": "manages",
            "kind": "relationship",
            "source": "cs4-org",
            "target": "cs4-infra",
            "sourceLabel": "Government of Albania",
            "targetLabel": "Service Infra",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Infrastructure",
            "description": "Government of Albania manages Service Infra.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* Infrastructure",
            "metamodelRelationship": "Organization manages Infrastructure",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 811.6,
        "y": -959.1
      }
    },
    {
      "data": {
        "id": "cs4-n1",
        "name": "N1: Web Server",
        "label": "N1: Web Server",
        "metamodelEntity": "Node",
        "description": "N1: Web Server is an instance of the Node entity. Addressable computational or networked unit, such as a host, virtual machine, or container. It hosts resources, exposes ports, runs an operating system instance, and is the source or destination of connections. An attacker foothold on a node is not a separate fact: it follows from the feasible threat steps whose matches include the node.",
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
            "id": "cs4-n1-hasNodeType-nt",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-nt",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Web Application Server",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "N1: Web Server hasNodeType Web Application Server.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Node 0..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-n1-runsApp-spi",
            "label": "runsApp",
            "name": "runsApp",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-spi",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "SharePoint Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N1: Web Server runsApp SharePoint Instance.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "metamodelRelationship": "Node runsApp ApplicationInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-n1-hostsResource-data",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-data",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Data",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N1: Web Server hostsResource Data.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-n1-isDestination-cin",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-cin",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Internet -> N1",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Web Server isDestination Internet -> N1.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isDestination Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-n1-exposesPort-p443",
            "label": "exposesPort",
            "name": "exposesPort",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-p443",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Port",
            "description": "N1: Web Server exposesPort 443/TCP.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Port",
            "metamodelRelationship": "Node exposesPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-n1-isSource-cmail",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-cmail",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "N1 -> N2",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Web Server isSource N1 -> N2.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-n1-hostsResource-spi",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-spi",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "SharePoint Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N1: Web Server hostsResource SharePoint Instance.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-n1-hostsResource-svc",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-svc",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Government services",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N1: Web Server hostsResource Government services.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-infra-madeBy-n1",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs4-infra",
            "target": "cs4-n1",
            "sourceLabel": "Service Infra",
            "targetLabel": "N1: Web Server",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Service Infra madeBy N1: Web Server.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 549.3,
        "y": -740.3
      }
    },
    {
      "data": {
        "id": "cs4-n2",
        "name": "N2: Mail Server",
        "label": "N2: Mail Server",
        "metamodelEntity": "Node",
        "description": "N2: Mail Server is an instance of the Node entity. Addressable computational or networked unit, such as a host, virtual machine, or container. It hosts resources, exposes ports, runs an operating system instance, and is the source or destination of connections. An attacker foothold on a node is not a separate fact: it follows from the feasible threat steps whose matches include the node.",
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
            "id": "cs4-n2-hostsResource-emails",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs4-n2",
            "target": "cs4-emails",
            "sourceLabel": "N2: Mail Server",
            "targetLabel": "Emails",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N2: Mail Server hostsResource Emails.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-n2-isDestination-cmail",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs4-n2",
            "target": "cs4-cmail",
            "sourceLabel": "N2: Mail Server",
            "targetLabel": "N1 -> N2",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Mail Server isDestination N1 -> N2.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isDestination Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-n2-isSource-cout",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs4-n2",
            "target": "cs4-cout",
            "sourceLabel": "N2: Mail Server",
            "targetLabel": "N2 -> Internet",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Mail Server isSource N2 -> Internet.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-n2-hasNodeType-nt2",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs4-n2",
            "target": "cs4-nt2",
            "sourceLabel": "N2: Mail Server",
            "targetLabel": "Mail server",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "N2: Mail Server hasNodeType Mail server.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Node 0..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-infra-madeBy-n2",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs4-infra",
            "target": "cs4-n2",
            "sourceLabel": "Service Infra",
            "targetLabel": "N2: Mail Server",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Service Infra madeBy N2: Mail Server.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 778.7,
        "y": -740.3
      }
    },
    {
      "data": {
        "id": "cs4-nt",
        "name": "Web Application Server",
        "label": "Web Application Server",
        "metamodelEntity": "NodeType",
        "description": "Web Application Server is an instance of the NodeType entity. Generic category of node, such as workstation, server, or container. Can be derived from general knowledge and frameworks such as MITRE D3FEND.",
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
            "id": "cs4-n1-hasNodeType-nt",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-nt",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Web Application Server",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "N1: Web Server hasNodeType Web Application Server.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Node 0..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 400.5,
        "y": -589.6
      }
    },
    {
      "data": {
        "id": "cs4-spi",
        "name": "SharePoint Instance",
        "label": "SharePoint Instance",
        "metamodelEntity": "ApplicationInstance",
        "description": "SharePoint Instance is an instance of the ApplicationInstance entity. Specific installed or deployed instance of an application (e.g., the mail client running on a workstation, a JBoss server on a web server). The fact that a software vulnerability affects it is inferred by matching affected versions against the inventory.",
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
        "attributes": [
          "version: affected version",
          "role: web server"
        ],
        "outgoingRelations": [
          {
            "id": "cs4-spi-uses-p443",
            "label": "uses",
            "name": "uses",
            "kind": "relationship",
            "source": "cs4-spi",
            "target": "cs4-p443",
            "sourceLabel": "SharePoint Instance",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Port",
            "description": "SharePoint Instance uses 443/TCP.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "ApplicationInstance 0..1 — 0..* Port",
            "metamodelRelationship": "ApplicationInstance uses Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-spi-instanceOf-sp",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs4-spi",
            "target": "cs4-sp",
            "sourceLabel": "SharePoint Instance",
            "targetLabel": "Microsoft SharePoint",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Application",
            "description": "SharePoint Instance instanceOf Microsoft SharePoint.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ApplicationInstance 0..* — 1 Application",
            "metamodelRelationship": "ApplicationInstance instanceOf Application",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-n1-runsApp-spi",
            "label": "runsApp",
            "name": "runsApp",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-spi",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "SharePoint Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N1: Web Server runsApp SharePoint Instance.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "metamodelRelationship": "Node runsApp ApplicationInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts1-targetsResource-spi",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs4-ts1",
            "target": "cs4-spi",
            "sourceLabel": "TS1: Exploitation of SharePoint",
            "targetLabel": "SharePoint Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "TS1: Exploitation of SharePoint targetsResource SharePoint Instance. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "cs4-n1-hostsResource-spi",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-spi",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "SharePoint Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N1: Web Server hostsResource SharePoint Instance.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2049.7,
        "y": -589.6
      }
    },
    {
      "data": {
        "id": "cs4-sp",
        "name": "Microsoft SharePoint",
        "label": "Microsoft SharePoint",
        "metamodelEntity": "Application",
        "description": "Microsoft SharePoint is an instance of the Application entity. Generic application product (e.g., Thunderbird, JBoss, SharePoint, Salesforce).",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Application portfolio catalogue",
          "Vendor documentation",
          "Software catalogues",
          "Product documentation",
          "Application classification taxonomies"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs4-spi-instanceOf-sp",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs4-spi",
            "target": "cs4-sp",
            "sourceLabel": "SharePoint Instance",
            "targetLabel": "Microsoft SharePoint",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Application",
            "description": "SharePoint Instance instanceOf Microsoft SharePoint.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ApplicationInstance 0..* — 1 Application",
            "metamodelRelationship": "ApplicationInstance instanceOf Application",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-cve-affects-sp",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs4-cve",
            "target": "cs4-sp",
            "sourceLabel": "CVE-2019-0604",
            "targetLabel": "Microsoft SharePoint",
            "sourceMetamodelEntity": "SoftwareVulnerability",
            "targetMetamodelEntity": "Application",
            "description": "CVE-2019-0604 affects Microsoft SharePoint.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "SoftwareVulnerability 0..* — 1..* Application",
            "metamodelRelationship": "SoftwareVulnerability affects Application",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2307.6,
        "y": -380.7
      }
    },
    {
      "data": {
        "id": "cs4-cve",
        "name": "CVE-2019-0604",
        "label": "CVE-2019-0604",
        "metamodelEntity": "SoftwareVulnerability",
        "description": "CVE-2019-0604 is an instance of the SoftwareVulnerability entity. Weakness rooted in software design or implementation (e.g., a CVE entry), linked to the affected operating systems or applications. The fact that it affects a specific instance is inferred knowledge.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "NVD/CVE",
          "Vendor advisories",
          "Software composition analysis tools",
          "Vulnerability scanner results",
          "Exploit databases",
          "Proof-of-concept repositories"
        ],
        "attributes": [
          "cve_id: CVE-2019-0604",
          "affected_versions: affected version"
        ],
        "outgoingRelations": [
          {
            "id": "cs4-cve-affects-sp",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs4-cve",
            "target": "cs4-sp",
            "sourceLabel": "CVE-2019-0604",
            "targetLabel": "Microsoft SharePoint",
            "sourceMetamodelEntity": "SoftwareVulnerability",
            "targetMetamodelEntity": "Application",
            "description": "CVE-2019-0604 affects Microsoft SharePoint.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "SoftwareVulnerability 0..* — 1..* Application",
            "metamodelRelationship": "SoftwareVulnerability affects Application",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-ts1-exploits-cve",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs4-ts1",
            "target": "cs4-cve",
            "sourceLabel": "TS1: Exploitation of SharePoint",
            "targetLabel": "CVE-2019-0604",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "SoftwareVulnerability",
            "description": "TS1: Exploitation of SharePoint exploits CVE-2019-0604.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-t1-exploitsVulnerability-cve",
            "label": "exploitsVulnerability",
            "name": "exploitsVulnerability",
            "kind": "relationship",
            "source": "cs4-t1",
            "target": "cs4-cve",
            "sourceLabel": "T1190",
            "targetLabel": "CVE-2019-0604",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SoftwareVulnerability",
            "description": "T1190 exploitsVulnerability CVE-2019-0604.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "TTP 0..* — 0..* Vulnerability",
            "metamodelRelationship": "TTP exploitsVulnerability Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2331.8,
        "y": -740.3
      }
    },
    {
      "data": {
        "id": "cs4-cin",
        "name": "Internet -> N1",
        "label": "Internet -> N1",
        "metamodelEntity": "Connection",
        "description": "Internet -> N1 is an instance of the Connection entity. Logical communication between endpoints, defining reachability. Each connection has a destination port and a scope: an internal connection links two nodes of the infrastructure; an inbound connection has only a destination node and represents reachability from outside (e.g., the Internet); an outbound connection has only a source node and represents the ability to reach external endpoints. The boundary of the infrastructure is therefore represented without a dedicated entity: an exposed port is reachable from outside only if an inbound connection targets it.",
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
          "scope: inbound"
        ],
        "outgoingRelations": [
          {
            "id": "cs4-cin-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs4-cin",
            "target": "cs4-p443",
            "sourceLabel": "Internet -> N1",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "Internet -> N1 hasDestinationPort 443/TCP.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Connection 0..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-n1-isDestination-cin",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-cin",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Internet -> N1",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Web Server isDestination Internet -> N1.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isDestination Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 214.5,
        "y": -589.6
      }
    },
    {
      "data": {
        "id": "cs4-p443",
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
        "attributes": [
          "number: 443",
          "protocol: tcp"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs4-spi-uses-p443",
            "label": "uses",
            "name": "uses",
            "kind": "relationship",
            "source": "cs4-spi",
            "target": "cs4-p443",
            "sourceLabel": "SharePoint Instance",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Port",
            "description": "SharePoint Instance uses 443/TCP.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "ApplicationInstance 0..1 — 0..* Port",
            "metamodelRelationship": "ApplicationInstance uses Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-cin-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs4-cin",
            "target": "cs4-p443",
            "sourceLabel": "Internet -> N1",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "Internet -> N1 hasDestinationPort 443/TCP.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Connection 0..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-n1-exposesPort-p443",
            "label": "exposesPort",
            "name": "exposesPort",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-p443",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Port",
            "description": "N1: Web Server exposesPort 443/TCP.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Port",
            "metamodelRelationship": "Node exposesPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 114.1,
        "y": -380.7
      }
    },
    {
      "data": {
        "id": "cs4-cmail",
        "name": "N1 -> N2",
        "label": "N1 -> N2",
        "metamodelEntity": "Connection",
        "description": "N1 -> N2 is an instance of the Connection entity. Logical communication between endpoints, defining reachability. Each connection has a destination port and a scope: an internal connection links two nodes of the infrastructure; an inbound connection has only a destination node and represents reachability from outside (e.g., the Internet); an outbound connection has only a source node and represents the ability to reach external endpoints. The boundary of the infrastructure is therefore represented without a dedicated entity: an exposed port is reachable from outside only if an inbound connection targets it.",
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
          "scope: internal"
        ],
        "outgoingRelations": [
          {
            "id": "cs4-cmail-hasDestinationPort-p25",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs4-cmail",
            "target": "cs4-p25",
            "sourceLabel": "N1 -> N2",
            "targetLabel": "25/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 -> N2 hasDestinationPort 25/TCP.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Connection 0..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-n1-isSource-cmail",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-cmail",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "N1 -> N2",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Web Server isSource N1 -> N2.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-n2-isDestination-cmail",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs4-n2",
            "target": "cs4-cmail",
            "sourceLabel": "N2: Mail Server",
            "targetLabel": "N1 -> N2",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Mail Server isDestination N1 -> N2.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isDestination Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 589,
        "y": -589.6
      }
    },
    {
      "data": {
        "id": "cs4-p25",
        "name": "25/TCP",
        "label": "25/TCP",
        "metamodelEntity": "Port",
        "description": "25/TCP is an instance of the Port entity. Addressable service access point exposed by a node, through which communication can be directed to a process or service. Required to represent preconditions involving exposure.",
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
        "attributes": [
          "number: 25",
          "protocol: tcp"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs4-cmail-hasDestinationPort-p25",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs4-cmail",
            "target": "cs4-p25",
            "sourceLabel": "N1 -> N2",
            "targetLabel": "25/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 -> N2 hasDestinationPort 25/TCP.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Connection 0..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 547.5,
        "y": -380.7
      }
    },
    {
      "data": {
        "id": "cs4-cout",
        "name": "N2 -> Internet",
        "label": "N2 -> Internet",
        "metamodelEntity": "Connection",
        "description": "N2 -> Internet is an instance of the Connection entity. Logical communication between endpoints, defining reachability. Each connection has a destination port and a scope: an internal connection links two nodes of the infrastructure; an inbound connection has only a destination node and represents reachability from outside (e.g., the Internet); an outbound connection has only a source node and represents the ability to reach external endpoints. The boundary of the infrastructure is therefore represented without a dedicated entity: an exposed port is reachable from outside only if an inbound connection targets it.",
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
          "scope: outbound"
        ],
        "outgoingRelations": [
          {
            "id": "cs4-cout-hasDestinationPort-p80",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs4-cout",
            "target": "cs4-p80",
            "sourceLabel": "N2 -> Internet",
            "targetLabel": "80/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N2 -> Internet hasDestinationPort 80/TCP.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Connection 0..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-n2-isSource-cout",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs4-n2",
            "target": "cs4-cout",
            "sourceLabel": "N2: Mail Server",
            "targetLabel": "N2 -> Internet",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Mail Server isSource N2 -> Internet.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 785.5,
        "y": -589.6
      }
    },
    {
      "data": {
        "id": "cs4-p80",
        "name": "80/TCP",
        "label": "80/TCP",
        "metamodelEntity": "Port",
        "description": "80/TCP is an instance of the Port entity. Addressable service access point exposed by a node, through which communication can be directed to a process or service. Required to represent preconditions involving exposure.",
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
        "attributes": [
          "number: 80",
          "protocol: tcp"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs4-cout-hasDestinationPort-p80",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs4-cout",
            "target": "cs4-p80",
            "sourceLabel": "N2 -> Internet",
            "targetLabel": "80/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N2 -> Internet hasDestinationPort 80/TCP.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Connection 0..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 731,
        "y": -380.7
      }
    },
    {
      "data": {
        "id": "cs4-emails",
        "name": "Emails",
        "label": "Emails",
        "metamodelEntity": "Asset",
        "description": "Emails is an instance of the Asset entity. A resource with an associated asset security requirement, i.e., a mission-critical resource (e.g., the emails stored on the mail server).",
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
            "id": "cs4-emails-hasSecurityRequirement-asr1",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs4-emails",
            "target": "cs4-asr1",
            "sourceLabel": "Emails",
            "targetLabel": "ASR1: Data confidentiality",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Emails hasSecurityRequirement ASR1: Data confidentiality.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-n2-hostsResource-emails",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs4-n2",
            "target": "cs4-emails",
            "sourceLabel": "N2: Mail Server",
            "targetLabel": "Emails",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N2: Mail Server hostsResource Emails.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts3-targetsResource-emails",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs4-ts3",
            "target": "cs4-emails",
            "sourceLabel": "TS3: Email exfiltration",
            "targetLabel": "Emails",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS3: Email exfiltration targetsResource Emails. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": true
          }
        ]
      },
      "position": {
        "x": 1137.7,
        "y": -589.6
      }
    },
    {
      "data": {
        "id": "cs4-data",
        "name": "Data",
        "label": "Data",
        "metamodelEntity": "Asset",
        "description": "Data is an instance of the Asset entity. A resource with an associated asset security requirement, i.e., a mission-critical resource (e.g., the emails stored on the mail server).",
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
            "id": "cs4-data-hasSecurityRequirement-asr3",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs4-data",
            "target": "cs4-asr3",
            "sourceLabel": "Data",
            "targetLabel": "ASR3: Availability of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Data hasSecurityRequirement ASR3: Availability of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-n1-hostsResource-data",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-data",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Data",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N1: Web Server hostsResource Data.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts4-targetsResource-data",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs4-ts4",
            "target": "cs4-data",
            "sourceLabel": "TS4: File encryption",
            "targetLabel": "Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS4: File encryption targetsResource Data. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": true
          }
        ]
      },
      "position": {
        "x": 1643,
        "y": -380.7
      }
    },
    {
      "data": {
        "id": "cs4-actor",
        "name": "Iranian Actor",
        "label": "Iranian Actor",
        "metamodelEntity": "ThreatActor",
        "description": "Iranian Actor is an instance of the ThreatActor entity. The entity that originated the threat (e.g., Star Blizzard). It may have aliases, may be related to an adversary group, initiates threats, and has an expertise.",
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
            "id": "cs4-actor-relatedTo-adv",
            "label": "relatedTo",
            "name": "relatedTo",
            "kind": "relationship",
            "source": "cs4-actor",
            "target": "cs4-adv",
            "sourceLabel": "Iranian Actor",
            "targetLabel": "HomeLand Justice",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Adversary",
            "description": "Iranian Actor relatedTo HomeLand Justice.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 1..* — 0..* Adversary",
            "metamodelRelationship": "ThreatActor relatedTo Adversary",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-actor-initiates-threat",
            "label": "initiates",
            "name": "initiates",
            "kind": "relationship",
            "source": "cs4-actor",
            "target": "cs4-threat",
            "sourceLabel": "Iranian Actor",
            "targetLabel": "Cyber attack against the Government of Albania",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Threat",
            "description": "Iranian Actor initiates Cyber attack against the Government of Albania.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 1 — 0..* Threat",
            "metamodelRelationship": "ThreatActor initiates Threat",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": []
      },
      "position": {
        "x": 2235.7,
        "y": -1448.9
      }
    },
    {
      "data": {
        "id": "cs4-adv",
        "name": "HomeLand Justice",
        "label": "HomeLand Justice",
        "metamodelEntity": "Adversary",
        "description": "HomeLand Justice is an instance of the Adversary entity. Adversary group or actor with which a threat actor is associated (e.g., foreign security services). Supports contextualization but does not determine feasibility on its own.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Threat actor profiles",
          "Attribution reports",
          "Incident reports",
          "Malware-family analyses",
          "CTI platform entities"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs4-adv-hasAdversaryType-advt",
            "label": "hasAdversaryType",
            "name": "hasAdversaryType",
            "kind": "relationship",
            "source": "cs4-adv",
            "target": "cs4-advt",
            "sourceLabel": "HomeLand Justice",
            "targetLabel": "State-sponsored Actor",
            "sourceMetamodelEntity": "Adversary",
            "targetMetamodelEntity": "AdversaryType",
            "description": "HomeLand Justice hasAdversaryType State-sponsored Actor.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Adversary 0..* — 1..* AdversaryType",
            "metamodelRelationship": "Adversary hasAdversaryType AdversaryType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-actor-relatedTo-adv",
            "label": "relatedTo",
            "name": "relatedTo",
            "kind": "relationship",
            "source": "cs4-actor",
            "target": "cs4-adv",
            "sourceLabel": "Iranian Actor",
            "targetLabel": "HomeLand Justice",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Adversary",
            "description": "Iranian Actor relatedTo HomeLand Justice.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 1..* — 0..* Adversary",
            "metamodelRelationship": "ThreatActor relatedTo Adversary",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2340.5,
        "y": -1297
      }
    },
    {
      "data": {
        "id": "cs4-advt",
        "name": "State-sponsored Actor",
        "label": "State-sponsored Actor",
        "metamodelEntity": "AdversaryType",
        "description": "State-sponsored Actor is an instance of the AdversaryType entity. Generic category of adversary, such as APT, state-sponsored actor, or cybercriminal.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Threat actor taxonomies",
          "CTI platform schemas",
          "Government threat reports",
          "Academic threat models",
          "Industry threat classifications"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs4-adv-hasAdversaryType-advt",
            "label": "hasAdversaryType",
            "name": "hasAdversaryType",
            "kind": "relationship",
            "source": "cs4-adv",
            "target": "cs4-advt",
            "sourceLabel": "HomeLand Justice",
            "targetLabel": "State-sponsored Actor",
            "sourceMetamodelEntity": "Adversary",
            "targetMetamodelEntity": "AdversaryType",
            "description": "HomeLand Justice hasAdversaryType State-sponsored Actor.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Adversary 0..* — 1..* AdversaryType",
            "metamodelRelationship": "Adversary hasAdversaryType AdversaryType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2340.5,
        "y": -1122.2
      }
    },
    {
      "data": {
        "id": "cs4-threat",
        "name": "Cyber attack against the Government of Albania",
        "label": "Cyber attack against the Government of Albania",
        "metamodelEntity": "Threat",
        "description": "Cyber attack against the Government of Albania is an instance of the Threat entity. Threat initiated by a threat actor (e.g., a phishing attack). A threat is a sequence of atomic threat steps and starts with its first step.",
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
            "id": "cs4-threat-partOf-camp",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "cs4-threat",
            "target": "cs4-camp",
            "sourceLabel": "Cyber attack against the Government of Albania",
            "targetLabel": "Campaign against the Albanian government",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "Campaign",
            "description": "Cyber attack against the Government of Albania partOf Campaign against the Albanian government.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..1",
            "cardinality": "Threat 1..* — 0..1 Campaign",
            "metamodelRelationship": "Threat partOf Campaign",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-threat-startsWith-ts1",
            "label": "startsWith",
            "name": "startsWith",
            "kind": "relationship",
            "source": "cs4-threat",
            "target": "cs4-ts1",
            "sourceLabel": "Cyber attack against the Government of Albania",
            "targetLabel": "TS1: Exploitation of SharePoint",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "ThreatStep",
            "description": "Cyber attack against the Government of Albania startsWith TS1: Exploitation of SharePoint.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Threat 0..* — 1..* ThreatStep",
            "metamodelRelationship": "Threat startsWith ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-actor-initiates-threat",
            "label": "initiates",
            "name": "initiates",
            "kind": "relationship",
            "source": "cs4-actor",
            "target": "cs4-threat",
            "sourceLabel": "Iranian Actor",
            "targetLabel": "Cyber attack against the Government of Albania",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Threat",
            "description": "Iranian Actor initiates Cyber attack against the Government of Albania.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 1 — 0..* Threat",
            "metamodelRelationship": "ThreatActor initiates Threat",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2132.8,
        "y": -1297
      }
    },
    {
      "data": {
        "id": "cs4-camp",
        "name": "Campaign against the Albanian government",
        "label": "Campaign against the Albanian government",
        "metamodelEntity": "Campaign",
        "description": "Campaign against the Albanian government is an instance of the Campaign entity. Coherent set of threats sharing operational intent, temporal continuity, or targeting characteristics. It may focus on sectors, countries, or international bodies (pattern P1).",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "CTI campaign reports",
          "Government or CERT advisories",
          "Threat intelligence platform records",
          "Incident reports linking multiple events"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs4-camp-focusesOn-gov",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "cs4-camp",
            "target": "cs4-gov",
            "sourceLabel": "Campaign against the Albanian government",
            "targetLabel": "Government",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "Sector",
            "description": "Campaign against the Albanian government focusesOn Government.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* Sector",
            "metamodelRelationship": "Campaign focusesOn Sector",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-camp-focusesOn-al",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "cs4-camp",
            "target": "cs4-al",
            "sourceLabel": "Campaign against the Albanian government",
            "targetLabel": "Albania",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "HomeCountry",
            "description": "Campaign against the Albanian government focusesOn Albania.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* HomeCountry",
            "metamodelRelationship": "Campaign focusesOn HomeCountry",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-threat-partOf-camp",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "cs4-threat",
            "target": "cs4-camp",
            "sourceLabel": "Cyber attack against the Government of Albania",
            "targetLabel": "Campaign against the Albanian government",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "Campaign",
            "description": "Cyber attack against the Government of Albania partOf Campaign against the Albanian government.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..1",
            "cardinality": "Threat 1..* — 0..1 Campaign",
            "metamodelRelationship": "Threat partOf Campaign",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 663.4,
        "y": -1122.2
      }
    },
    {
      "data": {
        "id": "cs4-ts1",
        "name": "TS1: Exploitation of SharePoint",
        "label": "TS1: Exploitation of SharePoint",
        "metamodelEntity": "ThreatStep",
        "description": "TS1: Exploitation of SharePoint is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
        "outgoingRelations": [
          {
            "id": "cs4-ts1-followedBy-ts2",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs4-ts1",
            "target": "cs4-ts2",
            "sourceLabel": "TS1: Exploitation of SharePoint",
            "targetLabel": "TS2: Webshell to maintain persistence",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS1: Exploitation of SharePoint followedBy TS2: Webshell to maintain persistence.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts1-implements-t1",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs4-ts1",
            "target": "cs4-t1",
            "sourceLabel": "TS1: Exploitation of SharePoint",
            "targetLabel": "T1190",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS1: Exploitation of SharePoint implements T1190.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts1-exploits-cve",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs4-ts1",
            "target": "cs4-cve",
            "sourceLabel": "TS1: Exploitation of SharePoint",
            "targetLabel": "CVE-2019-0604",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "SoftwareVulnerability",
            "description": "TS1: Exploitation of SharePoint exploits CVE-2019-0604.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts1-targetsResource-spi",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs4-ts1",
            "target": "cs4-spi",
            "sourceLabel": "TS1: Exploitation of SharePoint",
            "targetLabel": "SharePoint Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "TS1: Exploitation of SharePoint targetsResource SharePoint Instance. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-threat-startsWith-ts1",
            "label": "startsWith",
            "name": "startsWith",
            "kind": "relationship",
            "source": "cs4-threat",
            "target": "cs4-ts1",
            "sourceLabel": "Cyber attack against the Government of Albania",
            "targetLabel": "TS1: Exploitation of SharePoint",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "ThreatStep",
            "description": "Cyber attack against the Government of Albania startsWith TS1: Exploitation of SharePoint.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Threat 0..* — 1..* ThreatStep",
            "metamodelRelationship": "Threat startsWith ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "feasibility": {
          "step": "TS1",
          "technique": "T1190",
          "precondition": "An application instance whose version is in the range affected by a software vulnerability runs on a node targeted by an inbound connection on a port it uses",
          "satisfyingEntities": "SharePoint instance, CVE-2019-0604, N1, inbound connection",
          "original": "feasible",
          "variant": "undetermined"
        }
      },
      "position": {
        "x": 2148.3,
        "y": -1122.2
      }
    },
    {
      "data": {
        "id": "cs4-ts2",
        "name": "TS2: Webshell to maintain persistence",
        "label": "TS2: Webshell to maintain persistence",
        "metamodelEntity": "ThreatStep",
        "description": "TS2: Webshell to maintain persistence is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
        "outgoingRelations": [
          {
            "id": "cs4-ts2-followedBy-ts3",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs4-ts2",
            "target": "cs4-ts3",
            "sourceLabel": "TS2: Webshell to maintain persistence",
            "targetLabel": "TS3: Email exfiltration",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS2: Webshell to maintain persistence followedBy TS3: Email exfiltration.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts2-implements-t2",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs4-ts2",
            "target": "cs4-t2",
            "sourceLabel": "TS2: Webshell to maintain persistence",
            "targetLabel": "T1505.003",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS2: Webshell to maintain persistence implements T1505.003.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts2-employs-pki",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs4-ts2",
            "target": "cs4-pki",
            "sourceLabel": "TS2: Webshell to maintain persistence",
            "targetLabel": "pickers.aspx",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS2: Webshell to maintain persistence employs pickers.aspx.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-ts1-followedBy-ts2",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs4-ts1",
            "target": "cs4-ts2",
            "sourceLabel": "TS1: Exploitation of SharePoint",
            "targetLabel": "TS2: Webshell to maintain persistence",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS1: Exploitation of SharePoint followedBy TS2: Webshell to maintain persistence.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "feasibility": {
          "step": "TS2",
          "technique": "T1505.003",
          "precondition": "Foothold on a node running a web server application instance",
          "satisfyingEntities": "N1, SharePoint instance",
          "original": "feasible",
          "variant": "undetermined"
        }
      },
      "position": {
        "x": 1918.3,
        "y": -959.1
      }
    },
    {
      "data": {
        "id": "cs4-ts3",
        "name": "TS3: Email exfiltration",
        "label": "TS3: Email exfiltration",
        "metamodelEntity": "ThreatStep",
        "description": "TS3: Email exfiltration is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
        "outgoingRelations": [
          {
            "id": "cs4-ts3-followedBy-ts4",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs4-ts3",
            "target": "cs4-ts4",
            "sourceLabel": "TS3: Email exfiltration",
            "targetLabel": "TS4: File encryption",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS3: Email exfiltration followedBy TS4: File encryption.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts3-implements-t3",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs4-ts3",
            "target": "cs4-t3",
            "sourceLabel": "TS3: Email exfiltration",
            "targetLabel": "T1048.003",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS3: Email exfiltration implements T1048.003.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts3-targetsResource-emails",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs4-ts3",
            "target": "cs4-emails",
            "sourceLabel": "TS3: Email exfiltration",
            "targetLabel": "Emails",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS3: Email exfiltration targetsResource Emails. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "cs4-ts3-compromises-asr1",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs4-ts3",
            "target": "cs4-asr1",
            "sourceLabel": "TS3: Email exfiltration",
            "targetLabel": "ASR1: Data confidentiality",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS3: Email exfiltration compromises ASR1: Data confidentiality. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
            "metamodelRelationship": "ThreatStep compromises AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-ts2-followedBy-ts3",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs4-ts2",
            "target": "cs4-ts3",
            "sourceLabel": "TS2: Webshell to maintain persistence",
            "targetLabel": "TS3: Email exfiltration",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS2: Webshell to maintain persistence followedBy TS3: Email exfiltration.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "feasibility": {
          "step": "TS3",
          "technique": "T1048.003",
          "precondition": "Foothold on a node with an internal connection to the node hosting the targeted data, which has an outbound connection to the Internet",
          "satisfyingEntities": "N1, connection N1→N2, N2, emails, outbound connection",
          "original": "feasible",
          "variant": "undetermined"
        }
      },
      "position": {
        "x": 1737.2,
        "y": -740.3
      }
    },
    {
      "data": {
        "id": "cs4-ts4",
        "name": "TS4: File encryption",
        "label": "TS4: File encryption",
        "metamodelEntity": "ThreatStep",
        "description": "TS4: File encryption is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
        "outgoingRelations": [
          {
            "id": "cs4-ts4-implements-t4",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs4-ts4",
            "target": "cs4-t4",
            "sourceLabel": "TS4: File encryption",
            "targetLabel": "T1486",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS4: File encryption implements T1486.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts4-employs-mel",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs4-ts4",
            "target": "cs4-mel",
            "sourceLabel": "TS4: File encryption",
            "targetLabel": "Mellona.exe",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS4: File encryption employs Mellona.exe.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-ts4-targetsResource-data",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs4-ts4",
            "target": "cs4-data",
            "sourceLabel": "TS4: File encryption",
            "targetLabel": "Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS4: File encryption targetsResource Data. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "cs4-ts4-compromises-asr3",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs4-ts4",
            "target": "cs4-asr3",
            "sourceLabel": "TS4: File encryption",
            "targetLabel": "ASR3: Availability of data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS4: File encryption compromises ASR3: Availability of data. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
            "metamodelRelationship": "ThreatStep compromises AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-ts3-followedBy-ts4",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs4-ts3",
            "target": "cs4-ts4",
            "sourceLabel": "TS3: Email exfiltration",
            "targetLabel": "TS4: File encryption",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS3: Email exfiltration followedBy TS4: File encryption.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "feasibility": {
          "step": "TS4",
          "technique": "T1486",
          "precondition": "Foothold on a node hosting the targeted data; no control countering the technique protects the node",
          "satisfyingEntities": "N1, Data",
          "original": "feasible",
          "variant": "undetermined"
        }
      },
      "position": {
        "x": 1886,
        "y": -589.6
      }
    },
    {
      "data": {
        "id": "cs4-t1",
        "name": "T1190",
        "label": "T1190",
        "metamodelEntity": "TTP",
        "description": "T1190 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
        "attributes": [
          "external_id: T1190"
        ],
        "outgoingRelations": [
          {
            "id": "cs4-t1-exploitsVulnerability-cve",
            "label": "exploitsVulnerability",
            "name": "exploitsVulnerability",
            "kind": "relationship",
            "source": "cs4-t1",
            "target": "cs4-cve",
            "sourceLabel": "T1190",
            "targetLabel": "CVE-2019-0604",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SoftwareVulnerability",
            "description": "T1190 exploitsVulnerability CVE-2019-0604.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "TTP 0..* — 0..* Vulnerability",
            "metamodelRelationship": "TTP exploitsVulnerability Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-ts1-implements-t1",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs4-ts1",
            "target": "cs4-t1",
            "sourceLabel": "TS1: Exploitation of SharePoint",
            "targetLabel": "T1190",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS1: Exploitation of SharePoint implements T1190.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2264.2,
        "y": -959.1
      }
    },
    {
      "data": {
        "id": "cs4-t2",
        "name": "T1505.003",
        "label": "T1505.003",
        "metamodelEntity": "TTP",
        "description": "T1505.003 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
        "attributes": [
          "external_id: T1505.003"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs4-ts2-implements-t2",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs4-ts2",
            "target": "cs4-t2",
            "sourceLabel": "TS2: Webshell to maintain persistence",
            "targetLabel": "T1505.003",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS2: Webshell to maintain persistence implements T1505.003.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1879.2,
        "y": -740.3
      }
    },
    {
      "data": {
        "id": "cs4-t3",
        "name": "T1048.003",
        "label": "T1048.003",
        "metamodelEntity": "TTP",
        "description": "T1048.003 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
        "attributes": [
          "external_id: T1048.003"
        ],
        "outgoingRelations": [
          {
            "id": "cs4-t3-violates-conf",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs4-t3",
            "target": "cs4-conf",
            "sourceLabel": "T1048.003",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1048.003 violates Confidentiality.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "TTP 0..* — 0..* SecurityRequirement",
            "metamodelRelationship": "TTP violates SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-ts3-implements-t3",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs4-ts3",
            "target": "cs4-t3",
            "sourceLabel": "TS3: Email exfiltration",
            "targetLabel": "T1048.003",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS3: Email exfiltration implements T1048.003.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1354.1,
        "y": -491
      }
    },
    {
      "data": {
        "id": "cs4-t4",
        "name": "T1486",
        "label": "T1486",
        "metamodelEntity": "TTP",
        "description": "T1486 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
        "attributes": [
          "external_id: T1486"
        ],
        "outgoingRelations": [
          {
            "id": "cs4-t4-violates-avail",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs4-t4",
            "target": "cs4-avail",
            "sourceLabel": "T1486",
            "targetLabel": "Availability",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1486 violates Availability.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "TTP 0..* — 0..* SecurityRequirement",
            "metamodelRelationship": "TTP violates SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-ts4-implements-t4",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs4-ts4",
            "target": "cs4-t4",
            "sourceLabel": "TS4: File encryption",
            "targetLabel": "T1486",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS4: File encryption implements T1486.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1960.4,
        "y": -270.3
      }
    },
    {
      "data": {
        "id": "cs4-pki",
        "name": "pickers.aspx",
        "label": "pickers.aspx",
        "metamodelEntity": "AttackToolInstance",
        "description": "pickers.aspx is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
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
            "id": "cs4-pki-instanceOf-aspx",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs4-pki",
            "target": "cs4-aspx",
            "sourceLabel": "pickers.aspx",
            "targetLabel": "ASPX File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "pickers.aspx instanceOf ASPX File.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-ts2-employs-pki",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs4-ts2",
            "target": "cs4-pki",
            "sourceLabel": "TS2: Webshell to maintain persistence",
            "targetLabel": "pickers.aspx",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS2: Webshell to maintain persistence employs pickers.aspx.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2036.7,
        "y": -740.3
      }
    },
    {
      "data": {
        "id": "cs4-aspx",
        "name": "ASPX File",
        "label": "ASPX File",
        "metamodelEntity": "AttackTool",
        "description": "ASPX File is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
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
            "id": "cs4-pki-instanceOf-aspx",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs4-pki",
            "target": "cs4-aspx",
            "sourceLabel": "pickers.aspx",
            "targetLabel": "ASPX File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "pickers.aspx instanceOf ASPX File.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2209.7,
        "y": -589.6
      }
    },
    {
      "data": {
        "id": "cs4-mel",
        "name": "Mellona.exe",
        "label": "Mellona.exe",
        "metamodelEntity": "AttackToolInstance",
        "description": "Mellona.exe is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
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
            "id": "cs4-mel-deploys-gox",
            "label": "deploys",
            "name": "deploys",
            "kind": "relationship",
            "source": "cs4-mel",
            "target": "cs4-gox",
            "sourceLabel": "Mellona.exe",
            "targetLabel": "GoXml.exe",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "Mellona.exe deploys GoXml.exe.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "AttackToolInstance deploys AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-mel-instanceOf-pe",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs4-mel",
            "target": "cs4-pe",
            "sourceLabel": "Mellona.exe",
            "targetLabel": "PE File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Mellona.exe instanceOf PE File.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-ts4-employs-mel",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs4-ts4",
            "target": "cs4-mel",
            "sourceLabel": "TS4: File encryption",
            "targetLabel": "Mellona.exe",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS4: File encryption employs Mellona.exe.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2124.1,
        "y": -380.7
      }
    },
    {
      "data": {
        "id": "cs4-gox",
        "name": "GoXml.exe",
        "label": "GoXml.exe",
        "metamodelEntity": "AttackToolInstance",
        "description": "GoXml.exe is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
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
            "id": "cs4-gox-instanceOf-pe",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs4-gox",
            "target": "cs4-pe",
            "sourceLabel": "GoXml.exe",
            "targetLabel": "PE File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "GoXml.exe instanceOf PE File.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-mel-deploys-gox",
            "label": "deploys",
            "name": "deploys",
            "kind": "relationship",
            "source": "cs4-mel",
            "target": "cs4-gox",
            "sourceLabel": "Mellona.exe",
            "targetLabel": "GoXml.exe",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "Mellona.exe deploys GoXml.exe.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "AttackToolInstance deploys AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2261.8,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs4-pe",
        "name": "PE File",
        "label": "PE File",
        "metamodelEntity": "AttackTool",
        "description": "PE File is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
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
            "id": "cs4-mel-instanceOf-pe",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs4-mel",
            "target": "cs4-pe",
            "sourceLabel": "Mellona.exe",
            "targetLabel": "PE File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Mellona.exe instanceOf PE File.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs4-gox-instanceOf-pe",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs4-gox",
            "target": "cs4-pe",
            "sourceLabel": "GoXml.exe",
            "targetLabel": "PE File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "GoXml.exe instanceOf PE File.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2128.5,
        "y": -31.6
      }
    },
    {
      "data": {
        "id": "cs4-u1",
        "name": "U1: Employee",
        "label": "U1: Employee",
        "metamodelEntity": "User",
        "description": "U1: Employee is an instance of the User entity. Human actor who uses the infrastructure, such as an employee, and authenticates through accounts. A user may have several accounts.",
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
            "id": "cs4-u1-hasUserType-ut",
            "label": "hasUserType",
            "name": "hasUserType",
            "kind": "relationship",
            "source": "cs4-u1",
            "target": "cs4-ut",
            "sourceLabel": "U1: Employee",
            "targetLabel": "Employee",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "UserType",
            "description": "U1: Employee hasUserType Employee.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "User 0..* — 1 UserType",
            "metamodelRelationship": "User hasUserType UserType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-infra-usedBy-u1",
            "label": "usedBy",
            "name": "usedBy",
            "kind": "relationship",
            "source": "cs4-infra",
            "target": "cs4-u1",
            "sourceLabel": "Service Infra",
            "targetLabel": "U1: Employee",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "User",
            "description": "Service Infra usedBy U1: Employee.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1..* — 1..* User",
            "metamodelRelationship": "Infrastructure usedBy User",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1027,
        "y": -1005
      }
    },
    {
      "data": {
        "id": "cs4-ut",
        "name": "Employee",
        "label": "Employee",
        "metamodelEntity": "UserType",
        "description": "Employee is an instance of the UserType entity. Generic category of user, such as employee, contractor, or administrator.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "IAM role catalogue",
          "HR job-family definitions",
          "RBAC or ABAC models",
          "Privileged access policy",
          "Access-control standards"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs4-u1-hasUserType-ut",
            "label": "hasUserType",
            "name": "hasUserType",
            "kind": "relationship",
            "source": "cs4-u1",
            "target": "cs4-ut",
            "sourceLabel": "U1: Employee",
            "targetLabel": "Employee",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "UserType",
            "description": "U1: Employee hasUserType Employee.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "User 0..* — 1 UserType",
            "metamodelRelationship": "User hasUserType UserType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1147,
        "y": -935
      }
    },
    {
      "data": {
        "id": "cs4-nt2",
        "name": "Mail server",
        "label": "Mail server",
        "metamodelEntity": "NodeType",
        "description": "Mail server is an instance of the NodeType entity. Generic category of node, such as workstation, server, or container. Can be derived from general knowledge and frameworks such as MITRE D3FEND.",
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
            "id": "cs4-n2-hasNodeType-nt2",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs4-n2",
            "target": "cs4-nt2",
            "sourceLabel": "N2: Mail Server",
            "targetLabel": "Mail server",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "N2: Mail Server hasNodeType Mail server.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Node 0..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 899,
        "y": -670
      }
    },
    {
      "data": {
        "id": "cs4-svc",
        "name": "Government services",
        "label": "Government services",
        "metamodelEntity": "Asset",
        "description": "Government services is an instance of the Asset entity. A resource with an associated asset security requirement, i.e., a mission-critical resource (e.g., the emails stored on the mail server).",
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
            "id": "cs4-svc-hasSecurityRequirement-asr2",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs4-svc",
            "target": "cs4-asr2",
            "sourceLabel": "Government services",
            "targetLabel": "ASR2: Availability of services",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Government services hasSecurityRequirement ASR2: Availability of services.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs4-n1-hostsResource-svc",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs4-n1",
            "target": "cs4-svc",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Government services",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N1: Web Server hostsResource Government services.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 931,
        "y": -508
      }
    }
  ],
  "edges": [
    {
      "data": {
        "id": "cs4-org-basedIn-al",
        "label": "basedIn",
        "name": "basedIn",
        "kind": "relationship",
        "source": "cs4-org",
        "target": "cs4-al",
        "sourceLabel": "Government of Albania",
        "targetLabel": "Albania",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "HomeCountry",
        "description": "Government of Albania basedIn Albania.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Organization 0..* — 1..* HomeCountry",
        "metamodelRelationship": "Organization basedIn HomeCountry",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-org-operatesIn-gov",
        "label": "operatesIn",
        "name": "operatesIn",
        "kind": "relationship",
        "source": "cs4-org",
        "target": "cs4-gov",
        "sourceLabel": "Government of Albania",
        "targetLabel": "Government",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "Sector",
        "description": "Government of Albania operatesIn Government.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Organization 0..* — 1..* Sector",
        "metamodelRelationship": "Organization operatesIn Sector",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-org-hasBusinessRequirement-br1",
        "label": "hasBusinessRequirement",
        "name": "hasBusinessRequirement",
        "kind": "relationship",
        "source": "cs4-org",
        "target": "cs4-br1",
        "sourceLabel": "Government of Albania",
        "targetLabel": "BR1: Sensitive data must remain secure",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "BusinessRequirement",
        "description": "Government of Albania hasBusinessRequirement BR1: Sensitive data must remain secure.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Organization 1 — 1..* BusinessRequirement",
        "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-org-hasBusinessRequirement-br2",
        "label": "hasBusinessRequirement",
        "name": "hasBusinessRequirement",
        "kind": "relationship",
        "source": "cs4-org",
        "target": "cs4-br2",
        "sourceLabel": "Government of Albania",
        "targetLabel": "BR2: Services and data must remain available 24/7",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "BusinessRequirement",
        "description": "Government of Albania hasBusinessRequirement BR2: Services and data must remain available 24/7.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Organization 1 — 1..* BusinessRequirement",
        "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-br1-drivesSecurityRequirement-asr1",
        "label": "drivesSecurityRequirement",
        "name": "drivesSecurityRequirement",
        "kind": "relationship",
        "source": "cs4-br1",
        "target": "cs4-asr1",
        "sourceLabel": "BR1: Sensitive data must remain secure",
        "targetLabel": "ASR1: Data confidentiality",
        "sourceMetamodelEntity": "BusinessRequirement",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "BR1: Sensitive data must remain secure drivesSecurityRequirement ASR1: Data confidentiality.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-br2-drivesSecurityRequirement-asr2",
        "label": "drivesSecurityRequirement",
        "name": "drivesSecurityRequirement",
        "kind": "relationship",
        "source": "cs4-br2",
        "target": "cs4-asr2",
        "sourceLabel": "BR2: Services and data must remain available 24/7",
        "targetLabel": "ASR2: Availability of services",
        "sourceMetamodelEntity": "BusinessRequirement",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "BR2: Services and data must remain available 24/7 drivesSecurityRequirement ASR2: Availability of services.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-br2-drivesSecurityRequirement-asr3",
        "label": "drivesSecurityRequirement",
        "name": "drivesSecurityRequirement",
        "kind": "relationship",
        "source": "cs4-br2",
        "target": "cs4-asr3",
        "sourceLabel": "BR2: Services and data must remain available 24/7",
        "targetLabel": "ASR3: Availability of data",
        "sourceMetamodelEntity": "BusinessRequirement",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "BR2: Services and data must remain available 24/7 drivesSecurityRequirement ASR3: Availability of data.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-asr1-implementationOf-conf",
        "label": "implementationOf",
        "name": "implementationOf",
        "kind": "relationship",
        "source": "cs4-asr1",
        "target": "cs4-conf",
        "sourceLabel": "ASR1: Data confidentiality",
        "targetLabel": "Confidentiality",
        "sourceMetamodelEntity": "AssetSecurityRequirement",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "ASR1: Data confidentiality implementationOf Confidentiality.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
        "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-asr2-implementationOf-avail",
        "label": "implementationOf",
        "name": "implementationOf",
        "kind": "relationship",
        "source": "cs4-asr2",
        "target": "cs4-avail",
        "sourceLabel": "ASR2: Availability of services",
        "targetLabel": "Availability",
        "sourceMetamodelEntity": "AssetSecurityRequirement",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "ASR2: Availability of services implementationOf Availability.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
        "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-asr3-implementationOf-avail",
        "label": "implementationOf",
        "name": "implementationOf",
        "kind": "relationship",
        "source": "cs4-asr3",
        "target": "cs4-avail",
        "sourceLabel": "ASR3: Availability of data",
        "targetLabel": "Availability",
        "sourceMetamodelEntity": "AssetSecurityRequirement",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "ASR3: Availability of data implementationOf Availability.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
        "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-emails-hasSecurityRequirement-asr1",
        "label": "hasSecurityRequirement",
        "name": "hasSecurityRequirement",
        "kind": "relationship",
        "source": "cs4-emails",
        "target": "cs4-asr1",
        "sourceLabel": "Emails",
        "targetLabel": "ASR1: Data confidentiality",
        "sourceMetamodelEntity": "Asset",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Emails hasSecurityRequirement ASR1: Data confidentiality.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-data-hasSecurityRequirement-asr3",
        "label": "hasSecurityRequirement",
        "name": "hasSecurityRequirement",
        "kind": "relationship",
        "source": "cs4-data",
        "target": "cs4-asr3",
        "sourceLabel": "Data",
        "targetLabel": "ASR3: Availability of data",
        "sourceMetamodelEntity": "Asset",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Data hasSecurityRequirement ASR3: Availability of data.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-org-manages-infra",
        "label": "manages",
        "name": "manages",
        "kind": "relationship",
        "source": "cs4-org",
        "target": "cs4-infra",
        "sourceLabel": "Government of Albania",
        "targetLabel": "Service Infra",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "Infrastructure",
        "description": "Government of Albania manages Service Infra.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Organization 1 — 1..* Infrastructure",
        "metamodelRelationship": "Organization manages Infrastructure",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-infra-madeBy-n1",
        "label": "madeBy",
        "name": "madeBy",
        "kind": "relationship",
        "source": "cs4-infra",
        "target": "cs4-n1",
        "sourceLabel": "Service Infra",
        "targetLabel": "N1: Web Server",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "Node",
        "description": "Service Infra madeBy N1: Web Server.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Infrastructure 1 — 1..* Node",
        "metamodelRelationship": "Infrastructure madeBy Node",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-infra-madeBy-n2",
        "label": "madeBy",
        "name": "madeBy",
        "kind": "relationship",
        "source": "cs4-infra",
        "target": "cs4-n2",
        "sourceLabel": "Service Infra",
        "targetLabel": "N2: Mail Server",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "Node",
        "description": "Service Infra madeBy N2: Mail Server.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Infrastructure 1 — 1..* Node",
        "metamodelRelationship": "Infrastructure madeBy Node",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-n1-hasNodeType-nt",
        "label": "hasNodeType",
        "name": "hasNodeType",
        "kind": "relationship",
        "source": "cs4-n1",
        "target": "cs4-nt",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "Web Application Server",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "NodeType",
        "description": "N1: Web Server hasNodeType Web Application Server.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "Node 0..* — 1 NodeType",
        "metamodelRelationship": "Node hasNodeType NodeType",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-n1-runsApp-spi",
        "label": "runsApp",
        "name": "runsApp",
        "kind": "relationship",
        "source": "cs4-n1",
        "target": "cs4-spi",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "SharePoint Instance",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "N1: Web Server runsApp SharePoint Instance.",
        "sourceCardinality": "1",
        "targetCardinality": "0..*",
        "cardinality": "Node 1 — 0..* ApplicationInstance",
        "metamodelRelationship": "Node runsApp ApplicationInstance",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-spi-uses-p443",
        "label": "uses",
        "name": "uses",
        "kind": "relationship",
        "source": "cs4-spi",
        "target": "cs4-p443",
        "sourceLabel": "SharePoint Instance",
        "targetLabel": "443/TCP",
        "sourceMetamodelEntity": "ApplicationInstance",
        "targetMetamodelEntity": "Port",
        "description": "SharePoint Instance uses 443/TCP.",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "ApplicationInstance 0..1 — 0..* Port",
        "metamodelRelationship": "ApplicationInstance uses Port",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-n1-hostsResource-data",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs4-n1",
        "target": "cs4-data",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "Data",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Asset",
        "description": "N1: Web Server hostsResource Data.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "Node 1..* — 1..* Resource",
        "metamodelRelationship": "Node hostsResource Resource",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-n2-hostsResource-emails",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs4-n2",
        "target": "cs4-emails",
        "sourceLabel": "N2: Mail Server",
        "targetLabel": "Emails",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Asset",
        "description": "N2: Mail Server hostsResource Emails.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "Node 1..* — 1..* Resource",
        "metamodelRelationship": "Node hostsResource Resource",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-spi-instanceOf-sp",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs4-spi",
        "target": "cs4-sp",
        "sourceLabel": "SharePoint Instance",
        "targetLabel": "Microsoft SharePoint",
        "sourceMetamodelEntity": "ApplicationInstance",
        "targetMetamodelEntity": "Application",
        "description": "SharePoint Instance instanceOf Microsoft SharePoint.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "ApplicationInstance 0..* — 1 Application",
        "metamodelRelationship": "ApplicationInstance instanceOf Application",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-cve-affects-sp",
        "label": "affects",
        "name": "affects",
        "kind": "relationship",
        "source": "cs4-cve",
        "target": "cs4-sp",
        "sourceLabel": "CVE-2019-0604",
        "targetLabel": "Microsoft SharePoint",
        "sourceMetamodelEntity": "SoftwareVulnerability",
        "targetMetamodelEntity": "Application",
        "description": "CVE-2019-0604 affects Microsoft SharePoint.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "SoftwareVulnerability 0..* — 1..* Application",
        "metamodelRelationship": "SoftwareVulnerability affects Application",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-n1-isDestination-cin",
        "label": "isDestination",
        "name": "isDestination",
        "kind": "relationship",
        "source": "cs4-n1",
        "target": "cs4-cin",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "Internet -> N1",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N1: Web Server isDestination Internet -> N1.",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "metamodelRelationship": "Node isDestination Connection",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-cin-hasDestinationPort-p443",
        "label": "hasDestinationPort",
        "name": "hasDestinationPort",
        "kind": "relationship",
        "source": "cs4-cin",
        "target": "cs4-p443",
        "sourceLabel": "Internet -> N1",
        "targetLabel": "443/TCP",
        "sourceMetamodelEntity": "Connection",
        "targetMetamodelEntity": "Port",
        "description": "Internet -> N1 hasDestinationPort 443/TCP.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "Connection 0..* — 1 Port",
        "metamodelRelationship": "Connection hasDestinationPort Port",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-n1-exposesPort-p443",
        "label": "exposesPort",
        "name": "exposesPort",
        "kind": "relationship",
        "source": "cs4-n1",
        "target": "cs4-p443",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "443/TCP",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Port",
        "description": "N1: Web Server exposesPort 443/TCP.",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Port",
        "metamodelRelationship": "Node exposesPort Port",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-n1-isSource-cmail",
        "label": "isSource",
        "name": "isSource",
        "kind": "relationship",
        "source": "cs4-n1",
        "target": "cs4-cmail",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "N1 -> N2",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N1: Web Server isSource N1 -> N2.",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "metamodelRelationship": "Node isSource Connection",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-n2-isDestination-cmail",
        "label": "isDestination",
        "name": "isDestination",
        "kind": "relationship",
        "source": "cs4-n2",
        "target": "cs4-cmail",
        "sourceLabel": "N2: Mail Server",
        "targetLabel": "N1 -> N2",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N2: Mail Server isDestination N1 -> N2.",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "metamodelRelationship": "Node isDestination Connection",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-cmail-hasDestinationPort-p25",
        "label": "hasDestinationPort",
        "name": "hasDestinationPort",
        "kind": "relationship",
        "source": "cs4-cmail",
        "target": "cs4-p25",
        "sourceLabel": "N1 -> N2",
        "targetLabel": "25/TCP",
        "sourceMetamodelEntity": "Connection",
        "targetMetamodelEntity": "Port",
        "description": "N1 -> N2 hasDestinationPort 25/TCP.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "Connection 0..* — 1 Port",
        "metamodelRelationship": "Connection hasDestinationPort Port",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-n2-isSource-cout",
        "label": "isSource",
        "name": "isSource",
        "kind": "relationship",
        "source": "cs4-n2",
        "target": "cs4-cout",
        "sourceLabel": "N2: Mail Server",
        "targetLabel": "N2 -> Internet",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N2: Mail Server isSource N2 -> Internet.",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "metamodelRelationship": "Node isSource Connection",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-cout-hasDestinationPort-p80",
        "label": "hasDestinationPort",
        "name": "hasDestinationPort",
        "kind": "relationship",
        "source": "cs4-cout",
        "target": "cs4-p80",
        "sourceLabel": "N2 -> Internet",
        "targetLabel": "80/TCP",
        "sourceMetamodelEntity": "Connection",
        "targetMetamodelEntity": "Port",
        "description": "N2 -> Internet hasDestinationPort 80/TCP.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "Connection 0..* — 1 Port",
        "metamodelRelationship": "Connection hasDestinationPort Port",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-actor-relatedTo-adv",
        "label": "relatedTo",
        "name": "relatedTo",
        "kind": "relationship",
        "source": "cs4-actor",
        "target": "cs4-adv",
        "sourceLabel": "Iranian Actor",
        "targetLabel": "HomeLand Justice",
        "sourceMetamodelEntity": "ThreatActor",
        "targetMetamodelEntity": "Adversary",
        "description": "Iranian Actor relatedTo HomeLand Justice.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatActor 1..* — 0..* Adversary",
        "metamodelRelationship": "ThreatActor relatedTo Adversary",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-adv-hasAdversaryType-advt",
        "label": "hasAdversaryType",
        "name": "hasAdversaryType",
        "kind": "relationship",
        "source": "cs4-adv",
        "target": "cs4-advt",
        "sourceLabel": "HomeLand Justice",
        "targetLabel": "State-sponsored Actor",
        "sourceMetamodelEntity": "Adversary",
        "targetMetamodelEntity": "AdversaryType",
        "description": "HomeLand Justice hasAdversaryType State-sponsored Actor.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Adversary 0..* — 1..* AdversaryType",
        "metamodelRelationship": "Adversary hasAdversaryType AdversaryType",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-actor-initiates-threat",
        "label": "initiates",
        "name": "initiates",
        "kind": "relationship",
        "source": "cs4-actor",
        "target": "cs4-threat",
        "sourceLabel": "Iranian Actor",
        "targetLabel": "Cyber attack against the Government of Albania",
        "sourceMetamodelEntity": "ThreatActor",
        "targetMetamodelEntity": "Threat",
        "description": "Iranian Actor initiates Cyber attack against the Government of Albania.",
        "sourceCardinality": "1",
        "targetCardinality": "0..*",
        "cardinality": "ThreatActor 1 — 0..* Threat",
        "metamodelRelationship": "ThreatActor initiates Threat",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-threat-partOf-camp",
        "label": "partOf",
        "name": "partOf",
        "kind": "relationship",
        "source": "cs4-threat",
        "target": "cs4-camp",
        "sourceLabel": "Cyber attack against the Government of Albania",
        "targetLabel": "Campaign against the Albanian government",
        "sourceMetamodelEntity": "Threat",
        "targetMetamodelEntity": "Campaign",
        "description": "Cyber attack against the Government of Albania partOf Campaign against the Albanian government.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..1",
        "cardinality": "Threat 1..* — 0..1 Campaign",
        "metamodelRelationship": "Threat partOf Campaign",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-camp-focusesOn-gov",
        "label": "focusesOn",
        "name": "focusesOn",
        "kind": "relationship",
        "source": "cs4-camp",
        "target": "cs4-gov",
        "sourceLabel": "Campaign against the Albanian government",
        "targetLabel": "Government",
        "sourceMetamodelEntity": "Campaign",
        "targetMetamodelEntity": "Sector",
        "description": "Campaign against the Albanian government focusesOn Government.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "Campaign 0..* — 0..* Sector",
        "metamodelRelationship": "Campaign focusesOn Sector",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-camp-focusesOn-al",
        "label": "focusesOn",
        "name": "focusesOn",
        "kind": "relationship",
        "source": "cs4-camp",
        "target": "cs4-al",
        "sourceLabel": "Campaign against the Albanian government",
        "targetLabel": "Albania",
        "sourceMetamodelEntity": "Campaign",
        "targetMetamodelEntity": "HomeCountry",
        "description": "Campaign against the Albanian government focusesOn Albania.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "Campaign 0..* — 0..* HomeCountry",
        "metamodelRelationship": "Campaign focusesOn HomeCountry",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-threat-startsWith-ts1",
        "label": "startsWith",
        "name": "startsWith",
        "kind": "relationship",
        "source": "cs4-threat",
        "target": "cs4-ts1",
        "sourceLabel": "Cyber attack against the Government of Albania",
        "targetLabel": "TS1: Exploitation of SharePoint",
        "sourceMetamodelEntity": "Threat",
        "targetMetamodelEntity": "ThreatStep",
        "description": "Cyber attack against the Government of Albania startsWith TS1: Exploitation of SharePoint.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Threat 0..* — 1..* ThreatStep",
        "metamodelRelationship": "Threat startsWith ThreatStep",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-ts1-followedBy-ts2",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs4-ts1",
        "target": "cs4-ts2",
        "sourceLabel": "TS1: Exploitation of SharePoint",
        "targetLabel": "TS2: Webshell to maintain persistence",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS1: Exploitation of SharePoint followedBy TS2: Webshell to maintain persistence.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
        "metamodelRelationship": "ThreatStep followedBy ThreatStep",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-ts2-followedBy-ts3",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs4-ts2",
        "target": "cs4-ts3",
        "sourceLabel": "TS2: Webshell to maintain persistence",
        "targetLabel": "TS3: Email exfiltration",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS2: Webshell to maintain persistence followedBy TS3: Email exfiltration.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
        "metamodelRelationship": "ThreatStep followedBy ThreatStep",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-ts3-followedBy-ts4",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs4-ts3",
        "target": "cs4-ts4",
        "sourceLabel": "TS3: Email exfiltration",
        "targetLabel": "TS4: File encryption",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS3: Email exfiltration followedBy TS4: File encryption.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
        "metamodelRelationship": "ThreatStep followedBy ThreatStep",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-ts1-implements-t1",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs4-ts1",
        "target": "cs4-t1",
        "sourceLabel": "TS1: Exploitation of SharePoint",
        "targetLabel": "T1190",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS1: Exploitation of SharePoint implements T1190.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 0..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-ts2-implements-t2",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs4-ts2",
        "target": "cs4-t2",
        "sourceLabel": "TS2: Webshell to maintain persistence",
        "targetLabel": "T1505.003",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS2: Webshell to maintain persistence implements T1505.003.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 0..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-ts3-implements-t3",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs4-ts3",
        "target": "cs4-t3",
        "sourceLabel": "TS3: Email exfiltration",
        "targetLabel": "T1048.003",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS3: Email exfiltration implements T1048.003.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 0..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-ts4-implements-t4",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs4-ts4",
        "target": "cs4-t4",
        "sourceLabel": "TS4: File encryption",
        "targetLabel": "T1486",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS4: File encryption implements T1486.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 0..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-ts1-exploits-cve",
        "label": "exploits",
        "name": "exploits",
        "kind": "relationship",
        "source": "cs4-ts1",
        "target": "cs4-cve",
        "sourceLabel": "TS1: Exploitation of SharePoint",
        "targetLabel": "CVE-2019-0604",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "SoftwareVulnerability",
        "description": "TS1: Exploitation of SharePoint exploits CVE-2019-0604.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
        "metamodelRelationship": "ThreatStep exploits Vulnerability",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-t1-exploitsVulnerability-cve",
        "label": "exploitsVulnerability",
        "name": "exploitsVulnerability",
        "kind": "relationship",
        "source": "cs4-t1",
        "target": "cs4-cve",
        "sourceLabel": "T1190",
        "targetLabel": "CVE-2019-0604",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "SoftwareVulnerability",
        "description": "T1190 exploitsVulnerability CVE-2019-0604.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "TTP 0..* — 0..* Vulnerability",
        "metamodelRelationship": "TTP exploitsVulnerability Vulnerability",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-ts1-targetsResource-spi",
        "label": "targetsResource",
        "name": "targetsResource",
        "kind": "relationship",
        "source": "cs4-ts1",
        "target": "cs4-spi",
        "sourceLabel": "TS1: Exploitation of SharePoint",
        "targetLabel": "SharePoint Instance",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "TS1: Exploitation of SharePoint targetsResource SharePoint Instance. Inferred from the match of the feasible step.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* Resource",
        "metamodelRelationship": "ThreatStep targetsResource Resource",
        "matchedMetamodelRelationship": true,
        "inferred": true
      }
    },
    {
      "data": {
        "id": "cs4-ts2-employs-pki",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "cs4-ts2",
        "target": "cs4-pki",
        "sourceLabel": "TS2: Webshell to maintain persistence",
        "targetLabel": "pickers.aspx",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "TS2: Webshell to maintain persistence employs pickers.aspx.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* AttackToolInstance",
        "metamodelRelationship": "ThreatStep employs AttackToolInstance",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-pki-instanceOf-aspx",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs4-pki",
        "target": "cs4-aspx",
        "sourceLabel": "pickers.aspx",
        "targetLabel": "ASPX File",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "pickers.aspx instanceOf ASPX File.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
        "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-ts3-targetsResource-emails",
        "label": "targetsResource",
        "name": "targetsResource",
        "kind": "relationship",
        "source": "cs4-ts3",
        "target": "cs4-emails",
        "sourceLabel": "TS3: Email exfiltration",
        "targetLabel": "Emails",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "Asset",
        "description": "TS3: Email exfiltration targetsResource Emails. Inferred from the match of the feasible step.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* Resource",
        "metamodelRelationship": "ThreatStep targetsResource Resource",
        "matchedMetamodelRelationship": true,
        "inferred": true
      }
    },
    {
      "data": {
        "id": "cs4-ts3-compromises-asr1",
        "label": "compromises",
        "name": "compromises",
        "kind": "relationship",
        "source": "cs4-ts3",
        "target": "cs4-asr1",
        "sourceLabel": "TS3: Email exfiltration",
        "targetLabel": "ASR1: Data confidentiality",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "TS3: Email exfiltration compromises ASR1: Data confidentiality. Inferred from the match of the feasible step.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
        "metamodelRelationship": "ThreatStep compromises AssetSecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": true
      }
    },
    {
      "data": {
        "id": "cs4-t3-violates-conf",
        "label": "violates",
        "name": "violates",
        "kind": "relationship",
        "source": "cs4-t3",
        "target": "cs4-conf",
        "sourceLabel": "T1048.003",
        "targetLabel": "Confidentiality",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "T1048.003 violates Confidentiality.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "TTP 0..* — 0..* SecurityRequirement",
        "metamodelRelationship": "TTP violates SecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-ts4-employs-mel",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "cs4-ts4",
        "target": "cs4-mel",
        "sourceLabel": "TS4: File encryption",
        "targetLabel": "Mellona.exe",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "TS4: File encryption employs Mellona.exe.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* AttackToolInstance",
        "metamodelRelationship": "ThreatStep employs AttackToolInstance",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-mel-deploys-gox",
        "label": "deploys",
        "name": "deploys",
        "kind": "relationship",
        "source": "cs4-mel",
        "target": "cs4-gox",
        "sourceLabel": "Mellona.exe",
        "targetLabel": "GoXml.exe",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "Mellona.exe deploys GoXml.exe.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "AttackToolInstance 0..* — 0..* AttackToolInstance",
        "metamodelRelationship": "AttackToolInstance deploys AttackToolInstance",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-mel-instanceOf-pe",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs4-mel",
        "target": "cs4-pe",
        "sourceLabel": "Mellona.exe",
        "targetLabel": "PE File",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "Mellona.exe instanceOf PE File.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
        "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-gox-instanceOf-pe",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs4-gox",
        "target": "cs4-pe",
        "sourceLabel": "GoXml.exe",
        "targetLabel": "PE File",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "GoXml.exe instanceOf PE File.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
        "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-ts4-targetsResource-data",
        "label": "targetsResource",
        "name": "targetsResource",
        "kind": "relationship",
        "source": "cs4-ts4",
        "target": "cs4-data",
        "sourceLabel": "TS4: File encryption",
        "targetLabel": "Data",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "Asset",
        "description": "TS4: File encryption targetsResource Data. Inferred from the match of the feasible step.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* Resource",
        "metamodelRelationship": "ThreatStep targetsResource Resource",
        "matchedMetamodelRelationship": true,
        "inferred": true
      }
    },
    {
      "data": {
        "id": "cs4-ts4-compromises-asr3",
        "label": "compromises",
        "name": "compromises",
        "kind": "relationship",
        "source": "cs4-ts4",
        "target": "cs4-asr3",
        "sourceLabel": "TS4: File encryption",
        "targetLabel": "ASR3: Availability of data",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "TS4: File encryption compromises ASR3: Availability of data. Inferred from the match of the feasible step.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
        "metamodelRelationship": "ThreatStep compromises AssetSecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": true
      }
    },
    {
      "data": {
        "id": "cs4-t4-violates-avail",
        "label": "violates",
        "name": "violates",
        "kind": "relationship",
        "source": "cs4-t4",
        "target": "cs4-avail",
        "sourceLabel": "T1486",
        "targetLabel": "Availability",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "T1486 violates Availability.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "TTP 0..* — 0..* SecurityRequirement",
        "metamodelRelationship": "TTP violates SecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-infra-usedBy-u1",
        "label": "usedBy",
        "name": "usedBy",
        "kind": "relationship",
        "source": "cs4-infra",
        "target": "cs4-u1",
        "sourceLabel": "Service Infra",
        "targetLabel": "U1: Employee",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "User",
        "description": "Service Infra usedBy U1: Employee.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "Infrastructure 1..* — 1..* User",
        "metamodelRelationship": "Infrastructure usedBy User",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-u1-hasUserType-ut",
        "label": "hasUserType",
        "name": "hasUserType",
        "kind": "relationship",
        "source": "cs4-u1",
        "target": "cs4-ut",
        "sourceLabel": "U1: Employee",
        "targetLabel": "Employee",
        "sourceMetamodelEntity": "User",
        "targetMetamodelEntity": "UserType",
        "description": "U1: Employee hasUserType Employee.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "User 0..* — 1 UserType",
        "metamodelRelationship": "User hasUserType UserType",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-n2-hasNodeType-nt2",
        "label": "hasNodeType",
        "name": "hasNodeType",
        "kind": "relationship",
        "source": "cs4-n2",
        "target": "cs4-nt2",
        "sourceLabel": "N2: Mail Server",
        "targetLabel": "Mail server",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "NodeType",
        "description": "N2: Mail Server hasNodeType Mail server.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "Node 0..* — 1 NodeType",
        "metamodelRelationship": "Node hasNodeType NodeType",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-n1-hostsResource-spi",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs4-n1",
        "target": "cs4-spi",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "SharePoint Instance",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "N1: Web Server hostsResource SharePoint Instance.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "Node 1..* — 1..* Resource",
        "metamodelRelationship": "Node hostsResource Resource",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-n1-hostsResource-svc",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs4-n1",
        "target": "cs4-svc",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "Government services",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Asset",
        "description": "N1: Web Server hostsResource Government services.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "Node 1..* — 1..* Resource",
        "metamodelRelationship": "Node hostsResource Resource",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs4-svc-hasSecurityRequirement-asr2",
        "label": "hasSecurityRequirement",
        "name": "hasSecurityRequirement",
        "kind": "relationship",
        "source": "cs4-svc",
        "target": "cs4-asr2",
        "sourceLabel": "Government services",
        "targetLabel": "ASR2: Availability of services",
        "sourceMetamodelEntity": "Asset",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Government services hasSecurityRequirement ASR2: Availability of services.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    }
  ]
};
