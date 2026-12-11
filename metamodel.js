const metamodel = {
  "metadata": {
    "title": "Feasibility-Oriented Metamodel",
    "source": "A CTI Metamodel for Intelligence-driven and Infrastructure-aware Feasibility Evaluation: metamodel figures of Section 3; information sources from the Supplementary Material, Section S2.",
    "nodeClasses": {
      "generic-a-priori": {
        "label": "Generic a priori",
        "color": "red",
        "description": "Reusable cybersecurity knowledge that is independent of a specific organization, such as vulnerability classes, software taxonomies, or TTPs."
      },
      "instance-specific": {
        "label": "Instance specific",
        "color": "blue",
        "description": "A-priori knowledge describing the organization and infrastructure under analysis, such as nodes, users, and business requirements; collected by the defenders."
      },
      "a-posteriori": {
        "label": "A posteriori",
        "color": "yellow",
        "description": "Facts that become available only during operations: observed (ingested as evidence from CTI, telemetry, or assessments) or inferred (derived by combining generic, instance-specific, and observed knowledge)."
      }
    },
    "submetamodels": {
      "organization": {
        "label": "Organization",
        "description": "Organizational context needed to scope feasibility analysis and support prioritization: sectors, countries, international bodies, business requirements, and asset security requirements."
      },
      "infrastructure": {
        "label": "Infrastructure",
        "description": "The concrete environment against which attack preconditions are checked: nodes, connections and their scope, ports, users, accounts and their privilege levels, resources (code and data), OS and application instances, and deployed security controls."
      },
      "cyber-threat": {
        "label": "Cyber threat",
        "description": "Adversary-related knowledge and its connection to feasibility determinants: threat actors, adversaries, campaigns, threats and threat steps, TTPs, vulnerabilities, attack tools, configurations, and indicators."
      }
    },
    "positioning": "preset"
  },
  "nodes": [
    {
      "data": {
        "id": "account",
        "name": "Account",
        "label": "Account",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": false,
        "description": "Identity through which a user authenticates. Its kind (e.g., local, domain, or cloud) is an attribute, and each access it grants to a node or a resource carries a privilege level. Many attack steps target identities rather than nodes (credential phishing, reuse of valid accounts, theft of session cookies); credentials and sessions obtained by an attacker are not separate facts: they follow from the feasible threat steps whose matches include the account.",
        "attributes": [
          "kind ∈ {local, domain, cloud, service, other}"
        ],
        "possibleSourcesOfInformation": [
          "IAM directory",
          "Active Directory or Entra ID",
          "SaaS and cloud administration consoles",
          "Privileged access management systems",
          "Local account inventories"
        ],
        "outgoingRelations": [
          {
            "id": "account-grantsAccessTo-resource",
            "name": "grantsAccessTo",
            "label": "grantsAccessTo",
            "kind": "relationship",
            "source": "account",
            "target": "resource",
            "sourceLabel": "Account",
            "targetLabel": "Resource",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Resource",
            "description": "Account grantsAccessTo Resource. Each grant carries a PrivilegeLevel (association class).",
            "core": false,
            "associationClass": "privilege-level"
          },
          {
            "id": "account-grantsAccessTo-node",
            "name": "grantsAccessTo",
            "label": "grantsAccessTo",
            "kind": "relationship",
            "source": "account",
            "target": "node",
            "sourceLabel": "Account",
            "targetLabel": "Node",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Node",
            "description": "Account grantsAccessTo Node. Each grant carries a PrivilegeLevel (association class).",
            "core": false,
            "associationClass": "privilege-level"
          }
        ],
        "incomingRelations": [
          {
            "id": "user-hasAccount-account",
            "name": "hasAccount",
            "label": "hasAccount",
            "kind": "relationship",
            "source": "user",
            "target": "account",
            "sourceLabel": "User",
            "targetLabel": "Account",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "User 1 — 0..* Account",
            "description": "User hasAccount Account.",
            "core": false
          },
          {
            "id": "config-vulnerability-affects-account",
            "name": "affects",
            "label": "affects",
            "kind": "relationship",
            "source": "config-vulnerability",
            "target": "account",
            "sourceLabel": "ConfigVulnerability",
            "targetLabel": "Account",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "ConfigVulnerability 0..* — 1..* Account",
            "description": "ConfigVulnerability affects Account.",
            "core": false
          },
          {
            "id": "security-control-protects-account",
            "name": "protects",
            "label": "protects",
            "kind": "relationship",
            "source": "security-control",
            "target": "account",
            "sourceLabel": "SecurityControl",
            "targetLabel": "Account",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControl 0..* — 0..* Account",
            "description": "SecurityControl protects Account.",
            "core": false
          }
        ],
        "layoutWidth": 83,
        "layoutHeight": 42,
        "textMaxWidth": 73
      },
      "position": {
        "x": -234,
        "y": 425
      }
    },
    {
      "data": {
        "id": "adversary",
        "name": "Adversary",
        "label": "Adversary",
        "kind": "entity",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": false,
        "description": "Adversary group or actor with which a threat actor is associated (e.g., foreign security services). Supports contextualization but does not determine feasibility on its own.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Threat actor profiles",
          "Attribution reports",
          "Incident reports",
          "Malware-family analyses",
          "CTI platform entities"
        ],
        "outgoingRelations": [
          {
            "id": "adversary-hasAdversaryType-adversary-type",
            "name": "hasAdversaryType",
            "label": "hasAdversaryType",
            "kind": "relationship",
            "source": "adversary",
            "target": "adversary-type",
            "sourceLabel": "Adversary",
            "targetLabel": "AdversaryType",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Adversary 0..* — 1..* AdversaryType",
            "description": "Adversary hasAdversaryType AdversaryType.",
            "core": false
          }
        ],
        "incomingRelations": [
          {
            "id": "threat-actor-relatedTo-adversary",
            "name": "relatedTo",
            "label": "relatedTo",
            "kind": "relationship",
            "source": "threat-actor",
            "target": "adversary",
            "sourceLabel": "ThreatActor",
            "targetLabel": "Adversary",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 1..* — 0..* Adversary",
            "description": "ThreatActor relatedTo Adversary.",
            "core": false
          }
        ],
        "layoutWidth": 100,
        "layoutHeight": 42,
        "textMaxWidth": 90
      },
      "position": {
        "x": 1080,
        "y": -136
      }
    },
    {
      "data": {
        "id": "adversary-type",
        "name": "AdversaryType",
        "label": "AdversaryType",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": false,
        "description": "Generic category of adversary, such as APT, state-sponsored actor, or cybercriminal.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Threat actor taxonomies",
          "CTI platform schemas",
          "Government threat reports",
          "Academic threat models",
          "Industry threat classifications"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "adversary-hasAdversaryType-adversary-type",
            "name": "hasAdversaryType",
            "label": "hasAdversaryType",
            "kind": "relationship",
            "source": "adversary",
            "target": "adversary-type",
            "sourceLabel": "Adversary",
            "targetLabel": "AdversaryType",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Adversary 0..* — 1..* AdversaryType",
            "description": "Adversary hasAdversaryType AdversaryType.",
            "core": false
          }
        ],
        "layoutWidth": 134,
        "layoutHeight": 42,
        "textMaxWidth": 124
      },
      "position": {
        "x": 1314,
        "y": -136
      }
    },
    {
      "data": {
        "id": "application",
        "name": "Application",
        "label": "Application",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": false,
        "description": "Generic application product (e.g., Thunderbird, JBoss, SharePoint, Salesforce).",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Application portfolio catalogue",
          "Vendor documentation",
          "Software catalogues",
          "Product documentation",
          "Application classification taxonomies"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "application-instance-instanceOf-application",
            "name": "instanceOf",
            "label": "instanceOf",
            "kind": "relationship",
            "source": "application-instance",
            "target": "application",
            "sourceLabel": "ApplicationInstance",
            "targetLabel": "Application",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ApplicationInstance 0..* — 1 Application",
            "description": "ApplicationInstance instanceOf Application.",
            "core": false
          },
          {
            "id": "software-vulnerability-affects-application",
            "name": "affects",
            "label": "affects",
            "kind": "relationship",
            "source": "software-vulnerability",
            "target": "application",
            "sourceLabel": "SoftwareVulnerability",
            "targetLabel": "Application",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "SoftwareVulnerability 0..* — 1..* Application",
            "description": "SoftwareVulnerability affects Application.",
            "core": false
          }
        ],
        "layoutWidth": 117,
        "layoutHeight": 42,
        "textMaxWidth": 107
      },
      "position": {
        "x": 432,
        "y": 944
      }
    },
    {
      "data": {
        "id": "application-instance",
        "name": "ApplicationInstance",
        "label": "ApplicationInstance",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": false,
        "description": "Specific installed or deployed instance of an application (e.g., the mail client running on a workstation, a JBoss server on a web server). The fact that a software vulnerability affects it is inferred by matching affected versions against the inventory.",
        "attributes": [
          "role (free text, e.g., web server)",
          "version"
        ],
        "possibleSourcesOfInformation": [
          "Application inventory",
          "CMDB",
          "Deployment manifests",
          "Kubernetes or container metadata",
          "Cloud service inventory",
          "Endpoint software inventory"
        ],
        "outgoingRelations": [
          {
            "id": "application-instance-instanceOf-application",
            "name": "instanceOf",
            "label": "instanceOf",
            "kind": "relationship",
            "source": "application-instance",
            "target": "application",
            "sourceLabel": "ApplicationInstance",
            "targetLabel": "Application",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ApplicationInstance 0..* — 1 Application",
            "description": "ApplicationInstance instanceOf Application.",
            "core": false
          },
          {
            "id": "application-instance-uses-port",
            "name": "uses",
            "label": "uses",
            "kind": "relationship",
            "source": "application-instance",
            "target": "port",
            "sourceLabel": "ApplicationInstance",
            "targetLabel": "Port",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "ApplicationInstance 0..1 — 0..* Port",
            "description": "ApplicationInstance uses Port.",
            "core": false
          },
          {
            "id": "application-instance-specializes-code",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "application-instance",
            "target": "code",
            "sourceLabel": "ApplicationInstance",
            "targetLabel": "Code",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "ApplicationInstance is a specialization of Code (UML generalization).",
            "core": false
          }
        ],
        "incomingRelations": [
          {
            "id": "node-runsApp-application-instance",
            "name": "runsApp",
            "label": "runsApp",
            "kind": "relationship",
            "source": "node",
            "target": "application-instance",
            "sourceLabel": "Node",
            "targetLabel": "ApplicationInstance",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "description": "Node runsApp ApplicationInstance.",
            "core": false
          }
        ],
        "layoutWidth": 186,
        "layoutHeight": 42,
        "textMaxWidth": 176
      },
      "position": {
        "x": 432,
        "y": 816
      }
    },
    {
      "data": {
        "id": "asset",
        "name": "Asset",
        "label": "Asset",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": true,
        "description": "A resource with an associated asset security requirement, i.e., a mission-critical resource (e.g., the emails stored on the mail server).",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "CMDB",
          "Business impact analysis",
          "Asset ownership catalogue",
          "Data or service ownership records",
          "Enterprise architecture documentation"
        ],
        "outgoingRelations": [
          {
            "id": "asset-hasSecurityRequirement-asset-security-requirement",
            "name": "hasSecurityRequirement",
            "label": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "asset",
            "target": "asset-security-requirement",
            "sourceLabel": "Asset",
            "targetLabel": "AssetSecurityRequirement",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "description": "Asset hasSecurityRequirement AssetSecurityRequirement.",
            "core": true
          },
          {
            "id": "asset-specializes-resource",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "asset",
            "target": "resource",
            "sourceLabel": "Asset",
            "targetLabel": "Resource",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "Asset is a specialization of Resource (UML generalization).",
            "core": true
          }
        ],
        "incomingRelations": [],
        "layoutWidth": 66,
        "layoutHeight": 42,
        "textMaxWidth": 56
      },
      "position": {
        "x": 576,
        "y": 280
      }
    },
    {
      "data": {
        "id": "asset-security-requirement",
        "name": "AssetSecurityRequirement",
        "label": "AssetSecurityRequirement",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "core": true,
        "description": "Application of a security requirement (confidentiality, integrity, or availability) to a mission-critical resource, i.e., an asset. Threat steps may compromise it, which links feasible steps to the business requirements they threaten (determinant D7, pattern P4).",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Risk assessment reports",
          "Security requirement catalogue",
          "Data classification policy",
          "Compliance control mapping",
          "Asset criticality analysis"
        ],
        "outgoingRelations": [
          {
            "id": "asset-security-requirement-implementationOf-security-requirement",
            "name": "implementationOf",
            "label": "implementationOf",
            "kind": "relationship",
            "source": "asset-security-requirement",
            "target": "security-requirement",
            "sourceLabel": "AssetSecurityRequirement",
            "targetLabel": "SecurityRequirement",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "description": "AssetSecurityRequirement implementationOf SecurityRequirement.",
            "core": true
          }
        ],
        "incomingRelations": [
          {
            "id": "asset-hasSecurityRequirement-asset-security-requirement",
            "name": "hasSecurityRequirement",
            "label": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "asset",
            "target": "asset-security-requirement",
            "sourceLabel": "Asset",
            "targetLabel": "AssetSecurityRequirement",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "description": "Asset hasSecurityRequirement AssetSecurityRequirement.",
            "core": true
          },
          {
            "id": "business-requirement-drivesSecurityRequirement-asset-security-requirement",
            "name": "drivesSecurityRequirement",
            "label": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "business-requirement",
            "target": "asset-security-requirement",
            "sourceLabel": "BusinessRequirement",
            "targetLabel": "AssetSecurityRequirement",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "description": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement.",
            "core": true
          },
          {
            "id": "threat-step-compromises-asset-security-requirement",
            "name": "compromises",
            "label": "compromises",
            "kind": "relationship",
            "source": "threat-step",
            "target": "asset-security-requirement",
            "sourceLabel": "ThreatStep",
            "targetLabel": "AssetSecurityRequirement",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
            "description": "ThreatStep compromises AssetSecurityRequirement. Inferred from the matches of feasible steps.",
            "core": true
          }
        ],
        "layoutWidth": 229,
        "layoutHeight": 42,
        "textMaxWidth": 219
      },
      "position": {
        "x": 585,
        "y": 128
      }
    },
    {
      "data": {
        "id": "attack-tool",
        "name": "AttackTool",
        "label": "AttackTool",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": true,
        "description": "Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "MITRE ATT&CK software entries",
          "CTI tool or malware profiles",
          "Malware repositories",
          "Sandbox reports",
          "CERT or vendor advisories"
        ],
        "outgoingRelations": [
          {
            "id": "attack-tool-requires-attack-tool-configuration",
            "name": "requires",
            "label": "requires",
            "kind": "relationship",
            "source": "attack-tool",
            "target": "attack-tool-configuration",
            "sourceLabel": "AttackTool",
            "targetLabel": "AttackToolConfiguration",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackTool 0..* — 0..* AttackToolConfiguration",
            "description": "AttackTool requires AttackToolConfiguration.",
            "core": true
          },
          {
            "id": "attack-tool-requiresExpertise-expertise",
            "name": "requiresExpertise",
            "label": "requiresExpertise",
            "kind": "relationship",
            "source": "attack-tool",
            "target": "expertise",
            "sourceLabel": "AttackTool",
            "targetLabel": "Expertise",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..1",
            "cardinality": "AttackTool 0..* — 0..1 Expertise",
            "description": "AttackTool requiresExpertise Expertise.",
            "core": true
          }
        ],
        "incomingRelations": [
          {
            "id": "attack-tool-instance-instanceOf-attack-tool",
            "name": "instanceOf",
            "label": "instanceOf",
            "kind": "relationship",
            "source": "attack-tool-instance",
            "target": "attack-tool",
            "sourceLabel": "AttackToolInstance",
            "targetLabel": "AttackTool",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
            "description": "AttackToolInstance instanceOf AttackTool.",
            "core": true
          }
        ],
        "layoutWidth": 109,
        "layoutHeight": 42,
        "textMaxWidth": 99
      },
      "position": {
        "x": 1314,
        "y": 578
      }
    },
    {
      "data": {
        "id": "attack-tool-configuration",
        "name": "AttackToolConfiguration",
        "label": "AttackToolConfiguration",
        "kind": "entity",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": true,
        "description": "Configuration of an attack tool instance (e.g., the phishing domain and the targeted mailbox service).",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Malware configuration extraction reports",
          "Tool documentation",
          "Public repositories",
          "Forensic analysis",
          "Incident-response reports"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "attack-tool-instance-hasConfig-attack-tool-configuration",
            "name": "hasConfig",
            "label": "hasConfig",
            "kind": "relationship",
            "source": "attack-tool-instance",
            "target": "attack-tool-configuration",
            "sourceLabel": "AttackToolInstance",
            "targetLabel": "AttackToolConfiguration",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolConfiguration",
            "description": "AttackToolInstance hasConfig AttackToolConfiguration.",
            "core": true
          },
          {
            "id": "attack-tool-requires-attack-tool-configuration",
            "name": "requires",
            "label": "requires",
            "kind": "relationship",
            "source": "attack-tool",
            "target": "attack-tool-configuration",
            "sourceLabel": "AttackTool",
            "targetLabel": "AttackToolConfiguration",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackTool 0..* — 0..* AttackToolConfiguration",
            "description": "AttackTool requires AttackToolConfiguration.",
            "core": true
          }
        ],
        "layoutWidth": 220,
        "layoutHeight": 42,
        "textMaxWidth": 210
      },
      "position": {
        "x": 1548,
        "y": 510
      }
    },
    {
      "data": {
        "id": "attack-tool-instance",
        "name": "AttackToolInstance",
        "label": "AttackToolInstance",
        "kind": "entity",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": true,
        "description": "Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Incident-response reports",
          "Malware sandbox output",
          "EDR or SIEM telemetry",
          "Forensic artifacts",
          "Command-line or configuration evidence"
        ],
        "outgoingRelations": [
          {
            "id": "attack-tool-instance-produces-indicator",
            "name": "produces",
            "label": "produces",
            "kind": "relationship",
            "source": "attack-tool-instance",
            "target": "indicator",
            "sourceLabel": "AttackToolInstance",
            "targetLabel": "Indicator",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..1 — 0..* Indicator",
            "description": "AttackToolInstance produces Indicator.",
            "core": true
          },
          {
            "id": "attack-tool-instance-instanceOf-attack-tool",
            "name": "instanceOf",
            "label": "instanceOf",
            "kind": "relationship",
            "source": "attack-tool-instance",
            "target": "attack-tool",
            "sourceLabel": "AttackToolInstance",
            "targetLabel": "AttackTool",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
            "description": "AttackToolInstance instanceOf AttackTool.",
            "core": true
          },
          {
            "id": "attack-tool-instance-hasConfig-attack-tool-configuration",
            "name": "hasConfig",
            "label": "hasConfig",
            "kind": "relationship",
            "source": "attack-tool-instance",
            "target": "attack-tool-configuration",
            "sourceLabel": "AttackToolInstance",
            "targetLabel": "AttackToolConfiguration",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolConfiguration",
            "description": "AttackToolInstance hasConfig AttackToolConfiguration.",
            "core": true
          },
          {
            "id": "attack-tool-instance-deploys-attack-tool-instance",
            "name": "deploys",
            "label": "deploys",
            "kind": "relationship",
            "source": "attack-tool-instance",
            "target": "attack-tool-instance",
            "sourceLabel": "AttackToolInstance",
            "targetLabel": "AttackToolInstance",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolInstance",
            "description": "AttackToolInstance deploys AttackToolInstance.",
            "core": true
          }
        ],
        "incomingRelations": [
          {
            "id": "threat-step-employs-attack-tool-instance",
            "name": "employs",
            "label": "employs",
            "kind": "relationship",
            "source": "threat-step",
            "target": "attack-tool-instance",
            "sourceLabel": "ThreatStep",
            "targetLabel": "AttackToolInstance",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AttackToolInstance",
            "description": "ThreatStep employs AttackToolInstance.",
            "core": true
          },
          {
            "id": "indicator-associatedTo-attack-tool-instance",
            "name": "associatedTo",
            "label": "associatedTo",
            "kind": "relationship",
            "source": "indicator",
            "target": "attack-tool-instance",
            "sourceLabel": "Indicator",
            "targetLabel": "AttackToolInstance",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..1",
            "cardinality": "Indicator 0..* — 0..1 AttackToolInstance",
            "description": "Indicator associatedTo AttackToolInstance.",
            "core": true
          }
        ],
        "layoutWidth": 177,
        "layoutHeight": 42,
        "textMaxWidth": 167
      },
      "position": {
        "x": 1314,
        "y": 408
      }
    },
    {
      "data": {
        "id": "business-requirement",
        "name": "BusinessRequirement",
        "label": "BusinessRequirement",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "core": true,
        "description": "Mission-critical requirement that the organization must guarantee (e.g., the confidentiality of the attachments and emails stored in users' inboxes). It drives one or more asset security requirements.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Business requirement catalogues",
          "Governance documents",
          "Risk registers",
          "Compliance obligations",
          "Interviews with business stakeholders"
        ],
        "outgoingRelations": [
          {
            "id": "business-requirement-drivesSecurityRequirement-asset-security-requirement",
            "name": "drivesSecurityRequirement",
            "label": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "business-requirement",
            "target": "asset-security-requirement",
            "sourceLabel": "BusinessRequirement",
            "targetLabel": "AssetSecurityRequirement",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "description": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement.",
            "core": true
          }
        ],
        "incomingRelations": [
          {
            "id": "organization-hasBusinessRequirement-business-requirement",
            "name": "hasBusinessRequirement",
            "label": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "organization",
            "target": "business-requirement",
            "sourceLabel": "Organization",
            "targetLabel": "BusinessRequirement",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* BusinessRequirement",
            "description": "Organization hasBusinessRequirement BusinessRequirement.",
            "core": true
          }
        ],
        "layoutWidth": 186,
        "layoutHeight": 42,
        "textMaxWidth": 176
      },
      "position": {
        "x": 243,
        "y": 0
      }
    },
    {
      "data": {
        "id": "campaign",
        "name": "Campaign",
        "label": "Campaign",
        "kind": "entity",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": false,
        "description": "Coherent set of threats sharing operational intent, temporal continuity, or targeting characteristics. It may focus on sectors, countries, or international bodies (pattern P1).",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "CTI campaign reports",
          "Government or CERT advisories",
          "Threat intelligence platform records",
          "Incident reports linking multiple events"
        ],
        "outgoingRelations": [
          {
            "id": "campaign-focusesOn-sector",
            "name": "focusesOn",
            "label": "focusesOn",
            "kind": "relationship",
            "source": "campaign",
            "target": "sector",
            "sourceLabel": "Campaign",
            "targetLabel": "Sector",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* Sector",
            "description": "Campaign focusesOn Sector.",
            "core": false
          },
          {
            "id": "campaign-focusesOn-home-country",
            "name": "focusesOn",
            "label": "focusesOn",
            "kind": "relationship",
            "source": "campaign",
            "target": "home-country",
            "sourceLabel": "Campaign",
            "targetLabel": "HomeCountry",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* HomeCountry",
            "description": "Campaign focusesOn HomeCountry.",
            "core": false
          },
          {
            "id": "campaign-focusesOn-international-body",
            "name": "focusesOn",
            "label": "focusesOn",
            "kind": "relationship",
            "source": "campaign",
            "target": "international-body",
            "sourceLabel": "Campaign",
            "targetLabel": "InternationalBody",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* InternationalBody",
            "description": "Campaign focusesOn InternationalBody.",
            "core": false
          }
        ],
        "incomingRelations": [
          {
            "id": "threat-partOf-campaign",
            "name": "partOf",
            "label": "partOf",
            "kind": "relationship",
            "source": "threat",
            "target": "campaign",
            "sourceLabel": "Threat",
            "targetLabel": "Campaign",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..1",
            "cardinality": "Threat 1..* — 0..1 Campaign",
            "description": "Threat partOf Campaign.",
            "core": false
          }
        ],
        "layoutWidth": 91,
        "layoutHeight": 42,
        "textMaxWidth": 81
      },
      "position": {
        "x": 1314,
        "y": 136
      }
    },
    {
      "data": {
        "id": "code",
        "name": "Code",
        "label": "Code",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": false,
        "description": "Identifiable unit of IT execution, such as a service, daemon, or application runtime. Specialized as an application instance or an operating system instance.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Source-code repositories",
          "Artifact registries",
          "CI/CD pipelines",
          "Software bill of materials",
          "Internal development documentation"
        ],
        "outgoingRelations": [
          {
            "id": "code-specializes-resource",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "code",
            "target": "resource",
            "sourceLabel": "Code",
            "targetLabel": "Resource",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "Code is a specialization of Resource (UML generalization).",
            "core": false
          }
        ],
        "incomingRelations": [
          {
            "id": "config-vulnerability-affects-code",
            "name": "affects",
            "label": "affects",
            "kind": "relationship",
            "source": "config-vulnerability",
            "target": "code",
            "sourceLabel": "ConfigVulnerability",
            "targetLabel": "Code",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "ConfigVulnerability 0..* — 1..* Code",
            "description": "ConfigVulnerability affects Code.",
            "core": false
          },
          {
            "id": "application-instance-specializes-code",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "application-instance",
            "target": "code",
            "sourceLabel": "ApplicationInstance",
            "targetLabel": "Code",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "ApplicationInstance is a specialization of Code (UML generalization).",
            "core": false
          },
          {
            "id": "osinstance-specializes-code",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "osinstance",
            "target": "code",
            "sourceLabel": "OSInstance",
            "targetLabel": "Code",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "OSInstance is a specialization of Code (UML generalization).",
            "core": false
          }
        ],
        "layoutWidth": 57,
        "layoutHeight": 42,
        "textMaxWidth": 47
      },
      "position": {
        "x": 378,
        "y": 680
      }
    },
    {
      "data": {
        "id": "config-vulnerability",
        "name": "ConfigVulnerability",
        "label": "ConfigVulnerability",
        "kind": "entity",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": false,
        "description": "Weakness arising from insecure or erroneous configuration settings (e.g., SMB administrative shares enabled, users allowed to authorize third-party apps). It affects at least one code element or account, e.g., an account that still uses default credentials, and is discovered in the specific environment, e.g., through audits.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Configuration audit results",
          "CIS benchmark scans",
          "Cloud security posture management findings",
          "Vulnerability scanner misconfiguration checks",
          "Hardening reports"
        ],
        "outgoingRelations": [
          {
            "id": "config-vulnerability-affects-code",
            "name": "affects",
            "label": "affects",
            "kind": "relationship",
            "source": "config-vulnerability",
            "target": "code",
            "sourceLabel": "ConfigVulnerability",
            "targetLabel": "Code",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "ConfigVulnerability 0..* — 1..* Code",
            "description": "ConfigVulnerability affects Code.",
            "core": false
          },
          {
            "id": "config-vulnerability-affects-account",
            "name": "affects",
            "label": "affects",
            "kind": "relationship",
            "source": "config-vulnerability",
            "target": "account",
            "sourceLabel": "ConfigVulnerability",
            "targetLabel": "Account",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "ConfigVulnerability 0..* — 1..* Account",
            "description": "ConfigVulnerability affects Account.",
            "core": false
          },
          {
            "id": "config-vulnerability-specializes-vulnerability",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "config-vulnerability",
            "target": "vulnerability",
            "sourceLabel": "ConfigVulnerability",
            "targetLabel": "Vulnerability",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "ConfigVulnerability is a specialization of Vulnerability (UML generalization).",
            "core": false
          }
        ],
        "incomingRelations": [],
        "layoutWidth": 186,
        "layoutHeight": 42,
        "textMaxWidth": 176
      },
      "position": {
        "x": 810,
        "y": 612
      }
    },
    {
      "data": {
        "id": "connection",
        "name": "Connection",
        "label": "Connection",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": true,
        "description": "Logical communication between endpoints, defining reachability. Each connection has a destination port and a scope: an internal connection links two nodes of the infrastructure; an inbound connection has only a destination node and represents reachability from outside (e.g., the Internet); an outbound connection has only a source node and represents the ability to reach external endpoints. The boundary of the infrastructure is therefore represented without a dedicated entity: an exposed port is reachable from outside only if an inbound connection targets it.",
        "attributes": [
          "scope ∈ {internal, inbound, outbound}"
        ],
        "possibleSourcesOfInformation": [
          "Network topology maps",
          "Firewall rules",
          "Security groups",
          "NetFlow or IPFIX records",
          "Cloud flow logs",
          "Service dependency maps",
          "Perimeter firewall and proxy policies and external attack-surface scans for inbound and outbound connections"
        ],
        "outgoingRelations": [
          {
            "id": "connection-hasDestinationPort-port",
            "name": "hasDestinationPort",
            "label": "hasDestinationPort",
            "kind": "relationship",
            "source": "connection",
            "target": "port",
            "sourceLabel": "Connection",
            "targetLabel": "Port",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Connection 0..* — 1 Port",
            "description": "Connection hasDestinationPort Port.",
            "core": false
          }
        ],
        "incomingRelations": [
          {
            "id": "node-isSource-connection",
            "name": "isSource",
            "label": "isSource",
            "kind": "relationship",
            "source": "node",
            "target": "connection",
            "sourceLabel": "Node",
            "targetLabel": "Connection",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "description": "Node isSource Connection.",
            "core": true
          },
          {
            "id": "node-isDestination-connection",
            "name": "isDestination",
            "label": "isDestination",
            "kind": "relationship",
            "source": "node",
            "target": "connection",
            "sourceLabel": "Node",
            "targetLabel": "Connection",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "description": "Node isDestination Connection.",
            "core": true
          }
        ],
        "layoutWidth": 109,
        "layoutHeight": 42,
        "textMaxWidth": 99
      },
      "position": {
        "x": 207,
        "y": 544
      }
    },
    {
      "data": {
        "id": "data",
        "name": "Data",
        "label": "Data",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "core": false,
        "description": "Digital content stored, processed, or transmitted within the infrastructure, e.g., emails, documents, or database records, classified by a data type (DataType).",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Data catalogue",
          "DLP or classification tools",
          "Document repositories",
          "Email systems",
          "Database inventories",
          "Business owner interviews"
        ],
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "layoutWidth": 57,
        "textMaxWidth": 47,
        "layoutHeight": 42,
        "outgoingRelations": [
          {
            "id": "data-hasDataType-data-type",
            "name": "hasDataType",
            "label": "hasDataType",
            "kind": "relationship",
            "source": "data",
            "target": "data-type",
            "sourceLabel": "Data",
            "targetLabel": "DataType",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Data 0..* — 1 DataType",
            "description": "Data hasDataType DataType.",
            "core": false
          },
          {
            "id": "data-specializes-resource",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "data",
            "target": "resource",
            "sourceLabel": "Data",
            "targetLabel": "Resource",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "Data is a specialization of Resource (UML generalization).",
            "core": false
          }
        ],
        "incomingRelations": []
      },
      "position": {
        "x": 0,
        "y": 0
      }
    },
    {
      "data": {
        "id": "data-type",
        "name": "DataType",
        "label": "DataType",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "core": false,
        "description": "Generic classification of data, such as credentials or personal data.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Data classification policy",
          "Information governance catalogue",
          "DLP classification rules",
          "Data dictionary",
          "Business glossary"
        ],
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "layoutWidth": 91,
        "textMaxWidth": 81,
        "layoutHeight": 42,
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "data-hasDataType-data-type",
            "name": "hasDataType",
            "label": "hasDataType",
            "kind": "relationship",
            "source": "data",
            "target": "data-type",
            "sourceLabel": "Data",
            "targetLabel": "DataType",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Data 0..* — 1 DataType",
            "description": "Data hasDataType DataType.",
            "core": false
          }
        ]
      },
      "position": {
        "x": 0,
        "y": 0
      }
    },
    {
      "data": {
        "id": "expertise",
        "name": "Expertise",
        "label": "Expertise",
        "kind": "entity",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (inferred)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": true,
        "description": "Level of expertise of a threat actor or required by an attack tool (e.g., non-expert, advanced). It is not a feasibility precondition; it is contextual information that supports likelihood estimation in downstream risk assessment.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Threat actor capability assessments",
          "CTI actor profiles",
          "Observed tradecraft",
          "Malware sophistication analysis",
          "Incident-response reports"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "threat-actor-hasExpertise-expertise",
            "name": "hasExpertise",
            "label": "hasExpertise",
            "kind": "relationship",
            "source": "threat-actor",
            "target": "expertise",
            "sourceLabel": "ThreatActor",
            "targetLabel": "Expertise",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..1",
            "cardinality": "ThreatActor 0..* — 0..1 Expertise",
            "description": "ThreatActor hasExpertise Expertise.",
            "core": true
          },
          {
            "id": "attack-tool-requiresExpertise-expertise",
            "name": "requiresExpertise",
            "label": "requiresExpertise",
            "kind": "relationship",
            "source": "attack-tool",
            "target": "expertise",
            "sourceLabel": "AttackTool",
            "targetLabel": "Expertise",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..1",
            "cardinality": "AttackTool 0..* — 0..1 Expertise",
            "description": "AttackTool requiresExpertise Expertise.",
            "core": true
          }
        ],
        "layoutWidth": 100,
        "layoutHeight": 42,
        "textMaxWidth": 90
      },
      "position": {
        "x": 1314,
        "y": 0
      }
    },
    {
      "data": {
        "id": "home-country",
        "name": "HomeCountry",
        "label": "HomeCountry",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "core": false,
        "description": "Country in which the organization is based (e.g., the UK). Matched against the countries on which a campaign focuses to assess campaign relevance.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "ISO 3166 country codes",
          "Official institutional sources. The basedIn relation of the organization is instance-specific and can be derived from official company records and regulatory filings"
        ],
        "outgoingRelations": [
          {
            "id": "home-country-partOf-international-body",
            "name": "partOf",
            "label": "partOf",
            "kind": "relationship",
            "source": "home-country",
            "target": "international-body",
            "sourceLabel": "HomeCountry",
            "targetLabel": "InternationalBody",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "HomeCountry 1..* — 0..* InternationalBody",
            "description": "HomeCountry partOf InternationalBody.",
            "core": false
          }
        ],
        "incomingRelations": [
          {
            "id": "campaign-focusesOn-home-country",
            "name": "focusesOn",
            "label": "focusesOn",
            "kind": "relationship",
            "source": "campaign",
            "target": "home-country",
            "sourceLabel": "Campaign",
            "targetLabel": "HomeCountry",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* HomeCountry",
            "description": "Campaign focusesOn HomeCountry.",
            "core": false
          },
          {
            "id": "organization-basedIn-home-country",
            "name": "basedIn",
            "label": "basedIn",
            "kind": "relationship",
            "source": "organization",
            "target": "home-country",
            "sourceLabel": "Organization",
            "targetLabel": "HomeCountry",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* HomeCountry",
            "description": "Organization basedIn HomeCountry.",
            "core": false
          }
        ],
        "layoutWidth": 117,
        "layoutHeight": 42,
        "textMaxWidth": 107
      },
      "position": {
        "x": 0,
        "y": -136
      }
    },
    {
      "data": {
        "id": "human-vulnerability",
        "name": "HumanVulnerability",
        "label": "HumanVulnerability",
        "kind": "entity",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": false,
        "description": "Weakness attributable to user behavior or practice, such as susceptibility to phishing or unsafe interaction patterns. Discovered in the specific environment, e.g., through phishing simulations.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Phishing simulation results",
          "Awareness assessment reports",
          "IAM reviews",
          "Incident postmortems",
          "Social-engineering findings"
        ],
        "outgoingRelations": [
          {
            "id": "human-vulnerability-affects-user",
            "name": "affects",
            "label": "affects",
            "kind": "relationship",
            "source": "human-vulnerability",
            "target": "user",
            "sourceLabel": "HumanVulnerability",
            "targetLabel": "User",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "HumanVulnerability 0..* — 1..* User",
            "description": "HumanVulnerability affects User.",
            "core": false
          },
          {
            "id": "human-vulnerability-specializes-vulnerability",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "human-vulnerability",
            "target": "vulnerability",
            "sourceLabel": "HumanVulnerability",
            "targetLabel": "Vulnerability",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "HumanVulnerability is a specialization of Vulnerability (UML generalization).",
            "core": false
          }
        ],
        "incomingRelations": [],
        "layoutWidth": 177,
        "layoutHeight": 42,
        "textMaxWidth": 167
      },
      "position": {
        "x": -468,
        "y": 586
      }
    },
    {
      "data": {
        "id": "indicator",
        "name": "Indicator",
        "label": "Indicator",
        "kind": "entity",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": true,
        "description": "Observable evidence produced by an attack tool instance, such as an IP address, a domain name, or a hash (determinant D6, pattern P5).",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "SIEM alerts",
          "Detection rules",
          "Threat intelligence feeds",
          "Malware analysis reports",
          "DNS, proxy, network, or endpoint logs"
        ],
        "outgoingRelations": [
          {
            "id": "indicator-associatedTo-attack-tool-instance",
            "name": "associatedTo",
            "label": "associatedTo",
            "kind": "relationship",
            "source": "indicator",
            "target": "attack-tool-instance",
            "sourceLabel": "Indicator",
            "targetLabel": "AttackToolInstance",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..1",
            "cardinality": "Indicator 0..* — 0..1 AttackToolInstance",
            "description": "Indicator associatedTo AttackToolInstance.",
            "core": true
          }
        ],
        "incomingRelations": [
          {
            "id": "attack-tool-instance-produces-indicator",
            "name": "produces",
            "label": "produces",
            "kind": "relationship",
            "source": "attack-tool-instance",
            "target": "indicator",
            "sourceLabel": "AttackToolInstance",
            "targetLabel": "Indicator",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..1 — 0..* Indicator",
            "description": "AttackToolInstance produces Indicator.",
            "core": true
          }
        ],
        "layoutWidth": 100,
        "layoutHeight": 42,
        "textMaxWidth": 90
      },
      "position": {
        "x": 1548,
        "y": 340
      }
    },
    {
      "data": {
        "id": "infrastructure",
        "name": "Infrastructure",
        "label": "Infrastructure",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": true,
        "description": "A technical environment managed by the organization (e.g., production or development). It aggregates the nodes it is made of and the users who use it.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Enterprise architecture diagrams",
          "CMDB",
          "Asset inventory",
          "Network topology",
          "Cloud inventory",
          "Infrastructure-as-code repositories"
        ],
        "outgoingRelations": [
          {
            "id": "infrastructure-madeBy-node",
            "name": "madeBy",
            "label": "madeBy",
            "kind": "relationship",
            "source": "infrastructure",
            "target": "node",
            "sourceLabel": "Infrastructure",
            "targetLabel": "Node",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "description": "Infrastructure madeBy Node.",
            "core": true
          },
          {
            "id": "infrastructure-usedBy-user",
            "name": "usedBy",
            "label": "usedBy",
            "kind": "relationship",
            "source": "infrastructure",
            "target": "user",
            "sourceLabel": "Infrastructure",
            "targetLabel": "User",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1..* — 1..* User",
            "description": "Infrastructure usedBy User.",
            "core": true
          }
        ],
        "incomingRelations": [
          {
            "id": "organization-manages-infrastructure",
            "name": "manages",
            "label": "manages",
            "kind": "relationship",
            "source": "organization",
            "target": "infrastructure",
            "sourceLabel": "Organization",
            "targetLabel": "Infrastructure",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* Infrastructure",
            "description": "Organization manages Infrastructure.",
            "core": true
          }
        ],
        "layoutWidth": 143,
        "layoutHeight": 42,
        "textMaxWidth": 133
      },
      "position": {
        "x": 0,
        "y": 136
      }
    },
    {
      "data": {
        "id": "international-body",
        "name": "InternationalBody",
        "label": "InternationalBody",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "core": false,
        "description": "International body with which the organization's home country is part of or affiliated (e.g., NATO, the European Union). Campaigns may target international bodies as a whole.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Official institutional websites",
          "Treaty or alliance membership lists",
          "Public policy documents",
          "Regulatory documentation"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "campaign-focusesOn-international-body",
            "name": "focusesOn",
            "label": "focusesOn",
            "kind": "relationship",
            "source": "campaign",
            "target": "international-body",
            "sourceLabel": "Campaign",
            "targetLabel": "InternationalBody",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* InternationalBody",
            "description": "Campaign focusesOn InternationalBody.",
            "core": false
          },
          {
            "id": "home-country-partOf-international-body",
            "name": "partOf",
            "label": "partOf",
            "kind": "relationship",
            "source": "home-country",
            "target": "international-body",
            "sourceLabel": "HomeCountry",
            "targetLabel": "InternationalBody",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "HomeCountry 1..* — 0..* InternationalBody",
            "description": "HomeCountry partOf InternationalBody.",
            "core": false
          }
        ],
        "layoutWidth": 169,
        "layoutHeight": 42,
        "textMaxWidth": 159
      },
      "position": {
        "x": -234,
        "y": -136
      }
    },
    {
      "data": {
        "id": "node",
        "name": "Node",
        "label": "Node",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": true,
        "description": "Addressable computational or networked unit, such as a host, virtual machine, or container. It hosts resources, exposes ports, runs an operating system instance, and is the source or destination of connections. An attacker foothold on a node is not a separate fact: it follows from the feasible threat steps whose matches include the node.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "CMDB",
          "Network discovery scans",
          "EDR or endpoint inventory",
          "Cloud asset exports",
          "Server inventory"
        ],
        "outgoingRelations": [
          {
            "id": "node-hasNodeType-node-type",
            "name": "hasNodeType",
            "label": "hasNodeType",
            "kind": "relationship",
            "source": "node",
            "target": "node-type",
            "sourceLabel": "Node",
            "targetLabel": "NodeType",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Node 0..* — 1 NodeType",
            "description": "Node hasNodeType NodeType.",
            "core": false
          },
          {
            "id": "node-runsOS-osinstance",
            "name": "runsOS",
            "label": "runsOS",
            "kind": "relationship",
            "source": "node",
            "target": "osinstance",
            "sourceLabel": "Node",
            "targetLabel": "OSInstance",
            "sourceCardinality": "1",
            "targetCardinality": "0..1",
            "cardinality": "Node 1 — 0..1 OSInstance",
            "description": "Node runsOS OSInstance.",
            "core": false
          },
          {
            "id": "node-exposesPort-port",
            "name": "exposesPort",
            "label": "exposesPort",
            "kind": "relationship",
            "source": "node",
            "target": "port",
            "sourceLabel": "Node",
            "targetLabel": "Port",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Port",
            "description": "Node exposesPort Port.",
            "core": false
          },
          {
            "id": "node-isSource-connection",
            "name": "isSource",
            "label": "isSource",
            "kind": "relationship",
            "source": "node",
            "target": "connection",
            "sourceLabel": "Node",
            "targetLabel": "Connection",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "description": "Node isSource Connection.",
            "core": true
          },
          {
            "id": "node-isDestination-connection",
            "name": "isDestination",
            "label": "isDestination",
            "kind": "relationship",
            "source": "node",
            "target": "connection",
            "sourceLabel": "Node",
            "targetLabel": "Connection",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "description": "Node isDestination Connection.",
            "core": true
          },
          {
            "id": "node-hostsResource-resource",
            "name": "hostsResource",
            "label": "hostsResource",
            "kind": "relationship",
            "source": "node",
            "target": "resource",
            "sourceLabel": "Node",
            "targetLabel": "Resource",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "description": "Node hostsResource Resource.",
            "core": true
          },
          {
            "id": "node-runsApp-application-instance",
            "name": "runsApp",
            "label": "runsApp",
            "kind": "relationship",
            "source": "node",
            "target": "application-instance",
            "sourceLabel": "Node",
            "targetLabel": "ApplicationInstance",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "description": "Node runsApp ApplicationInstance.",
            "core": false
          },
          {
            "id": "node-runs-node",
            "name": "runs",
            "label": "runs",
            "kind": "relationship",
            "source": "node",
            "target": "node",
            "sourceLabel": "Node",
            "targetLabel": "Node",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Node",
            "description": "Node runs Node.",
            "core": true
          }
        ],
        "incomingRelations": [
          {
            "id": "account-grantsAccessTo-node",
            "name": "grantsAccessTo",
            "label": "grantsAccessTo",
            "kind": "relationship",
            "source": "account",
            "target": "node",
            "sourceLabel": "Account",
            "targetLabel": "Node",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Node",
            "description": "Account grantsAccessTo Node. Each grant carries a PrivilegeLevel (association class).",
            "core": false,
            "associationClass": "privilege-level"
          },
          {
            "id": "infrastructure-madeBy-node",
            "name": "madeBy",
            "label": "madeBy",
            "kind": "relationship",
            "source": "infrastructure",
            "target": "node",
            "sourceLabel": "Infrastructure",
            "targetLabel": "Node",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "description": "Infrastructure madeBy Node.",
            "core": true
          },
          {
            "id": "security-control-protects-node",
            "name": "protects",
            "label": "protects",
            "kind": "relationship",
            "source": "security-control",
            "target": "node",
            "sourceLabel": "SecurityControl",
            "targetLabel": "Node",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControl 0..* — 0..* Node",
            "description": "SecurityControl protects Node.",
            "core": false
          }
        ],
        "layoutWidth": 57,
        "layoutHeight": 42,
        "textMaxWidth": 47
      },
      "position": {
        "x": 207,
        "y": 280
      }
    },
    {
      "data": {
        "id": "node-type",
        "name": "NodeType",
        "label": "NodeType",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": false,
        "description": "Generic category of node, such as workstation, server, or container. Can be derived from general knowledge and frameworks such as MITRE D3FEND.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "CMDB classification schema",
          "Infrastructure architecture standards",
          "Cloud service catalogues",
          "Enterprise reference architecture"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "node-hasNodeType-node-type",
            "name": "hasNodeType",
            "label": "hasNodeType",
            "kind": "relationship",
            "source": "node",
            "target": "node-type",
            "sourceLabel": "Node",
            "targetLabel": "NodeType",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Node 0..* — 1 NodeType",
            "description": "Node hasNodeType NodeType.",
            "core": false
          }
        ],
        "layoutWidth": 91,
        "layoutHeight": 42,
        "textMaxWidth": 81
      },
      "position": {
        "x": 378,
        "y": 178
      }
    },
    {
      "data": {
        "id": "os",
        "name": "OS",
        "label": "OS",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": false,
        "description": "Generic operating system product (e.g., Windows Server). Software vulnerabilities affect OS products, and the match with an OS instance is inferred from its version.",
        "attributes": [
          "family ∈ {windows, linux, macos, unix, android, ios, network, other}"
        ],
        "possibleSourcesOfInformation": [
          "Operating-system vendor documentation",
          "CPE dictionary",
          "Software catalogue",
          "NVD affected-platform data",
          "Endpoint management baselines"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "osinstance-instanceOf-os",
            "name": "instanceOf",
            "label": "instanceOf",
            "kind": "relationship",
            "source": "osinstance",
            "target": "os",
            "sourceLabel": "OSInstance",
            "targetLabel": "OS",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "OSInstance 0..* — 1 OS",
            "description": "OSInstance instanceOf OS.",
            "core": false
          },
          {
            "id": "software-vulnerability-affects-os",
            "name": "affects",
            "label": "affects",
            "kind": "relationship",
            "source": "software-vulnerability",
            "target": "os",
            "sourceLabel": "SoftwareVulnerability",
            "targetLabel": "OS",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "SoftwareVulnerability 0..* — 1..* OS",
            "description": "SoftwareVulnerability affects OS.",
            "core": false
          }
        ],
        "layoutWidth": 40,
        "layoutHeight": 42,
        "textMaxWidth": 30
      },
      "position": {
        "x": 216,
        "y": 944
      }
    },
    {
      "data": {
        "id": "osinstance",
        "name": "OSInstance",
        "label": "OSInstance",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": false,
        "description": "Operating system instance running on a node (e.g., an installation of Windows 11). Its version is used by version-range constraints, while the family of its OS is used by foothold-only preconditions.",
        "attributes": [
          "version"
        ],
        "possibleSourcesOfInformation": [
          "Endpoint inventory",
          "EDR or MDM agents",
          "CMDB",
          "Configuration management tools",
          "Cloud instance metadata"
        ],
        "outgoingRelations": [
          {
            "id": "osinstance-instanceOf-os",
            "name": "instanceOf",
            "label": "instanceOf",
            "kind": "relationship",
            "source": "osinstance",
            "target": "os",
            "sourceLabel": "OSInstance",
            "targetLabel": "OS",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "OSInstance 0..* — 1 OS",
            "description": "OSInstance instanceOf OS.",
            "core": false
          },
          {
            "id": "osinstance-specializes-code",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "osinstance",
            "target": "code",
            "sourceLabel": "OSInstance",
            "targetLabel": "Code",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "OSInstance is a specialization of Code (UML generalization).",
            "core": false
          }
        ],
        "incomingRelations": [
          {
            "id": "node-runsOS-osinstance",
            "name": "runsOS",
            "label": "runsOS",
            "kind": "relationship",
            "source": "node",
            "target": "osinstance",
            "sourceLabel": "Node",
            "targetLabel": "OSInstance",
            "sourceCardinality": "1",
            "targetCardinality": "0..1",
            "cardinality": "Node 1 — 0..1 OSInstance",
            "description": "Node runsOS OSInstance.",
            "core": false
          }
        ],
        "layoutWidth": 109,
        "layoutHeight": 42,
        "textMaxWidth": 99
      },
      "position": {
        "x": 216,
        "y": 816
      }
    },
    {
      "data": {
        "id": "organization",
        "name": "Organization",
        "label": "Organization",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "core": true,
        "description": "The administrative domain under analysis. It manages one or more infrastructures, defines the business requirements that must be guaranteed, operates in one or more economic sectors, and is based in at least one country.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Organization registry",
          "Internal governance documents",
          "Organizational charts",
          "Asset ownership records",
          "Interviews with business and IT owners"
        ],
        "outgoingRelations": [
          {
            "id": "organization-basedIn-home-country",
            "name": "basedIn",
            "label": "basedIn",
            "kind": "relationship",
            "source": "organization",
            "target": "home-country",
            "sourceLabel": "Organization",
            "targetLabel": "HomeCountry",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* HomeCountry",
            "description": "Organization basedIn HomeCountry.",
            "core": false
          },
          {
            "id": "organization-operatesIn-sector",
            "name": "operatesIn",
            "label": "operatesIn",
            "kind": "relationship",
            "source": "organization",
            "target": "sector",
            "sourceLabel": "Organization",
            "targetLabel": "Sector",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* Sector",
            "description": "Organization operatesIn Sector.",
            "core": false
          },
          {
            "id": "organization-hasBusinessRequirement-business-requirement",
            "name": "hasBusinessRequirement",
            "label": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "organization",
            "target": "business-requirement",
            "sourceLabel": "Organization",
            "targetLabel": "BusinessRequirement",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* BusinessRequirement",
            "description": "Organization hasBusinessRequirement BusinessRequirement.",
            "core": true
          },
          {
            "id": "organization-manages-infrastructure",
            "name": "manages",
            "label": "manages",
            "kind": "relationship",
            "source": "organization",
            "target": "infrastructure",
            "sourceLabel": "Organization",
            "targetLabel": "Infrastructure",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* Infrastructure",
            "description": "Organization manages Infrastructure.",
            "core": true
          }
        ],
        "incomingRelations": [],
        "layoutWidth": 126,
        "layoutHeight": 42,
        "textMaxWidth": 116
      },
      "position": {
        "x": 0,
        "y": 0
      }
    },
    {
      "data": {
        "id": "port",
        "name": "Port",
        "label": "Port",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": false,
        "description": "Addressable service access point exposed by a node, through which communication can be directed to a process or service. Required to represent preconditions involving exposure.",
        "attributes": [
          "number"
        ],
        "possibleSourcesOfInformation": [
          "Network scan results",
          "Vulnerability scanner output",
          "Firewall rules",
          "Security group configurations",
          "Host listening-service inspection"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "node-exposesPort-port",
            "name": "exposesPort",
            "label": "exposesPort",
            "kind": "relationship",
            "source": "node",
            "target": "port",
            "sourceLabel": "Node",
            "targetLabel": "Port",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Port",
            "description": "Node exposesPort Port.",
            "core": false
          },
          {
            "id": "connection-hasDestinationPort-port",
            "name": "hasDestinationPort",
            "label": "hasDestinationPort",
            "kind": "relationship",
            "source": "connection",
            "target": "port",
            "sourceLabel": "Connection",
            "targetLabel": "Port",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Connection 0..* — 1 Port",
            "description": "Connection hasDestinationPort Port.",
            "core": false
          },
          {
            "id": "application-instance-uses-port",
            "name": "uses",
            "label": "uses",
            "kind": "relationship",
            "source": "application-instance",
            "target": "port",
            "sourceLabel": "ApplicationInstance",
            "targetLabel": "Port",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "ApplicationInstance 0..1 — 0..* Port",
            "description": "ApplicationInstance uses Port.",
            "core": false
          }
        ],
        "layoutWidth": 57,
        "layoutHeight": 42,
        "textMaxWidth": 47
      },
      "position": {
        "x": 423,
        "y": 544
      }
    },
    {
      "data": {
        "id": "privilege-level",
        "name": "PrivilegeLevel",
        "label": "PrivilegeLevel",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "core": false,
        "description": "Level of privilege granted by an account on a node or a resource (e.g., standard user, administrator, or system), modeled as an association class of grantsAccessTo, since the same domain account may be an administrator on one node and a standard user on another. Privilege levels are ordered, so a precondition can compare the level of a grant with the minimum level required by a resource (requiresPrivilegeLevel).",
        "attributes": [
          "rank (integer; higher ranks grant more privileges)"
        ],
        "possibleSourcesOfInformation": [
          "IAM and RBAC models",
          "Privileged access management tiers",
          "Operating-system and directory privilege groups (e.g., local administrators, domain administrators)"
        ],
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "layoutWidth": 143,
        "textMaxWidth": 133,
        "layoutHeight": 42,
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "resource-requiresPrivilegeLevel-privilege-level",
            "name": "requiresPrivilegeLevel",
            "label": "requiresPrivilegeLevel",
            "kind": "relationship",
            "source": "resource",
            "target": "privilege-level",
            "sourceLabel": "Resource",
            "targetLabel": "PrivilegeLevel",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..1",
            "cardinality": "Resource 0..* — 0..1 PrivilegeLevel",
            "description": "Resource requiresPrivilegeLevel PrivilegeLevel.",
            "core": false
          }
        ]
      },
      "position": {
        "x": 66,
        "y": 624
      }
    },
    {
      "data": {
        "id": "resource",
        "name": "Resource",
        "label": "Resource",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": true,
        "description": "Element that can be hosted, processed, accessed, or acted upon within the infrastructure. A resource is either Code or Data.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Business process documentation",
          "Asset catalogue",
          "Service catalogue",
          "Data inventory",
          "Interviews with asset or process owners"
        ],
        "outgoingRelations": [
          {
            "id": "resource-requiresPrivilegeLevel-privilege-level",
            "name": "requiresPrivilegeLevel",
            "label": "requiresPrivilegeLevel",
            "kind": "relationship",
            "source": "resource",
            "target": "privilege-level",
            "sourceLabel": "Resource",
            "targetLabel": "PrivilegeLevel",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..1",
            "cardinality": "Resource 0..* — 0..1 PrivilegeLevel",
            "description": "Resource requiresPrivilegeLevel PrivilegeLevel.",
            "core": false
          }
        ],
        "incomingRelations": [
          {
            "id": "account-grantsAccessTo-resource",
            "name": "grantsAccessTo",
            "label": "grantsAccessTo",
            "kind": "relationship",
            "source": "account",
            "target": "resource",
            "sourceLabel": "Account",
            "targetLabel": "Resource",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Resource",
            "description": "Account grantsAccessTo Resource. Each grant carries a PrivilegeLevel (association class).",
            "core": false,
            "associationClass": "privilege-level"
          },
          {
            "id": "node-hostsResource-resource",
            "name": "hostsResource",
            "label": "hostsResource",
            "kind": "relationship",
            "source": "node",
            "target": "resource",
            "sourceLabel": "Node",
            "targetLabel": "Resource",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "description": "Node hostsResource Resource.",
            "core": true
          },
          {
            "id": "threat-step-targetsResource-resource",
            "name": "targetsResource",
            "label": "targetsResource",
            "kind": "relationship",
            "source": "threat-step",
            "target": "resource",
            "sourceLabel": "ThreatStep",
            "targetLabel": "Resource",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "description": "ThreatStep targetsResource Resource. Inferred: written from the matches of feasible steps.",
            "core": true
          },
          {
            "id": "security-control-protects-resource",
            "name": "protects",
            "label": "protects",
            "kind": "relationship",
            "source": "security-control",
            "target": "resource",
            "sourceLabel": "SecurityControl",
            "targetLabel": "Resource",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControl 0..* — 0..* Resource",
            "description": "SecurityControl protects Resource.",
            "core": false
          },
          {
            "id": "asset-specializes-resource",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "asset",
            "target": "resource",
            "sourceLabel": "Asset",
            "targetLabel": "Resource",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "Asset is a specialization of Resource (UML generalization).",
            "core": true
          },
          {
            "id": "code-specializes-resource",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "code",
            "target": "resource",
            "sourceLabel": "Code",
            "targetLabel": "Resource",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "Code is a specialization of Resource (UML generalization).",
            "core": false
          },
          {
            "id": "data-specializes-resource",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "data",
            "target": "resource",
            "sourceLabel": "Data",
            "targetLabel": "Resource",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "Data is a specialization of Resource (UML generalization).",
            "core": false
          }
        ],
        "layoutWidth": 91,
        "layoutHeight": 42,
        "textMaxWidth": 81
      },
      "position": {
        "x": 576,
        "y": 408
      }
    },
    {
      "data": {
        "id": "sector",
        "name": "Sector",
        "label": "Sector",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "core": false,
        "description": "Economic sector in which the organization operates (e.g., defense, finance). Matched against the sectors on which a campaign focuses to assess campaign relevance (determinant D1).",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "NACE, NAICS, or SIC taxonomies",
          "Sector reports",
          "Regulatory guidance",
          "CTI reports about sector targeting",
          "ISAC or CERT advisories"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "campaign-focusesOn-sector",
            "name": "focusesOn",
            "label": "focusesOn",
            "kind": "relationship",
            "source": "campaign",
            "target": "sector",
            "sourceLabel": "Campaign",
            "targetLabel": "Sector",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* Sector",
            "description": "Campaign focusesOn Sector.",
            "core": false
          },
          {
            "id": "organization-operatesIn-sector",
            "name": "operatesIn",
            "label": "operatesIn",
            "kind": "relationship",
            "source": "organization",
            "target": "sector",
            "sourceLabel": "Organization",
            "targetLabel": "Sector",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* Sector",
            "description": "Organization operatesIn Sector.",
            "core": false
          }
        ],
        "layoutWidth": 74,
        "layoutHeight": 42,
        "textMaxWidth": 64
      },
      "position": {
        "x": -234,
        "y": -8
      }
    },
    {
      "data": {
        "id": "security-control",
        "name": "SecurityControl",
        "label": "SecurityControl",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": false,
        "description": "Deployed defensive measure (e.g., the multi-factor authentication enforced on the mailbox accounts). It protects nodes, users, accounts, and resources and may mitigate specific vulnerabilities. Following the open-world treatment of the paper, a control that is not represented is assumed to be absent. Its optional settings record how it is configured: a counters relation that requires some settings prevents a step only through controls that record all of them.",
        "attributes": [
          "settings (optional, list): how the control is configured, e.g., block-mounted-image-execution"
        ],
        "possibleSourcesOfInformation": [
          "Security tool inventory",
          "EDR and antivirus consoles",
          "IAM and authentication policies (e.g., MFA enforcement)",
          "Firewall and email-gateway configurations",
          "Security awareness program records",
          "Audit reports"
        ],
        "outgoingRelations": [
          {
            "id": "security-control-instanceOf-security-control-type",
            "name": "instanceOf",
            "label": "instanceOf",
            "kind": "relationship",
            "source": "security-control",
            "target": "security-control-type",
            "sourceLabel": "SecurityControl",
            "targetLabel": "SecurityControlType",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "SecurityControl 0..* — 1 SecurityControlType",
            "description": "SecurityControl instanceOf SecurityControlType.",
            "core": false
          },
          {
            "id": "security-control-mitigates-vulnerability",
            "name": "mitigates",
            "label": "mitigates",
            "kind": "relationship",
            "source": "security-control",
            "target": "vulnerability",
            "sourceLabel": "SecurityControl",
            "targetLabel": "Vulnerability",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControl 0..* — 0..* Vulnerability",
            "description": "SecurityControl mitigates Vulnerability.",
            "core": false
          },
          {
            "id": "security-control-protects-node",
            "name": "protects",
            "label": "protects",
            "kind": "relationship",
            "source": "security-control",
            "target": "node",
            "sourceLabel": "SecurityControl",
            "targetLabel": "Node",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControl 0..* — 0..* Node",
            "description": "SecurityControl protects Node.",
            "core": false
          },
          {
            "id": "security-control-protects-user",
            "name": "protects",
            "label": "protects",
            "kind": "relationship",
            "source": "security-control",
            "target": "user",
            "sourceLabel": "SecurityControl",
            "targetLabel": "User",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControl 0..* — 0..* User",
            "description": "SecurityControl protects User.",
            "core": false
          },
          {
            "id": "security-control-protects-account",
            "name": "protects",
            "label": "protects",
            "kind": "relationship",
            "source": "security-control",
            "target": "account",
            "sourceLabel": "SecurityControl",
            "targetLabel": "Account",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControl 0..* — 0..* Account",
            "description": "SecurityControl protects Account.",
            "core": false
          },
          {
            "id": "security-control-protects-resource",
            "name": "protects",
            "label": "protects",
            "kind": "relationship",
            "source": "security-control",
            "target": "resource",
            "sourceLabel": "SecurityControl",
            "targetLabel": "Resource",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControl 0..* — 0..* Resource",
            "description": "SecurityControl protects Resource.",
            "core": false
          }
        ],
        "incomingRelations": [],
        "layoutWidth": 152,
        "layoutHeight": 42,
        "textMaxWidth": 142
      },
      "position": {
        "x": -234,
        "y": 586
      }
    },
    {
      "data": {
        "id": "security-control-type",
        "name": "SecurityControlType",
        "label": "SecurityControlType",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": false,
        "description": "Generic type of security control (e.g., multi-factor authentication, phishing-resistant MFA, application control), derivable from catalogues such as MITRE D3FEND and NIST SP 800-53. A control type counters the TTPs it prevents by design, according to authoritative guidance; counters is an association class whose optional attributes restrict prevention to some procedures of the technique and to controls with some required settings. This relation drives the negative patterns of feasibility evaluation.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "MITRE D3FEND",
          "NIST SP 800-53",
          "CIS Controls",
          "ISO/IEC 27002",
          "Vendor documentation of security products"
        ],
        "outgoingRelations": [
          {
            "id": "security-control-type-counters-ttp",
            "name": "counters",
            "label": "counters",
            "kind": "relationship",
            "source": "security-control-type",
            "target": "ttp",
            "sourceLabel": "SecurityControlType",
            "targetLabel": "TTP",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControlType 0..* — 0..* TTP",
            "description": "SecurityControlType counters TTP. Asserted only when authoritative guidance states that the control type prevents the technique by design. Association class with two optional, multi-valued attributes: procedure (the procedures of the TTP that the type prevents, e.g., adversary-in-the-middle for T1539) and requiredSettings (the settings that a deployed control must record, e.g., blocking the execution of DLLs from mounted disk images). A control prevents a step only if the step names one of these procedures and the control records all these settings; missing information never makes a control prevent a step.",
            "core": false,
            "associationClass": "counters-association-class"
          }
        ],
        "incomingRelations": [
          {
            "id": "security-control-instanceOf-security-control-type",
            "name": "instanceOf",
            "label": "instanceOf",
            "kind": "relationship",
            "source": "security-control",
            "target": "security-control-type",
            "sourceLabel": "SecurityControl",
            "targetLabel": "SecurityControlType",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "SecurityControl 0..* — 1 SecurityControlType",
            "description": "SecurityControl instanceOf SecurityControlType.",
            "core": false
          }
        ],
        "layoutWidth": 186,
        "layoutHeight": 42,
        "textMaxWidth": 176
      },
      "position": {
        "x": -234,
        "y": 731
      }
    },
    {
      "data": {
        "id": "security-requirement",
        "name": "SecurityRequirement",
        "label": "SecurityRequirement",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "core": true,
        "description": "Generic security property: confidentiality, integrity, or availability. Asset security requirements are implementations of it, and TTPs violate it.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "ISO/IEC 27001",
          "NIST CSF or SP 800-53",
          "CIS Controls",
          "Internal security policies",
          "Regulatory or compliance frameworks"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "asset-security-requirement-implementationOf-security-requirement",
            "name": "implementationOf",
            "label": "implementationOf",
            "kind": "relationship",
            "source": "asset-security-requirement",
            "target": "security-requirement",
            "sourceLabel": "AssetSecurityRequirement",
            "targetLabel": "SecurityRequirement",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "description": "AssetSecurityRequirement implementationOf SecurityRequirement.",
            "core": true
          },
          {
            "id": "ttp-violates-security-requirement",
            "name": "violates",
            "label": "violates",
            "kind": "relationship",
            "source": "ttp",
            "target": "security-requirement",
            "sourceLabel": "TTP",
            "targetLabel": "SecurityRequirement",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "TTP 0..* — 0..* SecurityRequirement",
            "description": "TTP violates SecurityRequirement.",
            "core": true
          }
        ],
        "layoutWidth": 186,
        "layoutHeight": 42,
        "textMaxWidth": 176
      },
      "position": {
        "x": 864,
        "y": 128
      }
    },
    {
      "data": {
        "id": "software-vulnerability",
        "name": "SoftwareVulnerability",
        "label": "SoftwareVulnerability",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": false,
        "description": "Weakness rooted in software design or implementation (e.g., a CVE entry), linked to the affected operating systems or applications. The fact that it affects a specific instance is inferred knowledge.",
        "attributes": [
          "affectedVersions (list of version strings)"
        ],
        "possibleSourcesOfInformation": [
          "NVD/CVE",
          "Vendor advisories",
          "Software composition analysis tools",
          "Vulnerability scanner results",
          "Exploit databases",
          "Proof-of-concept repositories"
        ],
        "outgoingRelations": [
          {
            "id": "software-vulnerability-affects-os",
            "name": "affects",
            "label": "affects",
            "kind": "relationship",
            "source": "software-vulnerability",
            "target": "os",
            "sourceLabel": "SoftwareVulnerability",
            "targetLabel": "OS",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "SoftwareVulnerability 0..* — 1..* OS",
            "description": "SoftwareVulnerability affects OS.",
            "core": false
          },
          {
            "id": "software-vulnerability-affects-application",
            "name": "affects",
            "label": "affects",
            "kind": "relationship",
            "source": "software-vulnerability",
            "target": "application",
            "sourceLabel": "SoftwareVulnerability",
            "targetLabel": "Application",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "SoftwareVulnerability 0..* — 1..* Application",
            "description": "SoftwareVulnerability affects Application.",
            "core": false
          },
          {
            "id": "software-vulnerability-specializes-vulnerability",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "software-vulnerability",
            "target": "vulnerability",
            "sourceLabel": "SoftwareVulnerability",
            "targetLabel": "Vulnerability",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "SoftwareVulnerability is a specialization of Vulnerability (UML generalization).",
            "core": false
          }
        ],
        "incomingRelations": [],
        "layoutWidth": 203,
        "layoutHeight": 42,
        "textMaxWidth": 193
      },
      "position": {
        "x": 324,
        "y": 1062
      }
    },
    {
      "data": {
        "id": "ttp",
        "name": "TTP",
        "label": "TTP",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": true,
        "description": "Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "MITRE ATT&CK",
          "CAPEC",
          "CTI reports",
          "Red-team playbooks",
          "Incident-response reports describing adversary behavior"
        ],
        "outgoingRelations": [
          {
            "id": "ttp-exploitsVulnerability-vulnerability",
            "name": "exploitsVulnerability",
            "label": "exploitsVulnerability",
            "kind": "relationship",
            "source": "ttp",
            "target": "vulnerability",
            "sourceLabel": "TTP",
            "targetLabel": "Vulnerability",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "TTP 0..* — 0..* Vulnerability",
            "description": "TTP exploitsVulnerability Vulnerability.",
            "core": false
          },
          {
            "id": "ttp-violates-security-requirement",
            "name": "violates",
            "label": "violates",
            "kind": "relationship",
            "source": "ttp",
            "target": "security-requirement",
            "sourceLabel": "TTP",
            "targetLabel": "SecurityRequirement",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "TTP 0..* — 0..* SecurityRequirement",
            "description": "TTP violates SecurityRequirement.",
            "core": true
          }
        ],
        "incomingRelations": [
          {
            "id": "threat-step-implements-ttp",
            "name": "implements",
            "label": "implements",
            "kind": "relationship",
            "source": "threat-step",
            "target": "ttp",
            "sourceLabel": "ThreatStep",
            "targetLabel": "TTP",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "description": "ThreatStep implements TTP.",
            "core": true
          },
          {
            "id": "security-control-type-counters-ttp",
            "name": "counters",
            "label": "counters",
            "kind": "relationship",
            "source": "security-control-type",
            "target": "ttp",
            "sourceLabel": "SecurityControlType",
            "targetLabel": "TTP",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControlType 0..* — 0..* TTP",
            "description": "SecurityControlType counters TTP. Asserted only when authoritative guidance states that the control type prevents the technique by design. Association class with two optional, multi-valued attributes: procedure (the procedures of the TTP that the type prevents, e.g., adversary-in-the-middle for T1539) and requiredSettings (the settings that a deployed control must record, e.g., blocking the execution of DLLs from mounted disk images). A control prevents a step only if the step names one of these procedures and the control records all these settings; missing information never makes a control prevent a step.",
            "core": false,
            "associationClass": "counters-association-class"
          }
        ],
        "layoutWidth": 48,
        "layoutHeight": 42,
        "textMaxWidth": 38
      },
      "position": {
        "x": 810,
        "y": 280
      }
    },
    {
      "data": {
        "id": "threat",
        "name": "Threat",
        "label": "Threat",
        "kind": "entity",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": true,
        "description": "Threat initiated by a threat actor (e.g., a phishing attack). A threat is a sequence of atomic threat steps and starts with its first step.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "Threat intelligence reports",
          "Campaign assessments",
          "Incident timelines",
          "Risk or threat assessments",
          "Adversary activity reports"
        ],
        "outgoingRelations": [
          {
            "id": "threat-startsWith-threat-step",
            "name": "startsWith",
            "label": "startsWith",
            "kind": "relationship",
            "source": "threat",
            "target": "threat-step",
            "sourceLabel": "Threat",
            "targetLabel": "ThreatStep",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Threat 0..* — 1..* ThreatStep",
            "description": "Threat startsWith ThreatStep.",
            "core": true
          },
          {
            "id": "threat-partOf-campaign",
            "name": "partOf",
            "label": "partOf",
            "kind": "relationship",
            "source": "threat",
            "target": "campaign",
            "sourceLabel": "Threat",
            "targetLabel": "Campaign",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..1",
            "cardinality": "Threat 1..* — 0..1 Campaign",
            "description": "Threat partOf Campaign.",
            "core": false
          }
        ],
        "incomingRelations": [
          {
            "id": "threat-actor-initiates-threat",
            "name": "initiates",
            "label": "initiates",
            "kind": "relationship",
            "source": "threat-actor",
            "target": "threat",
            "sourceLabel": "ThreatActor",
            "targetLabel": "Threat",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 1 — 0..* Threat",
            "description": "ThreatActor initiates Threat.",
            "core": true
          }
        ],
        "layoutWidth": 74,
        "layoutHeight": 42,
        "textMaxWidth": 64
      },
      "position": {
        "x": 1080,
        "y": 136
      }
    },
    {
      "data": {
        "id": "threat-actor",
        "name": "ThreatActor",
        "label": "ThreatActor",
        "kind": "entity",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": true,
        "description": "The entity that originated the threat (e.g., Star Blizzard). It may have aliases, may be related to an adversary group, initiates threats, and has an expertise.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "CTI reports",
          "Actor profiles",
          "CERT or government advisories",
          "Incident reports",
          "Threat intelligence platforms"
        ],
        "outgoingRelations": [
          {
            "id": "threat-actor-initiates-threat",
            "name": "initiates",
            "label": "initiates",
            "kind": "relationship",
            "source": "threat-actor",
            "target": "threat",
            "sourceLabel": "ThreatActor",
            "targetLabel": "Threat",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 1 — 0..* Threat",
            "description": "ThreatActor initiates Threat.",
            "core": true
          },
          {
            "id": "threat-actor-relatedTo-adversary",
            "name": "relatedTo",
            "label": "relatedTo",
            "kind": "relationship",
            "source": "threat-actor",
            "target": "adversary",
            "sourceLabel": "ThreatActor",
            "targetLabel": "Adversary",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 1..* — 0..* Adversary",
            "description": "ThreatActor relatedTo Adversary.",
            "core": false
          },
          {
            "id": "threat-actor-hasExpertise-expertise",
            "name": "hasExpertise",
            "label": "hasExpertise",
            "kind": "relationship",
            "source": "threat-actor",
            "target": "expertise",
            "sourceLabel": "ThreatActor",
            "targetLabel": "Expertise",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..1",
            "cardinality": "ThreatActor 0..* — 0..1 Expertise",
            "description": "ThreatActor hasExpertise Expertise.",
            "core": true
          },
          {
            "id": "threat-actor-alias-threat-actor",
            "name": "alias",
            "label": "alias",
            "kind": "relationship",
            "source": "threat-actor",
            "target": "threat-actor",
            "sourceLabel": "ThreatActor",
            "targetLabel": "ThreatActor",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 0..* — 0..* ThreatActor",
            "description": "ThreatActor alias ThreatActor.",
            "core": false
          }
        ],
        "incomingRelations": [],
        "layoutWidth": 117,
        "layoutHeight": 42,
        "textMaxWidth": 107
      },
      "position": {
        "x": 1080,
        "y": 0
      }
    },
    {
      "data": {
        "id": "threat-step",
        "name": "ThreatStep",
        "label": "ThreatStep",
        "kind": "entity",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (observed)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": true,
        "description": "Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
        "attributes": [
          "join ∈ {AND, OR}",
          "procedure (optional): how the step implements its TTP, e.g., adversary-in-the-middle"
        ],
        "possibleSourcesOfInformation": [
          "Incident timeline reconstruction",
          "CTI reports describing concrete actions",
          "SIEM or EDR detections",
          "Forensic evidence",
          "Investigation notes"
        ],
        "outgoingRelations": [
          {
            "id": "threat-step-implements-ttp",
            "name": "implements",
            "label": "implements",
            "kind": "relationship",
            "source": "threat-step",
            "target": "ttp",
            "sourceLabel": "ThreatStep",
            "targetLabel": "TTP",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "description": "ThreatStep implements TTP.",
            "core": true
          },
          {
            "id": "threat-step-employs-attack-tool-instance",
            "name": "employs",
            "label": "employs",
            "kind": "relationship",
            "source": "threat-step",
            "target": "attack-tool-instance",
            "sourceLabel": "ThreatStep",
            "targetLabel": "AttackToolInstance",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AttackToolInstance",
            "description": "ThreatStep employs AttackToolInstance.",
            "core": true
          },
          {
            "id": "threat-step-exploits-vulnerability",
            "name": "exploits",
            "label": "exploits",
            "kind": "relationship",
            "source": "threat-step",
            "target": "vulnerability",
            "sourceLabel": "ThreatStep",
            "targetLabel": "Vulnerability",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "description": "ThreatStep exploits Vulnerability.",
            "core": true
          },
          {
            "id": "threat-step-followedBy-threat-step",
            "name": "followedBy",
            "label": "followedBy",
            "kind": "relationship",
            "source": "threat-step",
            "target": "threat-step",
            "sourceLabel": "ThreatStep",
            "targetLabel": "ThreatStep",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "description": "ThreatStep followedBy ThreatStep.",
            "core": true
          },
          {
            "id": "threat-step-targetsResource-resource",
            "name": "targetsResource",
            "label": "targetsResource",
            "kind": "relationship",
            "source": "threat-step",
            "target": "resource",
            "sourceLabel": "ThreatStep",
            "targetLabel": "Resource",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "description": "ThreatStep targetsResource Resource. Inferred: written from the matches of feasible steps.",
            "core": true
          },
          {
            "id": "threat-step-compromises-asset-security-requirement",
            "name": "compromises",
            "label": "compromises",
            "kind": "relationship",
            "source": "threat-step",
            "target": "asset-security-requirement",
            "sourceLabel": "ThreatStep",
            "targetLabel": "AssetSecurityRequirement",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
            "description": "ThreatStep compromises AssetSecurityRequirement. Inferred from the matches of feasible steps.",
            "core": true
          }
        ],
        "incomingRelations": [
          {
            "id": "threat-startsWith-threat-step",
            "name": "startsWith",
            "label": "startsWith",
            "kind": "relationship",
            "source": "threat",
            "target": "threat-step",
            "sourceLabel": "Threat",
            "targetLabel": "ThreatStep",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Threat 0..* — 1..* ThreatStep",
            "description": "Threat startsWith ThreatStep.",
            "core": true
          }
        ],
        "layoutWidth": 109,
        "layoutHeight": 42,
        "textMaxWidth": 99
      },
      "position": {
        "x": 1080,
        "y": 280
      }
    },
    {
      "data": {
        "id": "user",
        "name": "User",
        "label": "User",
        "kind": "entity",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": true,
        "description": "Human actor who uses the infrastructure, such as an employee, and authenticates through accounts. A user may have several accounts.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "IAM directory",
          "Active Directory or Entra ID",
          "HR records",
          "Privileged access management systems",
          "Application access-control lists",
          "Role assignment matrices"
        ],
        "outgoingRelations": [
          {
            "id": "user-hasAccount-account",
            "name": "hasAccount",
            "label": "hasAccount",
            "kind": "relationship",
            "source": "user",
            "target": "account",
            "sourceLabel": "User",
            "targetLabel": "Account",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "User 1 — 0..* Account",
            "description": "User hasAccount Account.",
            "core": false
          },
          {
            "id": "user-hasUserType-user-type",
            "name": "hasUserType",
            "label": "hasUserType",
            "kind": "relationship",
            "source": "user",
            "target": "user-type",
            "sourceLabel": "User",
            "targetLabel": "UserType",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "User 0..* — 1 UserType",
            "description": "User hasUserType UserType.",
            "core": false
          }
        ],
        "incomingRelations": [
          {
            "id": "infrastructure-usedBy-user",
            "name": "usedBy",
            "label": "usedBy",
            "kind": "relationship",
            "source": "infrastructure",
            "target": "user",
            "sourceLabel": "Infrastructure",
            "targetLabel": "User",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1..* — 1..* User",
            "description": "Infrastructure usedBy User.",
            "core": true
          },
          {
            "id": "human-vulnerability-affects-user",
            "name": "affects",
            "label": "affects",
            "kind": "relationship",
            "source": "human-vulnerability",
            "target": "user",
            "sourceLabel": "HumanVulnerability",
            "targetLabel": "User",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "HumanVulnerability 0..* — 1..* User",
            "description": "HumanVulnerability affects User.",
            "core": false
          },
          {
            "id": "security-control-protects-user",
            "name": "protects",
            "label": "protects",
            "kind": "relationship",
            "source": "security-control",
            "target": "user",
            "sourceLabel": "SecurityControl",
            "targetLabel": "User",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControl 0..* — 0..* User",
            "description": "SecurityControl protects User.",
            "core": false
          }
        ],
        "layoutWidth": 57,
        "layoutHeight": 42,
        "textMaxWidth": 47
      },
      "position": {
        "x": -234,
        "y": 280
      }
    },
    {
      "data": {
        "id": "user-type",
        "name": "UserType",
        "label": "UserType",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": false,
        "description": "Generic category of user, such as employee, contractor, or administrator.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "IAM role catalogue",
          "HR job-family definitions",
          "RBAC or ABAC models",
          "Privileged access policy",
          "Access-control standards"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "user-hasUserType-user-type",
            "name": "hasUserType",
            "label": "hasUserType",
            "kind": "relationship",
            "source": "user",
            "target": "user-type",
            "sourceLabel": "User",
            "targetLabel": "UserType",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "User 0..* — 1 UserType",
            "description": "User hasUserType UserType.",
            "core": false
          }
        ],
        "layoutWidth": 91,
        "layoutHeight": 42,
        "textMaxWidth": 81
      },
      "position": {
        "x": -468,
        "y": 280
      }
    },
    {
      "data": {
        "id": "vulnerability",
        "name": "Vulnerability",
        "label": "Vulnerability",
        "kind": "entity",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "core": true,
        "description": "Weakness that can be exploited to violate a security property. It is specialized into software, configuration, and human vulnerabilities.",
        "attributes": [],
        "possibleSourcesOfInformation": [
          "NVD/CVE",
          "CWE",
          "Vendor advisories",
          "Exploit databases",
          "Vulnerability scanner knowledge bases"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "security-control-mitigates-vulnerability",
            "name": "mitigates",
            "label": "mitigates",
            "kind": "relationship",
            "source": "security-control",
            "target": "vulnerability",
            "sourceLabel": "SecurityControl",
            "targetLabel": "Vulnerability",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControl 0..* — 0..* Vulnerability",
            "description": "SecurityControl mitigates Vulnerability.",
            "core": false
          },
          {
            "id": "threat-step-exploits-vulnerability",
            "name": "exploits",
            "label": "exploits",
            "kind": "relationship",
            "source": "threat-step",
            "target": "vulnerability",
            "sourceLabel": "ThreatStep",
            "targetLabel": "Vulnerability",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "description": "ThreatStep exploits Vulnerability.",
            "core": true
          },
          {
            "id": "ttp-exploitsVulnerability-vulnerability",
            "name": "exploitsVulnerability",
            "label": "exploitsVulnerability",
            "kind": "relationship",
            "source": "ttp",
            "target": "vulnerability",
            "sourceLabel": "TTP",
            "targetLabel": "Vulnerability",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "TTP 0..* — 0..* Vulnerability",
            "description": "TTP exploitsVulnerability Vulnerability.",
            "core": false
          },
          {
            "id": "config-vulnerability-specializes-vulnerability",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "config-vulnerability",
            "target": "vulnerability",
            "sourceLabel": "ConfigVulnerability",
            "targetLabel": "Vulnerability",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "ConfigVulnerability is a specialization of Vulnerability (UML generalization).",
            "core": false
          },
          {
            "id": "human-vulnerability-specializes-vulnerability",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "human-vulnerability",
            "target": "vulnerability",
            "sourceLabel": "HumanVulnerability",
            "targetLabel": "Vulnerability",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "HumanVulnerability is a specialization of Vulnerability (UML generalization).",
            "core": false
          },
          {
            "id": "software-vulnerability-specializes-vulnerability",
            "name": "specializes",
            "label": "",
            "kind": "generalization",
            "source": "software-vulnerability",
            "target": "vulnerability",
            "sourceLabel": "SoftwareVulnerability",
            "targetLabel": "Vulnerability",
            "sourceCardinality": "",
            "targetCardinality": "",
            "cardinality": "",
            "description": "SoftwareVulnerability is a specialization of Vulnerability (UML generalization).",
            "core": false
          }
        ],
        "layoutWidth": 134,
        "layoutHeight": 42,
        "textMaxWidth": 124
      },
      "position": {
        "x": 810,
        "y": 476
      }
    },
    {
      "data": {
        "id": "counters-association-class",
        "name": "counters",
        "label": "counters",
        "kind": "association-class",
        "displayName": "counters\n――――――――――\nprocedure [0..*]\nrequiredSettings [0..*]",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "core": false,
        "description": "Association class of the relationship counters between SecurityControlType and TTP. Its optional, multi-valued attributes restrict prevention to some procedures of the technique and to controls that record some settings: a control prevents a step only if the step names one of these procedures and the control records all these settings; missing information never makes a control prevent a step.",
        "attributes": [
          "procedure [0..*]: the procedures of the TTP that the control type prevents, e.g., adversary-in-the-middle for T1539",
          "requiredSettings [0..*]: the settings that a deployed control must record, e.g., block-mounted-image-execution"
        ],
        "possibleSourcesOfInformation": [
          "Authoritative guidance stating prevention by design, e.g., NIST SP 800-63B-4 for phishing-resistant authentication",
          "Vendor documentation of the control's policies"
        ],
        "outgoingRelations": [],
        "incomingRelations": [],
        "layoutWidth": 220,
        "layoutHeight": 78,
        "textMaxWidth": 210
      },
      "position": {
        "x": -87,
        "y": 843
      }
    }
  ],
  "edges": [
    {
      "data": {
        "id": "campaign-focusesOn-sector",
        "name": "focusesOn",
        "label": "focusesOn",
        "kind": "relationship",
        "source": "campaign",
        "target": "sector",
        "sourceLabel": "Campaign",
        "targetLabel": "Sector",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "Campaign 0..* — 0..* Sector",
        "description": "Campaign focusesOn Sector.",
        "core": false
      }
    },
    {
      "data": {
        "id": "campaign-focusesOn-home-country",
        "name": "focusesOn",
        "label": "focusesOn",
        "kind": "relationship",
        "source": "campaign",
        "target": "home-country",
        "sourceLabel": "Campaign",
        "targetLabel": "HomeCountry",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "Campaign 0..* — 0..* HomeCountry",
        "description": "Campaign focusesOn HomeCountry.",
        "core": false
      }
    },
    {
      "data": {
        "id": "campaign-focusesOn-international-body",
        "name": "focusesOn",
        "label": "focusesOn",
        "kind": "relationship",
        "source": "campaign",
        "target": "international-body",
        "sourceLabel": "Campaign",
        "targetLabel": "InternationalBody",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "Campaign 0..* — 0..* InternationalBody",
        "description": "Campaign focusesOn InternationalBody.",
        "core": false
      }
    },
    {
      "data": {
        "id": "security-control-instanceOf-security-control-type",
        "name": "instanceOf",
        "label": "instanceOf",
        "kind": "relationship",
        "source": "security-control",
        "target": "security-control-type",
        "sourceLabel": "SecurityControl",
        "targetLabel": "SecurityControlType",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "SecurityControl 0..* — 1 SecurityControlType",
        "description": "SecurityControl instanceOf SecurityControlType.",
        "core": false
      }
    },
    {
      "data": {
        "id": "security-control-mitigates-vulnerability",
        "name": "mitigates",
        "label": "mitigates",
        "kind": "relationship",
        "source": "security-control",
        "target": "vulnerability",
        "sourceLabel": "SecurityControl",
        "targetLabel": "Vulnerability",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "SecurityControl 0..* — 0..* Vulnerability",
        "description": "SecurityControl mitigates Vulnerability.",
        "core": false
      }
    },
    {
      "data": {
        "id": "user-hasAccount-account",
        "name": "hasAccount",
        "label": "hasAccount",
        "kind": "relationship",
        "source": "user",
        "target": "account",
        "sourceLabel": "User",
        "targetLabel": "Account",
        "sourceCardinality": "1",
        "targetCardinality": "0..*",
        "cardinality": "User 1 — 0..* Account",
        "description": "User hasAccount Account.",
        "core": false
      }
    },
    {
      "data": {
        "id": "account-grantsAccessTo-resource",
        "name": "grantsAccessTo",
        "label": "grantsAccessTo",
        "kind": "relationship",
        "source": "account",
        "target": "resource",
        "sourceLabel": "Account",
        "targetLabel": "Resource",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Account 0..* — 1..* Resource",
        "description": "Account grantsAccessTo Resource. Each grant carries a PrivilegeLevel (association class).",
        "core": false,
        "associationClass": "privilege-level"
      }
    },
    {
      "data": {
        "id": "account-grantsAccessTo-node",
        "name": "grantsAccessTo",
        "label": "grantsAccessTo",
        "kind": "relationship",
        "source": "account",
        "target": "node",
        "sourceLabel": "Account",
        "targetLabel": "Node",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Account 0..* — 1..* Node",
        "description": "Account grantsAccessTo Node. Each grant carries a PrivilegeLevel (association class).",
        "core": false,
        "associationClass": "privilege-level"
      }
    },
    {
      "data": {
        "id": "resource-requiresPrivilegeLevel-privilege-level",
        "name": "requiresPrivilegeLevel",
        "label": "requiresPrivilegeLevel",
        "kind": "relationship",
        "source": "resource",
        "target": "privilege-level",
        "sourceLabel": "Resource",
        "targetLabel": "PrivilegeLevel",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..1",
        "cardinality": "Resource 0..* — 0..1 PrivilegeLevel",
        "description": "Resource requiresPrivilegeLevel PrivilegeLevel.",
        "core": false
      }
    },
    {
      "data": {
        "id": "infrastructure-madeBy-node",
        "name": "madeBy",
        "label": "madeBy",
        "kind": "relationship",
        "source": "infrastructure",
        "target": "node",
        "sourceLabel": "Infrastructure",
        "targetLabel": "Node",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Infrastructure 1 — 1..* Node",
        "description": "Infrastructure madeBy Node.",
        "core": true
      }
    },
    {
      "data": {
        "id": "node-hasNodeType-node-type",
        "name": "hasNodeType",
        "label": "hasNodeType",
        "kind": "relationship",
        "source": "node",
        "target": "node-type",
        "sourceLabel": "Node",
        "targetLabel": "NodeType",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "Node 0..* — 1 NodeType",
        "description": "Node hasNodeType NodeType.",
        "core": false
      }
    },
    {
      "data": {
        "id": "node-runsOS-osinstance",
        "name": "runsOS",
        "label": "runsOS",
        "kind": "relationship",
        "source": "node",
        "target": "osinstance",
        "sourceLabel": "Node",
        "targetLabel": "OSInstance",
        "sourceCardinality": "1",
        "targetCardinality": "0..1",
        "cardinality": "Node 1 — 0..1 OSInstance",
        "description": "Node runsOS OSInstance.",
        "core": false
      }
    },
    {
      "data": {
        "id": "asset-security-requirement-implementationOf-security-requirement",
        "name": "implementationOf",
        "label": "implementationOf",
        "kind": "relationship",
        "source": "asset-security-requirement",
        "target": "security-requirement",
        "sourceLabel": "AssetSecurityRequirement",
        "targetLabel": "SecurityRequirement",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
        "description": "AssetSecurityRequirement implementationOf SecurityRequirement.",
        "core": true
      }
    },
    {
      "data": {
        "id": "asset-hasSecurityRequirement-asset-security-requirement",
        "name": "hasSecurityRequirement",
        "label": "hasSecurityRequirement",
        "kind": "relationship",
        "source": "asset",
        "target": "asset-security-requirement",
        "sourceLabel": "Asset",
        "targetLabel": "AssetSecurityRequirement",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
        "description": "Asset hasSecurityRequirement AssetSecurityRequirement.",
        "core": true
      }
    },
    {
      "data": {
        "id": "node-exposesPort-port",
        "name": "exposesPort",
        "label": "exposesPort",
        "kind": "relationship",
        "source": "node",
        "target": "port",
        "sourceLabel": "Node",
        "targetLabel": "Port",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Port",
        "description": "Node exposesPort Port.",
        "core": false
      }
    },
    {
      "data": {
        "id": "node-isSource-connection",
        "name": "isSource",
        "label": "isSource",
        "kind": "relationship",
        "source": "node",
        "target": "connection",
        "sourceLabel": "Node",
        "targetLabel": "Connection",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "description": "Node isSource Connection.",
        "core": true
      }
    },
    {
      "data": {
        "id": "node-isDestination-connection",
        "name": "isDestination",
        "label": "isDestination",
        "kind": "relationship",
        "source": "node",
        "target": "connection",
        "sourceLabel": "Node",
        "targetLabel": "Connection",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Connection",
        "description": "Node isDestination Connection.",
        "core": true
      }
    },
    {
      "data": {
        "id": "infrastructure-usedBy-user",
        "name": "usedBy",
        "label": "usedBy",
        "kind": "relationship",
        "source": "infrastructure",
        "target": "user",
        "sourceLabel": "Infrastructure",
        "targetLabel": "User",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "Infrastructure 1..* — 1..* User",
        "description": "Infrastructure usedBy User.",
        "core": true
      }
    },
    {
      "data": {
        "id": "user-hasUserType-user-type",
        "name": "hasUserType",
        "label": "hasUserType",
        "kind": "relationship",
        "source": "user",
        "target": "user-type",
        "sourceLabel": "User",
        "targetLabel": "UserType",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "User 0..* — 1 UserType",
        "description": "User hasUserType UserType.",
        "core": false
      }
    },
    {
      "data": {
        "id": "data-hasDataType-data-type",
        "name": "hasDataType",
        "label": "hasDataType",
        "kind": "relationship",
        "source": "data",
        "target": "data-type",
        "sourceLabel": "Data",
        "targetLabel": "DataType",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "Data 0..* — 1 DataType",
        "description": "Data hasDataType DataType.",
        "core": false
      }
    },
    {
      "data": {
        "id": "osinstance-instanceOf-os",
        "name": "instanceOf",
        "label": "instanceOf",
        "kind": "relationship",
        "source": "osinstance",
        "target": "os",
        "sourceLabel": "OSInstance",
        "targetLabel": "OS",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "OSInstance 0..* — 1 OS",
        "description": "OSInstance instanceOf OS.",
        "core": false
      }
    },
    {
      "data": {
        "id": "application-instance-instanceOf-application",
        "name": "instanceOf",
        "label": "instanceOf",
        "kind": "relationship",
        "source": "application-instance",
        "target": "application",
        "sourceLabel": "ApplicationInstance",
        "targetLabel": "Application",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "ApplicationInstance 0..* — 1 Application",
        "description": "ApplicationInstance instanceOf Application.",
        "core": false
      }
    },
    {
      "data": {
        "id": "connection-hasDestinationPort-port",
        "name": "hasDestinationPort",
        "label": "hasDestinationPort",
        "kind": "relationship",
        "source": "connection",
        "target": "port",
        "sourceLabel": "Connection",
        "targetLabel": "Port",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "Connection 0..* — 1 Port",
        "description": "Connection hasDestinationPort Port.",
        "core": false
      }
    },
    {
      "data": {
        "id": "node-hostsResource-resource",
        "name": "hostsResource",
        "label": "hostsResource",
        "kind": "relationship",
        "source": "node",
        "target": "resource",
        "sourceLabel": "Node",
        "targetLabel": "Resource",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "Node 1..* — 1..* Resource",
        "description": "Node hostsResource Resource.",
        "core": true
      }
    },
    {
      "data": {
        "id": "node-runsApp-application-instance",
        "name": "runsApp",
        "label": "runsApp",
        "kind": "relationship",
        "source": "node",
        "target": "application-instance",
        "sourceLabel": "Node",
        "targetLabel": "ApplicationInstance",
        "sourceCardinality": "1",
        "targetCardinality": "0..*",
        "cardinality": "Node 1 — 0..* ApplicationInstance",
        "description": "Node runsApp ApplicationInstance.",
        "core": false
      }
    },
    {
      "data": {
        "id": "application-instance-uses-port",
        "name": "uses",
        "label": "uses",
        "kind": "relationship",
        "source": "application-instance",
        "target": "port",
        "sourceLabel": "ApplicationInstance",
        "targetLabel": "Port",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "ApplicationInstance 0..1 — 0..* Port",
        "description": "ApplicationInstance uses Port.",
        "core": false
      }
    },
    {
      "data": {
        "id": "node-runs-node",
        "name": "runs",
        "label": "runs",
        "kind": "relationship",
        "source": "node",
        "target": "node",
        "sourceLabel": "Node",
        "targetLabel": "Node",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "Node 0..1 — 0..* Node",
        "description": "Node runs Node.",
        "core": true
      }
    },
    {
      "data": {
        "id": "organization-basedIn-home-country",
        "name": "basedIn",
        "label": "basedIn",
        "kind": "relationship",
        "source": "organization",
        "target": "home-country",
        "sourceLabel": "Organization",
        "targetLabel": "HomeCountry",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Organization 0..* — 1..* HomeCountry",
        "description": "Organization basedIn HomeCountry.",
        "core": false
      }
    },
    {
      "data": {
        "id": "home-country-partOf-international-body",
        "name": "partOf",
        "label": "partOf",
        "kind": "relationship",
        "source": "home-country",
        "target": "international-body",
        "sourceLabel": "HomeCountry",
        "targetLabel": "InternationalBody",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "HomeCountry 1..* — 0..* InternationalBody",
        "description": "HomeCountry partOf InternationalBody.",
        "core": false
      }
    },
    {
      "data": {
        "id": "organization-operatesIn-sector",
        "name": "operatesIn",
        "label": "operatesIn",
        "kind": "relationship",
        "source": "organization",
        "target": "sector",
        "sourceLabel": "Organization",
        "targetLabel": "Sector",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Organization 0..* — 1..* Sector",
        "description": "Organization operatesIn Sector.",
        "core": false
      }
    },
    {
      "data": {
        "id": "organization-hasBusinessRequirement-business-requirement",
        "name": "hasBusinessRequirement",
        "label": "hasBusinessRequirement",
        "kind": "relationship",
        "source": "organization",
        "target": "business-requirement",
        "sourceLabel": "Organization",
        "targetLabel": "BusinessRequirement",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Organization 1 — 1..* BusinessRequirement",
        "description": "Organization hasBusinessRequirement BusinessRequirement.",
        "core": true
      }
    },
    {
      "data": {
        "id": "business-requirement-drivesSecurityRequirement-asset-security-requirement",
        "name": "drivesSecurityRequirement",
        "label": "drivesSecurityRequirement",
        "kind": "relationship",
        "source": "business-requirement",
        "target": "asset-security-requirement",
        "sourceLabel": "BusinessRequirement",
        "targetLabel": "AssetSecurityRequirement",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
        "description": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement.",
        "core": true
      }
    },
    {
      "data": {
        "id": "organization-manages-infrastructure",
        "name": "manages",
        "label": "manages",
        "kind": "relationship",
        "source": "organization",
        "target": "infrastructure",
        "sourceLabel": "Organization",
        "targetLabel": "Infrastructure",
        "sourceCardinality": "1",
        "targetCardinality": "1..*",
        "cardinality": "Organization 1 — 1..* Infrastructure",
        "description": "Organization manages Infrastructure.",
        "core": true
      }
    },
    {
      "data": {
        "id": "threat-actor-initiates-threat",
        "name": "initiates",
        "label": "initiates",
        "kind": "relationship",
        "source": "threat-actor",
        "target": "threat",
        "sourceLabel": "ThreatActor",
        "targetLabel": "Threat",
        "sourceCardinality": "1",
        "targetCardinality": "0..*",
        "cardinality": "ThreatActor 1 — 0..* Threat",
        "description": "ThreatActor initiates Threat.",
        "core": true
      }
    },
    {
      "data": {
        "id": "threat-actor-relatedTo-adversary",
        "name": "relatedTo",
        "label": "relatedTo",
        "kind": "relationship",
        "source": "threat-actor",
        "target": "adversary",
        "sourceLabel": "ThreatActor",
        "targetLabel": "Adversary",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatActor 1..* — 0..* Adversary",
        "description": "ThreatActor relatedTo Adversary.",
        "core": false
      }
    },
    {
      "data": {
        "id": "threat-actor-hasExpertise-expertise",
        "name": "hasExpertise",
        "label": "hasExpertise",
        "kind": "relationship",
        "source": "threat-actor",
        "target": "expertise",
        "sourceLabel": "ThreatActor",
        "targetLabel": "Expertise",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..1",
        "cardinality": "ThreatActor 0..* — 0..1 Expertise",
        "description": "ThreatActor hasExpertise Expertise.",
        "core": true
      }
    },
    {
      "data": {
        "id": "threat-actor-alias-threat-actor",
        "name": "alias",
        "label": "alias",
        "kind": "relationship",
        "source": "threat-actor",
        "target": "threat-actor",
        "sourceLabel": "ThreatActor",
        "targetLabel": "ThreatActor",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatActor 0..* — 0..* ThreatActor",
        "description": "ThreatActor alias ThreatActor.",
        "core": false
      }
    },
    {
      "data": {
        "id": "adversary-hasAdversaryType-adversary-type",
        "name": "hasAdversaryType",
        "label": "hasAdversaryType",
        "kind": "relationship",
        "source": "adversary",
        "target": "adversary-type",
        "sourceLabel": "Adversary",
        "targetLabel": "AdversaryType",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Adversary 0..* — 1..* AdversaryType",
        "description": "Adversary hasAdversaryType AdversaryType.",
        "core": false
      }
    },
    {
      "data": {
        "id": "threat-startsWith-threat-step",
        "name": "startsWith",
        "label": "startsWith",
        "kind": "relationship",
        "source": "threat",
        "target": "threat-step",
        "sourceLabel": "Threat",
        "targetLabel": "ThreatStep",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Threat 0..* — 1..* ThreatStep",
        "description": "Threat startsWith ThreatStep.",
        "core": true
      }
    },
    {
      "data": {
        "id": "threat-partOf-campaign",
        "name": "partOf",
        "label": "partOf",
        "kind": "relationship",
        "source": "threat",
        "target": "campaign",
        "sourceLabel": "Threat",
        "targetLabel": "Campaign",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..1",
        "cardinality": "Threat 1..* — 0..1 Campaign",
        "description": "Threat partOf Campaign.",
        "core": false
      }
    },
    {
      "data": {
        "id": "threat-step-implements-ttp",
        "name": "implements",
        "label": "implements",
        "kind": "relationship",
        "source": "threat-step",
        "target": "ttp",
        "sourceLabel": "ThreatStep",
        "targetLabel": "TTP",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "ThreatStep 0..* — 1 TTP",
        "description": "ThreatStep implements TTP.",
        "core": true
      }
    },
    {
      "data": {
        "id": "threat-step-employs-attack-tool-instance",
        "name": "employs",
        "label": "employs",
        "kind": "relationship",
        "source": "threat-step",
        "target": "attack-tool-instance",
        "sourceLabel": "ThreatStep",
        "targetLabel": "AttackToolInstance",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* AttackToolInstance",
        "description": "ThreatStep employs AttackToolInstance.",
        "core": true
      }
    },
    {
      "data": {
        "id": "attack-tool-instance-produces-indicator",
        "name": "produces",
        "label": "produces",
        "kind": "relationship",
        "source": "attack-tool-instance",
        "target": "indicator",
        "sourceLabel": "AttackToolInstance",
        "targetLabel": "Indicator",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "AttackToolInstance 0..1 — 0..* Indicator",
        "description": "AttackToolInstance produces Indicator.",
        "core": true
      }
    },
    {
      "data": {
        "id": "indicator-associatedTo-attack-tool-instance",
        "name": "associatedTo",
        "label": "associatedTo",
        "kind": "relationship",
        "source": "indicator",
        "target": "attack-tool-instance",
        "sourceLabel": "Indicator",
        "targetLabel": "AttackToolInstance",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..1",
        "cardinality": "Indicator 0..* — 0..1 AttackToolInstance",
        "description": "Indicator associatedTo AttackToolInstance.",
        "core": true
      }
    },
    {
      "data": {
        "id": "attack-tool-instance-instanceOf-attack-tool",
        "name": "instanceOf",
        "label": "instanceOf",
        "kind": "relationship",
        "source": "attack-tool-instance",
        "target": "attack-tool",
        "sourceLabel": "AttackToolInstance",
        "targetLabel": "AttackTool",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
        "description": "AttackToolInstance instanceOf AttackTool.",
        "core": true
      }
    },
    {
      "data": {
        "id": "attack-tool-instance-hasConfig-attack-tool-configuration",
        "name": "hasConfig",
        "label": "hasConfig",
        "kind": "relationship",
        "source": "attack-tool-instance",
        "target": "attack-tool-configuration",
        "sourceLabel": "AttackToolInstance",
        "targetLabel": "AttackToolConfiguration",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "AttackToolInstance 0..* — 0..* AttackToolConfiguration",
        "description": "AttackToolInstance hasConfig AttackToolConfiguration.",
        "core": true
      }
    },
    {
      "data": {
        "id": "attack-tool-instance-deploys-attack-tool-instance",
        "name": "deploys",
        "label": "deploys",
        "kind": "relationship",
        "source": "attack-tool-instance",
        "target": "attack-tool-instance",
        "sourceLabel": "AttackToolInstance",
        "targetLabel": "AttackToolInstance",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "AttackToolInstance 0..* — 0..* AttackToolInstance",
        "description": "AttackToolInstance deploys AttackToolInstance.",
        "core": true
      }
    },
    {
      "data": {
        "id": "attack-tool-requires-attack-tool-configuration",
        "name": "requires",
        "label": "requires",
        "kind": "relationship",
        "source": "attack-tool",
        "target": "attack-tool-configuration",
        "sourceLabel": "AttackTool",
        "targetLabel": "AttackToolConfiguration",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "AttackTool 0..* — 0..* AttackToolConfiguration",
        "description": "AttackTool requires AttackToolConfiguration.",
        "core": true
      }
    },
    {
      "data": {
        "id": "threat-step-exploits-vulnerability",
        "name": "exploits",
        "label": "exploits",
        "kind": "relationship",
        "source": "threat-step",
        "target": "vulnerability",
        "sourceLabel": "ThreatStep",
        "targetLabel": "Vulnerability",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
        "description": "ThreatStep exploits Vulnerability.",
        "core": true
      }
    },
    {
      "data": {
        "id": "threat-step-followedBy-threat-step",
        "name": "followedBy",
        "label": "followedBy",
        "kind": "relationship",
        "source": "threat-step",
        "target": "threat-step",
        "sourceLabel": "ThreatStep",
        "targetLabel": "ThreatStep",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
        "description": "ThreatStep followedBy ThreatStep.",
        "core": true
      }
    },
    {
      "data": {
        "id": "ttp-exploitsVulnerability-vulnerability",
        "name": "exploitsVulnerability",
        "label": "exploitsVulnerability",
        "kind": "relationship",
        "source": "ttp",
        "target": "vulnerability",
        "sourceLabel": "TTP",
        "targetLabel": "Vulnerability",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "TTP 0..* — 0..* Vulnerability",
        "description": "TTP exploitsVulnerability Vulnerability.",
        "core": false
      }
    },
    {
      "data": {
        "id": "attack-tool-requiresExpertise-expertise",
        "name": "requiresExpertise",
        "label": "requiresExpertise",
        "kind": "relationship",
        "source": "attack-tool",
        "target": "expertise",
        "sourceLabel": "AttackTool",
        "targetLabel": "Expertise",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..1",
        "cardinality": "AttackTool 0..* — 0..1 Expertise",
        "description": "AttackTool requiresExpertise Expertise.",
        "core": true
      }
    },
    {
      "data": {
        "id": "human-vulnerability-affects-user",
        "name": "affects",
        "label": "affects",
        "kind": "relationship",
        "source": "human-vulnerability",
        "target": "user",
        "sourceLabel": "HumanVulnerability",
        "targetLabel": "User",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "HumanVulnerability 0..* — 1..* User",
        "description": "HumanVulnerability affects User.",
        "core": false
      }
    },
    {
      "data": {
        "id": "config-vulnerability-affects-code",
        "name": "affects",
        "label": "affects",
        "kind": "relationship",
        "source": "config-vulnerability",
        "target": "code",
        "sourceLabel": "ConfigVulnerability",
        "targetLabel": "Code",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "ConfigVulnerability 0..* — 1..* Code",
        "description": "ConfigVulnerability affects Code.",
        "core": false
      }
    },
    {
      "data": {
        "id": "config-vulnerability-affects-account",
        "name": "affects",
        "label": "affects",
        "kind": "relationship",
        "source": "config-vulnerability",
        "target": "account",
        "sourceLabel": "ConfigVulnerability",
        "targetLabel": "Account",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "ConfigVulnerability 0..* — 1..* Account",
        "description": "ConfigVulnerability affects Account.",
        "core": false
      }
    },
    {
      "data": {
        "id": "software-vulnerability-affects-os",
        "name": "affects",
        "label": "affects",
        "kind": "relationship",
        "source": "software-vulnerability",
        "target": "os",
        "sourceLabel": "SoftwareVulnerability",
        "targetLabel": "OS",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "SoftwareVulnerability 0..* — 1..* OS",
        "description": "SoftwareVulnerability affects OS.",
        "core": false
      }
    },
    {
      "data": {
        "id": "software-vulnerability-affects-application",
        "name": "affects",
        "label": "affects",
        "kind": "relationship",
        "source": "software-vulnerability",
        "target": "application",
        "sourceLabel": "SoftwareVulnerability",
        "targetLabel": "Application",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "SoftwareVulnerability 0..* — 1..* Application",
        "description": "SoftwareVulnerability affects Application.",
        "core": false
      }
    },
    {
      "data": {
        "id": "threat-step-targetsResource-resource",
        "name": "targetsResource",
        "label": "targetsResource",
        "kind": "relationship",
        "source": "threat-step",
        "target": "resource",
        "sourceLabel": "ThreatStep",
        "targetLabel": "Resource",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* Resource",
        "description": "ThreatStep targetsResource Resource. Inferred: written from the matches of feasible steps.",
        "core": true
      }
    },
    {
      "data": {
        "id": "ttp-violates-security-requirement",
        "name": "violates",
        "label": "violates",
        "kind": "relationship",
        "source": "ttp",
        "target": "security-requirement",
        "sourceLabel": "TTP",
        "targetLabel": "SecurityRequirement",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "TTP 0..* — 0..* SecurityRequirement",
        "description": "TTP violates SecurityRequirement.",
        "core": true
      }
    },
    {
      "data": {
        "id": "security-control-type-counters-ttp",
        "name": "counters",
        "label": "counters",
        "kind": "relationship",
        "source": "security-control-type",
        "target": "ttp",
        "sourceLabel": "SecurityControlType",
        "targetLabel": "TTP",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "SecurityControlType 0..* — 0..* TTP",
        "description": "SecurityControlType counters TTP. Asserted only when authoritative guidance states that the control type prevents the technique by design. Association class with two optional, multi-valued attributes: procedure (the procedures of the TTP that the type prevents, e.g., adversary-in-the-middle for T1539) and requiredSettings (the settings that a deployed control must record, e.g., blocking the execution of DLLs from mounted disk images). A control prevents a step only if the step names one of these procedures and the control records all these settings; missing information never makes a control prevent a step.",
        "core": false,
        "associationClass": "counters-association-class"
      }
    },
    {
      "data": {
        "id": "security-control-protects-node",
        "name": "protects",
        "label": "protects",
        "kind": "relationship",
        "source": "security-control",
        "target": "node",
        "sourceLabel": "SecurityControl",
        "targetLabel": "Node",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "SecurityControl 0..* — 0..* Node",
        "description": "SecurityControl protects Node.",
        "core": false
      }
    },
    {
      "data": {
        "id": "security-control-protects-user",
        "name": "protects",
        "label": "protects",
        "kind": "relationship",
        "source": "security-control",
        "target": "user",
        "sourceLabel": "SecurityControl",
        "targetLabel": "User",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "SecurityControl 0..* — 0..* User",
        "description": "SecurityControl protects User.",
        "core": false
      }
    },
    {
      "data": {
        "id": "security-control-protects-account",
        "name": "protects",
        "label": "protects",
        "kind": "relationship",
        "source": "security-control",
        "target": "account",
        "sourceLabel": "SecurityControl",
        "targetLabel": "Account",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "SecurityControl 0..* — 0..* Account",
        "description": "SecurityControl protects Account.",
        "core": false
      }
    },
    {
      "data": {
        "id": "security-control-protects-resource",
        "name": "protects",
        "label": "protects",
        "kind": "relationship",
        "source": "security-control",
        "target": "resource",
        "sourceLabel": "SecurityControl",
        "targetLabel": "Resource",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "SecurityControl 0..* — 0..* Resource",
        "description": "SecurityControl protects Resource.",
        "core": false
      }
    },
    {
      "data": {
        "id": "threat-step-compromises-asset-security-requirement",
        "name": "compromises",
        "label": "compromises",
        "kind": "relationship",
        "source": "threat-step",
        "target": "asset-security-requirement",
        "sourceLabel": "ThreatStep",
        "targetLabel": "AssetSecurityRequirement",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "ThreatStep 0..* — 0..* AssetSecurityRequirement",
        "description": "ThreatStep compromises AssetSecurityRequirement. Inferred from the matches of feasible steps.",
        "core": true
      }
    },
    {
      "data": {
        "id": "application-instance-specializes-code",
        "name": "specializes",
        "label": "",
        "kind": "generalization",
        "source": "application-instance",
        "target": "code",
        "sourceLabel": "ApplicationInstance",
        "targetLabel": "Code",
        "sourceCardinality": "",
        "targetCardinality": "",
        "cardinality": "",
        "description": "ApplicationInstance is a specialization of Code (UML generalization).",
        "core": false
      }
    },
    {
      "data": {
        "id": "asset-specializes-resource",
        "name": "specializes",
        "label": "",
        "kind": "generalization",
        "source": "asset",
        "target": "resource",
        "sourceLabel": "Asset",
        "targetLabel": "Resource",
        "sourceCardinality": "",
        "targetCardinality": "",
        "cardinality": "",
        "description": "Asset is a specialization of Resource (UML generalization).",
        "core": true
      }
    },
    {
      "data": {
        "id": "code-specializes-resource",
        "name": "specializes",
        "label": "",
        "kind": "generalization",
        "source": "code",
        "target": "resource",
        "sourceLabel": "Code",
        "targetLabel": "Resource",
        "sourceCardinality": "",
        "targetCardinality": "",
        "cardinality": "",
        "description": "Code is a specialization of Resource (UML generalization).",
        "core": false
      }
    },
    {
      "data": {
        "id": "config-vulnerability-specializes-vulnerability",
        "name": "specializes",
        "label": "",
        "kind": "generalization",
        "source": "config-vulnerability",
        "target": "vulnerability",
        "sourceLabel": "ConfigVulnerability",
        "targetLabel": "Vulnerability",
        "sourceCardinality": "",
        "targetCardinality": "",
        "cardinality": "",
        "description": "ConfigVulnerability is a specialization of Vulnerability (UML generalization).",
        "core": false
      }
    },
    {
      "data": {
        "id": "data-specializes-resource",
        "name": "specializes",
        "label": "",
        "kind": "generalization",
        "source": "data",
        "target": "resource",
        "sourceLabel": "Data",
        "targetLabel": "Resource",
        "sourceCardinality": "",
        "targetCardinality": "",
        "cardinality": "",
        "description": "Data is a specialization of Resource (UML generalization).",
        "core": false
      }
    },
    {
      "data": {
        "id": "human-vulnerability-specializes-vulnerability",
        "name": "specializes",
        "label": "",
        "kind": "generalization",
        "source": "human-vulnerability",
        "target": "vulnerability",
        "sourceLabel": "HumanVulnerability",
        "targetLabel": "Vulnerability",
        "sourceCardinality": "",
        "targetCardinality": "",
        "cardinality": "",
        "description": "HumanVulnerability is a specialization of Vulnerability (UML generalization).",
        "core": false
      }
    },
    {
      "data": {
        "id": "osinstance-specializes-code",
        "name": "specializes",
        "label": "",
        "kind": "generalization",
        "source": "osinstance",
        "target": "code",
        "sourceLabel": "OSInstance",
        "targetLabel": "Code",
        "sourceCardinality": "",
        "targetCardinality": "",
        "cardinality": "",
        "description": "OSInstance is a specialization of Code (UML generalization).",
        "core": false
      }
    },
    {
      "data": {
        "id": "software-vulnerability-specializes-vulnerability",
        "name": "specializes",
        "label": "",
        "kind": "generalization",
        "source": "software-vulnerability",
        "target": "vulnerability",
        "sourceLabel": "SoftwareVulnerability",
        "targetLabel": "Vulnerability",
        "sourceCardinality": "",
        "targetCardinality": "",
        "cardinality": "",
        "description": "SoftwareVulnerability is a specialization of Vulnerability (UML generalization).",
        "core": false
      }
    }
  ]
};
