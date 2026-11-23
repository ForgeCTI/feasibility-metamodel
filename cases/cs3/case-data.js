const caseData = {
  "metadata": {
    "id": "cs3",
    "title": "CS3 — Cloud/SaaS exposure and data exfiltration",
    "shortTitle": "Cloud/SaaS exposure and data exfiltration",
    "description": "Inspired by MITRE ATT&CK Campaign C0059, this case study models an organization that manages its customers in Salesforce, a third-party SaaS application hosted on a remote node (N2) and accessed by the user U1 from a workstation (N1). The confidentiality of customer data is business-critical (BR1 and ASR1). A criminal actor impersonates the IT support by phone (TS1) to obtain U1's credentials (TS2), abuses the possibility for users to authorize third-party applications (TS3), and uses the malicious application to collect and exfiltrate customer data (TS4 and TS5). The case study exercises cloud accounts, a configuration weakness of a third-party service, and exfiltration from a SaaS application.",
    "references": [
      "https://attack.mitre.org/campaigns/C0059/"
    ],
    "subtitle": "Instance of the metamodel (Supplementary Material, Section S4). Click a threat step to inspect its precondition and feasibility outcome.",
    "source": "Supplementary Material, Section S4 (Figure and Table for CS3)",
    "determinants": [
      "D2",
      "D3",
      "D5",
      "D7"
    ],
    "patterns": [
      "P3",
      "P4"
    ],
    "variant": {
      "description": "Only connected apps approved by an administrator can be authorized; the Salesforce configuration is declared complete",
      "affectedStep": "TS3 (T1671)",
      "outcome": "Not feasible",
      "explanation": "The configuration vulnerability is missing within a complete part of the instance"
    },
    "steps": [
      {
        "step": "TS1",
        "technique": "T1598.004",
        "precondition": "A user is affected by a social-engineering human vulnerability",
        "satisfyingEntities": "U1, human vulnerability",
        "original": "feasible",
        "variant": "feasible"
      },
      {
        "step": "TS2",
        "technique": "T1078.004",
        "precondition": "The user has a cloud account granting access to the SaaS application instance; its credentials are held by the attacker (effect of TS1); no control countering the technique protects the account",
        "satisfyingEntities": "U1, U1's Salesforce account, Salesforce service",
        "original": "feasible",
        "variant": "feasible"
      },
      {
        "step": "TS3",
        "technique": "T1671",
        "precondition": "A configuration vulnerability allowing users to authorize third-party integrations affects the SaaS application instance; the attacker holds an account on it",
        "satisfyingEntities": "Salesforce service, configuration vulnerability, U1's Salesforce account",
        "original": "feasible",
        "variant": "not-feasible"
      },
      {
        "step": "TS4",
        "technique": "T1213.004",
        "precondition": "A malicious integration is authorized (effect of TS3); the targeted information is hosted by the application instance",
        "satisfyingEntities": "Salesforce service, customer data",
        "original": "feasible",
        "variant": "not-feasible"
      },
      {
        "step": "TS5",
        "technique": "T1048",
        "precondition": "The node hosting the information has an outbound connection to the Internet",
        "satisfyingEntities": "N2, outbound connection",
        "original": "feasible",
        "variant": "not-feasible"
      }
    ]
  },
  "nodes": [
    {
      "data": {
        "id": "cs3-org",
        "name": "OrgCS3",
        "label": "OrgCS3",
        "metamodelEntity": "Organization",
        "description": "OrgCS3 is an instance of the Organization entity. The administrative domain under analysis. It manages one or more infrastructures, defines the business requirements that must be guaranteed, operates in one or more economic sectors, and is based in at least one country.",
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
            "id": "cs3-org-hasBusinessRequirement-br",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "cs3-org",
            "target": "cs3-br",
            "sourceLabel": "OrgCS3",
            "targetLabel": "BR1: Customer data must remain confidential",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "OrgCS3 hasBusinessRequirement BR1: Customer data must remain confidential.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* BusinessRequirement",
            "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-org-manages-infra",
            "label": "manages",
            "name": "manages",
            "kind": "relationship",
            "source": "cs3-org",
            "target": "cs3-infra",
            "sourceLabel": "OrgCS3",
            "targetLabel": "Prod-Infra",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Infrastructure",
            "description": "OrgCS3 manages Prod-Infra.",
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
        "x": 927.5,
        "y": -1179.9
      }
    },
    {
      "data": {
        "id": "cs3-br",
        "name": "BR1: Customer data must remain confidential",
        "label": "BR1: Customer data must remain confidential",
        "metamodelEntity": "BusinessRequirement",
        "description": "BR1: Customer data must remain confidential is an instance of the BusinessRequirement entity. Mission-critical requirement that the organization must guarantee (e.g., the confidentiality of the attachments and emails stored in users' inboxes). It drives one or more asset security requirements.",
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
            "id": "cs3-br-drivesSecurityRequirement-asr",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs3-br",
            "target": "cs3-asr",
            "sourceLabel": "BR1: Customer data must remain confidential",
            "targetLabel": "ASR1: Confidentiality of customer data",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR1: Customer data must remain confidential drivesSecurityRequirement ASR1: Confidentiality of customer data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-org-hasBusinessRequirement-br",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "cs3-org",
            "target": "cs3-br",
            "sourceLabel": "OrgCS3",
            "targetLabel": "BR1: Customer data must remain confidential",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "OrgCS3 hasBusinessRequirement BR1: Customer data must remain confidential.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* BusinessRequirement",
            "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 999.4,
        "y": -883.5
      }
    },
    {
      "data": {
        "id": "cs3-asr",
        "name": "ASR1: Confidentiality of customer data",
        "label": "ASR1: Confidentiality of customer data",
        "metamodelEntity": "AssetSecurityRequirement",
        "description": "ASR1: Confidentiality of customer data is an instance of the AssetSecurityRequirement entity. Application of a security requirement (confidentiality, integrity, or availability) to a mission-critical resource, i.e., an asset. Threat steps may compromise it, which links feasible steps to the business requirements they threaten (determinant D7, pattern P4).",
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
            "id": "cs3-asr-implementationOf-conf",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs3-asr",
            "target": "cs3-conf",
            "sourceLabel": "ASR1: Confidentiality of customer data",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR1: Confidentiality of customer data implementationOf Confidentiality.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-br-drivesSecurityRequirement-asr",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs3-br",
            "target": "cs3-asr",
            "sourceLabel": "BR1: Customer data must remain confidential",
            "targetLabel": "ASR1: Confidentiality of customer data",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR1: Customer data must remain confidential drivesSecurityRequirement ASR1: Confidentiality of customer data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-data-hasSecurityRequirement-asr",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs3-data",
            "target": "cs3-asr",
            "sourceLabel": "Customer Data",
            "targetLabel": "ASR1: Confidentiality of customer data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Customer Data hasSecurityRequirement ASR1: Confidentiality of customer data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-ts5-compromises-asr",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs3-ts5",
            "target": "cs3-asr",
            "sourceLabel": "TS5: API-driven bulk exfiltration",
            "targetLabel": "ASR1: Confidentiality of customer data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS5: API-driven bulk exfiltration compromises ASR1: Confidentiality of customer data.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
            "metamodelRelationship": "ThreatStep compromises AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1450.2,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs3-conf",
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
            "id": "cs3-asr-implementationOf-conf",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs3-asr",
            "target": "cs3-conf",
            "sourceLabel": "ASR1: Confidentiality of customer data",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR1: Confidentiality of customer data implementationOf Confidentiality.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-t5-violates-conf",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs3-t5",
            "target": "cs3-conf",
            "sourceLabel": "T1048",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1048 violates Confidentiality.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "TTP 1..* — 1 SecurityRequirement",
            "metamodelRelationship": "TTP violates SecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1596.5,
        "y": -31.6
      }
    },
    {
      "data": {
        "id": "cs3-infra",
        "name": "Prod-Infra",
        "label": "Prod-Infra",
        "metamodelEntity": "Infrastructure",
        "description": "Prod-Infra is an instance of the Infrastructure entity. A technical environment managed by the organization (e.g., production or development). It aggregates the nodes it is made of and the users who use it.",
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
            "id": "cs3-infra-usedBy-u1",
            "label": "usedBy",
            "name": "usedBy",
            "kind": "relationship",
            "source": "cs3-infra",
            "target": "cs3-u1",
            "sourceLabel": "Prod-Infra",
            "targetLabel": "U1: Employee 1",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "User",
            "description": "Prod-Infra usedBy U1: Employee 1.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* User",
            "metamodelRelationship": "Infrastructure usedBy User",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-infra-madeBy-n1",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs3-infra",
            "target": "cs3-n1",
            "sourceLabel": "Prod-Infra",
            "targetLabel": "N1: Workstation",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Prod-Infra madeBy N1: Workstation.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-infra-madeBy-n2",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs3-infra",
            "target": "cs3-n2",
            "sourceLabel": "Prod-Infra",
            "targetLabel": "N2: Salesforce Endpoint",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Prod-Infra madeBy N2: Salesforce Endpoint.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-org-manages-infra",
            "label": "manages",
            "name": "manages",
            "kind": "relationship",
            "source": "cs3-org",
            "target": "cs3-infra",
            "sourceLabel": "OrgCS3",
            "targetLabel": "Prod-Infra",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Infrastructure",
            "description": "OrgCS3 manages Prod-Infra.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* Infrastructure",
            "metamodelRelationship": "Organization manages Infrastructure",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 861.8,
        "y": -1016.8
      }
    },
    {
      "data": {
        "id": "cs3-u1",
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
            "id": "cs3-u1-hasAccount-acc",
            "label": "hasAccount",
            "name": "hasAccount",
            "kind": "relationship",
            "source": "cs3-u1",
            "target": "cs3-acc",
            "sourceLabel": "U1: Employee 1",
            "targetLabel": "U1 Salesforce account",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Account",
            "description": "U1: Employee 1 hasAccount U1 Salesforce account.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "User 1 — 0..* Account",
            "metamodelRelationship": "User hasAccount Account",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-u1-hasAccessTo-n1",
            "label": "hasAccessTo",
            "name": "hasAccessTo",
            "kind": "relationship",
            "source": "cs3-u1",
            "target": "cs3-n1",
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
            "id": "cs3-infra-usedBy-u1",
            "label": "usedBy",
            "name": "usedBy",
            "kind": "relationship",
            "source": "cs3-infra",
            "target": "cs3-u1",
            "sourceLabel": "Prod-Infra",
            "targetLabel": "U1: Employee 1",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "User",
            "description": "Prod-Infra usedBy U1: Employee 1.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* User",
            "metamodelRelationship": "Infrastructure usedBy User",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-hv-affects-u1",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs3-hv",
            "target": "cs3-u1",
            "sourceLabel": "Prone to Social Engineering",
            "targetLabel": "U1: Employee 1",
            "sourceMetamodelEntity": "HumanVulnerability",
            "targetMetamodelEntity": "User",
            "description": "Prone to Social Engineering affects U1: Employee 1.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "HumanVulnerability 0..* — 1..* User",
            "metamodelRelationship": "HumanVulnerability affects User",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 747.7,
        "y": -762.0
      }
    },
    {
      "data": {
        "id": "cs3-hv",
        "name": "Prone to Social Engineering",
        "label": "Prone to Social Engineering",
        "metamodelEntity": "HumanVulnerability",
        "description": "Prone to Social Engineering is an instance of the HumanVulnerability entity. Weakness attributable to user behavior or practice, such as susceptibility to phishing or unsafe interaction patterns. Discovered in the specific environment, e.g., through phishing simulations.",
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
            "id": "cs3-hv-affects-u1",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs3-hv",
            "target": "cs3-u1",
            "sourceLabel": "Prone to Social Engineering",
            "targetLabel": "U1: Employee 1",
            "sourceMetamodelEntity": "HumanVulnerability",
            "targetMetamodelEntity": "User",
            "description": "Prone to Social Engineering affects U1: Employee 1.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "HumanVulnerability 0..* — 1..* User",
            "metamodelRelationship": "HumanVulnerability affects User",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-ts1-exploits-hv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs3-ts1",
            "target": "cs3-hv",
            "sourceLabel": "TS1: Social-engineering access brokerage",
            "targetLabel": "Prone to Social Engineering",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "TS1: Social-engineering access brokerage exploits Prone to Social Engineering.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-t1-exploitsVulnerability-hv",
            "label": "exploitsVulnerability",
            "name": "exploitsVulnerability",
            "kind": "relationship",
            "source": "cs3-t1",
            "target": "cs3-hv",
            "sourceLabel": "T1598.004",
            "targetLabel": "Prone to Social Engineering",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "T1598.004 exploitsVulnerability Prone to Social Engineering.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..1",
            "cardinality": "TTP 1..* — 0..1 Vulnerability",
            "metamodelRelationship": "TTP exploitsVulnerability Vulnerability",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 546.8,
        "y": -1016.8
      }
    },
    {
      "data": {
        "id": "cs3-acc",
        "name": "U1 Salesforce account",
        "label": "U1 Salesforce account",
        "metamodelEntity": "Account",
        "description": "U1 Salesforce account is an instance of the Account entity. Identity through which a user authenticates. Each account has an account type and grants access to specific nodes and resources. Many attack steps target identities rather than nodes (credential phishing, reuse of valid accounts, theft of session cookies); credentials and sessions obtained by an attacker are represented as derived facts on the account.",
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
            "id": "cs3-acc-hasAccountType-acct",
            "label": "hasAccountType",
            "name": "hasAccountType",
            "kind": "relationship",
            "source": "cs3-acc",
            "target": "cs3-acct",
            "sourceLabel": "U1 Salesforce account",
            "targetLabel": "Cloud account",
            "sourceMetamodelEntity": "Account",
            "targetMetamodelEntity": "AccountType",
            "description": "U1 Salesforce account hasAccountType Cloud account.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Account 1..* — 1 AccountType",
            "metamodelRelationship": "Account hasAccountType AccountType",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-acc-grantsAccessTo-sf",
            "label": "grantsAccessTo",
            "name": "grantsAccessTo",
            "kind": "relationship",
            "source": "cs3-acc",
            "target": "cs3-sf",
            "sourceLabel": "U1 Salesforce account",
            "targetLabel": "Salesforce Service",
            "sourceMetamodelEntity": "Account",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "U1 Salesforce account grantsAccessTo Salesforce Service.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Resource",
            "metamodelRelationship": "Account grantsAccessTo Resource",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-u1-hasAccount-acc",
            "label": "hasAccount",
            "name": "hasAccount",
            "kind": "relationship",
            "source": "cs3-u1",
            "target": "cs3-acc",
            "sourceLabel": "U1: Employee 1",
            "targetLabel": "U1 Salesforce account",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Account",
            "description": "U1: Employee 1 hasAccount U1 Salesforce account.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "User 1 — 0..* Account",
            "metamodelRelationship": "User hasAccount Account",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 739.0,
        "y": -519.6
      }
    },
    {
      "data": {
        "id": "cs3-acct",
        "name": "Cloud account",
        "label": "Cloud account",
        "metamodelEntity": "AccountType",
        "description": "Cloud account is an instance of the AccountType entity. Generic category of account, such as local, domain, cloud, or privileged.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "MITRE D3FEND user account taxonomy",
          "IAM and RBAC models",
          "Identity provider documentation"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs3-acc-hasAccountType-acct",
            "label": "hasAccountType",
            "name": "hasAccountType",
            "kind": "relationship",
            "source": "cs3-acc",
            "target": "cs3-acct",
            "sourceLabel": "U1 Salesforce account",
            "targetLabel": "Cloud account",
            "sourceMetamodelEntity": "Account",
            "targetMetamodelEntity": "AccountType",
            "description": "U1 Salesforce account hasAccountType Cloud account.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Account 1..* — 1 AccountType",
            "metamodelRelationship": "Account hasAccountType AccountType",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 461.3,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs3-n1",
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
            "id": "cs3-n1-hasNodeType-nt1",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs3-n1",
            "target": "cs3-nt1",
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
            "id": "cs3-n1-isSource-csf",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs3-n1",
            "target": "cs3-csf",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "N1 → N2 (scope: internal)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Workstation isSource N1 → N2 (scope: internal).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-infra-madeBy-n1",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs3-infra",
            "target": "cs3-n1",
            "sourceLabel": "Prod-Infra",
            "targetLabel": "N1: Workstation",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Prod-Infra madeBy N1: Workstation.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-u1-hasAccessTo-n1",
            "label": "hasAccessTo",
            "name": "hasAccessTo",
            "kind": "relationship",
            "source": "cs3-u1",
            "target": "cs3-n1",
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
        "x": 426.6,
        "y": -519.6
      }
    },
    {
      "data": {
        "id": "cs3-nt1",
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
            "id": "cs3-n1-hasNodeType-nt1",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs3-n1",
            "target": "cs3-nt1",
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
        "x": 85.6,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs3-n2",
        "name": "N2: Salesforce Endpoint",
        "label": "N2: Salesforce Endpoint",
        "metamodelEntity": "Node",
        "description": "N2: Salesforce Endpoint is an instance of the Node entity. Addressable computational or networked unit, such as a host, virtual machine, or container. It hosts resources, exposes ports, runs an operating system instance, and is the source or destination of connections. An attacker foothold on a node is a derived (inferred) fact produced by earlier threat steps.",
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
            "id": "cs3-n2-hasNodeType-nt2",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-nt2",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "Web Application Server",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "N2: Salesforce Endpoint hasNodeType Web Application Server.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Node 1..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-n2-hostsResource-sf",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-sf",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "Salesforce Service",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N2: Salesforce Endpoint hostsResource Salesforce Service.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-n2-isDestination-csf",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-csf",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "N1 → N2 (scope: internal)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Salesforce Endpoint isDestination N1 → N2 (scope: internal).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isDestination Connection",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-n2-isSource-cout",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-cout",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "N2 → Internet (scope: outbound)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Salesforce Endpoint isSource N2 → Internet (scope: outbound).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-n2-hostsResource-data",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-data",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "Customer Data",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N2: Salesforce Endpoint hostsResource Customer Data.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-infra-madeBy-n2",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs3-infra",
            "target": "cs3-n2",
            "sourceLabel": "Prod-Infra",
            "targetLabel": "N2: Salesforce Endpoint",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Prod-Infra madeBy N2: Salesforce Endpoint.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 907.7,
        "y": -519.6
      }
    },
    {
      "data": {
        "id": "cs3-nt2",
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
            "id": "cs3-n2-hasNodeType-nt2",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-nt2",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "Web Application Server",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "N2: Salesforce Endpoint hasNodeType Web Application Server.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Node 1..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 903.3,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs3-sf",
        "name": "Salesforce Service",
        "label": "Salesforce Service",
        "metamodelEntity": "ApplicationInstance",
        "description": "Salesforce Service is an instance of the ApplicationInstance entity. Specific installed or deployed instance of an application (e.g., the mail client running on a workstation, a JBoss server on a web server). The fact that a software vulnerability affects it is inferred by matching affected versions against the inventory.",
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
            "id": "cs3-acc-grantsAccessTo-sf",
            "label": "grantsAccessTo",
            "name": "grantsAccessTo",
            "kind": "relationship",
            "source": "cs3-acc",
            "target": "cs3-sf",
            "sourceLabel": "U1 Salesforce account",
            "targetLabel": "Salesforce Service",
            "sourceMetamodelEntity": "Account",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "U1 Salesforce account grantsAccessTo Salesforce Service.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Resource",
            "metamodelRelationship": "Account grantsAccessTo Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-n2-hostsResource-sf",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-sf",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "Salesforce Service",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N2: Salesforce Endpoint hostsResource Salesforce Service.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-cv-affects-sf",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs3-cv",
            "target": "cs3-sf",
            "sourceLabel": "Users can authorize unverified connected apps",
            "targetLabel": "Salesforce Service",
            "sourceMetamodelEntity": "ConfigVulnerability",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "Users can authorize unverified connected apps affects Salesforce Service.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "ConfigVulnerability 0..* — 1..* Code",
            "metamodelRelationship": "ConfigVulnerability affects Code",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1089.3,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs3-cv",
        "name": "Users can authorize unverified connected apps",
        "label": "Users can authorize unverified connected apps",
        "metamodelEntity": "ConfigVulnerability",
        "description": "Users can authorize unverified connected apps is an instance of the ConfigVulnerability entity. Weakness arising from insecure or erroneous configuration settings (e.g., SMB administrative shares enabled, users allowed to authorize third-party apps). Discovered in the specific environment, e.g., through audits.",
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
            "id": "cs3-cv-affects-sf",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs3-cv",
            "target": "cs3-sf",
            "sourceLabel": "Users can authorize unverified connected apps",
            "targetLabel": "Salesforce Service",
            "sourceMetamodelEntity": "ConfigVulnerability",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "Users can authorize unverified connected apps affects Salesforce Service.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "ConfigVulnerability 0..* — 1..* Code",
            "metamodelRelationship": "ConfigVulnerability affects Code",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-ts3-exploits-cv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs3-ts3",
            "target": "cs3-cv",
            "sourceLabel": "TS3: Malicious connected-app authorization",
            "targetLabel": "Users can authorize unverified connected apps",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ConfigVulnerability",
            "description": "TS3: Malicious connected-app authorization exploits Users can authorize unverified connected apps.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1279.7,
        "y": -641.1
      }
    },
    {
      "data": {
        "id": "cs3-csf",
        "name": "N1 → N2 (scope: internal)",
        "label": "N1 → N2 (scope: internal)",
        "metamodelEntity": "Connection",
        "description": "N1 → N2 (scope: internal) is an instance of the Connection entity. Logical communication between endpoints, defining reachability. Each connection has a destination port and a scope: an internal connection links two nodes of the infrastructure; an inbound connection has only a destination node and represents reachability from outside (e.g., the Internet); an outbound connection has only a source node and represents the ability to reach external endpoints. The boundary of the infrastructure is therefore represented without a dedicated entity: an exposed port is reachable from outside only if an inbound connection targets it.",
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
            "id": "cs3-csf-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs3-csf",
            "target": "cs3-p443",
            "sourceLabel": "N1 → N2 (scope: internal)",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 → N2 (scope: internal) hasDestinationPort 443/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Connection 1..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-n1-isSource-csf",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs3-n1",
            "target": "cs3-csf",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "N1 → N2 (scope: internal)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Workstation isSource N1 → N2 (scope: internal).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-n2-isDestination-csf",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-csf",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "N1 → N2 (scope: internal)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Salesforce Endpoint isDestination N1 → N2 (scope: internal).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isDestination Connection",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 280.2,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs3-cout",
        "name": "N2 → Internet (scope: outbound)",
        "label": "N2 → Internet (scope: outbound)",
        "metamodelEntity": "Connection",
        "description": "N2 → Internet (scope: outbound) is an instance of the Connection entity. Logical communication between endpoints, defining reachability. Each connection has a destination port and a scope: an internal connection links two nodes of the infrastructure; an inbound connection has only a destination node and represents reachability from outside (e.g., the Internet); an outbound connection has only a source node and represents the ability to reach external endpoints. The boundary of the infrastructure is therefore represented without a dedicated entity: an exposed port is reachable from outside only if an inbound connection targets it.",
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
            "id": "cs3-cout-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs3-cout",
            "target": "cs3-p443",
            "sourceLabel": "N2 → Internet (scope: outbound)",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N2 → Internet (scope: outbound) hasDestinationPort 443/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Connection 1..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-n2-isSource-cout",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-cout",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "N2 → Internet (scope: outbound)",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Salesforce Endpoint isSource N2 → Internet (scope: outbound).",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 660.3,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs3-p443",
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
            "id": "cs3-csf-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs3-csf",
            "target": "cs3-p443",
            "sourceLabel": "N1 → N2 (scope: internal)",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 → N2 (scope: internal) hasDestinationPort 443/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Connection 1..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-cout-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs3-cout",
            "target": "cs3-p443",
            "sourceLabel": "N2 → Internet (scope: outbound)",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N2 → Internet (scope: outbound) hasDestinationPort 443/TCP.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Connection 1..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 470.0,
        "y": -171.7
      }
    },
    {
      "data": {
        "id": "cs3-data",
        "name": "Customer Data",
        "label": "Customer Data",
        "metamodelEntity": "Asset",
        "description": "Customer Data is an instance of the Asset entity. A resource with an associated asset security requirement, i.e., a mission-critical resource (e.g., the emails stored on the mail server).",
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
            "id": "cs3-data-hasSecurityRequirement-asr",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs3-data",
            "target": "cs3-asr",
            "sourceLabel": "Customer Data",
            "targetLabel": "ASR1: Confidentiality of customer data",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Customer Data hasSecurityRequirement ASR1: Confidentiality of customer data.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-n2-hostsResource-data",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-data",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "Customer Data",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N2: Salesforce Endpoint hostsResource Customer Data.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-ts4-targetsResource-data",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs3-ts4",
            "target": "cs3-data",
            "sourceLabel": "TS4: Access to Salesforce data",
            "targetLabel": "Customer Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS4: Access to Salesforce data targetsResource Customer Data.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1 — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-ts5-targetsResource-data",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs3-ts5",
            "target": "cs3-data",
            "sourceLabel": "TS5: API-driven bulk exfiltration",
            "targetLabel": "Customer Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS5: API-driven bulk exfiltration targetsResource Customer Data.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1 — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1633.7,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs3-actor",
        "name": "UNC6040",
        "label": "UNC6040",
        "metamodelEntity": "ThreatActor",
        "description": "UNC6040 is an instance of the ThreatActor entity. The entity that originated the threat (e.g., Star Blizzard). It may have aliases, may be related to an adversary group, initiates threats, and has an expertise.",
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
            "id": "cs3-actor-alias-alias",
            "label": "alias",
            "name": "alias",
            "kind": "relationship",
            "source": "cs3-actor",
            "target": "cs3-alias",
            "sourceLabel": "UNC6040",
            "targetLabel": "UNC6240",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "ThreatActor",
            "description": "UNC6040 alias UNC6240.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 0..* — 0..* ThreatActor",
            "metamodelRelationship": "ThreatActor alias ThreatActor",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-actor-relatedTo-adv",
            "label": "relatedTo",
            "name": "relatedTo",
            "kind": "relationship",
            "source": "cs3-actor",
            "target": "cs3-adv",
            "sourceLabel": "UNC6040",
            "targetLabel": "ShinyHunters",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Adversary",
            "description": "UNC6040 relatedTo ShinyHunters.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 1..* — 0..* Adversary",
            "metamodelRelationship": "ThreatActor relatedTo Adversary",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-actor-initiates-threat",
            "label": "initiates",
            "name": "initiates",
            "kind": "relationship",
            "source": "cs3-actor",
            "target": "cs3-threat",
            "sourceLabel": "UNC6040",
            "targetLabel": "Attack against Organization",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Threat",
            "description": "UNC6040 initiates Attack against Organization.",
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
        "x": 1012.5,
        "y": -1621.9
      }
    },
    {
      "data": {
        "id": "cs3-alias",
        "name": "UNC6240",
        "label": "UNC6240",
        "metamodelEntity": "ThreatActor",
        "description": "UNC6240 is an instance of the ThreatActor entity. The entity that originated the threat (e.g., Star Blizzard). It may have aliases, may be related to an adversary group, initiates threats, and has an expertise.",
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
            "id": "cs3-actor-alias-alias",
            "label": "alias",
            "name": "alias",
            "kind": "relationship",
            "source": "cs3-actor",
            "target": "cs3-alias",
            "sourceLabel": "UNC6040",
            "targetLabel": "UNC6240",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "ThreatActor",
            "description": "UNC6040 alias UNC6240.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 0..* — 0..* ThreatActor",
            "metamodelRelationship": "ThreatActor alias ThreatActor",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1012.5,
        "y": -1481.8
      }
    },
    {
      "data": {
        "id": "cs3-adv",
        "name": "ShinyHunters",
        "label": "ShinyHunters",
        "metamodelEntity": "Adversary",
        "description": "ShinyHunters is an instance of the Adversary entity. Adversary group or actor with which a threat actor is associated (e.g., foreign security services). Supports contextualization but does not determine feasibility on its own.",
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
            "id": "cs3-adv-hasAdversaryType-advt",
            "label": "hasAdversaryType",
            "name": "hasAdversaryType",
            "kind": "relationship",
            "source": "cs3-adv",
            "target": "cs3-advt",
            "sourceLabel": "ShinyHunters",
            "targetLabel": "Criminal Group",
            "sourceMetamodelEntity": "Adversary",
            "targetMetamodelEntity": "AdversaryType",
            "description": "ShinyHunters hasAdversaryType Criminal Group.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Adversary 1..* — 1 AdversaryType",
            "metamodelRelationship": "Adversary hasAdversaryType AdversaryType",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-actor-relatedTo-adv",
            "label": "relatedTo",
            "name": "relatedTo",
            "kind": "relationship",
            "source": "cs3-actor",
            "target": "cs3-adv",
            "sourceLabel": "UNC6040",
            "targetLabel": "ShinyHunters",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Adversary",
            "description": "UNC6040 relatedTo ShinyHunters.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 1..* — 0..* Adversary",
            "metamodelRelationship": "ThreatActor relatedTo Adversary",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1156.9,
        "y": -1481.8
      }
    },
    {
      "data": {
        "id": "cs3-advt",
        "name": "Criminal Group",
        "label": "Criminal Group",
        "metamodelEntity": "AdversaryType",
        "description": "Criminal Group is an instance of the AdversaryType entity. Generic category of adversary, such as APT, state-sponsored actor, or cybercriminal.",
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
            "id": "cs3-adv-hasAdversaryType-advt",
            "label": "hasAdversaryType",
            "name": "hasAdversaryType",
            "kind": "relationship",
            "source": "cs3-adv",
            "target": "cs3-advt",
            "sourceLabel": "ShinyHunters",
            "targetLabel": "Criminal Group",
            "sourceMetamodelEntity": "Adversary",
            "targetMetamodelEntity": "AdversaryType",
            "description": "ShinyHunters hasAdversaryType Criminal Group.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Adversary 1..* — 1 AdversaryType",
            "metamodelRelationship": "Adversary hasAdversaryType AdversaryType",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1156.9,
        "y": -1331.1
      }
    },
    {
      "data": {
        "id": "cs3-threat",
        "name": "Attack against Organization",
        "label": "Attack against Organization",
        "metamodelEntity": "Threat",
        "description": "Attack against Organization is an instance of the Threat entity. Threat initiated by a threat actor (e.g., a phishing attack). A threat is a sequence of atomic threat steps and starts with its first step.",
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
            "id": "cs3-threat-partsOf-camp",
            "label": "partsOf",
            "name": "partsOf",
            "kind": "relationship",
            "source": "cs3-threat",
            "target": "cs3-camp",
            "sourceLabel": "Attack against Organization",
            "targetLabel": "Vishing Campaign against Salesforce",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "Campaign",
            "description": "Attack against Organization partsOf Vishing Campaign against Salesforce.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Threat 1..* — 1 Campaign",
            "metamodelRelationship": "Threat partsOf Campaign",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-threat-startsWith-ts1",
            "label": "startsWith",
            "name": "startsWith",
            "kind": "relationship",
            "source": "cs3-threat",
            "target": "cs3-ts1",
            "sourceLabel": "Attack against Organization",
            "targetLabel": "TS1: Social-engineering access brokerage",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "ThreatStep",
            "description": "Attack against Organization startsWith TS1: Social-engineering access brokerage.",
            "sourceCardinality": "1",
            "targetCardinality": "1",
            "cardinality": "Threat 1 — 1 ThreatStep",
            "metamodelRelationship": "Threat startsWith ThreatStep",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-actor-initiates-threat",
            "label": "initiates",
            "name": "initiates",
            "kind": "relationship",
            "source": "cs3-actor",
            "target": "cs3-threat",
            "sourceLabel": "UNC6040",
            "targetLabel": "Attack against Organization",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Threat",
            "description": "UNC6040 initiates Attack against Organization.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "ThreatActor 1 — 1..* Threat",
            "metamodelRelationship": "ThreatActor initiates Threat",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 859.3,
        "y": -1481.8
      }
    },
    {
      "data": {
        "id": "cs3-camp",
        "name": "Vishing Campaign against Salesforce",
        "label": "Vishing Campaign against Salesforce",
        "metamodelEntity": "Campaign",
        "description": "Vishing Campaign against Salesforce is an instance of the Campaign entity. Coherent set of threats sharing operational intent, temporal continuity, or targeting characteristics. It may focus on sectors and target countries or international bodies (pattern P1).",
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
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs3-threat-partsOf-camp",
            "label": "partsOf",
            "name": "partsOf",
            "kind": "relationship",
            "source": "cs3-threat",
            "target": "cs3-camp",
            "sourceLabel": "Attack against Organization",
            "targetLabel": "Vishing Campaign against Salesforce",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "Campaign",
            "description": "Attack against Organization partsOf Vishing Campaign against Salesforce.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "Threat 1..* — 1 Campaign",
            "metamodelRelationship": "Threat partsOf Campaign",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 914.5,
        "y": -1331.1
      }
    },
    {
      "data": {
        "id": "cs3-ts1",
        "name": "TS1: Social-engineering access brokerage",
        "label": "TS1: Social-engineering access brokerage",
        "metamodelEntity": "ThreatStep",
        "description": "TS1: Social-engineering access brokerage is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. Effects of feasible steps are added as derived facts.",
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
          "technique": "T1598.004",
          "precondition": "A user is affected by a social-engineering human vulnerability",
          "satisfyingEntities": "U1, human vulnerability",
          "original": "feasible",
          "variant": "feasible"
        },
        "outgoingRelations": [
          {
            "id": "cs3-ts1-exploits-hv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs3-ts1",
            "target": "cs3-hv",
            "sourceLabel": "TS1: Social-engineering access brokerage",
            "targetLabel": "Prone to Social Engineering",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "TS1: Social-engineering access brokerage exploits Prone to Social Engineering.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-ts1-followedBy-ts2",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs3-ts1",
            "target": "cs3-ts2",
            "sourceLabel": "TS1: Social-engineering access brokerage",
            "targetLabel": "TS2: Credential and MFA acquisition",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS1: Social-engineering access brokerage followedBy TS2: Credential and MFA acquisition.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-ts1-implements-t1",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs3-ts1",
            "target": "cs3-t1",
            "sourceLabel": "TS1: Social-engineering access brokerage",
            "targetLabel": "T1598.004",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS1: Social-engineering access brokerage implements T1598.004.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-threat-startsWith-ts1",
            "label": "startsWith",
            "name": "startsWith",
            "kind": "relationship",
            "source": "cs3-threat",
            "target": "cs3-ts1",
            "sourceLabel": "Attack against Organization",
            "targetLabel": "TS1: Social-engineering access brokerage",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "ThreatStep",
            "description": "Attack against Organization startsWith TS1: Social-engineering access brokerage.",
            "sourceCardinality": "1",
            "targetCardinality": "1",
            "cardinality": "Threat 1 — 1 ThreatStep",
            "metamodelRelationship": "Threat startsWith ThreatStep",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 684.5,
        "y": -1331.1
      }
    },
    {
      "data": {
        "id": "cs3-ts2",
        "name": "TS2: Credential and MFA acquisition",
        "label": "TS2: Credential and MFA acquisition",
        "metamodelEntity": "ThreatStep",
        "description": "TS2: Credential and MFA acquisition is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. Effects of feasible steps are added as derived facts.",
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
          "technique": "T1078.004",
          "precondition": "The user has a cloud account granting access to the SaaS application instance; its credentials are held by the attacker (effect of TS1); no control countering the technique protects the account",
          "satisfyingEntities": "U1, U1's Salesforce account, Salesforce service",
          "original": "feasible",
          "variant": "feasible"
        },
        "outgoingRelations": [
          {
            "id": "cs3-ts2-followedBy-ts3",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs3-ts2",
            "target": "cs3-ts3",
            "sourceLabel": "TS2: Credential and MFA acquisition",
            "targetLabel": "TS3: Malicious connected-app authorization",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS2: Credential and MFA acquisition followedBy TS3: Malicious connected-app authorization.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-ts2-implements-t2",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs3-ts2",
            "target": "cs3-t2",
            "sourceLabel": "TS2: Credential and MFA acquisition",
            "targetLabel": "T1078.004",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS2: Credential and MFA acquisition implements T1078.004.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-ts1-followedBy-ts2",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs3-ts1",
            "target": "cs3-ts2",
            "sourceLabel": "TS1: Social-engineering access brokerage",
            "targetLabel": "TS2: Credential and MFA acquisition",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS1: Social-engineering access brokerage followedBy TS2: Credential and MFA acquisition.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1342.9,
        "y": -1179.9
      }
    },
    {
      "data": {
        "id": "cs3-ts3",
        "name": "TS3: Malicious connected-app authorization",
        "label": "TS3: Malicious connected-app authorization",
        "metamodelEntity": "ThreatStep",
        "description": "TS3: Malicious connected-app authorization is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. Effects of feasible steps are added as derived facts.",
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
          "technique": "T1671",
          "precondition": "A configuration vulnerability allowing users to authorize third-party integrations affects the SaaS application instance; the attacker holds an account on it",
          "satisfyingEntities": "Salesforce service, configuration vulnerability, U1's Salesforce account",
          "original": "feasible",
          "variant": "not-feasible"
        },
        "outgoingRelations": [
          {
            "id": "cs3-ts3-exploits-cv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs3-ts3",
            "target": "cs3-cv",
            "sourceLabel": "TS3: Malicious connected-app authorization",
            "targetLabel": "Users can authorize unverified connected apps",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ConfigVulnerability",
            "description": "TS3: Malicious connected-app authorization exploits Users can authorize unverified connected apps.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-ts3-followedBy-ts4",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs3-ts3",
            "target": "cs3-ts4",
            "sourceLabel": "TS3: Malicious connected-app authorization",
            "targetLabel": "TS4: Access to Salesforce data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS3: Malicious connected-app authorization followedBy TS4: Access to Salesforce data.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-ts3-implements-t3",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs3-ts3",
            "target": "cs3-t3",
            "sourceLabel": "TS3: Malicious connected-app authorization",
            "targetLabel": "T1671",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS3: Malicious connected-app authorization implements T1671.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-ts2-followedBy-ts3",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs3-ts2",
            "target": "cs3-ts3",
            "sourceLabel": "TS2: Credential and MFA acquisition",
            "targetLabel": "TS3: Malicious connected-app authorization",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS2: Credential and MFA acquisition followedBy TS3: Malicious connected-app authorization.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1342.9,
        "y": -1016.8
      }
    },
    {
      "data": {
        "id": "cs3-ts4",
        "name": "TS4: Access to Salesforce data",
        "label": "TS4: Access to Salesforce data",
        "metamodelEntity": "ThreatStep",
        "description": "TS4: Access to Salesforce data is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. Effects of feasible steps are added as derived facts.",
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
          "technique": "T1213.004",
          "precondition": "A malicious integration is authorized (effect of TS3); the targeted information is hosted by the application instance",
          "satisfyingEntities": "Salesforce service, customer data",
          "original": "feasible",
          "variant": "not-feasible"
        },
        "outgoingRelations": [
          {
            "id": "cs3-ts4-targetsResource-data",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs3-ts4",
            "target": "cs3-data",
            "sourceLabel": "TS4: Access to Salesforce data",
            "targetLabel": "Customer Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS4: Access to Salesforce data targetsResource Customer Data.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1 — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-ts4-followedBy-ts5",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs3-ts4",
            "target": "cs3-ts5",
            "sourceLabel": "TS4: Access to Salesforce data",
            "targetLabel": "TS5: API-driven bulk exfiltration",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS4: Access to Salesforce data followedBy TS5: API-driven bulk exfiltration.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-ts4-implements-t4",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs3-ts4",
            "target": "cs3-t4",
            "sourceLabel": "TS4: Access to Salesforce data",
            "targetLabel": "T1213.004",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS4: Access to Salesforce data implements T1213.004.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-ts3-followedBy-ts4",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs3-ts3",
            "target": "cs3-ts4",
            "sourceLabel": "TS3: Malicious connected-app authorization",
            "targetLabel": "TS4: Access to Salesforce data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS3: Malicious connected-app authorization followedBy TS4: Access to Salesforce data.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1408.6,
        "y": -762.0
      }
    },
    {
      "data": {
        "id": "cs3-ts5",
        "name": "TS5: API-driven bulk exfiltration",
        "label": "TS5: API-driven bulk exfiltration",
        "metamodelEntity": "ThreatStep",
        "description": "TS5: API-driven bulk exfiltration is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. Effects of feasible steps are added as derived facts.",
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
          "technique": "T1048",
          "precondition": "The node hosting the information has an outbound connection to the Internet",
          "satisfyingEntities": "N2, outbound connection",
          "original": "feasible",
          "variant": "not-feasible"
        },
        "outgoingRelations": [
          {
            "id": "cs3-ts5-compromises-asr",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs3-ts5",
            "target": "cs3-asr",
            "sourceLabel": "TS5: API-driven bulk exfiltration",
            "targetLabel": "ASR1: Confidentiality of customer data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS5: API-driven bulk exfiltration compromises ASR1: Confidentiality of customer data.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
            "metamodelRelationship": "ThreatStep compromises AssetSecurityRequirement",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-ts5-targetsResource-data",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs3-ts5",
            "target": "cs3-data",
            "sourceLabel": "TS5: API-driven bulk exfiltration",
            "targetLabel": "Customer Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS5: API-driven bulk exfiltration targetsResource Customer Data.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 1 — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true
          },
          {
            "id": "cs3-ts5-implements-t5",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs3-ts5",
            "target": "cs3-t5",
            "sourceLabel": "TS5: API-driven bulk exfiltration",
            "targetLabel": "T1048",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS5: API-driven bulk exfiltration implements T1048.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-ts4-followedBy-ts5",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs3-ts4",
            "target": "cs3-ts5",
            "sourceLabel": "TS4: Access to Salesforce data",
            "targetLabel": "TS5: API-driven bulk exfiltration",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS4: Access to Salesforce data followedBy TS5: API-driven bulk exfiltration.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1572.3,
        "y": -519.6
      }
    },
    {
      "data": {
        "id": "cs3-t1",
        "name": "T1598.004",
        "label": "T1598.004",
        "metamodelEntity": "TTP",
        "description": "T1598.004 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. Preconditions are defined once per TTP and reused across organizations. A TTP violates a security requirement and may exploit a vulnerability.",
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
            "id": "cs3-t1-exploitsVulnerability-hv",
            "label": "exploitsVulnerability",
            "name": "exploitsVulnerability",
            "kind": "relationship",
            "source": "cs3-t1",
            "target": "cs3-hv",
            "sourceLabel": "T1598.004",
            "targetLabel": "Prone to Social Engineering",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "T1598.004 exploitsVulnerability Prone to Social Engineering.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..1",
            "cardinality": "TTP 1..* — 0..1 Vulnerability",
            "metamodelRelationship": "TTP exploitsVulnerability Vulnerability",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-ts1-implements-t1",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs3-ts1",
            "target": "cs3-t1",
            "sourceLabel": "TS1: Social-engineering access brokerage",
            "targetLabel": "T1598.004",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS1: Social-engineering access brokerage implements T1598.004.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 684.5,
        "y": -1179.9
      }
    },
    {
      "data": {
        "id": "cs3-t2",
        "name": "T1078.004",
        "label": "T1078.004",
        "metamodelEntity": "TTP",
        "description": "T1078.004 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. Preconditions are defined once per TTP and reused across organizations. A TTP violates a security requirement and may exploit a vulnerability.",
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
            "id": "cs3-ts2-implements-t2",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs3-ts2",
            "target": "cs3-t2",
            "sourceLabel": "TS2: Credential and MFA acquisition",
            "targetLabel": "T1078.004",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS2: Credential and MFA acquisition implements T1078.004.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1493.6,
        "y": -1016.8
      }
    },
    {
      "data": {
        "id": "cs3-t3",
        "name": "T1671",
        "label": "T1671",
        "metamodelEntity": "TTP",
        "description": "T1671 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. Preconditions are defined once per TTP and reused across organizations. A TTP violates a security requirement and may exploit a vulnerability.",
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
            "id": "cs3-ts3-implements-t3",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs3-ts3",
            "target": "cs3-t3",
            "sourceLabel": "TS3: Malicious connected-app authorization",
            "targetLabel": "T1671",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS3: Malicious connected-app authorization implements T1671.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1546.3,
        "y": -762.0
      }
    },
    {
      "data": {
        "id": "cs3-t4",
        "name": "T1213.004",
        "label": "T1213.004",
        "metamodelEntity": "TTP",
        "description": "T1213.004 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. Preconditions are defined once per TTP and reused across organizations. A TTP violates a security requirement and may exploit a vulnerability.",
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
            "id": "cs3-ts4-implements-t4",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs3-ts4",
            "target": "cs3-t4",
            "sourceLabel": "TS4: Access to Salesforce data",
            "targetLabel": "T1213.004",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS4: Access to Salesforce data implements T1213.004.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1408.6,
        "y": -519.6
      }
    },
    {
      "data": {
        "id": "cs3-t5",
        "name": "T1048",
        "label": "T1048",
        "metamodelEntity": "TTP",
        "description": "T1048 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. Preconditions are defined once per TTP and reused across organizations. A TTP violates a security requirement and may exploit a vulnerability.",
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
            "id": "cs3-t5-violates-conf",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs3-t5",
            "target": "cs3-conf",
            "sourceLabel": "T1048",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1048 violates Confidentiality.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "TTP 1..* — 1 SecurityRequirement",
            "metamodelRelationship": "TTP violates SecurityRequirement",
            "matchedMetamodelRelationship": true
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-ts5-implements-t5",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs3-ts5",
            "target": "cs3-t5",
            "sourceLabel": "TS5: API-driven bulk exfiltration",
            "targetLabel": "T1048",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS5: API-driven bulk exfiltration implements T1048.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 1..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true
          }
        ]
      },
      "position": {
        "x": 1732.3,
        "y": -270.3
      }
    }
  ],
  "edges": [
    {
      "data": {
        "id": "cs3-org-hasBusinessRequirement-br",
        "label": "hasBusinessRequirement",
        "name": "hasBusinessRequirement",
        "kind": "relationship",
        "source": "cs3-org",
        "target": "cs3-br",
        "sourceLabel": "OrgCS3",
        "targetLabel": "BR1: Customer data must remain confidential",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "BusinessRequirement",
        "description": "OrgCS3 hasBusinessRequirement BR1: Customer data must remain confidential.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Organization 1 — 1..* BusinessRequirement",
        "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-org-manages-infra",
        "label": "manages",
        "name": "manages",
        "kind": "relationship",
        "source": "cs3-org",
        "target": "cs3-infra",
        "sourceLabel": "OrgCS3",
        "targetLabel": "Prod-Infra",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "Infrastructure",
        "description": "OrgCS3 manages Prod-Infra.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Organization 1 — 1..* Infrastructure",
        "metamodelRelationship": "Organization manages Infrastructure",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-br-drivesSecurityRequirement-asr",
        "label": "drivesSecurityRequirement",
        "name": "drivesSecurityRequirement",
        "kind": "relationship",
        "source": "cs3-br",
        "target": "cs3-asr",
        "sourceLabel": "BR1: Customer data must remain confidential",
        "targetLabel": "ASR1: Confidentiality of customer data",
        "sourceMetamodelEntity": "BusinessRequirement",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "BR1: Customer data must remain confidential drivesSecurityRequirement ASR1: Confidentiality of customer data.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-asr-implementationOf-conf",
        "label": "implementationOf",
        "name": "implementationOf",
        "kind": "relationship",
        "source": "cs3-asr",
        "target": "cs3-conf",
        "sourceLabel": "ASR1: Confidentiality of customer data",
        "targetLabel": "Confidentiality",
        "sourceMetamodelEntity": "AssetSecurityRequirement",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "ASR1: Confidentiality of customer data implementationOf Confidentiality.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
        "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-infra-usedBy-u1",
        "label": "usedBy",
        "name": "usedBy",
        "kind": "relationship",
        "source": "cs3-infra",
        "target": "cs3-u1",
        "sourceLabel": "Prod-Infra",
        "targetLabel": "U1: Employee 1",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "User",
        "description": "Prod-Infra usedBy U1: Employee 1.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Infrastructure 1 — 1..* User",
        "metamodelRelationship": "Infrastructure usedBy User",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-infra-madeBy-n1",
        "label": "madeBy",
        "name": "madeBy",
        "kind": "relationship",
        "source": "cs3-infra",
        "target": "cs3-n1",
        "sourceLabel": "Prod-Infra",
        "targetLabel": "N1: Workstation",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "Node",
        "description": "Prod-Infra madeBy N1: Workstation.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Infrastructure 1 — 1..* Node",
        "metamodelRelationship": "Infrastructure madeBy Node",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-infra-madeBy-n2",
        "label": "madeBy",
        "name": "madeBy",
        "kind": "relationship",
        "source": "cs3-infra",
        "target": "cs3-n2",
        "sourceLabel": "Prod-Infra",
        "targetLabel": "N2: Salesforce Endpoint",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "Node",
        "description": "Prod-Infra madeBy N2: Salesforce Endpoint.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Infrastructure 1 — 1..* Node",
        "metamodelRelationship": "Infrastructure madeBy Node",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-u1-hasAccount-acc",
        "label": "hasAccount",
        "name": "hasAccount",
        "kind": "relationship",
        "source": "cs3-u1",
        "target": "cs3-acc",
        "sourceLabel": "U1: Employee 1",
        "targetLabel": "U1 Salesforce account",
        "sourceMetamodelEntity": "User",
        "targetMetamodelEntity": "Account",
        "description": "U1: Employee 1 hasAccount U1 Salesforce account.",
        "sourceCardinality": "1",
        "targetCardinality": "0..*",
        "cardinality": "User 1 — 0..* Account",
        "metamodelRelationship": "User hasAccount Account",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-u1-hasAccessTo-n1",
        "label": "hasAccessTo",
        "name": "hasAccessTo",
        "kind": "relationship",
        "source": "cs3-u1",
        "target": "cs3-n1",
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
        "id": "cs3-hv-affects-u1",
        "label": "affects",
        "name": "affects",
        "kind": "relationship",
        "source": "cs3-hv",
        "target": "cs3-u1",
        "sourceLabel": "Prone to Social Engineering",
        "targetLabel": "U1: Employee 1",
        "sourceMetamodelEntity": "HumanVulnerability",
        "targetMetamodelEntity": "User",
        "description": "Prone to Social Engineering affects U1: Employee 1.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "HumanVulnerability 0..* — 1..* User",
        "metamodelRelationship": "HumanVulnerability affects User",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-acc-hasAccountType-acct",
        "label": "hasAccountType",
        "name": "hasAccountType",
        "kind": "relationship",
        "source": "cs3-acc",
        "target": "cs3-acct",
        "sourceLabel": "U1 Salesforce account",
        "targetLabel": "Cloud account",
        "sourceMetamodelEntity": "Account",
        "targetMetamodelEntity": "AccountType",
        "description": "U1 Salesforce account hasAccountType Cloud account.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "Account 1..* — 1 AccountType",
        "metamodelRelationship": "Account hasAccountType AccountType",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-acc-grantsAccessTo-sf",
        "label": "grantsAccessTo",
        "name": "grantsAccessTo",
        "kind": "relationship",
        "source": "cs3-acc",
        "target": "cs3-sf",
        "sourceLabel": "U1 Salesforce account",
        "targetLabel": "Salesforce Service",
        "sourceMetamodelEntity": "Account",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "U1 Salesforce account grantsAccessTo Salesforce Service.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Account 0..* — 1..* Resource",
        "metamodelRelationship": "Account grantsAccessTo Resource",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-n1-hasNodeType-nt1",
        "label": "hasNodeType",
        "name": "hasNodeType",
        "kind": "relationship",
        "source": "cs3-n1",
        "target": "cs3-nt1",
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
        "id": "cs3-n1-isSource-csf",
        "label": "isSource",
        "name": "isSource",
        "kind": "relationship",
        "source": "cs3-n1",
        "target": "cs3-csf",
        "sourceLabel": "N1: Workstation",
        "targetLabel": "N1 → N2 (scope: internal)",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N1: Workstation isSource N1 → N2 (scope: internal).",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "metamodelRelationship": "Node isSource Connection",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-n2-hasNodeType-nt2",
        "label": "hasNodeType",
        "name": "hasNodeType",
        "kind": "relationship",
        "source": "cs3-n2",
        "target": "cs3-nt2",
        "sourceLabel": "N2: Salesforce Endpoint",
        "targetLabel": "Web Application Server",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "NodeType",
        "description": "N2: Salesforce Endpoint hasNodeType Web Application Server.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "Node 1..* — 1 NodeType",
        "metamodelRelationship": "Node hasNodeType NodeType",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-n2-hostsResource-sf",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs3-n2",
        "target": "cs3-sf",
        "sourceLabel": "N2: Salesforce Endpoint",
        "targetLabel": "Salesforce Service",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "N2: Salesforce Endpoint hostsResource Salesforce Service.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "Node 1..* — 1..* Resource",
        "metamodelRelationship": "Node hostsResource Resource",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-n2-isDestination-csf",
        "label": "isDestination",
        "name": "isDestination",
        "kind": "relationship",
        "source": "cs3-n2",
        "target": "cs3-csf",
        "sourceLabel": "N2: Salesforce Endpoint",
        "targetLabel": "N1 → N2 (scope: internal)",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N2: Salesforce Endpoint isDestination N1 → N2 (scope: internal).",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "metamodelRelationship": "Node isDestination Connection",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-n2-isSource-cout",
        "label": "isSource",
        "name": "isSource",
        "kind": "relationship",
        "source": "cs3-n2",
        "target": "cs3-cout",
        "sourceLabel": "N2: Salesforce Endpoint",
        "targetLabel": "N2 → Internet (scope: outbound)",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N2: Salesforce Endpoint isSource N2 → Internet (scope: outbound).",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "metamodelRelationship": "Node isSource Connection",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-n2-hostsResource-data",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs3-n2",
        "target": "cs3-data",
        "sourceLabel": "N2: Salesforce Endpoint",
        "targetLabel": "Customer Data",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Asset",
        "description": "N2: Salesforce Endpoint hostsResource Customer Data.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "Node 1..* — 1..* Resource",
        "metamodelRelationship": "Node hostsResource Resource",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-cv-affects-sf",
        "label": "affects",
        "name": "affects",
        "kind": "relationship",
        "source": "cs3-cv",
        "target": "cs3-sf",
        "sourceLabel": "Users can authorize unverified connected apps",
        "targetLabel": "Salesforce Service",
        "sourceMetamodelEntity": "ConfigVulnerability",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "Users can authorize unverified connected apps affects Salesforce Service.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "ConfigVulnerability 0..* — 1..* Code",
        "metamodelRelationship": "ConfigVulnerability affects Code",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-csf-hasDestinationPort-p443",
        "label": "hasDestinationPort",
        "name": "hasDestinationPort",
        "kind": "relationship",
        "source": "cs3-csf",
        "target": "cs3-p443",
        "sourceLabel": "N1 → N2 (scope: internal)",
        "targetLabel": "443/TCP",
        "sourceMetamodelEntity": "Connection",
        "targetMetamodelEntity": "Port",
        "description": "N1 → N2 (scope: internal) hasDestinationPort 443/TCP.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "Connection 1..* — 1 Port",
        "metamodelRelationship": "Connection hasDestinationPort Port",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-cout-hasDestinationPort-p443",
        "label": "hasDestinationPort",
        "name": "hasDestinationPort",
        "kind": "relationship",
        "source": "cs3-cout",
        "target": "cs3-p443",
        "sourceLabel": "N2 → Internet (scope: outbound)",
        "targetLabel": "443/TCP",
        "sourceMetamodelEntity": "Connection",
        "targetMetamodelEntity": "Port",
        "description": "N2 → Internet (scope: outbound) hasDestinationPort 443/TCP.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "Connection 1..* — 1 Port",
        "metamodelRelationship": "Connection hasDestinationPort Port",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-data-hasSecurityRequirement-asr",
        "label": "hasSecurityRequirement",
        "name": "hasSecurityRequirement",
        "kind": "relationship",
        "source": "cs3-data",
        "target": "cs3-asr",
        "sourceLabel": "Customer Data",
        "targetLabel": "ASR1: Confidentiality of customer data",
        "sourceMetamodelEntity": "Asset",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Customer Data hasSecurityRequirement ASR1: Confidentiality of customer data.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
        "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-actor-alias-alias",
        "label": "alias",
        "name": "alias",
        "kind": "relationship",
        "source": "cs3-actor",
        "target": "cs3-alias",
        "sourceLabel": "UNC6040",
        "targetLabel": "UNC6240",
        "sourceMetamodelEntity": "ThreatActor",
        "targetMetamodelEntity": "ThreatActor",
        "description": "UNC6040 alias UNC6240.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatActor 0..* — 0..* ThreatActor",
        "metamodelRelationship": "ThreatActor alias ThreatActor",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-actor-relatedTo-adv",
        "label": "relatedTo",
        "name": "relatedTo",
        "kind": "relationship",
        "source": "cs3-actor",
        "target": "cs3-adv",
        "sourceLabel": "UNC6040",
        "targetLabel": "ShinyHunters",
        "sourceMetamodelEntity": "ThreatActor",
        "targetMetamodelEntity": "Adversary",
        "description": "UNC6040 relatedTo ShinyHunters.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatActor 1..* — 0..* Adversary",
        "metamodelRelationship": "ThreatActor relatedTo Adversary",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-actor-initiates-threat",
        "label": "initiates",
        "name": "initiates",
        "kind": "relationship",
        "source": "cs3-actor",
        "target": "cs3-threat",
        "sourceLabel": "UNC6040",
        "targetLabel": "Attack against Organization",
        "sourceMetamodelEntity": "ThreatActor",
        "targetMetamodelEntity": "Threat",
        "description": "UNC6040 initiates Attack against Organization.",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "ThreatActor 1 — 1..* Threat",
        "metamodelRelationship": "ThreatActor initiates Threat",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-adv-hasAdversaryType-advt",
        "label": "hasAdversaryType",
        "name": "hasAdversaryType",
        "kind": "relationship",
        "source": "cs3-adv",
        "target": "cs3-advt",
        "sourceLabel": "ShinyHunters",
        "targetLabel": "Criminal Group",
        "sourceMetamodelEntity": "Adversary",
        "targetMetamodelEntity": "AdversaryType",
        "description": "ShinyHunters hasAdversaryType Criminal Group.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "Adversary 1..* — 1 AdversaryType",
        "metamodelRelationship": "Adversary hasAdversaryType AdversaryType",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-threat-partsOf-camp",
        "label": "partsOf",
        "name": "partsOf",
        "kind": "relationship",
        "source": "cs3-threat",
        "target": "cs3-camp",
        "sourceLabel": "Attack against Organization",
        "targetLabel": "Vishing Campaign against Salesforce",
        "sourceMetamodelEntity": "Threat",
        "targetMetamodelEntity": "Campaign",
        "description": "Attack against Organization partsOf Vishing Campaign against Salesforce.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "Threat 1..* — 1 Campaign",
        "metamodelRelationship": "Threat partsOf Campaign",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-threat-startsWith-ts1",
        "label": "startsWith",
        "name": "startsWith",
        "kind": "relationship",
        "source": "cs3-threat",
        "target": "cs3-ts1",
        "sourceLabel": "Attack against Organization",
        "targetLabel": "TS1: Social-engineering access brokerage",
        "sourceMetamodelEntity": "Threat",
        "targetMetamodelEntity": "ThreatStep",
        "description": "Attack against Organization startsWith TS1: Social-engineering access brokerage.",
        "sourceCardinality": "1",
        "targetCardinality": "1",
        "cardinality": "Threat 1 — 1 ThreatStep",
        "metamodelRelationship": "Threat startsWith ThreatStep",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts1-exploits-hv",
        "label": "exploits",
        "name": "exploits",
        "kind": "relationship",
        "source": "cs3-ts1",
        "target": "cs3-hv",
        "sourceLabel": "TS1: Social-engineering access brokerage",
        "targetLabel": "Prone to Social Engineering",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "HumanVulnerability",
        "description": "TS1: Social-engineering access brokerage exploits Prone to Social Engineering.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 1..* — 0..* Vulnerability",
        "metamodelRelationship": "ThreatStep exploits Vulnerability",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts1-followedBy-ts2",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs3-ts1",
        "target": "cs3-ts2",
        "sourceLabel": "TS1: Social-engineering access brokerage",
        "targetLabel": "TS2: Credential and MFA acquisition",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS1: Social-engineering access brokerage followedBy TS2: Credential and MFA acquisition.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
        "metamodelRelationship": "ThreatStep followedBy ThreatStep",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts1-implements-t1",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs3-ts1",
        "target": "cs3-t1",
        "sourceLabel": "TS1: Social-engineering access brokerage",
        "targetLabel": "T1598.004",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS1: Social-engineering access brokerage implements T1598.004.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 1..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts2-followedBy-ts3",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs3-ts2",
        "target": "cs3-ts3",
        "sourceLabel": "TS2: Credential and MFA acquisition",
        "targetLabel": "TS3: Malicious connected-app authorization",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS2: Credential and MFA acquisition followedBy TS3: Malicious connected-app authorization.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
        "metamodelRelationship": "ThreatStep followedBy ThreatStep",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts2-implements-t2",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs3-ts2",
        "target": "cs3-t2",
        "sourceLabel": "TS2: Credential and MFA acquisition",
        "targetLabel": "T1078.004",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS2: Credential and MFA acquisition implements T1078.004.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 1..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts3-exploits-cv",
        "label": "exploits",
        "name": "exploits",
        "kind": "relationship",
        "source": "cs3-ts3",
        "target": "cs3-cv",
        "sourceLabel": "TS3: Malicious connected-app authorization",
        "targetLabel": "Users can authorize unverified connected apps",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ConfigVulnerability",
        "description": "TS3: Malicious connected-app authorization exploits Users can authorize unverified connected apps.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 1..* — 0..* Vulnerability",
        "metamodelRelationship": "ThreatStep exploits Vulnerability",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts3-followedBy-ts4",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs3-ts3",
        "target": "cs3-ts4",
        "sourceLabel": "TS3: Malicious connected-app authorization",
        "targetLabel": "TS4: Access to Salesforce data",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS3: Malicious connected-app authorization followedBy TS4: Access to Salesforce data.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
        "metamodelRelationship": "ThreatStep followedBy ThreatStep",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts3-implements-t3",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs3-ts3",
        "target": "cs3-t3",
        "sourceLabel": "TS3: Malicious connected-app authorization",
        "targetLabel": "T1671",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS3: Malicious connected-app authorization implements T1671.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 1..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts4-targetsResource-data",
        "label": "targetsResource",
        "name": "targetsResource",
        "kind": "relationship",
        "source": "cs3-ts4",
        "target": "cs3-data",
        "sourceLabel": "TS4: Access to Salesforce data",
        "targetLabel": "Customer Data",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "Asset",
        "description": "TS4: Access to Salesforce data targetsResource Customer Data.",
        "sourceCardinality": "1",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 1 — 0..* Resource",
        "metamodelRelationship": "ThreatStep targetsResource Resource",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts4-followedBy-ts5",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs3-ts4",
        "target": "cs3-ts5",
        "sourceLabel": "TS4: Access to Salesforce data",
        "targetLabel": "TS5: API-driven bulk exfiltration",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS4: Access to Salesforce data followedBy TS5: API-driven bulk exfiltration.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
        "metamodelRelationship": "ThreatStep followedBy ThreatStep",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts4-implements-t4",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs3-ts4",
        "target": "cs3-t4",
        "sourceLabel": "TS4: Access to Salesforce data",
        "targetLabel": "T1213.004",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS4: Access to Salesforce data implements T1213.004.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 1..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts5-compromises-asr",
        "label": "compromises",
        "name": "compromises",
        "kind": "relationship",
        "source": "cs3-ts5",
        "target": "cs3-asr",
        "sourceLabel": "TS5: API-driven bulk exfiltration",
        "targetLabel": "ASR1: Confidentiality of customer data",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "TS5: API-driven bulk exfiltration compromises ASR1: Confidentiality of customer data.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
        "metamodelRelationship": "ThreatStep compromises AssetSecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts5-targetsResource-data",
        "label": "targetsResource",
        "name": "targetsResource",
        "kind": "relationship",
        "source": "cs3-ts5",
        "target": "cs3-data",
        "sourceLabel": "TS5: API-driven bulk exfiltration",
        "targetLabel": "Customer Data",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "Asset",
        "description": "TS5: API-driven bulk exfiltration targetsResource Customer Data.",
        "sourceCardinality": "1",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 1 — 0..* Resource",
        "metamodelRelationship": "ThreatStep targetsResource Resource",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-ts5-implements-t5",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs3-ts5",
        "target": "cs3-t5",
        "sourceLabel": "TS5: API-driven bulk exfiltration",
        "targetLabel": "T1048",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS5: API-driven bulk exfiltration implements T1048.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 1..* — 1 TTP",
        "metamodelRelationship": "ThreatStep implements TTP",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-t1-exploitsVulnerability-hv",
        "label": "exploitsVulnerability",
        "name": "exploitsVulnerability",
        "kind": "relationship",
        "source": "cs3-t1",
        "target": "cs3-hv",
        "sourceLabel": "T1598.004",
        "targetLabel": "Prone to Social Engineering",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "HumanVulnerability",
        "description": "T1598.004 exploitsVulnerability Prone to Social Engineering.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..1",
        "cardinality": "TTP 1..* — 0..1 Vulnerability",
        "metamodelRelationship": "TTP exploitsVulnerability Vulnerability",
        "matchedMetamodelRelationship": true
      }
    },
    {
      "data": {
        "id": "cs3-t5-violates-conf",
        "label": "violates",
        "name": "violates",
        "kind": "relationship",
        "source": "cs3-t5",
        "target": "cs3-conf",
        "sourceLabel": "T1048",
        "targetLabel": "Confidentiality",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "T1048 violates Confidentiality.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1",
        "cardinality": "TTP 1..* — 1 SecurityRequirement",
        "metamodelRelationship": "TTP violates SecurityRequirement",
        "matchedMetamodelRelationship": true
      }
    }
  ]
};
