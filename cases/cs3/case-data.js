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
      "P2",
      "P3",
      "P4"
    ],
    "variant": {
      "description": "Only connected apps approved by an administrator can be authorized; the Salesforce configuration is declared complete",
      "affectedStep": "TS3 (T1671)",
      "outcome": "Not feasible",
      "changedSteps": 3,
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
        "precondition": "The user has a cloud account granting access to the SaaS application instance; TS1 is feasible on its user; no control countering the technique protects the account",
        "satisfyingEntities": "U1, U1's Salesforce account, Salesforce service",
        "original": "feasible",
        "variant": "feasible"
      },
      {
        "step": "TS3",
        "technique": "T1671",
        "precondition": "A configuration vulnerability allowing users to authorize third-party integrations affects the SaaS application instance; TS2 is feasible on an account granting access to it",
        "satisfyingEntities": "Salesforce service, configuration vulnerability, U1's Salesforce account",
        "original": "feasible",
        "variant": "not-feasible"
      },
      {
        "step": "TS4",
        "technique": "T1213.004",
        "precondition": "TS3 is feasible on the application instance; the targeted data is hosted on the node running it",
        "satisfyingEntities": "Salesforce service, customer data",
        "original": "feasible",
        "variant": "not-feasible"
      },
      {
        "step": "TS5",
        "technique": "T1048",
        "precondition": "The node hosting the data has an outbound connection to the Internet",
        "satisfyingEntities": "N2, outbound connection",
        "original": "feasible",
        "variant": "not-feasible"
      }
    ]
  },
  "nodes": [
    {
      "data": {
        "id": "cs3-pl-user",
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
        "x": 859,
        "y": -450
      }
    },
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs3-org-operatesIn-sec",
            "label": "operatesIn",
            "name": "operatesIn",
            "kind": "relationship",
            "source": "cs3-org",
            "target": "cs3-sec",
            "sourceLabel": "OrgCS3",
            "targetLabel": "Undisclosed sector",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Sector",
            "description": "OrgCS3 operatesIn Undisclosed sector.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* Sector",
            "metamodelRelationship": "Organization operatesIn Sector",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs3-org-basedIn-ctry",
            "label": "basedIn",
            "name": "basedIn",
            "kind": "relationship",
            "source": "cs3-org",
            "target": "cs3-ctry",
            "sourceLabel": "OrgCS3",
            "targetLabel": "Undisclosed country",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "HomeCountry",
            "description": "OrgCS3 basedIn Undisclosed country.",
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "description": "TS5: API-driven bulk exfiltration compromises ASR1: Confidentiality of customer data. Inferred from the match of the feasible step.",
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
        "description": "U1: Employee 1 is an instance of the User entity. Human actor who uses the infrastructure, such as an employee, and authenticates through accounts. A user may have several accounts.",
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
            "id": "cs3-u1-hasAccount-dacc",
            "label": "hasAccount",
            "name": "hasAccount",
            "kind": "relationship",
            "source": "cs3-u1",
            "target": "cs3-dacc",
            "sourceLabel": "U1: Employee 1",
            "targetLabel": "U1 domain account",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Account",
            "description": "U1: Employee 1 hasAccount U1 domain account.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "User 1 — 0..* Account",
            "metamodelRelationship": "User hasAccount Account",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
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
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs3-u1-hasUserType-ut",
            "label": "hasUserType",
            "name": "hasUserType",
            "kind": "relationship",
            "source": "cs3-u1",
            "target": "cs3-ut",
            "sourceLabel": "U1: Employee 1",
            "targetLabel": "Employee",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "UserType",
            "description": "U1: Employee 1 hasUserType Employee.",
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
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1..* — 1..* User",
            "metamodelRelationship": "Infrastructure usedBy User",
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 747.7,
        "y": -762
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "description": "TS1: Social-engineering access brokerage exploits Prone to Social Engineering. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": true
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
        "description": "U1 Salesforce account is an instance of the Account entity. Identity through which a user authenticates. Its kind (e.g., local, domain, or cloud) is an attribute, and each access it grants to a node or a resource carries a privilege level. Many attack steps target identities rather than nodes (credential phishing, reuse of valid accounts, theft of session cookies); credentials and sessions obtained by an attacker are not separate facts: they follow from the feasible threat steps whose matches include the account.",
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
          "kind: cloud"
        ],
        "outgoingRelations": [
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
            "description": "U1 Salesforce account grantsAccessTo Salesforce Service. Privilege level: User.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Resource",
            "metamodelRelationship": "Account grantsAccessTo Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false,
            "associationClass": "cs3-pl-user"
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
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 739,
        "y": -519.6
      }
    },
    {
      "data": {
        "id": "cs3-dacc",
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
            "id": "cs3-dacc-grantsAccessTo-n1",
            "label": "grantsAccessTo",
            "name": "grantsAccessTo",
            "kind": "relationship",
            "source": "cs3-dacc",
            "target": "cs3-n1",
            "sourceLabel": "U1 domain account",
            "targetLabel": "N1: Workstation",
            "sourceMetamodelEntity": "Account",
            "targetMetamodelEntity": "Node",
            "description": "U1 domain account grantsAccessTo N1: Workstation. Privilege level: User.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Node",
            "metamodelRelationship": "Account grantsAccessTo Node",
            "matchedMetamodelRelationship": true,
            "inferred": false,
            "associationClass": "cs3-pl-user"
          }
        ],
        "incomingRelations": [
          {
            "id": "cs3-u1-hasAccount-dacc",
            "label": "hasAccount",
            "name": "hasAccount",
            "kind": "relationship",
            "source": "cs3-u1",
            "target": "cs3-dacc",
            "sourceLabel": "U1: Employee 1",
            "targetLabel": "U1 domain account",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Account",
            "description": "U1: Employee 1 hasAccount U1 domain account.",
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
        "x": 617,
        "y": -615
      }
    },
    {
      "data": {
        "id": "cs3-n1",
        "name": "N1: Workstation",
        "label": "N1: Workstation",
        "metamodelEntity": "Node",
        "description": "N1: Workstation is an instance of the Node entity. Addressable computational or networked unit, such as a host, virtual machine, or container. It hosts resources, exposes ports, runs an operating system instance, and is the source or destination of connections. An attacker foothold on a node is not a separate fact: it follows from the feasible threat steps whose matches include the node.",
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
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Node 0..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs3-n1-isSource-csf",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs3-n1",
            "target": "cs3-csf",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "N1 -> N2",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Workstation isSource N1 -> N2.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs3-n1-runsApp-brw",
            "label": "runsApp",
            "name": "runsApp",
            "kind": "relationship",
            "source": "cs3-n1",
            "target": "cs3-brw",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "Web browser instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N1: Workstation runsApp Web browser instance.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "metamodelRelationship": "Node runsApp ApplicationInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs3-n1-hostsResource-brw",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs3-n1",
            "target": "cs3-brw",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "Web browser instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N1: Workstation hostsResource Web browser instance.",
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
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs3-dacc-grantsAccessTo-n1",
            "label": "grantsAccessTo",
            "name": "grantsAccessTo",
            "kind": "relationship",
            "source": "cs3-dacc",
            "target": "cs3-n1",
            "sourceLabel": "U1 domain account",
            "targetLabel": "N1: Workstation",
            "sourceMetamodelEntity": "Account",
            "targetMetamodelEntity": "Node",
            "description": "U1 domain account grantsAccessTo N1: Workstation. Privilege level: User.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Node",
            "metamodelRelationship": "Account grantsAccessTo Node",
            "matchedMetamodelRelationship": true,
            "inferred": false,
            "associationClass": "cs3-pl-user"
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
        "description": "N2: Salesforce Endpoint is an instance of the Node entity. Addressable computational or networked unit, such as a host, virtual machine, or container. It hosts resources, exposes ports, runs an operating system instance, and is the source or destination of connections. An attacker foothold on a node is not a separate fact: it follows from the feasible threat steps whose matches include the node.",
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
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Node 0..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs3-n2-runsApp-sf",
            "label": "runsApp",
            "name": "runsApp",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-sf",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "Salesforce Service",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N2: Salesforce Endpoint runsApp Salesforce Service.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "metamodelRelationship": "Node runsApp ApplicationInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs3-n2-isDestination-csf",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-csf",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "N1 -> N2",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Salesforce Endpoint isDestination N1 -> N2.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isDestination Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs3-n2-isSource-cout",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-cout",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "N2 -> Internet",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Salesforce Endpoint isSource N2 -> Internet.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
        "outgoingRelations": [
          {
            "id": "cs3-sf-instanceOf-sfa",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs3-sf",
            "target": "cs3-sfa",
            "sourceLabel": "Salesforce Service",
            "targetLabel": "Salesforce",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Application",
            "description": "Salesforce Service instanceOf Salesforce.",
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
            "description": "U1 Salesforce account grantsAccessTo Salesforce Service. Privilege level: User.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Resource",
            "metamodelRelationship": "Account grantsAccessTo Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false,
            "associationClass": "cs3-pl-user"
          },
          {
            "id": "cs3-n2-runsApp-sf",
            "label": "runsApp",
            "name": "runsApp",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-sf",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "Salesforce Service",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N2: Salesforce Endpoint runsApp Salesforce Service.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "metamodelRelationship": "Node runsApp ApplicationInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
        "description": "Users can authorize unverified connected apps is an instance of the ConfigVulnerability entity. Weakness arising from insecure or erroneous configuration settings (e.g., SMB administrative shares enabled, users allowed to authorize third-party apps). It affects at least one code element or account, e.g., an account that still uses default credentials, and is discovered in the specific environment, e.g., through audits.",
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "description": "TS3: Malicious connected-app authorization exploits Users can authorize unverified connected apps. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": true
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
            "id": "cs3-csf-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs3-csf",
            "target": "cs3-p443",
            "sourceLabel": "N1 -> N2",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 -> N2 hasDestinationPort 443/TCP.",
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
            "id": "cs3-n1-isSource-csf",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs3-n1",
            "target": "cs3-csf",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "N1 -> N2",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N1: Workstation isSource N1 -> N2.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isSource Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs3-n2-isDestination-csf",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-csf",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "N1 -> N2",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Salesforce Endpoint isDestination N1 -> N2.",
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
        "x": 280.2,
        "y": -368.3
      }
    },
    {
      "data": {
        "id": "cs3-cout",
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
            "id": "cs3-cout-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs3-cout",
            "target": "cs3-p443",
            "sourceLabel": "N2 -> Internet",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N2 -> Internet hasDestinationPort 443/TCP.",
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
            "id": "cs3-n2-isSource-cout",
            "label": "isSource",
            "name": "isSource",
            "kind": "relationship",
            "source": "cs3-n2",
            "target": "cs3-cout",
            "sourceLabel": "N2: Salesforce Endpoint",
            "targetLabel": "N2 -> Internet",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "N2: Salesforce Endpoint isSource N2 -> Internet.",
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
        "attributes": [
          "number: 443",
          "protocol: tcp"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs3-csf-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs3-csf",
            "target": "cs3-p443",
            "sourceLabel": "N1 -> N2",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N1 -> N2 hasDestinationPort 443/TCP.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Connection 0..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs3-cout-hasDestinationPort-p443",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs3-cout",
            "target": "cs3-p443",
            "sourceLabel": "N2 -> Internet",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "N2 -> Internet hasDestinationPort 443/TCP.",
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
        "x": 470,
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "description": "TS4: Access to Salesforce data targetsResource Customer Data. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": true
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
            "description": "TS5: API-driven bulk exfiltration targetsResource Customer Data. Inferred from the match of the feasible step.",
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "id": "cs3-threat-partOf-camp",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "cs3-threat",
            "target": "cs3-camp",
            "sourceLabel": "Attack against Organization",
            "targetLabel": "Vishing Campaign against Salesforce",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "Campaign",
            "description": "Attack against Organization partOf Vishing Campaign against Salesforce.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..1",
            "cardinality": "Threat 1..* — 0..1 Campaign",
            "metamodelRelationship": "Threat partOf Campaign",
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 1 — 0..* Threat",
            "metamodelRelationship": "ThreatActor initiates Threat",
            "matchedMetamodelRelationship": true,
            "inferred": false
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
        "description": "Vishing Campaign against Salesforce is an instance of the Campaign entity. Coherent set of threats sharing operational intent, temporal continuity, or targeting characteristics. It may focus on sectors, countries, or international bodies (pattern P1).",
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
            "id": "cs3-threat-partOf-camp",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "cs3-threat",
            "target": "cs3-camp",
            "sourceLabel": "Attack against Organization",
            "targetLabel": "Vishing Campaign against Salesforce",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "Campaign",
            "description": "Attack against Organization partOf Vishing Campaign against Salesforce.",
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
        "description": "TS1: Social-engineering access brokerage is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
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
            "description": "TS1: Social-engineering access brokerage exploits Prone to Social Engineering. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": true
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
          "technique": "T1598.004",
          "precondition": "A user is affected by a social-engineering human vulnerability",
          "satisfyingEntities": "U1, human vulnerability",
          "original": "feasible",
          "variant": "feasible"
        }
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
        "description": "TS2: Credential and MFA acquisition is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "feasibility": {
          "step": "TS2",
          "technique": "T1078.004",
          "precondition": "The user has a cloud account granting access to the SaaS application instance; TS1 is feasible on its user; no control countering the technique protects the account",
          "satisfyingEntities": "U1, U1's Salesforce account, Salesforce service",
          "original": "feasible",
          "variant": "feasible"
        }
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
        "description": "TS3: Malicious connected-app authorization is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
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
            "description": "TS3: Malicious connected-app authorization exploits Users can authorize unverified connected apps. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": true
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
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "feasibility": {
          "step": "TS3",
          "technique": "T1671",
          "precondition": "A configuration vulnerability allowing users to authorize third-party integrations affects the SaaS application instance; TS2 is feasible on an account granting access to it",
          "satisfyingEntities": "Salesforce service, configuration vulnerability, U1's Salesforce account",
          "original": "feasible",
          "variant": "not-feasible"
        }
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
        "description": "TS4: Access to Salesforce data is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "description": "TS4: Access to Salesforce data targetsResource Customer Data. Inferred from the match of the feasible step.",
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
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "feasibility": {
          "step": "TS4",
          "technique": "T1213.004",
          "precondition": "TS3 is feasible on the application instance; the targeted data is hosted on the node running it",
          "satisfyingEntities": "Salesforce service, customer data",
          "original": "feasible",
          "variant": "not-feasible"
        }
      },
      "position": {
        "x": 1408.6,
        "y": -762
      }
    },
    {
      "data": {
        "id": "cs3-ts5",
        "name": "TS5: API-driven bulk exfiltration",
        "label": "TS5: API-driven bulk exfiltration",
        "metamodelEntity": "ThreatStep",
        "description": "TS5: API-driven bulk exfiltration is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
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
            "description": "TS5: API-driven bulk exfiltration targetsResource Customer Data. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": true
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
            "description": "TS5: API-driven bulk exfiltration compromises ASR1: Confidentiality of customer data. Inferred from the match of the feasible step.",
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
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "feasibility": {
          "step": "TS5",
          "technique": "T1048",
          "precondition": "The node hosting the data has an outbound connection to the Internet",
          "satisfyingEntities": "N2, outbound connection",
          "original": "feasible",
          "variant": "not-feasible"
        }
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
        "description": "T1598.004 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1598.004"
        ],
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
        "description": "T1078.004 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1078.004"
        ],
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
        "description": "T1671 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1671"
        ],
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
        "x": 1546.3,
        "y": -762
      }
    },
    {
      "data": {
        "id": "cs3-t4",
        "name": "T1213.004",
        "label": "T1213.004",
        "metamodelEntity": "TTP",
        "description": "T1213.004 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1213.004"
        ],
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
        "description": "T1048 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1048"
        ],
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
        "x": 1732.3,
        "y": -270.3
      }
    },
    {
      "data": {
        "id": "cs3-sec",
        "name": "Undisclosed sector",
        "label": "Undisclosed sector",
        "metamodelEntity": "Sector",
        "description": "Undisclosed sector is an instance of the Sector entity. Economic sector in which the organization operates (e.g., defense, finance). Matched against the sectors on which a campaign focuses to assess campaign relevance (determinant D1).",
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
            "id": "cs3-org-operatesIn-sec",
            "label": "operatesIn",
            "name": "operatesIn",
            "kind": "relationship",
            "source": "cs3-org",
            "target": "cs3-sec",
            "sourceLabel": "OrgCS3",
            "targetLabel": "Undisclosed sector",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Sector",
            "description": "OrgCS3 operatesIn Undisclosed sector.",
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
        "x": 1048,
        "y": -1110
      }
    },
    {
      "data": {
        "id": "cs3-ctry",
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
            "id": "cs3-org-basedIn-ctry",
            "label": "basedIn",
            "name": "basedIn",
            "kind": "relationship",
            "source": "cs3-org",
            "target": "cs3-ctry",
            "sourceLabel": "OrgCS3",
            "targetLabel": "Undisclosed country",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "HomeCountry",
            "description": "OrgCS3 basedIn Undisclosed country.",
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
        "x": 1143,
        "y": -1226
      }
    },
    {
      "data": {
        "id": "cs3-ut",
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
            "id": "cs3-u1-hasUserType-ut",
            "label": "hasUserType",
            "name": "hasUserType",
            "kind": "relationship",
            "source": "cs3-u1",
            "target": "cs3-ut",
            "sourceLabel": "U1: Employee 1",
            "targetLabel": "Employee",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "UserType",
            "description": "U1: Employee 1 hasUserType Employee.",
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
        "x": 868,
        "y": -692
      }
    },
    {
      "data": {
        "id": "cs3-sfa",
        "name": "Salesforce",
        "label": "Salesforce",
        "metamodelEntity": "Application",
        "description": "Salesforce is an instance of the Application entity. Generic application product (e.g., Thunderbird, JBoss, SharePoint, Salesforce).",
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
            "id": "cs3-sf-instanceOf-sfa",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs3-sf",
            "target": "cs3-sfa",
            "sourceLabel": "Salesforce Service",
            "targetLabel": "Salesforce",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Application",
            "description": "Salesforce Service instanceOf Salesforce.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ApplicationInstance 0..* — 1 Application",
            "metamodelRelationship": "ApplicationInstance instanceOf Application",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1209,
        "y": -298
      }
    },
    {
      "data": {
        "id": "cs3-brw",
        "name": "Web browser instance",
        "label": "Web browser instance",
        "metamodelEntity": "ApplicationInstance",
        "description": "Web browser instance is an instance of the ApplicationInstance entity. Specific installed or deployed instance of an application (e.g., the mail client running on a workstation, a JBoss server on a web server). The fact that a software vulnerability affects it is inferred by matching affected versions against the inventory.",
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
        "outgoingRelations": [
          {
            "id": "cs3-brw-instanceOf-brwa",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs3-brw",
            "target": "cs3-brwa",
            "sourceLabel": "Web browser instance",
            "targetLabel": "Web browser",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Application",
            "description": "Web browser instance instanceOf Web browser.",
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
            "id": "cs3-n1-runsApp-brw",
            "label": "runsApp",
            "name": "runsApp",
            "kind": "relationship",
            "source": "cs3-n1",
            "target": "cs3-brw",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "Web browser instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N1: Workstation runsApp Web browser instance.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "metamodelRelationship": "Node runsApp ApplicationInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs3-n1-hostsResource-brw",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs3-n1",
            "target": "cs3-brw",
            "sourceLabel": "N1: Workstation",
            "targetLabel": "Web browser instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N1: Workstation hostsResource Web browser instance.",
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
        "x": 547,
        "y": -450
      }
    },
    {
      "data": {
        "id": "cs3-brwa",
        "name": "Web browser",
        "label": "Web browser",
        "metamodelEntity": "Application",
        "description": "Web browser is an instance of the Application entity. Generic application product (e.g., Thunderbird, JBoss, SharePoint, Salesforce).",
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
            "id": "cs3-brw-instanceOf-brwa",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs3-brw",
            "target": "cs3-brwa",
            "sourceLabel": "Web browser instance",
            "targetLabel": "Web browser",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Application",
            "description": "Web browser instance instanceOf Web browser.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ApplicationInstance 0..* — 1 Application",
            "metamodelRelationship": "ApplicationInstance instanceOf Application",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 789,
        "y": -221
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "id": "cs3-u1-hasAccount-dacc",
        "label": "hasAccount",
        "name": "hasAccount",
        "kind": "relationship",
        "source": "cs3-u1",
        "target": "cs3-dacc",
        "sourceLabel": "U1: Employee 1",
        "targetLabel": "U1 domain account",
        "sourceMetamodelEntity": "User",
        "targetMetamodelEntity": "Account",
        "description": "U1: Employee 1 hasAccount U1 domain account.",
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
        "id": "cs3-dacc-grantsAccessTo-n1",
        "label": "grantsAccessTo",
        "name": "grantsAccessTo",
        "kind": "relationship",
        "source": "cs3-dacc",
        "target": "cs3-n1",
        "sourceLabel": "U1 domain account",
        "targetLabel": "N1: Workstation",
        "sourceMetamodelEntity": "Account",
        "targetMetamodelEntity": "Node",
        "description": "U1 domain account grantsAccessTo N1: Workstation. Privilege level: User.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Account 0..* — 1..* Node",
        "metamodelRelationship": "Account grantsAccessTo Node",
        "matchedMetamodelRelationship": true,
        "inferred": false,
        "associationClass": "cs3-pl-user"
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "description": "U1 Salesforce account grantsAccessTo Salesforce Service. Privilege level: User.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Account 0..* — 1..* Resource",
        "metamodelRelationship": "Account grantsAccessTo Resource",
        "matchedMetamodelRelationship": true,
        "inferred": false,
        "associationClass": "cs3-pl-user"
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "id": "cs3-n2-runsApp-sf",
        "label": "runsApp",
        "name": "runsApp",
        "kind": "relationship",
        "source": "cs3-n2",
        "target": "cs3-sf",
        "sourceLabel": "N2: Salesforce Endpoint",
        "targetLabel": "Salesforce Service",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "N2: Salesforce Endpoint runsApp Salesforce Service.",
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "targetLabel": "N1 -> N2",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N1: Workstation isSource N1 -> N2.",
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
        "id": "cs3-n2-isDestination-csf",
        "label": "isDestination",
        "name": "isDestination",
        "kind": "relationship",
        "source": "cs3-n2",
        "target": "cs3-csf",
        "sourceLabel": "N2: Salesforce Endpoint",
        "targetLabel": "N1 -> N2",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N2: Salesforce Endpoint isDestination N1 -> N2.",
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
        "id": "cs3-csf-hasDestinationPort-p443",
        "label": "hasDestinationPort",
        "name": "hasDestinationPort",
        "kind": "relationship",
        "source": "cs3-csf",
        "target": "cs3-p443",
        "sourceLabel": "N1 -> N2",
        "targetLabel": "443/TCP",
        "sourceMetamodelEntity": "Connection",
        "targetMetamodelEntity": "Port",
        "description": "N1 -> N2 hasDestinationPort 443/TCP.",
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
        "id": "cs3-n2-isSource-cout",
        "label": "isSource",
        "name": "isSource",
        "kind": "relationship",
        "source": "cs3-n2",
        "target": "cs3-cout",
        "sourceLabel": "N2: Salesforce Endpoint",
        "targetLabel": "N2 -> Internet",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "N2: Salesforce Endpoint isSource N2 -> Internet.",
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
        "id": "cs3-cout-hasDestinationPort-p443",
        "label": "hasDestinationPort",
        "name": "hasDestinationPort",
        "kind": "relationship",
        "source": "cs3-cout",
        "target": "cs3-p443",
        "sourceLabel": "N2 -> Internet",
        "targetLabel": "443/TCP",
        "sourceMetamodelEntity": "Connection",
        "targetMetamodelEntity": "Port",
        "description": "N2 -> Internet hasDestinationPort 443/TCP.",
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "targetCardinality": "0..*",
        "cardinality": "ThreatActor 1 — 0..* Threat",
        "metamodelRelationship": "ThreatActor initiates Threat",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs3-threat-partOf-camp",
        "label": "partOf",
        "name": "partOf",
        "kind": "relationship",
        "source": "cs3-threat",
        "target": "cs3-camp",
        "sourceLabel": "Attack against Organization",
        "targetLabel": "Vishing Campaign against Salesforce",
        "sourceMetamodelEntity": "Threat",
        "targetMetamodelEntity": "Campaign",
        "description": "Attack against Organization partOf Vishing Campaign against Salesforce.",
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "matchedMetamodelRelationship": true,
        "inferred": false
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
        "description": "TS1: Social-engineering access brokerage exploits Prone to Social Engineering. Inferred from the match of the feasible step.",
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
        "description": "TS3: Malicious connected-app authorization exploits Users can authorize unverified connected apps. Inferred from the match of the feasible step.",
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
        "description": "TS4: Access to Salesforce data targetsResource Customer Data. Inferred from the match of the feasible step.",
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
        "description": "TS5: API-driven bulk exfiltration targetsResource Customer Data. Inferred from the match of the feasible step.",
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
        "description": "TS5: API-driven bulk exfiltration compromises ASR1: Confidentiality of customer data. Inferred from the match of the feasible step.",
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
        "id": "cs3-org-operatesIn-sec",
        "label": "operatesIn",
        "name": "operatesIn",
        "kind": "relationship",
        "source": "cs3-org",
        "target": "cs3-sec",
        "sourceLabel": "OrgCS3",
        "targetLabel": "Undisclosed sector",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "Sector",
        "description": "OrgCS3 operatesIn Undisclosed sector.",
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
        "id": "cs3-org-basedIn-ctry",
        "label": "basedIn",
        "name": "basedIn",
        "kind": "relationship",
        "source": "cs3-org",
        "target": "cs3-ctry",
        "sourceLabel": "OrgCS3",
        "targetLabel": "Undisclosed country",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "HomeCountry",
        "description": "OrgCS3 basedIn Undisclosed country.",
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
        "id": "cs3-u1-hasUserType-ut",
        "label": "hasUserType",
        "name": "hasUserType",
        "kind": "relationship",
        "source": "cs3-u1",
        "target": "cs3-ut",
        "sourceLabel": "U1: Employee 1",
        "targetLabel": "Employee",
        "sourceMetamodelEntity": "User",
        "targetMetamodelEntity": "UserType",
        "description": "U1: Employee 1 hasUserType Employee.",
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
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs3-sf-instanceOf-sfa",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs3-sf",
        "target": "cs3-sfa",
        "sourceLabel": "Salesforce Service",
        "targetLabel": "Salesforce",
        "sourceMetamodelEntity": "ApplicationInstance",
        "targetMetamodelEntity": "Application",
        "description": "Salesforce Service instanceOf Salesforce.",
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
        "id": "cs3-n1-runsApp-brw",
        "label": "runsApp",
        "name": "runsApp",
        "kind": "relationship",
        "source": "cs3-n1",
        "target": "cs3-brw",
        "sourceLabel": "N1: Workstation",
        "targetLabel": "Web browser instance",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "N1: Workstation runsApp Web browser instance.",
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
        "id": "cs3-n1-hostsResource-brw",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs3-n1",
        "target": "cs3-brw",
        "sourceLabel": "N1: Workstation",
        "targetLabel": "Web browser instance",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "N1: Workstation hostsResource Web browser instance.",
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
        "id": "cs3-brw-instanceOf-brwa",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs3-brw",
        "target": "cs3-brwa",
        "sourceLabel": "Web browser instance",
        "targetLabel": "Web browser",
        "sourceMetamodelEntity": "ApplicationInstance",
        "targetMetamodelEntity": "Application",
        "description": "Web browser instance instanceOf Web browser.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "ApplicationInstance 0..* — 1 Application",
        "metamodelRelationship": "ApplicationInstance instanceOf Application",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    }
  ]
};
