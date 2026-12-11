const caseData = {
  "metadata": {
    "id": "cs5",
    "title": "CS5 — Persistence in the organization's infrastructure",
    "shortTitle": "Persistence in the organization's infrastructure",
    "description": "Inspired by the email campaign conducted by NOBELIUM in May 2021, a threat actor tracked in MITRE ATT&CK as APT29 (G0016), this case study models a phishing campaign sent through a mass-mailing platform (TS1). The victim (U1) downloads a malicious ISO file from a compromised domain (TS2 and TS3) and opens it (TS4), which executes a DLL (TS5) that installs Cobalt Strike (TS6) and establishes persistence (TS7), exposing data whose confidentiality and integrity are required (ASR1 and ASR2). The case study exercises multiple attack tools, the linkage between evidence and tooling, and persistence.",
    "references": [
      "https://attack.mitre.org/groups/G0016/"
    ],
    "subtitle": "Instance of the metamodel (Supplementary Material, Section S4). Click a threat step to inspect its precondition and feasibility outcome.",
    "source": "Supplementary Material, Section S4 (Figure and Table for CS5)",
    "determinants": [
      "D1",
      "D2",
      "D3",
      "D6",
      "D7"
    ],
    "patterns": [
      "P1",
      "P2",
      "P4",
      "P5"
    ],
    "variant": {
      "description": "Application control on N1 blocks the execution of DLLs from mounted disk images; the node inventory is declared complete",
      "affectedStep": "TS5 (T1218.011)",
      "outcome": "Not feasible",
      "changedSteps": 2,
      "explanation": "A security control with the settings that its type requires to counter the technique protects the node"
    },
    "steps": [
      {
        "step": "TS1",
        "technique": "T1566.002",
        "precondition": "A user with an email account is affected by a phishing-related human vulnerability; no control countering the technique protects the account",
        "satisfyingEntities": "U1, U1's email account, human vulnerability",
        "original": "feasible",
        "variant": "feasible"
      },
      {
        "step": "TS2",
        "technique": "T1584.001",
        "precondition": "—",
        "satisfyingEntities": "—",
        "original": "adversary-side",
        "variant": "adversary-side"
      },
      {
        "step": "TS3",
        "technique": "T1105",
        "precondition": "The user's node has an outbound connection to the Internet",
        "satisfyingEntities": "N1, outbound connection",
        "original": "feasible",
        "variant": "feasible"
      },
      {
        "step": "TS4",
        "technique": "T1204.002",
        "precondition": "A user affected by a human vulnerability has an account granting access to a node whose operating system can execute the delivered file",
        "satisfyingEntities": "U1, human vulnerability, U1's domain account, N1, OS instance",
        "original": "feasible",
        "variant": "feasible"
      },
      {
        "step": "TS5",
        "technique": "T1218.011",
        "precondition": "Foothold on a node running Windows; no control countering the technique protects the node",
        "satisfyingEntities": "N1, OS instance; in the variant, the application control",
        "original": "feasible",
        "variant": "not-feasible"
      },
      {
        "step": "TS6",
        "technique": "T1588.001",
        "precondition": "—",
        "satisfyingEntities": "—",
        "original": "adversary-side",
        "variant": "adversary-side"
      },
      {
        "step": "TS7",
        "technique": "T1071",
        "precondition": "Foothold on a node with an outbound connection to the Internet",
        "satisfyingEntities": "N1, outbound connection",
        "original": "feasible",
        "variant": "not-feasible"
      }
    ]
  },
  "nodes": [
    {
      "data": {
        "id": "cs5-pl-user",
        "name": "User",
        "label": "User",
        "metamodelEntity": "PrivilegeLevel",
        "description": "User is an instance of the PrivilegeLevel entity. Level of privilege granted by an account on a node or a resource (e.g., standard user, administrator, or system), modeled as an association class of grantsAccessTo, since the same domain account may be an administrator on one node and a standard user on another. Privilege levels are ordered, so a precondition can compare the level of a grant with the minimum level required by a resource (requiresPrivilegeLevel).",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "IAM and RBAC models",
          "Privileged access management tiers",
          "Operating-system and directory privilege groups (e.g., local administrators, domain administrators)"
        ],
        "attributes": [
          "rank: 1"
        ],
        "outgoingRelations": [],
        "incomingRelations": []
      },
      "position": {
        "x": 1209,
        "y": -428
      }
    },
    {
      "data": {
        "id": "cs5-org",
        "name": "OrgFive",
        "label": "OrgFive",
        "metamodelEntity": "Organization",
        "description": "OrgFive is an instance of the Organization entity. The administrative domain under analysis. It manages one or more infrastructures, defines the business requirements that must be guaranteed, operates in one or more economic sectors, and is based in at least one country.",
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
            "id": "cs5-org-operatesIn-pol",
            "label": "operatesIn",
            "name": "operatesIn",
            "kind": "relationship",
            "source": "cs5-org",
            "target": "cs5-pol",
            "sourceLabel": "OrgFive",
            "targetLabel": "Politics",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Sector",
            "description": "OrgFive operatesIn Politics.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* Sector",
            "metamodelRelationship": "Organization operatesIn Sector",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-org-hasBusinessRequirement-br",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "cs5-org",
            "target": "cs5-br",
            "sourceLabel": "OrgFive",
            "targetLabel": "IT systems must be protected against unauthorized access",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "OrgFive hasBusinessRequirement IT systems must be protected against unauthorized access.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* BusinessRequirement",
            "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-org-manages-infra",
            "label": "manages",
            "name": "manages",
            "kind": "relationship",
            "source": "cs5-org",
            "target": "cs5-infra",
            "sourceLabel": "OrgFive",
            "targetLabel": "Prod. Infra",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Infrastructure",
            "description": "OrgFive manages Prod. Infra.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* Infrastructure",
            "metamodelRelationship": "Organization manages Infrastructure",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-org-basedIn-ctry",
            "label": "basedIn",
            "name": "basedIn",
            "kind": "relationship",
            "source": "cs5-org",
            "target": "cs5-ctry",
            "sourceLabel": "OrgFive",
            "targetLabel": "Undisclosed country",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "HomeCountry",
            "description": "OrgFive basedIn Undisclosed country.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* HomeCountry",
            "metamodelRelationship": "Organization basedIn HomeCountry",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": []
      },
      "position": {
        "x": 1001.9,
        "y": -928.8
      }
    },
    {
      "data": {
        "id": "cs5-pol",
        "name": "Politics",
        "label": "Politics",
        "metamodelEntity": "Sector",
        "description": "Politics is an instance of the Sector entity. Economic sector in which the organization operates (e.g., defense, finance). Matched against the sectors on which a campaign focuses to assess campaign relevance (determinant D1).",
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
            "id": "cs5-org-operatesIn-pol",
            "label": "operatesIn",
            "name": "operatesIn",
            "kind": "relationship",
            "source": "cs5-org",
            "target": "cs5-pol",
            "sourceLabel": "OrgFive",
            "targetLabel": "Politics",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Sector",
            "description": "OrgFive operatesIn Politics.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* Sector",
            "metamodelRelationship": "Organization operatesIn Sector",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1041,
        "y": -788.6
      }
    },
    {
      "data": {
        "id": "cs5-br",
        "name": "IT systems must be protected against unauthorized access",
        "label": "IT systems must be protected against unauthorized access",
        "metamodelEntity": "BusinessRequirement",
        "description": "IT systems must be protected against unauthorized access is an instance of the BusinessRequirement entity. Mission-critical requirement that the organization must guarantee (e.g., the confidentiality of the attachments and emails stored in users' inboxes). It drives one or more asset security requirements.",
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
            "id": "cs5-br-drivesSecurityRequirement-asri",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs5-br",
            "target": "cs5-asri",
            "sourceLabel": "IT systems must be protected against unauthorized access",
            "targetLabel": "Integrity of data",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "IT systems must be protected against unauthorized access drivesSecurityRequirement Integrity of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-br-drivesSecurityRequirement-asrc",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs5-br",
            "target": "cs5-asrc",
            "sourceLabel": "IT systems must be protected against unauthorized access",
            "targetLabel": "Confidentiality of data",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "IT systems must be protected against unauthorized access drivesSecurityRequirement Confidentiality of data.",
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
            "id": "cs5-org-hasBusinessRequirement-br",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "cs5-org",
            "target": "cs5-br",
            "sourceLabel": "OrgFive",
            "targetLabel": "IT systems must be protected against unauthorized access",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "OrgFive hasBusinessRequirement IT systems must be protected against unauthorized access.",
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
        "x": 1049.7,
        "y": -334.8
      }
    },
    {
      "data": {
        "id": "cs5-asri",
        "name": "Integrity of data",
        "label": "Integrity of data",
        "metamodelEntity": "AssetSecurityRequirement",
        "description": "Integrity of data is an instance of the AssetSecurityRequirement entity. Application of a security requirement (confidentiality, integrity, or availability) to a mission-critical resource, i.e., an asset. Threat steps may compromise it, which links feasible steps to the business requirements they threaten (determinant D7, pattern P4).",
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
            "id": "cs5-asri-implementationOf-integ",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs5-asri",
            "target": "cs5-integ",
            "sourceLabel": "Integrity of data",
            "targetLabel": "Integrity",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "Integrity of data implementationOf Integrity.",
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
            "id": "cs5-br-drivesSecurityRequirement-asri",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs5-br",
            "target": "cs5-asri",
            "sourceLabel": "IT systems must be protected against unauthorized access",
            "targetLabel": "Integrity of data",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "IT systems must be protected against unauthorized access drivesSecurityRequirement Integrity of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-data-hasSecurityRequirement-asri",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs5-data",
            "target": "cs5-asri",
            "sourceLabel": "Policies Draft",
            "targetLabel": "Integrity of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Policies Draft hasSecurityRequirement Integrity of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts7-compromises-asri",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs5-ts7",
            "target": "cs5-asri",
            "sourceLabel": "TS7: Establish persistent access",
            "targetLabel": "Integrity of data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS7: Establish persistent access compromises Integrity of data. Inferred from the match of the feasible step.",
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
        "x": 757,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs5-asrc",
        "name": "Confidentiality of data",
        "label": "Confidentiality of data",
        "metamodelEntity": "AssetSecurityRequirement",
        "description": "Confidentiality of data is an instance of the AssetSecurityRequirement entity. Application of a security requirement (confidentiality, integrity, or availability) to a mission-critical resource, i.e., an asset. Threat steps may compromise it, which links feasible steps to the business requirements they threaten (determinant D7, pattern P4).",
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
            "id": "cs5-asrc-implementationOf-conf",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs5-asrc",
            "target": "cs5-conf",
            "sourceLabel": "Confidentiality of data",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "Confidentiality of data implementationOf Confidentiality.",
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
            "id": "cs5-br-drivesSecurityRequirement-asrc",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs5-br",
            "target": "cs5-asrc",
            "sourceLabel": "IT systems must be protected against unauthorized access",
            "targetLabel": "Confidentiality of data",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "IT systems must be protected against unauthorized access drivesSecurityRequirement Confidentiality of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-data-hasSecurityRequirement-asrc",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs5-data",
            "target": "cs5-asrc",
            "sourceLabel": "Policies Draft",
            "targetLabel": "Confidentiality of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Policies Draft hasSecurityRequirement Confidentiality of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts7-compromises-asrc",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs5-ts7",
            "target": "cs5-asrc",
            "sourceLabel": "TS7: Establish persistent access",
            "targetLabel": "Confidentiality of data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS7: Establish persistent access compromises Confidentiality of data. Inferred from the match of the feasible step.",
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
        "x": 529.5,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs5-integ",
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
            "id": "cs5-asri-implementationOf-integ",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs5-asri",
            "target": "cs5-integ",
            "sourceLabel": "Integrity of data",
            "targetLabel": "Integrity",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "Integrity of data implementationOf Integrity.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-t7-violates-integ",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs5-t7",
            "target": "cs5-integ",
            "sourceLabel": "T1071",
            "targetLabel": "Integrity",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1071 violates Integrity.",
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
        "x": 662.8,
        "y": -31.6
      }
    },
    {
      "data": {
        "id": "cs5-conf",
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
            "id": "cs5-asrc-implementationOf-conf",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs5-asrc",
            "target": "cs5-conf",
            "sourceLabel": "Confidentiality of data",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "Confidentiality of data implementationOf Confidentiality.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-t7-violates-conf",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs5-t7",
            "target": "cs5-conf",
            "sourceLabel": "T1071",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1071 violates Confidentiality.",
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
        "x": 428.4,
        "y": -31.6
      }
    },
    {
      "data": {
        "id": "cs5-infra",
        "name": "Prod. Infra",
        "label": "Prod. Infra",
        "metamodelEntity": "Infrastructure",
        "description": "Prod. Infra is an instance of the Infrastructure entity. A technical environment managed by the organization (e.g., production or development). It aggregates the nodes it is made of and the users who use it.",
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
            "id": "cs5-infra-madeBy-n1",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs5-infra",
            "target": "cs5-n1",
            "sourceLabel": "Prod. Infra",
            "targetLabel": "N1",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Prod. Infra madeBy N1.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-infra-usedBy-u1",
            "label": "usedBy",
            "name": "usedBy",
            "kind": "relationship",
            "source": "cs5-infra",
            "target": "cs5-u1",
            "sourceLabel": "Prod. Infra",
            "targetLabel": "U1",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "User",
            "description": "Prod. Infra usedBy U1.",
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
            "id": "cs5-org-manages-infra",
            "label": "manages",
            "name": "manages",
            "kind": "relationship",
            "source": "cs5-org",
            "target": "cs5-infra",
            "sourceLabel": "OrgFive",
            "targetLabel": "Prod. Infra",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Infrastructure",
            "description": "OrgFive manages Prod. Infra.",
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
        "x": 1211.5,
        "y": -788.6
      }
    },
    {
      "data": {
        "id": "cs5-n1",
        "name": "N1",
        "label": "N1",
        "metamodelEntity": "Node",
        "description": "N1 is an instance of the Node entity. Addressable computational or networked unit, such as a host, virtual machine, or container. It hosts resources, exposes ports, runs an operating system instance, and is the source or destination of connections. An attacker foothold on a node is not a separate fact: it follows from the feasible threat steps whose matches include the node.",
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
            "id": "cs5-n1-hasNodeType-nt",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs5-n1",
            "target": "cs5-nt",
            "sourceLabel": "N1",
            "targetLabel": "Desktop Computer",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "N1 hasNodeType Desktop Computer.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Node 0..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-n1-runsOS-osi",
            "label": "runsOS",
            "name": "runsOS",
            "kind": "relationship",
            "source": "cs5-n1",
            "target": "cs5-osi",
            "sourceLabel": "N1",
            "targetLabel": "Windows Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "OSInstance",
            "description": "N1 runsOS Windows Instance.",
            "sourceCardinality": "1",
            "targetCardinality": "0..1",
            "cardinality": "Node 1 — 0..1 OSInstance",
            "metamodelRelationship": "Node runsOS OSInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-n1-hostsResource-data",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs5-n1",
            "target": "cs5-data",
            "sourceLabel": "N1",
            "targetLabel": "Policies Draft",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N1 hostsResource Policies Draft.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-n1-isSource-cout",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs5-n1",
            "target": "cs5-cout",
            "sourceLabel": "N1",
            "targetLabel": "N1 -> Internet",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1 isSource N1 -> Internet.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-n1-hostsResource-osi",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs5-n1",
            "target": "cs5-osi",
            "sourceLabel": "N1",
            "targetLabel": "Windows Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "OSInstance",
            "description": "N1 hostsResource Windows Instance.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-n1-hostsResource-mbox",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs5-n1",
            "target": "cs5-mbox",
            "sourceLabel": "N1",
            "targetLabel": "U1 mailbox",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Data",
            "description": "N1 hostsResource U1 mailbox.",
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
            "id": "cs5-infra-madeBy-n1",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs5-infra",
            "target": "cs5-n1",
            "sourceLabel": "Prod. Infra",
            "targetLabel": "N1",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Prod. Infra madeBy N1.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-dacc-grantsAccessTo-n1",
            "label": "grantsAccessTo",
            "name": "grantsAccessTo",
            "kind": "relationship",
            "source": "cs5-dacc",
            "target": "cs5-n1",
            "sourceLabel": "U1 domain account",
            "targetLabel": "N1",
            "sourceMetamodelEntity": "Account",
            "targetMetamodelEntity": "Node",
            "description": "U1 domain account grantsAccessTo N1. Privilege level: User.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Node",
            "metamodelRelationship": "Account grantsAccessTo Node",
            "matchedMetamodelRelationship": true,
            "inferred": false,
            "associationClass": "cs5-pl-user"
          }
        ]
      },
      "position": {
        "x": 1312.5,
        "y": -497.9
      }
    },
    {
      "data": {
        "id": "cs5-nt",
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
            "id": "cs5-n1-hasNodeType-nt",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs5-n1",
            "target": "cs5-nt",
            "sourceLabel": "N1",
            "targetLabel": "Desktop Computer",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "N1 hasNodeType Desktop Computer.",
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
        "x": 1284,
        "y": -334.8
      }
    },
    {
      "data": {
        "id": "cs5-u1",
        "name": "U1",
        "label": "U1",
        "metamodelEntity": "User",
        "description": "U1 is an instance of the User entity. Human actor who uses the infrastructure, such as an employee, and authenticates through accounts. A user may have several accounts.",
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
            "id": "cs5-u1-hasAccount-dacc",
            "label": "hasAccount",
            "name": "hasAccount",
            "kind": "relationship",
            "source": "cs5-u1",
            "target": "cs5-dacc",
            "sourceLabel": "U1",
            "targetLabel": "U1 domain account",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Account",
            "description": "U1 hasAccount U1 domain account.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "User 1 — 0..* Account",
            "metamodelRelationship": "User hasAccount Account",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-u1-hasAccount-acc",
            "label": "hasAccount",
            "name": "hasAccount",
            "kind": "relationship",
            "source": "cs5-u1",
            "target": "cs5-acc",
            "sourceLabel": "U1",
            "targetLabel": "U1 email account",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Account",
            "description": "U1 hasAccount U1 email account.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "User 1 — 0..* Account",
            "metamodelRelationship": "User hasAccount Account",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-u1-hasUserType-ut",
            "label": "hasUserType",
            "name": "hasUserType",
            "kind": "relationship",
            "source": "cs5-u1",
            "target": "cs5-ut",
            "sourceLabel": "U1",
            "targetLabel": "Employee",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "UserType",
            "description": "U1 hasUserType Employee.",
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
            "id": "cs5-infra-usedBy-u1",
            "label": "usedBy",
            "name": "usedBy",
            "kind": "relationship",
            "source": "cs5-infra",
            "target": "cs5-u1",
            "sourceLabel": "Prod. Infra",
            "targetLabel": "U1",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "User",
            "description": "Prod. Infra usedBy U1.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1..* — 1..* User",
            "metamodelRelationship": "Infrastructure usedBy User",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-hv-affects-u1",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs5-hv",
            "target": "cs5-u1",
            "sourceLabel": "Prone to Phishing",
            "targetLabel": "U1",
            "sourceMetamodelEntity": "HumanVulnerability",
            "targetMetamodelEntity": "User",
            "description": "Prone to Phishing affects U1.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "HumanVulnerability 0..* — 1..* User",
            "metamodelRelationship": "HumanVulnerability affects User",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1214,
        "y": -648.5
      }
    },
    {
      "data": {
        "id": "cs5-acc",
        "name": "U1 email account",
        "label": "U1 email account",
        "metamodelEntity": "Account",
        "description": "U1 email account is an instance of the Account entity. Identity through which a user authenticates. Its kind (e.g., local, domain, or cloud) is an attribute, and each access it grants to a node or a resource carries a privilege level. Many attack steps target identities rather than nodes (credential phishing, reuse of valid accounts, theft of session cookies); credentials and sessions obtained by an attacker are not separate facts: they follow from the feasible threat steps whose matches include the account.",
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
        "outgoingRelations": [
          {
            "id": "cs5-acc-grantsAccessTo-mbox",
            "label": "grantsAccessTo",
            "name": "grantsAccessTo",
            "kind": "relationship",
            "source": "cs5-acc",
            "target": "cs5-mbox",
            "sourceLabel": "U1 email account",
            "targetLabel": "U1 mailbox",
            "sourceMetamodelEntity": "Account",
            "targetMetamodelEntity": "Data",
            "description": "U1 email account grantsAccessTo U1 mailbox. Privilege level: User.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Resource",
            "metamodelRelationship": "Account grantsAccessTo Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false,
            "associationClass": "cs5-pl-user"
          }
        ],
        "incomingRelations": [
          {
            "id": "cs5-u1-hasAccount-acc",
            "label": "hasAccount",
            "name": "hasAccount",
            "kind": "relationship",
            "source": "cs5-u1",
            "target": "cs5-acc",
            "sourceLabel": "U1",
            "targetLabel": "U1 email account",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Account",
            "description": "U1 hasAccount U1 email account.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "User 1 — 0..* Account",
            "metamodelRelationship": "User hasAccount Account",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1089.3,
        "y": -497.9
      }
    },
    {
      "data": {
        "id": "cs5-dacc",
        "name": "U1 domain account",
        "label": "U1 domain account",
        "metamodelEntity": "Account",
        "description": "U1 domain account is an instance of the Account entity. Identity through which a user authenticates. Its kind (e.g., local, domain, or cloud) is an attribute, and each access it grants to a node or a resource carries a privilege level. Many attack steps target identities rather than nodes (credential phishing, reuse of valid accounts, theft of session cookies); credentials and sessions obtained by an attacker are not separate facts: they follow from the feasible threat steps whose matches include the account.",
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
        "attributes": [
          "kind: domain"
        ],
        "outgoingRelations": [
          {
            "id": "cs5-dacc-grantsAccessTo-n1",
            "label": "grantsAccessTo",
            "name": "grantsAccessTo",
            "kind": "relationship",
            "source": "cs5-dacc",
            "target": "cs5-n1",
            "sourceLabel": "U1 domain account",
            "targetLabel": "N1",
            "sourceMetamodelEntity": "Account",
            "targetMetamodelEntity": "Node",
            "description": "U1 domain account grantsAccessTo N1. Privilege level: User.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Node",
            "metamodelRelationship": "Account grantsAccessTo Node",
            "matchedMetamodelRelationship": true,
            "inferred": false,
            "associationClass": "cs5-pl-user"
          }
        ],
        "incomingRelations": [
          {
            "id": "cs5-u1-hasAccount-dacc",
            "label": "hasAccount",
            "name": "hasAccount",
            "kind": "relationship",
            "source": "cs5-u1",
            "target": "cs5-dacc",
            "sourceLabel": "U1",
            "targetLabel": "U1 domain account",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Account",
            "description": "U1 hasAccount U1 domain account.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "User 1 — 0..* Account",
            "metamodelRelationship": "User hasAccount Account",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1478,
        "y": -619
      }
    },
    {
      "data": {
        "id": "cs5-hv",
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
            "id": "cs5-hv-affects-u1",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs5-hv",
            "target": "cs5-u1",
            "sourceLabel": "Prone to Phishing",
            "targetLabel": "U1",
            "sourceMetamodelEntity": "HumanVulnerability",
            "targetMetamodelEntity": "User",
            "description": "Prone to Phishing affects U1.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "HumanVulnerability 0..* — 1..* User",
            "metamodelRelationship": "HumanVulnerability affects User",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs5-ts1-exploits-hv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs5-ts1",
            "target": "cs5-hv",
            "sourceLabel": "TS1: Phishing email through Constant Contact",
            "targetLabel": "Prone to Phishing",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "TS1: Phishing email through Constant Contact exploits Prone to Phishing. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "cs5-t1-exploitsVulnerability-hv",
            "label": "exploitsVulnerability",
            "name": "exploitsVulnerability",
            "kind": "relationship",
            "source": "cs5-t1",
            "target": "cs5-hv",
            "sourceLabel": "T1566.002",
            "targetLabel": "Prone to Phishing",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "T1566.002 exploitsVulnerability Prone to Phishing.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "TTP 0..* — 0..* Vulnerability",
            "metamodelRelationship": "TTP exploitsVulnerability Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts4-exploits-hv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs5-ts4",
            "target": "cs5-hv",
            "sourceLabel": "TS4: Execute the malicious file",
            "targetLabel": "Prone to Phishing",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "TS4: Execute the malicious file exploits Prone to Phishing. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "cs5-t4-exploitsVulnerability-hv",
            "label": "exploitsVulnerability",
            "name": "exploitsVulnerability",
            "kind": "relationship",
            "source": "cs5-t4",
            "target": "cs5-hv",
            "sourceLabel": "T1204.002",
            "targetLabel": "Prone to Phishing",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "T1204.002 exploitsVulnerability Prone to Phishing.",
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
        "x": 1386.9,
        "y": -788.6
      }
    },
    {
      "data": {
        "id": "cs5-osi",
        "name": "Windows Instance",
        "label": "Windows Instance",
        "metamodelEntity": "OSInstance",
        "description": "Windows Instance is an instance of the OSInstance entity. Operating system instance running on a node (e.g., an installation of Windows 11). Its version is used by version-range constraints, while the family of its OS is used by foothold-only preconditions.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Endpoint inventory",
          "EDR or MDM agents",
          "CMDB",
          "Configuration management tools",
          "Cloud instance metadata"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs5-osi-instanceOf-os",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-osi",
            "target": "cs5-os",
            "sourceLabel": "Windows Instance",
            "targetLabel": "Windows",
            "sourceMetamodelEntity": "OSInstance",
            "targetMetamodelEntity": "OS",
            "description": "Windows Instance instanceOf Windows.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "OSInstance 0..* — 1 OS",
            "metamodelRelationship": "OSInstance instanceOf OS",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs5-n1-runsOS-osi",
            "label": "runsOS",
            "name": "runsOS",
            "kind": "relationship",
            "source": "cs5-n1",
            "target": "cs5-osi",
            "sourceLabel": "N1",
            "targetLabel": "Windows Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "OSInstance",
            "description": "N1 runsOS Windows Instance.",
            "sourceCardinality": "1",
            "targetCardinality": "0..1",
            "cardinality": "Node 1 — 0..1 OSInstance",
            "metamodelRelationship": "Node runsOS OSInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-n1-hostsResource-osi",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs5-n1",
            "target": "cs5-osi",
            "sourceLabel": "N1",
            "targetLabel": "Windows Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "OSInstance",
            "description": "N1 hostsResource Windows Instance.",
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
        "x": 1651.1,
        "y": -334.8
      }
    },
    {
      "data": {
        "id": "cs5-os",
        "name": "Windows",
        "label": "Windows",
        "metamodelEntity": "OS",
        "description": "Windows is an instance of the OS entity. Generic operating system product (e.g., Windows Server). Software vulnerabilities affect OS products, and the match with an OS instance is inferred from its version.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Operating-system vendor documentation",
          "CPE dictionary",
          "Software catalogue",
          "NVD affected-platform data",
          "Endpoint management baselines"
        ],
        "attributes": [
          "family: windows"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs5-osi-instanceOf-os",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-osi",
            "target": "cs5-os",
            "sourceLabel": "Windows Instance",
            "targetLabel": "Windows",
            "sourceMetamodelEntity": "OSInstance",
            "targetMetamodelEntity": "OS",
            "description": "Windows Instance instanceOf Windows.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "OSInstance 0..* — 1 OS",
            "metamodelRelationship": "OSInstance instanceOf OS",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1662.2,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs5-cout",
        "name": "N1 -> Internet",
        "label": "N1 -> Internet",
        "metamodelEntity": "Connection",
        "description": "N1 -> Internet is an instance of the Connection entity. Logical communication between endpoints, defining reachability. Each connection has a destination port and a scope: an internal connection links two nodes of the infrastructure; an inbound connection has only a destination node and represents reachability from outside (e.g., the Internet); an outbound connection has only a source node and represents the ability to reach external endpoints. The boundary of the infrastructure is therefore represented without a dedicated entity: an exposed port is reachable from outside only if an inbound connection targets it.",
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
            "id": "cs5-cout-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs5-cout",
            "target": "cs5-p443",
            "sourceLabel": "N1 -> Internet",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 -> Internet hasDestinationPort 443/TCP.",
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
            "id": "cs5-n1-isSource-cout",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs5-n1",
            "target": "cs5-cout",
            "sourceLabel": "N1",
            "targetLabel": "N1 -> Internet",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1 isSource N1 -> Internet.",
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
        "x": 1478.7,
        "y": -334.8
      }
    },
    {
      "data": {
        "id": "cs5-p443",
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
            "id": "cs5-cout-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs5-cout",
            "target": "cs5-p443",
            "sourceLabel": "N1 -> Internet",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 -> Internet hasDestinationPort 443/TCP.",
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
        "x": 1478.7,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs5-data",
        "name": "Policies Draft",
        "label": "Policies Draft",
        "metamodelEntity": "Asset",
        "description": "Policies Draft is an instance of the Asset entity. A resource with an associated asset security requirement, i.e., a mission-critical resource (e.g., the emails stored on the mail server).",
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
            "id": "cs5-data-hasSecurityRequirement-asri",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs5-data",
            "target": "cs5-asri",
            "sourceLabel": "Policies Draft",
            "targetLabel": "Integrity of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Policies Draft hasSecurityRequirement Integrity of data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-data-hasSecurityRequirement-asrc",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs5-data",
            "target": "cs5-asrc",
            "sourceLabel": "Policies Draft",
            "targetLabel": "Confidentiality of data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Policies Draft hasSecurityRequirement Confidentiality of data.",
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
            "id": "cs5-n1-hostsResource-data",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs5-n1",
            "target": "cs5-data",
            "sourceLabel": "N1",
            "targetLabel": "Policies Draft",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N1 hostsResource Policies Draft.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts7-targetsResource-data",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs5-ts7",
            "target": "cs5-data",
            "sourceLabel": "TS7: Establish persistent access",
            "targetLabel": "Policies Draft",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS7: Establish persistent access targetsResource Policies Draft. Inferred from the match of the feasible step.",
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
        "x": 855,
        "y": -334.8
      }
    },
    {
      "data": {
        "id": "cs5-actor",
        "name": "NOBELIUM",
        "label": "NOBELIUM",
        "metamodelEntity": "ThreatActor",
        "description": "NOBELIUM is an instance of the ThreatActor entity. The entity that originated the threat (e.g., Star Blizzard). It may have aliases, may be related to an adversary group, initiates threats, and has an expertise.",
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
            "id": "cs5-actor-alias-alias",
            "label": "alias",
            "name": "alias",
            "kind": "relationship",
            "source": "cs5-actor",
            "target": "cs5-alias",
            "sourceLabel": "NOBELIUM",
            "targetLabel": "APT29",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "ThreatActor",
            "description": "NOBELIUM alias APT29.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 0..* — 0..* ThreatActor",
            "metamodelRelationship": "ThreatActor alias ThreatActor",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-actor-initiates-threat",
            "label": "initiates",
            "name": "initiates",
            "kind": "relationship",
            "source": "cs5-actor",
            "target": "cs5-threat",
            "sourceLabel": "NOBELIUM",
            "targetLabel": "NOBELIUM Attack",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Threat",
            "description": "NOBELIUM initiates NOBELIUM Attack.",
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
        "x": 1577.3,
        "y": -1895.3
      }
    },
    {
      "data": {
        "id": "cs5-alias",
        "name": "APT29",
        "label": "APT29",
        "metamodelEntity": "ThreatActor",
        "description": "APT29 is an instance of the ThreatActor entity. The entity that originated the threat (e.g., Star Blizzard). It may have aliases, may be related to an adversary group, initiates threats, and has an expertise.",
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
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs5-actor-alias-alias",
            "label": "alias",
            "name": "alias",
            "kind": "relationship",
            "source": "cs5-actor",
            "target": "cs5-alias",
            "sourceLabel": "NOBELIUM",
            "targetLabel": "APT29",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "ThreatActor",
            "description": "NOBELIUM alias APT29.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 0..* — 0..* ThreatActor",
            "metamodelRelationship": "ThreatActor alias ThreatActor",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1627.5,
        "y": -1766.4
      }
    },
    {
      "data": {
        "id": "cs5-threat",
        "name": "NOBELIUM Attack",
        "label": "NOBELIUM Attack",
        "metamodelEntity": "Threat",
        "description": "NOBELIUM Attack is an instance of the Threat entity. Threat initiated by a threat actor (e.g., a phishing attack). A threat is a sequence of atomic threat steps and starts with its first step.",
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
            "id": "cs5-threat-startsWith-ts1",
            "label": "startsWith",
            "name": "startsWith",
            "kind": "relationship",
            "source": "cs5-threat",
            "target": "cs5-ts1",
            "sourceLabel": "NOBELIUM Attack",
            "targetLabel": "TS1: Phishing email through Constant Contact",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "ThreatStep",
            "description": "NOBELIUM Attack startsWith TS1: Phishing email through Constant Contact.",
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
            "id": "cs5-actor-initiates-threat",
            "label": "initiates",
            "name": "initiates",
            "kind": "relationship",
            "source": "cs5-actor",
            "target": "cs5-threat",
            "sourceLabel": "NOBELIUM",
            "targetLabel": "NOBELIUM Attack",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Threat",
            "description": "NOBELIUM initiates NOBELIUM Attack.",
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
        "x": 1471.9,
        "y": -1766.4
      }
    },
    {
      "data": {
        "id": "cs5-ts1",
        "name": "TS1: Phishing email through Constant Contact",
        "label": "TS1: Phishing email through Constant Contact",
        "metamodelEntity": "ThreatStep",
        "description": "TS1: Phishing email through Constant Contact is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "cs5-ts1-followedBy-ts2",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs5-ts1",
            "target": "cs5-ts2",
            "sourceLabel": "TS1: Phishing email through Constant Contact",
            "targetLabel": "TS2: Redirect to attacker-controlled infrastructure",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS1: Phishing email through Constant Contact followedBy TS2: Redirect to attacker-controlled infrastructure.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts1-implements-t1",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts1",
            "target": "cs5-t1",
            "sourceLabel": "TS1: Phishing email through Constant Contact",
            "targetLabel": "T1566.002",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS1: Phishing email through Constant Contact implements T1566.002.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts1-exploits-hv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs5-ts1",
            "target": "cs5-hv",
            "sourceLabel": "TS1: Phishing email through Constant Contact",
            "targetLabel": "Prone to Phishing",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "TS1: Phishing email through Constant Contact exploits Prone to Phishing. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "cs5-ts1-employs-cci",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs5-ts1",
            "target": "cs5-cci",
            "sourceLabel": "TS1: Phishing email through Constant Contact",
            "targetLabel": "Constant Contact Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS1: Phishing email through Constant Contact employs Constant Contact Instance.",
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
            "id": "cs5-threat-startsWith-ts1",
            "label": "startsWith",
            "name": "startsWith",
            "kind": "relationship",
            "source": "cs5-threat",
            "target": "cs5-ts1",
            "sourceLabel": "NOBELIUM Attack",
            "targetLabel": "TS1: Phishing email through Constant Contact",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "ThreatStep",
            "description": "NOBELIUM Attack startsWith TS1: Phishing email through Constant Contact.",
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
          "technique": "T1566.002",
          "precondition": "A user with an email account is affected by a phishing-related human vulnerability; no control countering the technique protects the account",
          "satisfyingEntities": "U1, U1's email account, human vulnerability",
          "original": "feasible",
          "variant": "feasible"
        }
      },
      "position": {
        "x": 1471.9,
        "y": -1614.5
      }
    },
    {
      "data": {
        "id": "cs5-ts2",
        "name": "TS2: Redirect to attacker-controlled infrastructure",
        "label": "TS2: Redirect to attacker-controlled infrastructure",
        "metamodelEntity": "ThreatStep",
        "description": "TS2: Redirect to attacker-controlled infrastructure is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "cs5-ts2-followedBy-ts3",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs5-ts2",
            "target": "cs5-ts3",
            "sourceLabel": "TS2: Redirect to attacker-controlled infrastructure",
            "targetLabel": "TS3: Deliver malicious ISO",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS2: Redirect to attacker-controlled infrastructure followedBy TS3: Deliver malicious ISO.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts2-implements-t2",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts2",
            "target": "cs5-t2",
            "sourceLabel": "TS2: Redirect to attacker-controlled infrastructure",
            "targetLabel": "T1584.001",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS2: Redirect to attacker-controlled infrastructure implements T1584.001.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs5-ts1-followedBy-ts2",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs5-ts1",
            "target": "cs5-ts2",
            "sourceLabel": "TS1: Phishing email through Constant Contact",
            "targetLabel": "TS2: Redirect to attacker-controlled infrastructure",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS1: Phishing email through Constant Contact followedBy TS2: Redirect to attacker-controlled infrastructure.",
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
          "technique": "T1584.001",
          "precondition": "—",
          "satisfyingEntities": "—",
          "original": "adversary-side",
          "variant": "adversary-side"
        }
      },
      "position": {
        "x": 1227,
        "y": -1439
      }
    },
    {
      "data": {
        "id": "cs5-ts3",
        "name": "TS3: Deliver malicious ISO",
        "label": "TS3: Deliver malicious ISO",
        "metamodelEntity": "ThreatStep",
        "description": "TS3: Deliver malicious ISO is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "cs5-ts3-followedBy-ts4",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs5-ts3",
            "target": "cs5-ts4",
            "sourceLabel": "TS3: Deliver malicious ISO",
            "targetLabel": "TS4: Execute the malicious file",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS3: Deliver malicious ISO followedBy TS4: Execute the malicious file.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts3-implements-t3",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts3",
            "target": "cs5-t3",
            "sourceLabel": "TS3: Deliver malicious ISO",
            "targetLabel": "T1105",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS3: Deliver malicious ISO implements T1105.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts3-employs-iso",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs5-ts3",
            "target": "cs5-iso",
            "sourceLabel": "TS3: Deliver malicious ISO",
            "targetLabel": "Malicious ISO File",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS3: Deliver malicious ISO employs Malicious ISO File.",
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
            "id": "cs5-ts2-followedBy-ts3",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs5-ts2",
            "target": "cs5-ts3",
            "sourceLabel": "TS2: Redirect to attacker-controlled infrastructure",
            "targetLabel": "TS3: Deliver malicious ISO",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS2: Redirect to attacker-controlled infrastructure followedBy TS3: Deliver malicious ISO.",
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
          "technique": "T1105",
          "precondition": "The user's node has an outbound connection to the Internet",
          "satisfyingEntities": "N1, outbound connection",
          "original": "feasible",
          "variant": "feasible"
        }
      },
      "position": {
        "x": 771.9,
        "y": -1230.1
      }
    },
    {
      "data": {
        "id": "cs5-ts4",
        "name": "TS4: Execute the malicious file",
        "label": "TS4: Execute the malicious file",
        "metamodelEntity": "ThreatStep",
        "description": "TS4: Execute the malicious file is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "cs5-ts4-followedBy-ts5",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs5-ts4",
            "target": "cs5-ts5",
            "sourceLabel": "TS4: Execute the malicious file",
            "targetLabel": "TS5: Launch DLL",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS4: Execute the malicious file followedBy TS5: Launch DLL.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts4-implements-t4",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts4",
            "target": "cs5-t4",
            "sourceLabel": "TS4: Execute the malicious file",
            "targetLabel": "T1204.002",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS4: Execute the malicious file implements T1204.002.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts4-exploits-hv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs5-ts4",
            "target": "cs5-hv",
            "sourceLabel": "TS4: Execute the malicious file",
            "targetLabel": "Prone to Phishing",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "TS4: Execute the malicious file exploits Prone to Phishing. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "cs5-ts4-employs-iso",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs5-ts4",
            "target": "cs5-iso",
            "sourceLabel": "TS4: Execute the malicious file",
            "targetLabel": "Malicious ISO File",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS4: Execute the malicious file employs Malicious ISO File.",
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
            "id": "cs5-ts3-followedBy-ts4",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs5-ts3",
            "target": "cs5-ts4",
            "sourceLabel": "TS3: Deliver malicious ISO",
            "targetLabel": "TS4: Execute the malicious file",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS3: Deliver malicious ISO followedBy TS4: Execute the malicious file.",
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
          "technique": "T1204.002",
          "precondition": "A user affected by a human vulnerability has an account granting access to a node whose operating system can execute the delivered file",
          "satisfyingEntities": "U1, human vulnerability, U1's domain account, N1, OS instance",
          "original": "feasible",
          "variant": "feasible"
        }
      },
      "position": {
        "x": 940.5,
        "y": -1079.4
      }
    },
    {
      "data": {
        "id": "cs5-ts5",
        "name": "TS5: Launch DLL",
        "label": "TS5: Launch DLL",
        "metamodelEntity": "ThreatStep",
        "description": "TS5: Launch DLL is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "cs5-ts5-followedBy-ts6",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs5-ts5",
            "target": "cs5-ts6",
            "sourceLabel": "TS5: Launch DLL",
            "targetLabel": "TS6: Cobalt Strike Beacon loader",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS5: Launch DLL followedBy TS6: Cobalt Strike Beacon loader.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts5-implements-t5",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts5",
            "target": "cs5-t5",
            "sourceLabel": "TS5: Launch DLL",
            "targetLabel": "T1218.011",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS5: Launch DLL implements T1218.011.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts5-employs-dll",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs5-ts5",
            "target": "cs5-dll",
            "sourceLabel": "TS5: Launch DLL",
            "targetLabel": "Document.dll",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS5: Launch DLL employs Document.dll.",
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
            "id": "cs5-ts4-followedBy-ts5",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs5-ts4",
            "target": "cs5-ts5",
            "sourceLabel": "TS4: Execute the malicious file",
            "targetLabel": "TS5: Launch DLL",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS4: Execute the malicious file followedBy TS5: Launch DLL.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "feasibility": {
          "step": "TS5",
          "technique": "T1218.011",
          "precondition": "Foothold on a node running Windows; no control countering the technique protects the node",
          "satisfyingEntities": "N1, OS instance; in the variant, the application control",
          "original": "feasible",
          "variant": "not-feasible"
        }
      },
      "position": {
        "x": 783.1,
        "y": -928.8
      }
    },
    {
      "data": {
        "id": "cs5-ts6",
        "name": "TS6: Cobalt Strike Beacon loader",
        "label": "TS6: Cobalt Strike Beacon loader",
        "metamodelEntity": "ThreatStep",
        "description": "TS6: Cobalt Strike Beacon loader is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "cs5-ts6-followedBy-ts7",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs5-ts6",
            "target": "cs5-ts7",
            "sourceLabel": "TS6: Cobalt Strike Beacon loader",
            "targetLabel": "TS7: Establish persistent access",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS6: Cobalt Strike Beacon loader followedBy TS7: Establish persistent access.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts6-implements-t6",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts6",
            "target": "cs5-t6",
            "sourceLabel": "TS6: Cobalt Strike Beacon loader",
            "targetLabel": "T1588.001",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS6: Cobalt Strike Beacon loader implements T1588.001.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts6-employs-csi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs5-ts6",
            "target": "cs5-csi",
            "sourceLabel": "TS6: Cobalt Strike Beacon loader",
            "targetLabel": "Cobalt Strike Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS6: Cobalt Strike Beacon loader employs Cobalt Strike Instance.",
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
            "id": "cs5-ts5-followedBy-ts6",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs5-ts5",
            "target": "cs5-ts6",
            "sourceLabel": "TS5: Launch DLL",
            "targetLabel": "TS6: Cobalt Strike Beacon loader",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS5: Launch DLL followedBy TS6: Cobalt Strike Beacon loader.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "feasibility": {
          "step": "TS6",
          "technique": "T1588.001",
          "precondition": "—",
          "satisfyingEntities": "—",
          "original": "adversary-side",
          "variant": "adversary-side"
        }
      },
      "position": {
        "x": 687,
        "y": -648.5
      }
    },
    {
      "data": {
        "id": "cs5-ts7",
        "name": "TS7: Establish persistent access",
        "label": "TS7: Establish persistent access",
        "metamodelEntity": "ThreatStep",
        "description": "TS7: Establish persistent access is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "cs5-ts7-implements-t7",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts7",
            "target": "cs5-t7",
            "sourceLabel": "TS7: Establish persistent access",
            "targetLabel": "T1071",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS7: Establish persistent access implements T1071.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts7-targetsResource-data",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs5-ts7",
            "target": "cs5-data",
            "sourceLabel": "TS7: Establish persistent access",
            "targetLabel": "Policies Draft",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS7: Establish persistent access targetsResource Policies Draft. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "cs5-ts7-compromises-asri",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs5-ts7",
            "target": "cs5-asri",
            "sourceLabel": "TS7: Establish persistent access",
            "targetLabel": "Integrity of data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS7: Establish persistent access compromises Integrity of data. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
            "metamodelRelationship": "ThreatStep compromises AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "cs5-ts7-compromises-asrc",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs5-ts7",
            "target": "cs5-asrc",
            "sourceLabel": "TS7: Establish persistent access",
            "targetLabel": "Confidentiality of data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS7: Establish persistent access compromises Confidentiality of data. Inferred from the match of the feasible step.",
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
            "id": "cs5-ts6-followedBy-ts7",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs5-ts6",
            "target": "cs5-ts7",
            "sourceLabel": "TS6: Cobalt Strike Beacon loader",
            "targetLabel": "TS7: Establish persistent access",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS6: Cobalt Strike Beacon loader followedBy TS7: Establish persistent access.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "feasibility": {
          "step": "TS7",
          "technique": "T1071",
          "precondition": "Foothold on a node with an outbound connection to the Internet",
          "satisfyingEntities": "N1, outbound connection",
          "original": "feasible",
          "variant": "not-feasible"
        }
      },
      "position": {
        "x": 492.3,
        "y": -497.9
      }
    },
    {
      "data": {
        "id": "cs5-t1",
        "name": "T1566.002",
        "label": "T1566.002",
        "metamodelEntity": "TTP",
        "description": "T1566.002 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1566.002"
        ],
        "outgoingRelations": [
          {
            "id": "cs5-t1-exploitsVulnerability-hv",
            "label": "exploitsVulnerability",
            "name": "exploitsVulnerability",
            "kind": "relationship",
            "source": "cs5-t1",
            "target": "cs5-hv",
            "sourceLabel": "T1566.002",
            "targetLabel": "Prone to Phishing",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "T1566.002 exploitsVulnerability Prone to Phishing.",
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
            "id": "cs5-ts1-implements-t1",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts1",
            "target": "cs5-t1",
            "sourceLabel": "TS1: Phishing email through Constant Contact",
            "targetLabel": "T1566.002",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS1: Phishing email through Constant Contact implements T1566.002.",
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
        "x": 1524.6,
        "y": -1328.7
      }
    },
    {
      "data": {
        "id": "cs5-t2",
        "name": "T1584.001",
        "label": "T1584.001",
        "metamodelEntity": "TTP",
        "description": "T1584.001 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1584.001"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs5-ts2-implements-t2",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts2",
            "target": "cs5-t2",
            "sourceLabel": "TS2: Redirect to attacker-controlled infrastructure",
            "targetLabel": "T1584.001",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS2: Redirect to attacker-controlled infrastructure implements T1584.001.",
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
        "x": 1227,
        "y": -1230.1
      }
    },
    {
      "data": {
        "id": "cs5-t3",
        "name": "T1105",
        "label": "T1105",
        "metamodelEntity": "TTP",
        "description": "T1105 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1105"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs5-ts3-implements-t3",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts3",
            "target": "cs5-t3",
            "sourceLabel": "TS3: Deliver malicious ISO",
            "targetLabel": "T1105",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS3: Deliver malicious ISO implements T1105.",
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
        "x": 584,
        "y": -1079.4
      }
    },
    {
      "data": {
        "id": "cs5-t4",
        "name": "T1204.002",
        "label": "T1204.002",
        "metamodelEntity": "TTP",
        "description": "T1204.002 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1204.002"
        ],
        "outgoingRelations": [
          {
            "id": "cs5-t4-exploitsVulnerability-hv",
            "label": "exploitsVulnerability",
            "name": "exploitsVulnerability",
            "kind": "relationship",
            "source": "cs5-t4",
            "target": "cs5-hv",
            "sourceLabel": "T1204.002",
            "targetLabel": "Prone to Phishing",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "T1204.002 exploitsVulnerability Prone to Phishing.",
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
            "id": "cs5-ts4-implements-t4",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts4",
            "target": "cs5-t4",
            "sourceLabel": "TS4: Execute the malicious file",
            "targetLabel": "T1204.002",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS4: Execute the malicious file implements T1204.002.",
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
        "y": -928.8
      }
    },
    {
      "data": {
        "id": "cs5-t5",
        "name": "T1218.011",
        "label": "T1218.011",
        "metamodelEntity": "TTP",
        "description": "T1218.011 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1218.011"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs5-ts5-implements-t5",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts5",
            "target": "cs5-t5",
            "sourceLabel": "TS5: Launch DLL",
            "targetLabel": "T1218.011",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS5: Launch DLL implements T1218.011.",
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
        "x": 732.8,
        "y": -788.6
      }
    },
    {
      "data": {
        "id": "cs5-t6",
        "name": "T1588.001",
        "label": "T1588.001",
        "metamodelEntity": "TTP",
        "description": "T1588.001 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1588.001"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs5-ts6-implements-t6",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts6",
            "target": "cs5-t6",
            "sourceLabel": "TS6: Cobalt Strike Beacon loader",
            "targetLabel": "T1588.001",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS6: Cobalt Strike Beacon loader implements T1588.001.",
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
        "x": 328,
        "y": -497.9
      }
    },
    {
      "data": {
        "id": "cs5-t7",
        "name": "T1071",
        "label": "T1071",
        "metamodelEntity": "TTP",
        "description": "T1071 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1071"
        ],
        "outgoingRelations": [
          {
            "id": "cs5-t7-violates-integ",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs5-t7",
            "target": "cs5-integ",
            "sourceLabel": "T1071",
            "targetLabel": "Integrity",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1071 violates Integrity.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "TTP 0..* — 0..* SecurityRequirement",
            "metamodelRelationship": "TTP violates SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-t7-violates-conf",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs5-t7",
            "target": "cs5-conf",
            "sourceLabel": "T1071",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1071 violates Confidentiality.",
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
            "id": "cs5-ts7-implements-t7",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs5-ts7",
            "target": "cs5-t7",
            "sourceLabel": "TS7: Establish persistent access",
            "targetLabel": "T1071",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS7: Establish persistent access implements T1071.",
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
        "x": 341,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs5-cci",
        "name": "Constant Contact Instance",
        "label": "Constant Contact Instance",
        "metamodelEntity": "AttackToolInstance",
        "description": "Constant Contact Instance is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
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
            "id": "cs5-cci-instanceOf-cc",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-cci",
            "target": "cs5-cc",
            "sourceLabel": "Constant Contact Instance",
            "targetLabel": "Constant Contact",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Constant Contact Instance instanceOf Constant Contact.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-cci-hasConfig-cfg",
            "label": "hasConfig",
            "name": "hasConfig",
            "kind": "relationship",
            "source": "cs5-cci",
            "target": "cs5-cfg",
            "sourceLabel": "Constant Contact Instance",
            "targetLabel": "Custom email template",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolConfiguration",
            "description": "Constant Contact Instance hasConfig Custom email template.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolConfiguration",
            "metamodelRelationship": "AttackToolInstance hasConfig AttackToolConfiguration",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs5-ts1-employs-cci",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs5-ts1",
            "target": "cs5-cci",
            "sourceLabel": "TS1: Phishing email through Constant Contact",
            "targetLabel": "Constant Contact Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS1: Phishing email through Constant Contact employs Constant Contact Instance.",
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
        "x": 1627.5,
        "y": -1439
      }
    },
    {
      "data": {
        "id": "cs5-cc",
        "name": "Constant Contact",
        "label": "Constant Contact",
        "metamodelEntity": "AttackTool",
        "description": "Constant Contact is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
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
        "outgoingRelations": [
          {
            "id": "cs5-cc-requires-cfg",
            "label": "requires",
            "name": "requires",
            "kind": "relationship",
            "source": "cs5-cc",
            "target": "cs5-cfg",
            "sourceLabel": "Constant Contact",
            "targetLabel": "Custom email template",
            "sourceMetamodelEntity": "AttackTool",
            "targetMetamodelEntity": "AttackToolConfiguration",
            "description": "Constant Contact requires Custom email template.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackTool 0..* — 0..* AttackToolConfiguration",
            "metamodelRelationship": "AttackTool requires AttackToolConfiguration",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs5-cci-instanceOf-cc",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-cci",
            "target": "cs5-cc",
            "sourceLabel": "Constant Contact Instance",
            "targetLabel": "Constant Contact",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Constant Contact Instance instanceOf Constant Contact.",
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
        "x": 1813.5,
        "y": -1230.1
      }
    },
    {
      "data": {
        "id": "cs5-cfg",
        "name": "Custom email template",
        "label": "Custom email template",
        "metamodelEntity": "AttackToolConfiguration",
        "description": "Custom email template is an instance of the AttackToolConfiguration entity. Configuration of an attack tool instance (e.g., the phishing domain and the targeted mailbox service).",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Malware configuration extraction reports",
          "Tool documentation",
          "Public repositories",
          "Forensic analysis",
          "Incident-response reports"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs5-cci-hasConfig-cfg",
            "label": "hasConfig",
            "name": "hasConfig",
            "kind": "relationship",
            "source": "cs5-cci",
            "target": "cs5-cfg",
            "sourceLabel": "Constant Contact Instance",
            "targetLabel": "Custom email template",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolConfiguration",
            "description": "Constant Contact Instance hasConfig Custom email template.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolConfiguration",
            "metamodelRelationship": "AttackToolInstance hasConfig AttackToolConfiguration",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-cc-requires-cfg",
            "label": "requires",
            "name": "requires",
            "kind": "relationship",
            "source": "cs5-cc",
            "target": "cs5-cfg",
            "sourceLabel": "Constant Contact",
            "targetLabel": "Custom email template",
            "sourceMetamodelEntity": "AttackTool",
            "targetMetamodelEntity": "AttackToolConfiguration",
            "description": "Constant Contact requires Custom email template.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackTool 0..* — 0..* AttackToolConfiguration",
            "metamodelRelationship": "AttackTool requires AttackToolConfiguration",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1813.5,
        "y": -1079.4
      }
    },
    {
      "data": {
        "id": "cs5-iso",
        "name": "Malicious ISO File",
        "label": "Malicious ISO File",
        "metamodelEntity": "AttackToolInstance",
        "description": "Malicious ISO File is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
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
            "id": "cs5-iso-instanceOf-isot",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-iso",
            "target": "cs5-isot",
            "sourceLabel": "Malicious ISO File",
            "targetLabel": "ISO File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Malicious ISO File instanceOf ISO File.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-iso-deploys-lnk",
            "label": "deploys",
            "name": "deploys",
            "kind": "relationship",
            "source": "cs5-iso",
            "target": "cs5-lnk",
            "sourceLabel": "Malicious ISO File",
            "targetLabel": "Reports.lnk",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "Malicious ISO File deploys Reports.lnk.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "AttackToolInstance deploys AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-iso-deploys-pdf",
            "label": "deploys",
            "name": "deploys",
            "kind": "relationship",
            "source": "cs5-iso",
            "target": "cs5-pdf",
            "sourceLabel": "Malicious ISO File",
            "targetLabel": "ica-declass.pdf",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "Malicious ISO File deploys ica-declass.pdf.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "AttackToolInstance deploys AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-iso-deploys-dll",
            "label": "deploys",
            "name": "deploys",
            "kind": "relationship",
            "source": "cs5-iso",
            "target": "cs5-dll",
            "sourceLabel": "Malicious ISO File",
            "targetLabel": "Document.dll",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "Malicious ISO File deploys Document.dll.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "AttackToolInstance deploys AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs5-ts3-employs-iso",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs5-ts3",
            "target": "cs5-iso",
            "sourceLabel": "TS3: Deliver malicious ISO",
            "targetLabel": "Malicious ISO File",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS3: Deliver malicious ISO employs Malicious ISO File.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts4-employs-iso",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs5-ts4",
            "target": "cs5-iso",
            "sourceLabel": "TS4: Execute the malicious file",
            "targetLabel": "Malicious ISO File",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS4: Execute the malicious file employs Malicious ISO File.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ioc-associatedTo-iso",
            "label": "associatedTo",
            "name": "associatedTo",
            "kind": "relationship",
            "source": "cs5-ioc",
            "target": "cs5-iso",
            "sourceLabel": "SHA-256: 2523f94b...31252",
            "targetLabel": "Malicious ISO File",
            "sourceMetamodelEntity": "Indicator",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "SHA-256: 2523f94b...31252 associatedTo Malicious ISO File.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..1",
            "cardinality": "Indicator 0..* — 0..1 AttackToolInstance",
            "metamodelRelationship": "Indicator associatedTo AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 459.4,
        "y": -928.8
      }
    },
    {
      "data": {
        "id": "cs5-isot",
        "name": "ISO File",
        "label": "ISO File",
        "metamodelEntity": "AttackTool",
        "description": "ISO File is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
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
            "id": "cs5-iso-instanceOf-isot",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-iso",
            "target": "cs5-isot",
            "sourceLabel": "Malicious ISO File",
            "targetLabel": "ISO File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Malicious ISO File instanceOf ISO File.",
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
        "x": 52.7,
        "y": -788.6
      }
    },
    {
      "data": {
        "id": "cs5-lnk",
        "name": "Reports.lnk",
        "label": "Reports.lnk",
        "metamodelEntity": "AttackToolInstance",
        "description": "Reports.lnk is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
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
            "id": "cs5-lnk-instanceOf-lnkt",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-lnk",
            "target": "cs5-lnkt",
            "sourceLabel": "Reports.lnk",
            "targetLabel": "LNK File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Reports.lnk instanceOf LNK File.",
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
            "id": "cs5-iso-deploys-lnk",
            "label": "deploys",
            "name": "deploys",
            "kind": "relationship",
            "source": "cs5-iso",
            "target": "cs5-lnk",
            "sourceLabel": "Malicious ISO File",
            "targetLabel": "Reports.lnk",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "Malicious ISO File deploys Reports.lnk.",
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
        "x": 207.7,
        "y": -788.6
      }
    },
    {
      "data": {
        "id": "cs5-lnkt",
        "name": "LNK File",
        "label": "LNK File",
        "metamodelEntity": "AttackTool",
        "description": "LNK File is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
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
            "id": "cs5-lnk-instanceOf-lnkt",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-lnk",
            "target": "cs5-lnkt",
            "sourceLabel": "Reports.lnk",
            "targetLabel": "LNK File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Reports.lnk instanceOf LNK File.",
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
        "x": 207.7,
        "y": -648.5
      }
    },
    {
      "data": {
        "id": "cs5-pdf",
        "name": "ica-declass.pdf",
        "label": "ica-declass.pdf",
        "metamodelEntity": "AttackToolInstance",
        "description": "ica-declass.pdf is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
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
            "id": "cs5-pdf-instanceOf-pdft",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-pdf",
            "target": "cs5-pdft",
            "sourceLabel": "ica-declass.pdf",
            "targetLabel": "PDF File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "ica-declass.pdf instanceOf PDF File.",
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
            "id": "cs5-iso-deploys-pdf",
            "label": "deploys",
            "name": "deploys",
            "kind": "relationship",
            "source": "cs5-iso",
            "target": "cs5-pdf",
            "sourceLabel": "Malicious ISO File",
            "targetLabel": "ica-declass.pdf",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "Malicious ISO File deploys ica-declass.pdf.",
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
        "x": 391.2,
        "y": -788.6
      }
    },
    {
      "data": {
        "id": "cs5-pdft",
        "name": "PDF File",
        "label": "PDF File",
        "metamodelEntity": "AttackTool",
        "description": "PDF File is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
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
            "id": "cs5-pdf-instanceOf-pdft",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-pdf",
            "target": "cs5-pdft",
            "sourceLabel": "ica-declass.pdf",
            "targetLabel": "PDF File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "ica-declass.pdf instanceOf PDF File.",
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
        "x": 391.2,
        "y": -648.5
      }
    },
    {
      "data": {
        "id": "cs5-dll",
        "name": "Document.dll",
        "label": "Document.dll",
        "metamodelEntity": "AttackToolInstance",
        "description": "Document.dll is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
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
            "id": "cs5-dll-instanceOf-dllt",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-dll",
            "target": "cs5-dllt",
            "sourceLabel": "Document.dll",
            "targetLabel": "DLL File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Document.dll instanceOf DLL File.",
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
            "id": "cs5-iso-deploys-dll",
            "label": "deploys",
            "name": "deploys",
            "kind": "relationship",
            "source": "cs5-iso",
            "target": "cs5-dll",
            "sourceLabel": "Malicious ISO File",
            "targetLabel": "Document.dll",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "Malicious ISO File deploys Document.dll.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "AttackToolInstance deploys AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs5-ts5-employs-dll",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs5-ts5",
            "target": "cs5-dll",
            "sourceLabel": "TS5: Launch DLL",
            "targetLabel": "Document.dll",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS5: Launch DLL employs Document.dll.",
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
        "x": 575.4,
        "y": -788.6
      }
    },
    {
      "data": {
        "id": "cs5-dllt",
        "name": "DLL File",
        "label": "DLL File",
        "metamodelEntity": "AttackTool",
        "description": "DLL File is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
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
            "id": "cs5-dll-instanceOf-dllt",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-dll",
            "target": "cs5-dllt",
            "sourceLabel": "Document.dll",
            "targetLabel": "DLL File",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Document.dll instanceOf DLL File.",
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
        "x": 520.8,
        "y": -648.5
      }
    },
    {
      "data": {
        "id": "cs5-csi",
        "name": "Cobalt Strike Instance",
        "label": "Cobalt Strike Instance",
        "metamodelEntity": "AttackToolInstance",
        "description": "Cobalt Strike Instance is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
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
            "id": "cs5-csi-instanceOf-cs",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-csi",
            "target": "cs5-cs",
            "sourceLabel": "Cobalt Strike Instance",
            "targetLabel": "Cobalt Strike",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Cobalt Strike Instance instanceOf Cobalt Strike.",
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
            "id": "cs5-ts6-employs-csi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs5-ts6",
            "target": "cs5-csi",
            "sourceLabel": "TS6: Cobalt Strike Beacon loader",
            "targetLabel": "Cobalt Strike Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS6: Cobalt Strike Beacon loader employs Cobalt Strike Instance.",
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
        "x": 687,
        "y": -497.9
      }
    },
    {
      "data": {
        "id": "cs5-cs",
        "name": "Cobalt Strike",
        "label": "Cobalt Strike",
        "metamodelEntity": "AttackTool",
        "description": "Cobalt Strike is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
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
            "id": "cs5-csi-instanceOf-cs",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs5-csi",
            "target": "cs5-cs",
            "sourceLabel": "Cobalt Strike Instance",
            "targetLabel": "Cobalt Strike",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "Cobalt Strike Instance instanceOf Cobalt Strike.",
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
        "x": 687,
        "y": -334.8
      }
    },
    {
      "data": {
        "id": "cs5-ioc",
        "name": "SHA-256: 2523f94b...31252",
        "label": "SHA-256: 2523f94b...31252",
        "metamodelEntity": "Indicator",
        "description": "SHA-256: 2523f94b...31252 is an instance of the Indicator entity. Observable evidence produced by an attack tool instance, such as an IP address, a domain name, or a hash (determinant D6, pattern P5).",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "SIEM alerts",
          "Detection rules",
          "Threat intelligence feeds",
          "Malware analysis reports",
          "DNS, proxy, network, or endpoint logs"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs5-ioc-associatedTo-iso",
            "label": "associatedTo",
            "name": "associatedTo",
            "kind": "relationship",
            "source": "cs5-ioc",
            "target": "cs5-iso",
            "sourceLabel": "SHA-256: 2523f94b...31252",
            "targetLabel": "Malicious ISO File",
            "sourceMetamodelEntity": "Indicator",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "SHA-256: 2523f94b...31252 associatedTo Malicious ISO File.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..1",
            "cardinality": "Indicator 0..* — 0..1 AttackToolInstance",
            "metamodelRelationship": "Indicator associatedTo AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": []
      },
      "position": {
        "x": 726,
        "y": -1079.4
      }
    },
    {
      "data": {
        "id": "cs5-ctry",
        "name": "Undisclosed country",
        "label": "Undisclosed country",
        "metamodelEntity": "HomeCountry",
        "description": "Undisclosed country is an instance of the HomeCountry entity. Country in which the organization is based (e.g., the UK). Matched against the countries on which a campaign focuses to assess campaign relevance.",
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
            "id": "cs5-org-basedIn-ctry",
            "label": "basedIn",
            "name": "basedIn",
            "kind": "relationship",
            "source": "cs5-org",
            "target": "cs5-ctry",
            "sourceLabel": "OrgFive",
            "targetLabel": "Undisclosed country",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "HomeCountry",
            "description": "OrgFive basedIn Undisclosed country.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* HomeCountry",
            "metamodelRelationship": "Organization basedIn HomeCountry",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1122,
        "y": -859
      }
    },
    {
      "data": {
        "id": "cs5-ut",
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
            "id": "cs5-u1-hasUserType-ut",
            "label": "hasUserType",
            "name": "hasUserType",
            "kind": "relationship",
            "source": "cs5-u1",
            "target": "cs5-ut",
            "sourceLabel": "U1",
            "targetLabel": "Employee",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "UserType",
            "description": "U1 hasUserType Employee.",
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
        "x": 1350,
        "y": -559
      }
    },
    {
      "data": {
        "id": "cs5-mbox",
        "name": "U1 mailbox",
        "label": "U1 mailbox",
        "metamodelEntity": "Data",
        "description": "U1 mailbox is an instance of the Data entity. Digital content stored, processed, or transmitted within the infrastructure, e.g., emails, documents, or database records, classified by a data type (DataType).",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Data catalogue",
          "DLP or classification tools",
          "Document repositories",
          "Email systems",
          "Database inventories",
          "Business owner interviews"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs5-mbox-hasDataType-dt",
            "label": "hasDataType",
            "name": "hasDataType",
            "kind": "relationship",
            "source": "cs5-mbox",
            "target": "cs5-dt",
            "sourceLabel": "U1 mailbox",
            "targetLabel": "Email",
            "sourceMetamodelEntity": "Data",
            "targetMetamodelEntity": "DataType",
            "description": "U1 mailbox hasDataType Email.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Data 0..* — 1 DataType",
            "metamodelRelationship": "Data hasDataType DataType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs5-acc-grantsAccessTo-mbox",
            "label": "grantsAccessTo",
            "name": "grantsAccessTo",
            "kind": "relationship",
            "source": "cs5-acc",
            "target": "cs5-mbox",
            "sourceLabel": "U1 email account",
            "targetLabel": "U1 mailbox",
            "sourceMetamodelEntity": "Account",
            "targetMetamodelEntity": "Data",
            "description": "U1 email account grantsAccessTo U1 mailbox. Privilege level: User.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Resource",
            "metamodelRelationship": "Account grantsAccessTo Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false,
            "associationClass": "cs5-pl-user"
          },
          {
            "id": "cs5-n1-hostsResource-mbox",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs5-n1",
            "target": "cs5-mbox",
            "sourceLabel": "N1",
            "targetLabel": "U1 mailbox",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Data",
            "description": "N1 hostsResource U1 mailbox.",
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
        "x": 1496,
        "y": -425
      }
    },
    {
      "data": {
        "id": "cs5-dt",
        "name": "Email",
        "label": "Email",
        "metamodelEntity": "DataType",
        "description": "Email is an instance of the DataType entity. Generic classification of data, such as credentials or personal data.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Data classification policy",
          "Information governance catalogue",
          "DLP classification rules",
          "Data dictionary",
          "Business glossary"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs5-mbox-hasDataType-dt",
            "label": "hasDataType",
            "name": "hasDataType",
            "kind": "relationship",
            "source": "cs5-mbox",
            "target": "cs5-dt",
            "sourceLabel": "U1 mailbox",
            "targetLabel": "Email",
            "sourceMetamodelEntity": "Data",
            "targetMetamodelEntity": "DataType",
            "description": "U1 mailbox hasDataType Email.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Data 0..* — 1 DataType",
            "metamodelRelationship": "Data hasDataType DataType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1711,
        "y": -471
      }
    }
  ],
  "edges": [
    {
      "data": {
        "id": "cs5-org-operatesIn-pol",
        "label": "operatesIn",
        "name": "operatesIn",
        "kind": "relationship",
        "source": "cs5-org",
        "target": "cs5-pol",
        "sourceLabel": "OrgFive",
        "targetLabel": "Politics",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "Sector",
        "description": "OrgFive operatesIn Politics.",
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
        "id": "cs5-org-hasBusinessRequirement-br",
        "label": "hasBusinessRequirement",
        "name": "hasBusinessRequirement",
        "kind": "relationship",
        "source": "cs5-org",
        "target": "cs5-br",
        "sourceLabel": "OrgFive",
        "targetLabel": "IT systems must be protected against unauthorized access",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "BusinessRequirement",
        "description": "OrgFive hasBusinessRequirement IT systems must be protected against unauthorized access.",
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
        "id": "cs5-br-drivesSecurityRequirement-asri",
        "label": "drivesSecurityRequirement",
        "name": "drivesSecurityRequirement",
        "kind": "relationship",
        "source": "cs5-br",
        "target": "cs5-asri",
        "sourceLabel": "IT systems must be protected against unauthorized access",
        "targetLabel": "Integrity of data",
        "sourceMetamodelEntity": "BusinessRequirement",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "IT systems must be protected against unauthorized access drivesSecurityRequirement Integrity of data.",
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
        "id": "cs5-br-drivesSecurityRequirement-asrc",
        "label": "drivesSecurityRequirement",
        "name": "drivesSecurityRequirement",
        "kind": "relationship",
        "source": "cs5-br",
        "target": "cs5-asrc",
        "sourceLabel": "IT systems must be protected against unauthorized access",
        "targetLabel": "Confidentiality of data",
        "sourceMetamodelEntity": "BusinessRequirement",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "IT systems must be protected against unauthorized access drivesSecurityRequirement Confidentiality of data.",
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
        "id": "cs5-asri-implementationOf-integ",
        "label": "implementationOf",
        "name": "implementationOf",
        "kind": "relationship",
        "source": "cs5-asri",
        "target": "cs5-integ",
        "sourceLabel": "Integrity of data",
        "targetLabel": "Integrity",
        "sourceMetamodelEntity": "AssetSecurityRequirement",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "Integrity of data implementationOf Integrity.",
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
        "id": "cs5-asrc-implementationOf-conf",
        "label": "implementationOf",
        "name": "implementationOf",
        "kind": "relationship",
        "source": "cs5-asrc",
        "target": "cs5-conf",
        "sourceLabel": "Confidentiality of data",
        "targetLabel": "Confidentiality",
        "sourceMetamodelEntity": "AssetSecurityRequirement",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "Confidentiality of data implementationOf Confidentiality.",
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
        "id": "cs5-data-hasSecurityRequirement-asri",
        "label": "hasSecurityRequirement",
        "name": "hasSecurityRequirement",
        "kind": "relationship",
        "source": "cs5-data",
        "target": "cs5-asri",
        "sourceLabel": "Policies Draft",
        "targetLabel": "Integrity of data",
        "sourceMetamodelEntity": "Asset",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Policies Draft hasSecurityRequirement Integrity of data.",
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
        "id": "cs5-data-hasSecurityRequirement-asrc",
        "label": "hasSecurityRequirement",
        "name": "hasSecurityRequirement",
        "kind": "relationship",
        "source": "cs5-data",
        "target": "cs5-asrc",
        "sourceLabel": "Policies Draft",
        "targetLabel": "Confidentiality of data",
        "sourceMetamodelEntity": "Asset",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Policies Draft hasSecurityRequirement Confidentiality of data.",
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
        "id": "cs5-org-manages-infra",
        "label": "manages",
        "name": "manages",
        "kind": "relationship",
        "source": "cs5-org",
        "target": "cs5-infra",
        "sourceLabel": "OrgFive",
        "targetLabel": "Prod. Infra",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "Infrastructure",
        "description": "OrgFive manages Prod. Infra.",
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
        "id": "cs5-infra-madeBy-n1",
        "label": "madeBy",
        "name": "madeBy",
        "kind": "relationship",
        "source": "cs5-infra",
        "target": "cs5-n1",
        "sourceLabel": "Prod. Infra",
        "targetLabel": "N1",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "Node",
        "description": "Prod. Infra madeBy N1.",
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
        "id": "cs5-infra-usedBy-u1",
        "label": "usedBy",
        "name": "usedBy",
        "kind": "relationship",
        "source": "cs5-infra",
        "target": "cs5-u1",
        "sourceLabel": "Prod. Infra",
        "targetLabel": "U1",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "User",
        "description": "Prod. Infra usedBy U1.",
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
        "id": "cs5-u1-hasAccount-dacc",
        "label": "hasAccount",
        "name": "hasAccount",
        "kind": "relationship",
        "source": "cs5-u1",
        "target": "cs5-dacc",
        "sourceLabel": "U1",
        "targetLabel": "U1 domain account",
        "sourceMetamodelEntity": "User",
        "targetMetamodelEntity": "Account",
        "description": "U1 hasAccount U1 domain account.",
        "sourceCardinality": "1",
        "targetCardinality": "0..*",
        "cardinality": "User 1 — 0..* Account",
        "metamodelRelationship": "User hasAccount Account",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs5-dacc-grantsAccessTo-n1",
        "label": "grantsAccessTo",
        "name": "grantsAccessTo",
        "kind": "relationship",
        "source": "cs5-dacc",
        "target": "cs5-n1",
        "sourceLabel": "U1 domain account",
        "targetLabel": "N1",
        "sourceMetamodelEntity": "Account",
        "targetMetamodelEntity": "Node",
        "description": "U1 domain account grantsAccessTo N1. Privilege level: User.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Account 0..* — 1..* Node",
        "metamodelRelationship": "Account grantsAccessTo Node",
        "matchedMetamodelRelationship": true,
        "inferred": false,
        "associationClass": "cs5-pl-user"
      }
    },
    {
      "data": {
        "id": "cs5-u1-hasAccount-acc",
        "label": "hasAccount",
        "name": "hasAccount",
        "kind": "relationship",
        "source": "cs5-u1",
        "target": "cs5-acc",
        "sourceLabel": "U1",
        "targetLabel": "U1 email account",
        "sourceMetamodelEntity": "User",
        "targetMetamodelEntity": "Account",
        "description": "U1 hasAccount U1 email account.",
        "sourceCardinality": "1",
        "targetCardinality": "0..*",
        "cardinality": "User 1 — 0..* Account",
        "metamodelRelationship": "User hasAccount Account",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs5-hv-affects-u1",
        "label": "affects",
        "name": "affects",
        "kind": "relationship",
        "source": "cs5-hv",
        "target": "cs5-u1",
        "sourceLabel": "Prone to Phishing",
        "targetLabel": "U1",
        "sourceMetamodelEntity": "HumanVulnerability",
        "targetMetamodelEntity": "User",
        "description": "Prone to Phishing affects U1.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "HumanVulnerability 0..* — 1..* User",
        "metamodelRelationship": "HumanVulnerability affects User",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs5-n1-hasNodeType-nt",
        "label": "hasNodeType",
        "name": "hasNodeType",
        "kind": "relationship",
        "source": "cs5-n1",
        "target": "cs5-nt",
        "sourceLabel": "N1",
        "targetLabel": "Desktop Computer",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "NodeType",
        "description": "N1 hasNodeType Desktop Computer.",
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
        "id": "cs5-n1-runsOS-osi",
        "label": "runsOS",
        "name": "runsOS",
        "kind": "relationship",
        "source": "cs5-n1",
        "target": "cs5-osi",
        "sourceLabel": "N1",
        "targetLabel": "Windows Instance",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "OSInstance",
        "description": "N1 runsOS Windows Instance.",
        "sourceCardinality": "1",
        "targetCardinality": "0..1",
        "cardinality": "Node 1 — 0..1 OSInstance",
        "metamodelRelationship": "Node runsOS OSInstance",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs5-osi-instanceOf-os",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs5-osi",
        "target": "cs5-os",
        "sourceLabel": "Windows Instance",
        "targetLabel": "Windows",
        "sourceMetamodelEntity": "OSInstance",
        "targetMetamodelEntity": "OS",
        "description": "Windows Instance instanceOf Windows.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "OSInstance 0..* — 1 OS",
        "metamodelRelationship": "OSInstance instanceOf OS",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs5-n1-hostsResource-data",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs5-n1",
        "target": "cs5-data",
        "sourceLabel": "N1",
        "targetLabel": "Policies Draft",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Asset",
        "description": "N1 hostsResource Policies Draft.",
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
        "id": "cs5-n1-isSource-cout",
        "label": "isSource",
        "name": "isSource",
        "kind": "relationship",
        "source": "cs5-n1",
        "target": "cs5-cout",
        "sourceLabel": "N1",
        "targetLabel": "N1 -> Internet",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N1 isSource N1 -> Internet.",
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
        "id": "cs5-cout-hasDestinationPort-p443",
        "label": "hasDestinationPort",
        "name": "hasDestinationPort",
        "kind": "relationship",
        "source": "cs5-cout",
        "target": "cs5-p443",
        "sourceLabel": "N1 -> Internet",
        "targetLabel": "443/TCP",
        "sourceMetamodelEntity": "Connection",
        "targetMetamodelEntity": "Port",
        "description": "N1 -> Internet hasDestinationPort 443/TCP.",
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
        "id": "cs5-actor-alias-alias",
        "label": "alias",
        "name": "alias",
        "kind": "relationship",
        "source": "cs5-actor",
        "target": "cs5-alias",
        "sourceLabel": "NOBELIUM",
        "targetLabel": "APT29",
        "sourceMetamodelEntity": "ThreatActor",
        "targetMetamodelEntity": "ThreatActor",
        "description": "NOBELIUM alias APT29.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatActor 0..* — 0..* ThreatActor",
        "metamodelRelationship": "ThreatActor alias ThreatActor",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs5-actor-initiates-threat",
        "label": "initiates",
        "name": "initiates",
        "kind": "relationship",
        "source": "cs5-actor",
        "target": "cs5-threat",
        "sourceLabel": "NOBELIUM",
        "targetLabel": "NOBELIUM Attack",
        "sourceMetamodelEntity": "ThreatActor",
        "targetMetamodelEntity": "Threat",
        "description": "NOBELIUM initiates NOBELIUM Attack.",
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
        "id": "cs5-threat-startsWith-ts1",
        "label": "startsWith",
        "name": "startsWith",
        "kind": "relationship",
        "source": "cs5-threat",
        "target": "cs5-ts1",
        "sourceLabel": "NOBELIUM Attack",
        "targetLabel": "TS1: Phishing email through Constant Contact",
        "sourceMetamodelEntity": "Threat",
        "targetMetamodelEntity": "ThreatStep",
        "description": "NOBELIUM Attack startsWith TS1: Phishing email through Constant Contact.",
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
        "id": "cs5-ts1-followedBy-ts2",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs5-ts1",
        "target": "cs5-ts2",
        "sourceLabel": "TS1: Phishing email through Constant Contact",
        "targetLabel": "TS2: Redirect to attacker-controlled infrastructure",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS1: Phishing email through Constant Contact followedBy TS2: Redirect to attacker-controlled infrastructure.",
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
        "id": "cs5-ts2-followedBy-ts3",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs5-ts2",
        "target": "cs5-ts3",
        "sourceLabel": "TS2: Redirect to attacker-controlled infrastructure",
        "targetLabel": "TS3: Deliver malicious ISO",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS2: Redirect to attacker-controlled infrastructure followedBy TS3: Deliver malicious ISO.",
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
        "id": "cs5-ts3-followedBy-ts4",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs5-ts3",
        "target": "cs5-ts4",
        "sourceLabel": "TS3: Deliver malicious ISO",
        "targetLabel": "TS4: Execute the malicious file",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS3: Deliver malicious ISO followedBy TS4: Execute the malicious file.",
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
        "id": "cs5-ts4-followedBy-ts5",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs5-ts4",
        "target": "cs5-ts5",
        "sourceLabel": "TS4: Execute the malicious file",
        "targetLabel": "TS5: Launch DLL",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS4: Execute the malicious file followedBy TS5: Launch DLL.",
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
        "id": "cs5-ts5-followedBy-ts6",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs5-ts5",
        "target": "cs5-ts6",
        "sourceLabel": "TS5: Launch DLL",
        "targetLabel": "TS6: Cobalt Strike Beacon loader",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS5: Launch DLL followedBy TS6: Cobalt Strike Beacon loader.",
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
        "id": "cs5-ts6-followedBy-ts7",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs5-ts6",
        "target": "cs5-ts7",
        "sourceLabel": "TS6: Cobalt Strike Beacon loader",
        "targetLabel": "TS7: Establish persistent access",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS6: Cobalt Strike Beacon loader followedBy TS7: Establish persistent access.",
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
        "id": "cs5-ts1-implements-t1",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs5-ts1",
        "target": "cs5-t1",
        "sourceLabel": "TS1: Phishing email through Constant Contact",
        "targetLabel": "T1566.002",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS1: Phishing email through Constant Contact implements T1566.002.",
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
        "id": "cs5-ts2-implements-t2",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs5-ts2",
        "target": "cs5-t2",
        "sourceLabel": "TS2: Redirect to attacker-controlled infrastructure",
        "targetLabel": "T1584.001",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS2: Redirect to attacker-controlled infrastructure implements T1584.001.",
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
        "id": "cs5-ts3-implements-t3",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs5-ts3",
        "target": "cs5-t3",
        "sourceLabel": "TS3: Deliver malicious ISO",
        "targetLabel": "T1105",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS3: Deliver malicious ISO implements T1105.",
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
        "id": "cs5-ts4-implements-t4",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs5-ts4",
        "target": "cs5-t4",
        "sourceLabel": "TS4: Execute the malicious file",
        "targetLabel": "T1204.002",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS4: Execute the malicious file implements T1204.002.",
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
        "id": "cs5-ts5-implements-t5",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs5-ts5",
        "target": "cs5-t5",
        "sourceLabel": "TS5: Launch DLL",
        "targetLabel": "T1218.011",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS5: Launch DLL implements T1218.011.",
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
        "id": "cs5-ts6-implements-t6",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs5-ts6",
        "target": "cs5-t6",
        "sourceLabel": "TS6: Cobalt Strike Beacon loader",
        "targetLabel": "T1588.001",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS6: Cobalt Strike Beacon loader implements T1588.001.",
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
        "id": "cs5-ts7-implements-t7",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs5-ts7",
        "target": "cs5-t7",
        "sourceLabel": "TS7: Establish persistent access",
        "targetLabel": "T1071",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS7: Establish persistent access implements T1071.",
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
        "id": "cs5-ts1-exploits-hv",
        "label": "exploits",
        "name": "exploits",
        "kind": "relationship",
        "source": "cs5-ts1",
        "target": "cs5-hv",
        "sourceLabel": "TS1: Phishing email through Constant Contact",
        "targetLabel": "Prone to Phishing",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "HumanVulnerability",
        "description": "TS1: Phishing email through Constant Contact exploits Prone to Phishing. Inferred from the match of the feasible step.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
        "metamodelRelationship": "ThreatStep exploits Vulnerability",
        "matchedMetamodelRelationship": true,
        "inferred": true
      }
    },
    {
      "data": {
        "id": "cs5-t1-exploitsVulnerability-hv",
        "label": "exploitsVulnerability",
        "name": "exploitsVulnerability",
        "kind": "relationship",
        "source": "cs5-t1",
        "target": "cs5-hv",
        "sourceLabel": "T1566.002",
        "targetLabel": "Prone to Phishing",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "HumanVulnerability",
        "description": "T1566.002 exploitsVulnerability Prone to Phishing.",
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
        "id": "cs5-ts4-exploits-hv",
        "label": "exploits",
        "name": "exploits",
        "kind": "relationship",
        "source": "cs5-ts4",
        "target": "cs5-hv",
        "sourceLabel": "TS4: Execute the malicious file",
        "targetLabel": "Prone to Phishing",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "HumanVulnerability",
        "description": "TS4: Execute the malicious file exploits Prone to Phishing. Inferred from the match of the feasible step.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
        "metamodelRelationship": "ThreatStep exploits Vulnerability",
        "matchedMetamodelRelationship": true,
        "inferred": true
      }
    },
    {
      "data": {
        "id": "cs5-t4-exploitsVulnerability-hv",
        "label": "exploitsVulnerability",
        "name": "exploitsVulnerability",
        "kind": "relationship",
        "source": "cs5-t4",
        "target": "cs5-hv",
        "sourceLabel": "T1204.002",
        "targetLabel": "Prone to Phishing",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "HumanVulnerability",
        "description": "T1204.002 exploitsVulnerability Prone to Phishing.",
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
        "id": "cs5-ts1-employs-cci",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "cs5-ts1",
        "target": "cs5-cci",
        "sourceLabel": "TS1: Phishing email through Constant Contact",
        "targetLabel": "Constant Contact Instance",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "TS1: Phishing email through Constant Contact employs Constant Contact Instance.",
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
        "id": "cs5-cci-instanceOf-cc",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs5-cci",
        "target": "cs5-cc",
        "sourceLabel": "Constant Contact Instance",
        "targetLabel": "Constant Contact",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "Constant Contact Instance instanceOf Constant Contact.",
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
        "id": "cs5-cci-hasConfig-cfg",
        "label": "hasConfig",
        "name": "hasConfig",
        "kind": "relationship",
        "source": "cs5-cci",
        "target": "cs5-cfg",
        "sourceLabel": "Constant Contact Instance",
        "targetLabel": "Custom email template",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackToolConfiguration",
        "description": "Constant Contact Instance hasConfig Custom email template.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "AttackToolInstance 0..* — 0..* AttackToolConfiguration",
        "metamodelRelationship": "AttackToolInstance hasConfig AttackToolConfiguration",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs5-cc-requires-cfg",
        "label": "requires",
        "name": "requires",
        "kind": "relationship",
        "source": "cs5-cc",
        "target": "cs5-cfg",
        "sourceLabel": "Constant Contact",
        "targetLabel": "Custom email template",
        "sourceMetamodelEntity": "AttackTool",
        "targetMetamodelEntity": "AttackToolConfiguration",
        "description": "Constant Contact requires Custom email template.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "AttackTool 0..* — 0..* AttackToolConfiguration",
        "metamodelRelationship": "AttackTool requires AttackToolConfiguration",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs5-ts3-employs-iso",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "cs5-ts3",
        "target": "cs5-iso",
        "sourceLabel": "TS3: Deliver malicious ISO",
        "targetLabel": "Malicious ISO File",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "TS3: Deliver malicious ISO employs Malicious ISO File.",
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
        "id": "cs5-ts4-employs-iso",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "cs5-ts4",
        "target": "cs5-iso",
        "sourceLabel": "TS4: Execute the malicious file",
        "targetLabel": "Malicious ISO File",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "TS4: Execute the malicious file employs Malicious ISO File.",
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
        "id": "cs5-iso-instanceOf-isot",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs5-iso",
        "target": "cs5-isot",
        "sourceLabel": "Malicious ISO File",
        "targetLabel": "ISO File",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "Malicious ISO File instanceOf ISO File.",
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
        "id": "cs5-iso-deploys-lnk",
        "label": "deploys",
        "name": "deploys",
        "kind": "relationship",
        "source": "cs5-iso",
        "target": "cs5-lnk",
        "sourceLabel": "Malicious ISO File",
        "targetLabel": "Reports.lnk",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "Malicious ISO File deploys Reports.lnk.",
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
        "id": "cs5-iso-deploys-pdf",
        "label": "deploys",
        "name": "deploys",
        "kind": "relationship",
        "source": "cs5-iso",
        "target": "cs5-pdf",
        "sourceLabel": "Malicious ISO File",
        "targetLabel": "ica-declass.pdf",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "Malicious ISO File deploys ica-declass.pdf.",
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
        "id": "cs5-iso-deploys-dll",
        "label": "deploys",
        "name": "deploys",
        "kind": "relationship",
        "source": "cs5-iso",
        "target": "cs5-dll",
        "sourceLabel": "Malicious ISO File",
        "targetLabel": "Document.dll",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "Malicious ISO File deploys Document.dll.",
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
        "id": "cs5-lnk-instanceOf-lnkt",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs5-lnk",
        "target": "cs5-lnkt",
        "sourceLabel": "Reports.lnk",
        "targetLabel": "LNK File",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "Reports.lnk instanceOf LNK File.",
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
        "id": "cs5-pdf-instanceOf-pdft",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs5-pdf",
        "target": "cs5-pdft",
        "sourceLabel": "ica-declass.pdf",
        "targetLabel": "PDF File",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "ica-declass.pdf instanceOf PDF File.",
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
        "id": "cs5-dll-instanceOf-dllt",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs5-dll",
        "target": "cs5-dllt",
        "sourceLabel": "Document.dll",
        "targetLabel": "DLL File",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "Document.dll instanceOf DLL File.",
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
        "id": "cs5-ioc-associatedTo-iso",
        "label": "associatedTo",
        "name": "associatedTo",
        "kind": "relationship",
        "source": "cs5-ioc",
        "target": "cs5-iso",
        "sourceLabel": "SHA-256: 2523f94b...31252",
        "targetLabel": "Malicious ISO File",
        "sourceMetamodelEntity": "Indicator",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "SHA-256: 2523f94b...31252 associatedTo Malicious ISO File.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..1",
        "cardinality": "Indicator 0..* — 0..1 AttackToolInstance",
        "metamodelRelationship": "Indicator associatedTo AttackToolInstance",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs5-ts5-employs-dll",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "cs5-ts5",
        "target": "cs5-dll",
        "sourceLabel": "TS5: Launch DLL",
        "targetLabel": "Document.dll",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "TS5: Launch DLL employs Document.dll.",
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
        "id": "cs5-ts6-employs-csi",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "cs5-ts6",
        "target": "cs5-csi",
        "sourceLabel": "TS6: Cobalt Strike Beacon loader",
        "targetLabel": "Cobalt Strike Instance",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "TS6: Cobalt Strike Beacon loader employs Cobalt Strike Instance.",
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
        "id": "cs5-csi-instanceOf-cs",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs5-csi",
        "target": "cs5-cs",
        "sourceLabel": "Cobalt Strike Instance",
        "targetLabel": "Cobalt Strike",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "Cobalt Strike Instance instanceOf Cobalt Strike.",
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
        "id": "cs5-ts7-targetsResource-data",
        "label": "targetsResource",
        "name": "targetsResource",
        "kind": "relationship",
        "source": "cs5-ts7",
        "target": "cs5-data",
        "sourceLabel": "TS7: Establish persistent access",
        "targetLabel": "Policies Draft",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "Asset",
        "description": "TS7: Establish persistent access targetsResource Policies Draft. Inferred from the match of the feasible step.",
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
        "id": "cs5-ts7-compromises-asri",
        "label": "compromises",
        "name": "compromises",
        "kind": "relationship",
        "source": "cs5-ts7",
        "target": "cs5-asri",
        "sourceLabel": "TS7: Establish persistent access",
        "targetLabel": "Integrity of data",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "TS7: Establish persistent access compromises Integrity of data. Inferred from the match of the feasible step.",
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
        "id": "cs5-ts7-compromises-asrc",
        "label": "compromises",
        "name": "compromises",
        "kind": "relationship",
        "source": "cs5-ts7",
        "target": "cs5-asrc",
        "sourceLabel": "TS7: Establish persistent access",
        "targetLabel": "Confidentiality of data",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "TS7: Establish persistent access compromises Confidentiality of data. Inferred from the match of the feasible step.",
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
        "id": "cs5-t7-violates-integ",
        "label": "violates",
        "name": "violates",
        "kind": "relationship",
        "source": "cs5-t7",
        "target": "cs5-integ",
        "sourceLabel": "T1071",
        "targetLabel": "Integrity",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "T1071 violates Integrity.",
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
        "id": "cs5-t7-violates-conf",
        "label": "violates",
        "name": "violates",
        "kind": "relationship",
        "source": "cs5-t7",
        "target": "cs5-conf",
        "sourceLabel": "T1071",
        "targetLabel": "Confidentiality",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "T1071 violates Confidentiality.",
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
        "id": "cs5-org-basedIn-ctry",
        "label": "basedIn",
        "name": "basedIn",
        "kind": "relationship",
        "source": "cs5-org",
        "target": "cs5-ctry",
        "sourceLabel": "OrgFive",
        "targetLabel": "Undisclosed country",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "HomeCountry",
        "description": "OrgFive basedIn Undisclosed country.",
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
        "id": "cs5-u1-hasUserType-ut",
        "label": "hasUserType",
        "name": "hasUserType",
        "kind": "relationship",
        "source": "cs5-u1",
        "target": "cs5-ut",
        "sourceLabel": "U1",
        "targetLabel": "Employee",
        "sourceMetamodelEntity": "User",
        "targetMetamodelEntity": "UserType",
        "description": "U1 hasUserType Employee.",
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
        "id": "cs5-n1-hostsResource-osi",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs5-n1",
        "target": "cs5-osi",
        "sourceLabel": "N1",
        "targetLabel": "Windows Instance",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "OSInstance",
        "description": "N1 hostsResource Windows Instance.",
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
        "id": "cs5-acc-grantsAccessTo-mbox",
        "label": "grantsAccessTo",
        "name": "grantsAccessTo",
        "kind": "relationship",
        "source": "cs5-acc",
        "target": "cs5-mbox",
        "sourceLabel": "U1 email account",
        "targetLabel": "U1 mailbox",
        "sourceMetamodelEntity": "Account",
        "targetMetamodelEntity": "Data",
        "description": "U1 email account grantsAccessTo U1 mailbox. Privilege level: User.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Account 0..* — 1..* Resource",
        "metamodelRelationship": "Account grantsAccessTo Resource",
        "matchedMetamodelRelationship": true,
        "inferred": false,
        "associationClass": "cs5-pl-user"
      }
    },
    {
      "data": {
        "id": "cs5-n1-hostsResource-mbox",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs5-n1",
        "target": "cs5-mbox",
        "sourceLabel": "N1",
        "targetLabel": "U1 mailbox",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Data",
        "description": "N1 hostsResource U1 mailbox.",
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
        "id": "cs5-mbox-hasDataType-dt",
        "label": "hasDataType",
        "name": "hasDataType",
        "kind": "relationship",
        "source": "cs5-mbox",
        "target": "cs5-dt",
        "sourceLabel": "U1 mailbox",
        "targetLabel": "Email",
        "sourceMetamodelEntity": "Data",
        "targetMetamodelEntity": "DataType",
        "description": "U1 mailbox hasDataType Email.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "Data 0..* — 1 DataType",
        "metamodelRelationship": "Data hasDataType DataType",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    }
  ]
};
