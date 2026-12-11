const caseData = {
  "metadata": {
    "id": "cs1",
    "title": "CS1 — APT espionage against a regulated sector",
    "shortTitle": "APT espionage against a regulated sector",
    "description": "Inspired by MITRE ATT&CK Campaign C0014, also known as Operation Wocao, this case study models a financial organization headquartered in Germany, whose public-facing web server (N1) hosts a vulnerable JBoss instance and client data protected by a confidentiality requirement (BR1 and ASR1). APT20, a state-sponsored group, scans the organization (TS1), exploits JBoss with JexBoss (TS2), uploads a web shell (TS3), installs a PowerShell backdoor (TS4), and collects the client data (TS5). Feasibility hinges on the vulnerable instance and its exposure through an inbound connection, while the organization's sector and country support the relevance assessment.",
    "references": [
      "https://attack.mitre.org/campaigns/C0014/",
      "https://www.fox-it.com/media/kadlze5c/201912_report_operation_wocao.pdf"
    ],
    "subtitle": "Instance of the metamodel (Supplementary Material, Section S4). Click a threat step to inspect its precondition and feasibility outcome.",
    "source": "Supplementary Material, Section S4 (Figure and Table for CS1)",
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
      "description": "The JBoss instance on N1 is updated to a version outside the range affected by the vulnerability; the application inventory is declared complete",
      "affectedStep": "TS2 (T1190)",
      "outcome": "Not feasible",
      "changedSteps": 4,
      "explanation": "The version constraint on the application instance is violated"
    },
    "steps": [
      {
        "step": "TS1",
        "technique": "T1595",
        "precondition": "A node is targeted by an inbound connection from the Internet",
        "satisfyingEntities": "N1, inbound connection to N1 on the JBoss port",
        "original": "feasible",
        "variant": "feasible"
      },
      {
        "step": "TS2",
        "technique": "T1190",
        "precondition": "An application instance whose version is in the range affected by a software vulnerability runs on a node targeted by an inbound connection on a port it uses",
        "satisfyingEntities": "JBoss instance, JBoss vulnerability, N1, inbound connection",
        "original": "feasible",
        "variant": "not-feasible"
      },
      {
        "step": "TS3",
        "technique": "T1505.003",
        "precondition": "Foothold on a node running a web server application instance",
        "satisfyingEntities": "N1, JBoss instance",
        "original": "feasible",
        "variant": "not-feasible"
      },
      {
        "step": "TS4",
        "technique": "T1059.001",
        "precondition": "Foothold on a node running Windows",
        "satisfyingEntities": "N1, OS instance",
        "original": "feasible",
        "variant": "not-feasible"
      },
      {
        "step": "TS5",
        "technique": "T1005",
        "precondition": "Foothold on a node hosting the targeted data",
        "satisfyingEntities": "N1, client data",
        "original": "feasible",
        "variant": "not-feasible"
      }
    ]
  },
  "nodes": [
    {
      "data": {
        "id": "cs1-org",
        "name": "FinOrg",
        "label": "FinOrg",
        "metamodelEntity": "Organization",
        "description": "FinOrg is an instance of the Organization entity. The administrative domain under analysis. It manages one or more infrastructures, defines the business requirements that must be guaranteed, operates in one or more economic sectors, and is based in at least one country.",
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
            "id": "cs1-org-basedIn-de",
            "label": "basedIn",
            "name": "basedIn",
            "kind": "relationship",
            "source": "cs1-org",
            "target": "cs1-de",
            "sourceLabel": "FinOrg",
            "targetLabel": "Germany",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "HomeCountry",
            "description": "FinOrg basedIn Germany.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* HomeCountry",
            "metamodelRelationship": "Organization basedIn HomeCountry",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-org-operatesIn-fin",
            "label": "operatesIn",
            "name": "operatesIn",
            "kind": "relationship",
            "source": "cs1-org",
            "target": "cs1-fin",
            "sourceLabel": "FinOrg",
            "targetLabel": "Finance",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Sector",
            "description": "FinOrg operatesIn Finance.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* Sector",
            "metamodelRelationship": "Organization operatesIn Sector",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-org-manages-infra",
            "label": "manages",
            "name": "manages",
            "kind": "relationship",
            "source": "cs1-org",
            "target": "cs1-infra",
            "sourceLabel": "FinOrg",
            "targetLabel": "Prod-Infra",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Infrastructure",
            "description": "FinOrg manages Prod-Infra.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* Infrastructure",
            "metamodelRelationship": "Organization manages Infrastructure",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-org-hasBusinessRequirement-br",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "cs1-org",
            "target": "cs1-br",
            "sourceLabel": "FinOrg",
            "targetLabel": "BR1: Sensitive data must remain confidential",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "FinOrg hasBusinessRequirement BR1: Sensitive data must remain confidential.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* BusinessRequirement",
            "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": []
      },
      "position": {
        "x": 1406.2,
        "y": -1238.8
      }
    },
    {
      "data": {
        "id": "cs1-de",
        "name": "Germany",
        "label": "Germany",
        "metamodelEntity": "HomeCountry",
        "description": "Germany is an instance of the HomeCountry entity. Country in which the organization is based (e.g., the UK). Matched against the countries on which a campaign focuses to assess campaign relevance.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "possibleSourcesOfInformation": [
          "ISO 3166 country codes",
          "Official institutional sources. The basedIn relation of the organization is instance-specific and can be derived from official company records and regulatory filings"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "cs1-de-partOf-nato",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "cs1-de",
            "target": "cs1-nato",
            "sourceLabel": "Germany",
            "targetLabel": "NATO",
            "sourceMetamodelEntity": "HomeCountry",
            "targetMetamodelEntity": "InternationalBody",
            "description": "Germany partOf NATO.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "HomeCountry 1..* — 0..* InternationalBody",
            "metamodelRelationship": "HomeCountry partOf InternationalBody",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-de-partOf-eu",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "cs1-de",
            "target": "cs1-eu",
            "sourceLabel": "Germany",
            "targetLabel": "European Union",
            "sourceMetamodelEntity": "HomeCountry",
            "targetMetamodelEntity": "InternationalBody",
            "description": "Germany partOf European Union.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "HomeCountry 1..* — 0..* InternationalBody",
            "metamodelRelationship": "HomeCountry partOf InternationalBody",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "cs1-org-basedIn-de",
            "label": "basedIn",
            "name": "basedIn",
            "kind": "relationship",
            "source": "cs1-org",
            "target": "cs1-de",
            "sourceLabel": "FinOrg",
            "targetLabel": "Germany",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "HomeCountry",
            "description": "FinOrg basedIn Germany.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* HomeCountry",
            "metamodelRelationship": "Organization basedIn HomeCountry",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-camp-focusesOn-de",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "cs1-camp",
            "target": "cs1-de",
            "sourceLabel": "Operation Wocao",
            "targetLabel": "Germany",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "HomeCountry",
            "description": "Operation Wocao focusesOn Germany.",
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
        "x": 1703.8,
        "y": -1088.1
      }
    },
    {
      "data": {
        "id": "cs1-nato",
        "name": "NATO",
        "label": "NATO",
        "metamodelEntity": "InternationalBody",
        "description": "NATO is an instance of the InternationalBody entity. International body with which the organization's home country is part of or affiliated (e.g., NATO, the European Union). Campaigns may target international bodies as a whole.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "possibleSourcesOfInformation": [
          "Official institutional websites",
          "Treaty or alliance membership lists",
          "Public policy documents",
          "Regulatory documentation"
        ],
        "attributes": [
          "acronym: NATO"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs1-de-partOf-nato",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "cs1-de",
            "target": "cs1-nato",
            "sourceLabel": "Germany",
            "targetLabel": "NATO",
            "sourceMetamodelEntity": "HomeCountry",
            "targetMetamodelEntity": "InternationalBody",
            "description": "Germany partOf NATO.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "HomeCountry 1..* — 0..* InternationalBody",
            "metamodelRelationship": "HomeCountry partOf InternationalBody",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1703.8,
        "y": -845.1
      }
    },
    {
      "data": {
        "id": "cs1-eu",
        "name": "European Union",
        "label": "European Union",
        "metamodelEntity": "InternationalBody",
        "description": "European Union is an instance of the InternationalBody entity. International body with which the organization's home country is part of or affiliated (e.g., NATO, the European Union). Campaigns may target international bodies as a whole.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "organization",
        "submetamodelLabel": "Organization",
        "possibleSourcesOfInformation": [
          "Official institutional websites",
          "Treaty or alliance membership lists",
          "Public policy documents",
          "Regulatory documentation"
        ],
        "attributes": [
          "acronym: EU"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs1-de-partOf-eu",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "cs1-de",
            "target": "cs1-eu",
            "sourceLabel": "Germany",
            "targetLabel": "European Union",
            "sourceMetamodelEntity": "HomeCountry",
            "targetMetamodelEntity": "InternationalBody",
            "description": "Germany partOf European Union.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "HomeCountry 1..* — 0..* InternationalBody",
            "metamodelRelationship": "HomeCountry partOf InternationalBody",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1878.6,
        "y": -845.1
      }
    },
    {
      "data": {
        "id": "cs1-fin",
        "name": "Finance",
        "label": "Finance",
        "metamodelEntity": "Sector",
        "description": "Finance is an instance of the Sector entity. Economic sector in which the organization operates (e.g., defense, finance). Matched against the sectors on which a campaign focuses to assess campaign relevance (determinant D1).",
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
            "id": "cs1-org-operatesIn-fin",
            "label": "operatesIn",
            "name": "operatesIn",
            "kind": "relationship",
            "source": "cs1-org",
            "target": "cs1-fin",
            "sourceLabel": "FinOrg",
            "targetLabel": "Finance",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Sector",
            "description": "FinOrg operatesIn Finance.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* Sector",
            "metamodelRelationship": "Organization operatesIn Sector",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-camp-focusesOn-fin",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "cs1-camp",
            "target": "cs1-fin",
            "sourceLabel": "Operation Wocao",
            "targetLabel": "Finance",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "Sector",
            "description": "Operation Wocao focusesOn Finance.",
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
        "x": 1826.5,
        "y": -1088.1
      }
    },
    {
      "data": {
        "id": "cs1-infra",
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
            "id": "cs1-infra-madeBy-n1",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs1-infra",
            "target": "cs1-n1",
            "sourceLabel": "Prod-Infra",
            "targetLabel": "N1: Web Server",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Prod-Infra madeBy N1: Web Server.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-infra-usedBy-u1",
            "label": "usedBy",
            "name": "usedBy",
            "kind": "relationship",
            "source": "cs1-infra",
            "target": "cs1-u1",
            "sourceLabel": "Prod-Infra",
            "targetLabel": "U1: Employee",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "User",
            "description": "Prod-Infra usedBy U1: Employee.",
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
            "id": "cs1-org-manages-infra",
            "label": "manages",
            "name": "manages",
            "kind": "relationship",
            "source": "cs1-org",
            "target": "cs1-infra",
            "sourceLabel": "FinOrg",
            "targetLabel": "Prod-Infra",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Infrastructure",
            "description": "FinOrg manages Prod-Infra.",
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
        "x": 1165.6,
        "y": -1088.1
      }
    },
    {
      "data": {
        "id": "cs1-n1",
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
            "id": "cs1-n1-hasNodeType-nt",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-nt",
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
            "id": "cs1-n1-runsApp-jbi",
            "label": "runsApp",
            "name": "runsApp",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-jbi",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "JBoss Server Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N1: Web Server runsApp JBoss Server Instance.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "metamodelRelationship": "Node runsApp ApplicationInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-n1-hostsResource-data",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-data",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Client Data",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N1: Web Server hostsResource Client Data.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-n1-runsOS-osi",
            "label": "runsOS",
            "name": "runsOS",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-osi",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Windows Server Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "OSInstance",
            "description": "N1: Web Server runsOS Windows Server Instance.",
            "sourceCardinality": "1",
            "targetCardinality": "0..1",
            "cardinality": "Node 1 — 0..1 OSInstance",
            "metamodelRelationship": "Node runsOS OSInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-n1-exposesPort-port",
            "label": "exposesPort",
            "name": "exposesPort",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-port",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "8080/TCP",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Port",
            "description": "N1: Web Server exposesPort 8080/TCP.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Port",
            "metamodelRelationship": "Node exposesPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-n1-isDestination-conn",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-conn",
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
            "id": "cs1-n1-hostsResource-jbi",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-jbi",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "JBoss Server Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N1: Web Server hostsResource JBoss Server Instance.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-n1-hostsResource-osi",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-osi",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Windows Server Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "OSInstance",
            "description": "N1: Web Server hostsResource Windows Server Instance.",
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
            "id": "cs1-infra-madeBy-n1",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "cs1-infra",
            "target": "cs1-n1",
            "sourceLabel": "Prod-Infra",
            "targetLabel": "N1: Web Server",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Prod-Infra madeBy N1: Web Server.",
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
        "x": 1155.1,
        "y": -845.1
      }
    },
    {
      "data": {
        "id": "cs1-nt",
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
            "id": "cs1-n1-hasNodeType-nt",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-nt",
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
        "x": 1483,
        "y": -694.4
      }
    },
    {
      "data": {
        "id": "cs1-jbi",
        "name": "JBoss Server Instance",
        "label": "JBoss Server Instance",
        "metamodelEntity": "ApplicationInstance",
        "description": "JBoss Server Instance is an instance of the ApplicationInstance entity. Specific installed or deployed instance of an application (e.g., the mail client running on a workstation, a JBoss server on a web server). The fact that a software vulnerability affects it is inferred by matching affected versions against the inventory.",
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
            "id": "cs1-jbi-uses-port",
            "label": "uses",
            "name": "uses",
            "kind": "relationship",
            "source": "cs1-jbi",
            "target": "cs1-port",
            "sourceLabel": "JBoss Server Instance",
            "targetLabel": "8080/TCP",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Port",
            "description": "JBoss Server Instance uses 8080/TCP.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "ApplicationInstance 0..1 — 0..* Port",
            "metamodelRelationship": "ApplicationInstance uses Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-jbi-instanceOf-jb",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs1-jbi",
            "target": "cs1-jb",
            "sourceLabel": "JBoss Server Instance",
            "targetLabel": "JBoss Server",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Application",
            "description": "JBoss Server Instance instanceOf JBoss Server.",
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
            "id": "cs1-n1-runsApp-jbi",
            "label": "runsApp",
            "name": "runsApp",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-jbi",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "JBoss Server Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N1: Web Server runsApp JBoss Server Instance.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "metamodelRelationship": "Node runsApp ApplicationInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-ts2-targetsResource-jbi",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs1-ts2",
            "target": "cs1-jbi",
            "sourceLabel": "TS2: Exploit JBoss Vulnerability",
            "targetLabel": "JBoss Server Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "TS2: Exploit JBoss Vulnerability targetsResource JBoss Server Instance. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "cs1-n1-hostsResource-jbi",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-jbi",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "JBoss Server Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "N1: Web Server hostsResource JBoss Server Instance.",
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
        "x": 754.5,
        "y": -694.4
      }
    },
    {
      "data": {
        "id": "cs1-jb",
        "name": "JBoss Server",
        "label": "JBoss Server",
        "metamodelEntity": "Application",
        "description": "JBoss Server is an instance of the Application entity. Generic application product (e.g., Thunderbird, JBoss, SharePoint, Salesforce).",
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
            "id": "cs1-jbi-instanceOf-jb",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs1-jbi",
            "target": "cs1-jb",
            "sourceLabel": "JBoss Server Instance",
            "targetLabel": "JBoss Server",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Application",
            "description": "JBoss Server Instance instanceOf JBoss Server.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ApplicationInstance 0..* — 1 Application",
            "metamodelRelationship": "ApplicationInstance instanceOf Application",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-jv-affects-jb",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs1-jv",
            "target": "cs1-jb",
            "sourceLabel": "JBoss Vulnerability",
            "targetLabel": "JBoss Server",
            "sourceMetamodelEntity": "SoftwareVulnerability",
            "targetMetamodelEntity": "Application",
            "description": "JBoss Vulnerability affects JBoss Server.",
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
        "x": 608.2,
        "y": -543.7
      }
    },
    {
      "data": {
        "id": "cs1-jv",
        "name": "JBoss Vulnerability",
        "label": "JBoss Vulnerability",
        "metamodelEntity": "SoftwareVulnerability",
        "description": "JBoss Vulnerability is an instance of the SoftwareVulnerability entity. Weakness rooted in software design or implementation (e.g., a CVE entry), linked to the affected operating systems or applications. The fact that it affects a specific instance is inferred knowledge.",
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
          "affected_versions: affected version"
        ],
        "outgoingRelations": [
          {
            "id": "cs1-jv-affects-jb",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "cs1-jv",
            "target": "cs1-jb",
            "sourceLabel": "JBoss Vulnerability",
            "targetLabel": "JBoss Server",
            "sourceMetamodelEntity": "SoftwareVulnerability",
            "targetMetamodelEntity": "Application",
            "description": "JBoss Vulnerability affects JBoss Server.",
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
            "id": "cs1-ts2-exploits-jv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs1-ts2",
            "target": "cs1-jv",
            "sourceLabel": "TS2: Exploit JBoss Vulnerability",
            "targetLabel": "JBoss Vulnerability",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "SoftwareVulnerability",
            "description": "TS2: Exploit JBoss Vulnerability exploits JBoss Vulnerability.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-t2-exploitsVulnerability-jv",
            "label": "exploitsVulnerability",
            "name": "exploitsVulnerability",
            "kind": "relationship",
            "source": "cs1-t2",
            "target": "cs1-jv",
            "sourceLabel": "T1190",
            "targetLabel": "JBoss Vulnerability",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SoftwareVulnerability",
            "description": "T1190 exploitsVulnerability JBoss Vulnerability.",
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
        "x": 430.9,
        "y": -694.4
      }
    },
    {
      "data": {
        "id": "cs1-osi",
        "name": "Windows Server Instance",
        "label": "Windows Server Instance",
        "metamodelEntity": "OSInstance",
        "description": "Windows Server Instance is an instance of the OSInstance entity. Operating system instance running on a node (e.g., an installation of Windows 11). Its version is used by version-range constraints, while the family of its OS is used by foothold-only preconditions.",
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
            "id": "cs1-osi-instanceOf-os",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs1-osi",
            "target": "cs1-os",
            "sourceLabel": "Windows Server Instance",
            "targetLabel": "Windows Server",
            "sourceMetamodelEntity": "OSInstance",
            "targetMetamodelEntity": "OS",
            "description": "Windows Server Instance instanceOf Windows Server.",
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
            "id": "cs1-n1-runsOS-osi",
            "label": "runsOS",
            "name": "runsOS",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-osi",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Windows Server Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "OSInstance",
            "description": "N1: Web Server runsOS Windows Server Instance.",
            "sourceCardinality": "1",
            "targetCardinality": "0..1",
            "cardinality": "Node 1 — 0..1 OSInstance",
            "metamodelRelationship": "Node runsOS OSInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-n1-hostsResource-osi",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-osi",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Windows Server Instance",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "OSInstance",
            "description": "N1: Web Server hostsResource Windows Server Instance.",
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
        "x": 977.7,
        "y": -694.4
      }
    },
    {
      "data": {
        "id": "cs1-os",
        "name": "Windows Server",
        "label": "Windows Server",
        "metamodelEntity": "OS",
        "description": "Windows Server is an instance of the OS entity. Generic operating system product (e.g., Windows Server). Software vulnerabilities affect OS products, and the match with an OS instance is inferred from its version.",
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
            "id": "cs1-osi-instanceOf-os",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs1-osi",
            "target": "cs1-os",
            "sourceLabel": "Windows Server Instance",
            "targetLabel": "Windows Server",
            "sourceMetamodelEntity": "OSInstance",
            "targetMetamodelEntity": "OS",
            "description": "Windows Server Instance instanceOf Windows Server.",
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
        "x": 990.8,
        "y": -543.7
      }
    },
    {
      "data": {
        "id": "cs1-port",
        "name": "8080/TCP",
        "label": "8080/TCP",
        "metamodelEntity": "Port",
        "description": "8080/TCP is an instance of the Port entity. Addressable service access point exposed by a node, through which communication can be directed to a process or service. Required to represent preconditions involving exposure.",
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
          "number: 8080",
          "protocol: tcp"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs1-jbi-uses-port",
            "label": "uses",
            "name": "uses",
            "kind": "relationship",
            "source": "cs1-jbi",
            "target": "cs1-port",
            "sourceLabel": "JBoss Server Instance",
            "targetLabel": "8080/TCP",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Port",
            "description": "JBoss Server Instance uses 8080/TCP.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "ApplicationInstance 0..1 — 0..* Port",
            "metamodelRelationship": "ApplicationInstance uses Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-n1-exposesPort-port",
            "label": "exposesPort",
            "name": "exposesPort",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-port",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "8080/TCP",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Port",
            "description": "N1: Web Server exposesPort 8080/TCP.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Port",
            "metamodelRelationship": "Node exposesPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-conn-hasDestinationPort-port",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs1-conn",
            "target": "cs1-port",
            "sourceLabel": "Internet -> N1",
            "targetLabel": "8080/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "Internet -> N1 hasDestinationPort 8080/TCP.",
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
        "x": 1211.5,
        "y": -543.7
      }
    },
    {
      "data": {
        "id": "cs1-conn",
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
            "id": "cs1-conn-hasDestinationPort-port",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "cs1-conn",
            "target": "cs1-port",
            "sourceLabel": "Internet -> N1",
            "targetLabel": "8080/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "Internet -> N1 hasDestinationPort 8080/TCP.",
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
            "id": "cs1-n1-isDestination-conn",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-conn",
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
        "x": 1159.4,
        "y": -694.4
      }
    },
    {
      "data": {
        "id": "cs1-data",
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
            "id": "cs1-data-hasSecurityRequirement-asr",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs1-data",
            "target": "cs1-asr",
            "sourceLabel": "Client Data",
            "targetLabel": "ASR1: Client data must remain confidential",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Client Data hasSecurityRequirement ASR1: Client data must remain confidential.",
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
            "id": "cs1-n1-hostsResource-data",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "cs1-n1",
            "target": "cs1-data",
            "sourceLabel": "N1: Web Server",
            "targetLabel": "Client Data",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "N1: Web Server hostsResource Client Data.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-ts5-targetsResource-data",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs1-ts5",
            "target": "cs1-data",
            "sourceLabel": "TS5: Collect Client Data",
            "targetLabel": "Client Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS5: Collect Client Data targetsResource Client Data. Inferred from the match of the feasible step.",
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
        "x": 562.3,
        "y": -392.5
      }
    },
    {
      "data": {
        "id": "cs1-asr",
        "name": "ASR1: Client data must remain confidential",
        "label": "ASR1: Client data must remain confidential",
        "metamodelEntity": "AssetSecurityRequirement",
        "description": "ASR1: Client data must remain confidential is an instance of the AssetSecurityRequirement entity. Application of a security requirement (confidentiality, integrity, or availability) to a mission-critical resource, i.e., an asset. Threat steps may compromise it, which links feasible steps to the business requirements they threaten (determinant D7, pattern P4).",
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
            "id": "cs1-asr-implementationOf-conf",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs1-asr",
            "target": "cs1-conf",
            "sourceLabel": "ASR1: Client data must remain confidential",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR1: Client data must remain confidential implementationOf Confidentiality.",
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
            "id": "cs1-br-drivesSecurityRequirement-asr",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs1-br",
            "target": "cs1-asr",
            "sourceLabel": "BR1: Sensitive data must remain confidential",
            "targetLabel": "ASR1: Client data must remain confidential",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR1: Sensitive data must remain confidential drivesSecurityRequirement ASR1: Client data must remain confidential.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-data-hasSecurityRequirement-asr",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "cs1-data",
            "target": "cs1-asr",
            "sourceLabel": "Client Data",
            "targetLabel": "ASR1: Client data must remain confidential",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Client Data hasSecurityRequirement ASR1: Client data must remain confidential.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-ts5-compromises-asr",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs1-ts5",
            "target": "cs1-asr",
            "sourceLabel": "TS5: Collect Client Data",
            "targetLabel": "ASR1: Client data must remain confidential",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS5: Collect Client Data compromises ASR1: Client data must remain confidential. Inferred from the match of the feasible step.",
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
        "x": 492.3,
        "y": -183.5
      }
    },
    {
      "data": {
        "id": "cs1-br",
        "name": "BR1: Sensitive data must remain confidential",
        "label": "BR1: Sensitive data must remain confidential",
        "metamodelEntity": "BusinessRequirement",
        "description": "BR1: Sensitive data must remain confidential is an instance of the BusinessRequirement entity. Mission-critical requirement that the organization must guarantee (e.g., the confidentiality of the attachments and emails stored in users' inboxes). It drives one or more asset security requirements.",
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
            "id": "cs1-br-drivesSecurityRequirement-asr",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "cs1-br",
            "target": "cs1-asr",
            "sourceLabel": "BR1: Sensitive data must remain confidential",
            "targetLabel": "ASR1: Client data must remain confidential",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "BR1: Sensitive data must remain confidential drivesSecurityRequirement ASR1: Client data must remain confidential.",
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
            "id": "cs1-org-hasBusinessRequirement-br",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "cs1-org",
            "target": "cs1-br",
            "sourceLabel": "FinOrg",
            "targetLabel": "BR1: Sensitive data must remain confidential",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "FinOrg hasBusinessRequirement BR1: Sensitive data must remain confidential.",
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
        "x": 1461.3,
        "y": -966.6
      }
    },
    {
      "data": {
        "id": "cs1-conf",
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
            "id": "cs1-asr-implementationOf-conf",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "cs1-asr",
            "target": "cs1-conf",
            "sourceLabel": "ASR1: Client data must remain confidential",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "ASR1: Client data must remain confidential implementationOf Confidentiality.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-t5-violates-conf",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs1-t5",
            "target": "cs1-conf",
            "sourceLabel": "T1005",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1005 violates Confidentiality.",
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
        "x": 122.8,
        "y": -31.6
      }
    },
    {
      "data": {
        "id": "cs1-actor",
        "name": "APT20",
        "label": "APT20",
        "metamodelEntity": "ThreatActor",
        "description": "APT20 is an instance of the ThreatActor entity. The entity that originated the threat (e.g., Star Blizzard). It may have aliases, may be related to an adversary group, initiates threats, and has an expertise.",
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
            "id": "cs1-actor-hasExpertise-exp",
            "label": "hasExpertise",
            "name": "hasExpertise",
            "kind": "relationship",
            "source": "cs1-actor",
            "target": "cs1-exp",
            "sourceLabel": "APT20",
            "targetLabel": "Expert",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Expertise",
            "description": "APT20 hasExpertise Expert.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..1",
            "cardinality": "ThreatActor 0..* — 0..1 Expertise",
            "metamodelRelationship": "ThreatActor hasExpertise Expertise",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-actor-relatedTo-adv",
            "label": "relatedTo",
            "name": "relatedTo",
            "kind": "relationship",
            "source": "cs1-actor",
            "target": "cs1-adv",
            "sourceLabel": "APT20",
            "targetLabel": "China-backed Group",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Adversary",
            "description": "APT20 relatedTo China-backed Group.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatActor 1..* — 0..* Adversary",
            "metamodelRelationship": "ThreatActor relatedTo Adversary",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-actor-initiates-threat",
            "label": "initiates",
            "name": "initiates",
            "kind": "relationship",
            "source": "cs1-actor",
            "target": "cs1-threat",
            "sourceLabel": "APT20",
            "targetLabel": "Attack against Organization",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Threat",
            "description": "APT20 initiates Attack against Organization.",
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
        "x": 1804.2,
        "y": -1530.2
      }
    },
    {
      "data": {
        "id": "cs1-exp",
        "name": "Expert",
        "label": "Expert",
        "metamodelEntity": "Expertise",
        "description": "Expert is an instance of the Expertise entity. Level of expertise of a threat actor or required by an attack tool (e.g., non-expert, advanced). It is not a feasibility precondition; it is contextual information that supports likelihood estimation in downstream risk assessment.",
        "informationClass": "a-posteriori",
        "informationClassLabel": "A posteriori (inferred)",
        "submetamodel": "cyber-threat",
        "submetamodelLabel": "Cyber threat",
        "possibleSourcesOfInformation": [
          "Threat actor capability assessments",
          "CTI actor profiles",
          "Observed tradecraft",
          "Malware sophistication analysis",
          "Incident-response reports"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs1-actor-hasExpertise-exp",
            "label": "hasExpertise",
            "name": "hasExpertise",
            "kind": "relationship",
            "source": "cs1-actor",
            "target": "cs1-exp",
            "sourceLabel": "APT20",
            "targetLabel": "Expert",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Expertise",
            "description": "APT20 hasExpertise Expert.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..1",
            "cardinality": "ThreatActor 0..* — 0..1 Expertise",
            "metamodelRelationship": "ThreatActor hasExpertise Expertise",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1804.2,
        "y": -1390
      }
    },
    {
      "data": {
        "id": "cs1-adv",
        "name": "China-backed Group",
        "label": "China-backed Group",
        "metamodelEntity": "Adversary",
        "description": "China-backed Group is an instance of the Adversary entity. Adversary group or actor with which a threat actor is associated (e.g., foreign security services). Supports contextualization but does not determine feasibility on its own.",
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
            "id": "cs1-adv-hasAdversaryType-advt",
            "label": "hasAdversaryType",
            "name": "hasAdversaryType",
            "kind": "relationship",
            "source": "cs1-adv",
            "target": "cs1-advt",
            "sourceLabel": "China-backed Group",
            "targetLabel": "State-sponsored actor",
            "sourceMetamodelEntity": "Adversary",
            "targetMetamodelEntity": "AdversaryType",
            "description": "China-backed Group hasAdversaryType State-sponsored actor.",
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
            "id": "cs1-actor-relatedTo-adv",
            "label": "relatedTo",
            "name": "relatedTo",
            "kind": "relationship",
            "source": "cs1-actor",
            "target": "cs1-adv",
            "sourceLabel": "APT20",
            "targetLabel": "China-backed Group",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Adversary",
            "description": "APT20 relatedTo China-backed Group.",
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
        "x": 1942.5,
        "y": -1390
      }
    },
    {
      "data": {
        "id": "cs1-advt",
        "name": "State-sponsored actor",
        "label": "State-sponsored actor",
        "metamodelEntity": "AdversaryType",
        "description": "State-sponsored actor is an instance of the AdversaryType entity. Generic category of adversary, such as APT, state-sponsored actor, or cybercriminal.",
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
            "id": "cs1-adv-hasAdversaryType-advt",
            "label": "hasAdversaryType",
            "name": "hasAdversaryType",
            "kind": "relationship",
            "source": "cs1-adv",
            "target": "cs1-advt",
            "sourceLabel": "China-backed Group",
            "targetLabel": "State-sponsored actor",
            "sourceMetamodelEntity": "Adversary",
            "targetMetamodelEntity": "AdversaryType",
            "description": "China-backed Group hasAdversaryType State-sponsored actor.",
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
        "x": 1942.5,
        "y": -1238.8
      }
    },
    {
      "data": {
        "id": "cs1-threat",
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
            "id": "cs1-threat-partOf-camp",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "cs1-threat",
            "target": "cs1-camp",
            "sourceLabel": "Attack against Organization",
            "targetLabel": "Operation Wocao",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "Campaign",
            "description": "Attack against Organization partOf Operation Wocao.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..1",
            "cardinality": "Threat 1..* — 0..1 Campaign",
            "metamodelRelationship": "Threat partOf Campaign",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-threat-startsWith-ts1",
            "label": "startsWith",
            "name": "startsWith",
            "kind": "relationship",
            "source": "cs1-threat",
            "target": "cs1-ts1",
            "sourceLabel": "Attack against Organization",
            "targetLabel": "TS1: Active Recon",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "ThreatStep",
            "description": "Attack against Organization startsWith TS1: Active Recon.",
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
            "id": "cs1-actor-initiates-threat",
            "label": "initiates",
            "name": "initiates",
            "kind": "relationship",
            "source": "cs1-actor",
            "target": "cs1-threat",
            "sourceLabel": "APT20",
            "targetLabel": "Attack against Organization",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Threat",
            "description": "APT20 initiates Attack against Organization.",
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
        "x": 1657.9,
        "y": -1390
      }
    },
    {
      "data": {
        "id": "cs1-camp",
        "name": "Operation Wocao",
        "label": "Operation Wocao",
        "metamodelEntity": "Campaign",
        "description": "Operation Wocao is an instance of the Campaign entity. Coherent set of threats sharing operational intent, temporal continuity, or targeting characteristics. It may focus on sectors, countries, or international bodies (pattern P1).",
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
            "id": "cs1-camp-focusesOn-fin",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "cs1-camp",
            "target": "cs1-fin",
            "sourceLabel": "Operation Wocao",
            "targetLabel": "Finance",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "Sector",
            "description": "Operation Wocao focusesOn Finance.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* Sector",
            "metamodelRelationship": "Campaign focusesOn Sector",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-camp-focusesOn-de",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "cs1-camp",
            "target": "cs1-de",
            "sourceLabel": "Operation Wocao",
            "targetLabel": "Germany",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "HomeCountry",
            "description": "Operation Wocao focusesOn Germany.",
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
            "id": "cs1-threat-partOf-camp",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "cs1-threat",
            "target": "cs1-camp",
            "sourceLabel": "Attack against Organization",
            "targetLabel": "Operation Wocao",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "Campaign",
            "description": "Attack against Organization partOf Operation Wocao.",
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
        "x": 1736.6,
        "y": -1238.8
      }
    },
    {
      "data": {
        "id": "cs1-ts1",
        "name": "TS1: Active Recon",
        "label": "TS1: Active Recon",
        "metamodelEntity": "ThreatStep",
        "description": "TS1: Active Recon is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "cs1-ts1-followedBy-ts2",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs1-ts1",
            "target": "cs1-ts2",
            "sourceLabel": "TS1: Active Recon",
            "targetLabel": "TS2: Exploit JBoss Vulnerability",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS1: Active Recon followedBy TS2: Exploit JBoss Vulnerability.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-ts1-implements-t1",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs1-ts1",
            "target": "cs1-t1",
            "sourceLabel": "TS1: Active Recon",
            "targetLabel": "T1595",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS1: Active Recon implements T1595.",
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
            "id": "cs1-threat-startsWith-ts1",
            "label": "startsWith",
            "name": "startsWith",
            "kind": "relationship",
            "source": "cs1-threat",
            "target": "cs1-ts1",
            "sourceLabel": "Attack against Organization",
            "targetLabel": "TS1: Active Recon",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "ThreatStep",
            "description": "Attack against Organization startsWith TS1: Active Recon.",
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
          "technique": "T1595",
          "precondition": "A node is targeted by an inbound connection from the Internet",
          "satisfyingEntities": "N1, inbound connection to N1 on the JBoss port",
          "original": "feasible",
          "variant": "feasible"
        }
      },
      "position": {
        "x": 512.1,
        "y": -1238.8
      }
    },
    {
      "data": {
        "id": "cs1-ts2",
        "name": "TS2: Exploit JBoss Vulnerability",
        "label": "TS2: Exploit JBoss Vulnerability",
        "metamodelEntity": "ThreatStep",
        "description": "TS2: Exploit JBoss Vulnerability is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "cs1-ts2-followedBy-ts3",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs1-ts2",
            "target": "cs1-ts3",
            "sourceLabel": "TS2: Exploit JBoss Vulnerability",
            "targetLabel": "TS3: Upload Webshell",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS2: Exploit JBoss Vulnerability followedBy TS3: Upload Webshell.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-ts2-implements-t2",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs1-ts2",
            "target": "cs1-t2",
            "sourceLabel": "TS2: Exploit JBoss Vulnerability",
            "targetLabel": "T1190",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS2: Exploit JBoss Vulnerability implements T1190.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-ts2-exploits-jv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "cs1-ts2",
            "target": "cs1-jv",
            "sourceLabel": "TS2: Exploit JBoss Vulnerability",
            "targetLabel": "JBoss Vulnerability",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "SoftwareVulnerability",
            "description": "TS2: Exploit JBoss Vulnerability exploits JBoss Vulnerability.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-ts2-targetsResource-jbi",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs1-ts2",
            "target": "cs1-jbi",
            "sourceLabel": "TS2: Exploit JBoss Vulnerability",
            "targetLabel": "JBoss Server Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "TS2: Exploit JBoss Vulnerability targetsResource JBoss Server Instance. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "cs1-ts2-employs-jexi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs1-ts2",
            "target": "cs1-jexi",
            "sourceLabel": "TS2: Exploit JBoss Vulnerability",
            "targetLabel": "JexBoss Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS2: Exploit JBoss Vulnerability employs JexBoss Instance.",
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
            "id": "cs1-ts1-followedBy-ts2",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs1-ts1",
            "target": "cs1-ts2",
            "sourceLabel": "TS1: Active Recon",
            "targetLabel": "TS2: Exploit JBoss Vulnerability",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS1: Active Recon followedBy TS2: Exploit JBoss Vulnerability.",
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
          "technique": "T1190",
          "precondition": "An application instance whose version is in the range affected by a software vulnerability runs on a node targeted by an inbound connection on a port it uses",
          "satisfyingEntities": "JBoss instance, JBoss vulnerability, N1, inbound connection",
          "original": "feasible",
          "variant": "not-feasible"
        }
      },
      "position": {
        "x": 512.1,
        "y": -1088.1
      }
    },
    {
      "data": {
        "id": "cs1-ts3",
        "name": "TS3: Upload Webshell",
        "label": "TS3: Upload Webshell",
        "metamodelEntity": "ThreatStep",
        "description": "TS3: Upload Webshell is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "cs1-ts3-followedBy-ts4",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs1-ts3",
            "target": "cs1-ts4",
            "sourceLabel": "TS3: Upload Webshell",
            "targetLabel": "TS4: Custom Backdoor",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS3: Upload Webshell followedBy TS4: Custom Backdoor.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-ts3-implements-t3",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs1-ts3",
            "target": "cs1-t3",
            "sourceLabel": "TS3: Upload Webshell",
            "targetLabel": "T1505.003",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS3: Upload Webshell implements T1505.003.",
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
            "id": "cs1-ts2-followedBy-ts3",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs1-ts2",
            "target": "cs1-ts3",
            "sourceLabel": "TS2: Exploit JBoss Vulnerability",
            "targetLabel": "TS3: Upload Webshell",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS2: Exploit JBoss Vulnerability followedBy TS3: Upload Webshell.",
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
          "technique": "T1505.003",
          "precondition": "Foothold on a node running a web server application instance",
          "satisfyingEntities": "N1, JBoss instance",
          "original": "feasible",
          "variant": "not-feasible"
        }
      },
      "position": {
        "x": 186,
        "y": -845.1
      }
    },
    {
      "data": {
        "id": "cs1-ts4",
        "name": "TS4: Custom Backdoor",
        "label": "TS4: Custom Backdoor",
        "metamodelEntity": "ThreatStep",
        "description": "TS4: Custom Backdoor is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "cs1-ts4-followedBy-ts5",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs1-ts4",
            "target": "cs1-ts5",
            "sourceLabel": "TS4: Custom Backdoor",
            "targetLabel": "TS5: Collect Client Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS4: Custom Backdoor followedBy TS5: Collect Client Data.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-ts4-implements-t4",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs1-ts4",
            "target": "cs1-t4",
            "sourceLabel": "TS4: Custom Backdoor",
            "targetLabel": "T1059.001",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS4: Custom Backdoor implements T1059.001.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-ts4-employs-psi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs1-ts4",
            "target": "cs1-psi",
            "sourceLabel": "TS4: Custom Backdoor",
            "targetLabel": "PowerShell Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS4: Custom Backdoor employs PowerShell Instance.",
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
            "id": "cs1-ts3-followedBy-ts4",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs1-ts3",
            "target": "cs1-ts4",
            "sourceLabel": "TS3: Upload Webshell",
            "targetLabel": "TS4: Custom Backdoor",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS3: Upload Webshell followedBy TS4: Custom Backdoor.",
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
          "technique": "T1059.001",
          "precondition": "Foothold on a node running Windows",
          "satisfyingEntities": "N1, OS instance",
          "original": "feasible",
          "variant": "not-feasible"
        }
      },
      "position": {
        "x": 67.6,
        "y": -694.4
      }
    },
    {
      "data": {
        "id": "cs1-ts5",
        "name": "TS5: Collect Client Data",
        "label": "TS5: Collect Client Data",
        "metamodelEntity": "ThreatStep",
        "description": "TS5: Collect Client Data is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "cs1-ts5-implements-t5",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs1-ts5",
            "target": "cs1-t5",
            "sourceLabel": "TS5: Collect Client Data",
            "targetLabel": "T1005",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS5: Collect Client Data implements T1005.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-ts5-employs-xsi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs1-ts5",
            "target": "cs1-xsi",
            "sourceLabel": "TS5: Collect Client Data",
            "targetLabel": "XServer Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS5: Collect Client Data employs XServer Instance.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-ts5-targetsResource-data",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "cs1-ts5",
            "target": "cs1-data",
            "sourceLabel": "TS5: Collect Client Data",
            "targetLabel": "Client Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "TS5: Collect Client Data targetsResource Client Data. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "cs1-ts5-compromises-asr",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "cs1-ts5",
            "target": "cs1-asr",
            "sourceLabel": "TS5: Collect Client Data",
            "targetLabel": "ASR1: Client data must remain confidential",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "TS5: Collect Client Data compromises ASR1: Client data must remain confidential. Inferred from the match of the feasible step.",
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
            "id": "cs1-ts4-followedBy-ts5",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "cs1-ts4",
            "target": "cs1-ts5",
            "sourceLabel": "TS4: Custom Backdoor",
            "targetLabel": "TS5: Collect Client Data",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "TS4: Custom Backdoor followedBy TS5: Collect Client Data.",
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
          "technique": "T1005",
          "precondition": "Foothold on a node hosting the targeted data",
          "satisfyingEntities": "N1, client data",
          "original": "feasible",
          "variant": "not-feasible"
        }
      },
      "position": {
        "x": 67.6,
        "y": -543.7
      }
    },
    {
      "data": {
        "id": "cs1-t1",
        "name": "T1595",
        "label": "T1595",
        "metamodelEntity": "TTP",
        "description": "T1595 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1595"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs1-ts1-implements-t1",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs1-ts1",
            "target": "cs1-t1",
            "sourceLabel": "TS1: Active Recon",
            "targetLabel": "T1595",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS1: Active Recon implements T1595.",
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
        "x": 356.5,
        "y": -1088.1
      }
    },
    {
      "data": {
        "id": "cs1-t2",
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
            "id": "cs1-t2-exploitsVulnerability-jv",
            "label": "exploitsVulnerability",
            "name": "exploitsVulnerability",
            "kind": "relationship",
            "source": "cs1-t2",
            "target": "cs1-jv",
            "sourceLabel": "T1190",
            "targetLabel": "JBoss Vulnerability",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SoftwareVulnerability",
            "description": "T1190 exploitsVulnerability JBoss Vulnerability.",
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
            "id": "cs1-ts2-implements-t2",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs1-ts2",
            "target": "cs1-t2",
            "sourceLabel": "TS2: Exploit JBoss Vulnerability",
            "targetLabel": "T1190",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS2: Exploit JBoss Vulnerability implements T1190.",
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
        "x": 321.8,
        "y": -845.1
      }
    },
    {
      "data": {
        "id": "cs1-t3",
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
            "id": "cs1-ts3-implements-t3",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs1-ts3",
            "target": "cs1-t3",
            "sourceLabel": "TS3: Upload Webshell",
            "targetLabel": "T1505.003",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS3: Upload Webshell implements T1505.003.",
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
        "x": 205.8,
        "y": -694.4
      }
    },
    {
      "data": {
        "id": "cs1-t4",
        "name": "T1059.001",
        "label": "T1059.001",
        "metamodelEntity": "TTP",
        "description": "T1059.001 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1059.001"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "cs1-ts4-implements-t4",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs1-ts4",
            "target": "cs1-t4",
            "sourceLabel": "TS4: Custom Backdoor",
            "targetLabel": "T1059.001",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS4: Custom Backdoor implements T1059.001.",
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
        "x": 210.2,
        "y": -543.7
      }
    },
    {
      "data": {
        "id": "cs1-t5",
        "name": "T1005",
        "label": "T1005",
        "metamodelEntity": "TTP",
        "description": "T1005 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1005"
        ],
        "outgoingRelations": [
          {
            "id": "cs1-t5-violates-conf",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "cs1-t5",
            "target": "cs1-conf",
            "sourceLabel": "T1005",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1005 violates Confidentiality.",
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
            "id": "cs1-ts5-implements-t5",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "cs1-ts5",
            "target": "cs1-t5",
            "sourceLabel": "TS5: Collect Client Data",
            "targetLabel": "T1005",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "TS5: Collect Client Data implements T1005.",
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
        "x": 89.9,
        "y": -293.9
      }
    },
    {
      "data": {
        "id": "cs1-jexi",
        "name": "JexBoss Instance",
        "label": "JexBoss Instance",
        "metamodelEntity": "AttackToolInstance",
        "description": "JexBoss Instance is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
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
            "id": "cs1-jexi-instanceOf-jex",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs1-jexi",
            "target": "cs1-jex",
            "sourceLabel": "JexBoss Instance",
            "targetLabel": "JexBoss",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "JexBoss Instance instanceOf JexBoss.",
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
            "id": "cs1-ts2-employs-jexi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs1-ts2",
            "target": "cs1-jexi",
            "sourceLabel": "TS2: Exploit JBoss Vulnerability",
            "targetLabel": "JexBoss Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS2: Exploit JBoss Vulnerability employs JexBoss Instance.",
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
        "x": 625.6,
        "y": -845.1
      }
    },
    {
      "data": {
        "id": "cs1-jex",
        "name": "JexBoss",
        "label": "JexBoss",
        "metamodelEntity": "AttackTool",
        "description": "JexBoss is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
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
            "id": "cs1-jexi-instanceOf-jex",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs1-jexi",
            "target": "cs1-jex",
            "sourceLabel": "JexBoss Instance",
            "targetLabel": "JexBoss",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "JexBoss Instance instanceOf JexBoss.",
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
        "x": 597.1,
        "y": -694.4
      }
    },
    {
      "data": {
        "id": "cs1-psi",
        "name": "PowerShell Instance",
        "label": "PowerShell Instance",
        "metamodelEntity": "AttackToolInstance",
        "description": "PowerShell Instance is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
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
            "id": "cs1-psi-instanceOf-ps",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs1-psi",
            "target": "cs1-ps",
            "sourceLabel": "PowerShell Instance",
            "targetLabel": "PowerShell",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "PowerShell Instance instanceOf PowerShell.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-psi-deploys-xsi",
            "label": "deploys",
            "name": "deploys",
            "kind": "relationship",
            "source": "cs1-psi",
            "target": "cs1-xsi",
            "sourceLabel": "PowerShell Instance",
            "targetLabel": "XServer Instance",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "PowerShell Instance deploys XServer Instance.",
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
            "id": "cs1-ts4-employs-psi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs1-ts4",
            "target": "cs1-psi",
            "sourceLabel": "TS4: Custom Backdoor",
            "targetLabel": "PowerShell Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS4: Custom Backdoor employs PowerShell Instance.",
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
        "x": 367.7,
        "y": -543.7
      }
    },
    {
      "data": {
        "id": "cs1-ps",
        "name": "PowerShell",
        "label": "PowerShell",
        "metamodelEntity": "AttackTool",
        "description": "PowerShell is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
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
            "id": "cs1-psi-instanceOf-ps",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs1-psi",
            "target": "cs1-ps",
            "sourceLabel": "PowerShell Instance",
            "targetLabel": "PowerShell",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "PowerShell Instance instanceOf PowerShell.",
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
        "x": 704.3,
        "y": -392.5
      }
    },
    {
      "data": {
        "id": "cs1-xsi",
        "name": "XServer Instance",
        "label": "XServer Instance",
        "metamodelEntity": "AttackToolInstance",
        "description": "XServer Instance is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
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
            "id": "cs1-xsi-instanceOf-xs",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs1-xsi",
            "target": "cs1-xs",
            "sourceLabel": "XServer Instance",
            "targetLabel": "XServer",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "XServer Instance instanceOf XServer.",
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
            "id": "cs1-psi-deploys-xsi",
            "label": "deploys",
            "name": "deploys",
            "kind": "relationship",
            "source": "cs1-psi",
            "target": "cs1-xsi",
            "sourceLabel": "PowerShell Instance",
            "targetLabel": "XServer Instance",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "PowerShell Instance deploys XServer Instance.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "AttackToolInstance deploys AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "cs1-ts5-employs-xsi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "cs1-ts5",
            "target": "cs1-xsi",
            "sourceLabel": "TS5: Collect Client Data",
            "targetLabel": "XServer Instance",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "TS5: Collect Client Data employs XServer Instance.",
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
        "x": 244.9,
        "y": -392.5
      }
    },
    {
      "data": {
        "id": "cs1-xs",
        "name": "XServer",
        "label": "XServer",
        "metamodelEntity": "AttackTool",
        "description": "XServer is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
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
            "id": "cs1-xsi-instanceOf-xs",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "cs1-xsi",
            "target": "cs1-xs",
            "sourceLabel": "XServer Instance",
            "targetLabel": "XServer",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "XServer Instance instanceOf XServer.",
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
        "x": 244.9,
        "y": -183.5
      }
    },
    {
      "data": {
        "id": "cs1-u1",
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
            "id": "cs1-u1-hasUserType-ut",
            "label": "hasUserType",
            "name": "hasUserType",
            "kind": "relationship",
            "source": "cs1-u1",
            "target": "cs1-ut",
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
            "id": "cs1-infra-usedBy-u1",
            "label": "usedBy",
            "name": "usedBy",
            "kind": "relationship",
            "source": "cs1-infra",
            "target": "cs1-u1",
            "sourceLabel": "Prod-Infra",
            "targetLabel": "U1: Employee",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "User",
            "description": "Prod-Infra usedBy U1: Employee.",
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
        "x": 1286,
        "y": -1018
      }
    },
    {
      "data": {
        "id": "cs1-ut",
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
            "id": "cs1-u1-hasUserType-ut",
            "label": "hasUserType",
            "name": "hasUserType",
            "kind": "relationship",
            "source": "cs1-u1",
            "target": "cs1-ut",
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
        "x": 1395,
        "y": -899
      }
    }
  ],
  "edges": [
    {
      "data": {
        "id": "cs1-org-basedIn-de",
        "label": "basedIn",
        "name": "basedIn",
        "kind": "relationship",
        "source": "cs1-org",
        "target": "cs1-de",
        "sourceLabel": "FinOrg",
        "targetLabel": "Germany",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "HomeCountry",
        "description": "FinOrg basedIn Germany.",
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
        "id": "cs1-de-partOf-nato",
        "label": "partOf",
        "name": "partOf",
        "kind": "relationship",
        "source": "cs1-de",
        "target": "cs1-nato",
        "sourceLabel": "Germany",
        "targetLabel": "NATO",
        "sourceMetamodelEntity": "HomeCountry",
        "targetMetamodelEntity": "InternationalBody",
        "description": "Germany partOf NATO.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "HomeCountry 1..* — 0..* InternationalBody",
        "metamodelRelationship": "HomeCountry partOf InternationalBody",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs1-de-partOf-eu",
        "label": "partOf",
        "name": "partOf",
        "kind": "relationship",
        "source": "cs1-de",
        "target": "cs1-eu",
        "sourceLabel": "Germany",
        "targetLabel": "European Union",
        "sourceMetamodelEntity": "HomeCountry",
        "targetMetamodelEntity": "InternationalBody",
        "description": "Germany partOf European Union.",
        "sourceCardinality": "1..*",
        "targetCardinality": "0..*",
        "cardinality": "HomeCountry 1..* — 0..* InternationalBody",
        "metamodelRelationship": "HomeCountry partOf InternationalBody",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs1-org-operatesIn-fin",
        "label": "operatesIn",
        "name": "operatesIn",
        "kind": "relationship",
        "source": "cs1-org",
        "target": "cs1-fin",
        "sourceLabel": "FinOrg",
        "targetLabel": "Finance",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "Sector",
        "description": "FinOrg operatesIn Finance.",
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
        "id": "cs1-org-manages-infra",
        "label": "manages",
        "name": "manages",
        "kind": "relationship",
        "source": "cs1-org",
        "target": "cs1-infra",
        "sourceLabel": "FinOrg",
        "targetLabel": "Prod-Infra",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "Infrastructure",
        "description": "FinOrg manages Prod-Infra.",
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
        "id": "cs1-org-hasBusinessRequirement-br",
        "label": "hasBusinessRequirement",
        "name": "hasBusinessRequirement",
        "kind": "relationship",
        "source": "cs1-org",
        "target": "cs1-br",
        "sourceLabel": "FinOrg",
        "targetLabel": "BR1: Sensitive data must remain confidential",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "BusinessRequirement",
        "description": "FinOrg hasBusinessRequirement BR1: Sensitive data must remain confidential.",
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
        "id": "cs1-br-drivesSecurityRequirement-asr",
        "label": "drivesSecurityRequirement",
        "name": "drivesSecurityRequirement",
        "kind": "relationship",
        "source": "cs1-br",
        "target": "cs1-asr",
        "sourceLabel": "BR1: Sensitive data must remain confidential",
        "targetLabel": "ASR1: Client data must remain confidential",
        "sourceMetamodelEntity": "BusinessRequirement",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "BR1: Sensitive data must remain confidential drivesSecurityRequirement ASR1: Client data must remain confidential.",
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
        "id": "cs1-asr-implementationOf-conf",
        "label": "implementationOf",
        "name": "implementationOf",
        "kind": "relationship",
        "source": "cs1-asr",
        "target": "cs1-conf",
        "sourceLabel": "ASR1: Client data must remain confidential",
        "targetLabel": "Confidentiality",
        "sourceMetamodelEntity": "AssetSecurityRequirement",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "ASR1: Client data must remain confidential implementationOf Confidentiality.",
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
        "id": "cs1-data-hasSecurityRequirement-asr",
        "label": "hasSecurityRequirement",
        "name": "hasSecurityRequirement",
        "kind": "relationship",
        "source": "cs1-data",
        "target": "cs1-asr",
        "sourceLabel": "Client Data",
        "targetLabel": "ASR1: Client data must remain confidential",
        "sourceMetamodelEntity": "Asset",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Client Data hasSecurityRequirement ASR1: Client data must remain confidential.",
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
        "id": "cs1-infra-madeBy-n1",
        "label": "madeBy",
        "name": "madeBy",
        "kind": "relationship",
        "source": "cs1-infra",
        "target": "cs1-n1",
        "sourceLabel": "Prod-Infra",
        "targetLabel": "N1: Web Server",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "Node",
        "description": "Prod-Infra madeBy N1: Web Server.",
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
        "id": "cs1-n1-hasNodeType-nt",
        "label": "hasNodeType",
        "name": "hasNodeType",
        "kind": "relationship",
        "source": "cs1-n1",
        "target": "cs1-nt",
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
        "id": "cs1-n1-runsApp-jbi",
        "label": "runsApp",
        "name": "runsApp",
        "kind": "relationship",
        "source": "cs1-n1",
        "target": "cs1-jbi",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "JBoss Server Instance",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "N1: Web Server runsApp JBoss Server Instance.",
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
        "id": "cs1-jbi-uses-port",
        "label": "uses",
        "name": "uses",
        "kind": "relationship",
        "source": "cs1-jbi",
        "target": "cs1-port",
        "sourceLabel": "JBoss Server Instance",
        "targetLabel": "8080/TCP",
        "sourceMetamodelEntity": "ApplicationInstance",
        "targetMetamodelEntity": "Port",
        "description": "JBoss Server Instance uses 8080/TCP.",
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
        "id": "cs1-n1-hostsResource-data",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs1-n1",
        "target": "cs1-data",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "Client Data",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Asset",
        "description": "N1: Web Server hostsResource Client Data.",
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
        "id": "cs1-n1-runsOS-osi",
        "label": "runsOS",
        "name": "runsOS",
        "kind": "relationship",
        "source": "cs1-n1",
        "target": "cs1-osi",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "Windows Server Instance",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "OSInstance",
        "description": "N1: Web Server runsOS Windows Server Instance.",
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
        "id": "cs1-jbi-instanceOf-jb",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs1-jbi",
        "target": "cs1-jb",
        "sourceLabel": "JBoss Server Instance",
        "targetLabel": "JBoss Server",
        "sourceMetamodelEntity": "ApplicationInstance",
        "targetMetamodelEntity": "Application",
        "description": "JBoss Server Instance instanceOf JBoss Server.",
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
        "id": "cs1-osi-instanceOf-os",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs1-osi",
        "target": "cs1-os",
        "sourceLabel": "Windows Server Instance",
        "targetLabel": "Windows Server",
        "sourceMetamodelEntity": "OSInstance",
        "targetMetamodelEntity": "OS",
        "description": "Windows Server Instance instanceOf Windows Server.",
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
        "id": "cs1-jv-affects-jb",
        "label": "affects",
        "name": "affects",
        "kind": "relationship",
        "source": "cs1-jv",
        "target": "cs1-jb",
        "sourceLabel": "JBoss Vulnerability",
        "targetLabel": "JBoss Server",
        "sourceMetamodelEntity": "SoftwareVulnerability",
        "targetMetamodelEntity": "Application",
        "description": "JBoss Vulnerability affects JBoss Server.",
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
        "id": "cs1-n1-exposesPort-port",
        "label": "exposesPort",
        "name": "exposesPort",
        "kind": "relationship",
        "source": "cs1-n1",
        "target": "cs1-port",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "8080/TCP",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Port",
        "description": "N1: Web Server exposesPort 8080/TCP.",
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
        "id": "cs1-n1-isDestination-conn",
        "label": "isDestination",
        "name": "isDestination",
        "kind": "relationship",
        "source": "cs1-n1",
        "target": "cs1-conn",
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
        "id": "cs1-conn-hasDestinationPort-port",
        "label": "hasDestinationPort",
        "name": "hasDestinationPort",
        "kind": "relationship",
        "source": "cs1-conn",
        "target": "cs1-port",
        "sourceLabel": "Internet -> N1",
        "targetLabel": "8080/TCP",
        "sourceMetamodelEntity": "Connection",
        "targetMetamodelEntity": "Port",
        "description": "Internet -> N1 hasDestinationPort 8080/TCP.",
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
        "id": "cs1-actor-hasExpertise-exp",
        "label": "hasExpertise",
        "name": "hasExpertise",
        "kind": "relationship",
        "source": "cs1-actor",
        "target": "cs1-exp",
        "sourceLabel": "APT20",
        "targetLabel": "Expert",
        "sourceMetamodelEntity": "ThreatActor",
        "targetMetamodelEntity": "Expertise",
        "description": "APT20 hasExpertise Expert.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..1",
        "cardinality": "ThreatActor 0..* — 0..1 Expertise",
        "metamodelRelationship": "ThreatActor hasExpertise Expertise",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "cs1-actor-relatedTo-adv",
        "label": "relatedTo",
        "name": "relatedTo",
        "kind": "relationship",
        "source": "cs1-actor",
        "target": "cs1-adv",
        "sourceLabel": "APT20",
        "targetLabel": "China-backed Group",
        "sourceMetamodelEntity": "ThreatActor",
        "targetMetamodelEntity": "Adversary",
        "description": "APT20 relatedTo China-backed Group.",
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
        "id": "cs1-adv-hasAdversaryType-advt",
        "label": "hasAdversaryType",
        "name": "hasAdversaryType",
        "kind": "relationship",
        "source": "cs1-adv",
        "target": "cs1-advt",
        "sourceLabel": "China-backed Group",
        "targetLabel": "State-sponsored actor",
        "sourceMetamodelEntity": "Adversary",
        "targetMetamodelEntity": "AdversaryType",
        "description": "China-backed Group hasAdversaryType State-sponsored actor.",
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
        "id": "cs1-actor-initiates-threat",
        "label": "initiates",
        "name": "initiates",
        "kind": "relationship",
        "source": "cs1-actor",
        "target": "cs1-threat",
        "sourceLabel": "APT20",
        "targetLabel": "Attack against Organization",
        "sourceMetamodelEntity": "ThreatActor",
        "targetMetamodelEntity": "Threat",
        "description": "APT20 initiates Attack against Organization.",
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
        "id": "cs1-threat-partOf-camp",
        "label": "partOf",
        "name": "partOf",
        "kind": "relationship",
        "source": "cs1-threat",
        "target": "cs1-camp",
        "sourceLabel": "Attack against Organization",
        "targetLabel": "Operation Wocao",
        "sourceMetamodelEntity": "Threat",
        "targetMetamodelEntity": "Campaign",
        "description": "Attack against Organization partOf Operation Wocao.",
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
        "id": "cs1-camp-focusesOn-fin",
        "label": "focusesOn",
        "name": "focusesOn",
        "kind": "relationship",
        "source": "cs1-camp",
        "target": "cs1-fin",
        "sourceLabel": "Operation Wocao",
        "targetLabel": "Finance",
        "sourceMetamodelEntity": "Campaign",
        "targetMetamodelEntity": "Sector",
        "description": "Operation Wocao focusesOn Finance.",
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
        "id": "cs1-camp-focusesOn-de",
        "label": "focusesOn",
        "name": "focusesOn",
        "kind": "relationship",
        "source": "cs1-camp",
        "target": "cs1-de",
        "sourceLabel": "Operation Wocao",
        "targetLabel": "Germany",
        "sourceMetamodelEntity": "Campaign",
        "targetMetamodelEntity": "HomeCountry",
        "description": "Operation Wocao focusesOn Germany.",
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
        "id": "cs1-threat-startsWith-ts1",
        "label": "startsWith",
        "name": "startsWith",
        "kind": "relationship",
        "source": "cs1-threat",
        "target": "cs1-ts1",
        "sourceLabel": "Attack against Organization",
        "targetLabel": "TS1: Active Recon",
        "sourceMetamodelEntity": "Threat",
        "targetMetamodelEntity": "ThreatStep",
        "description": "Attack against Organization startsWith TS1: Active Recon.",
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
        "id": "cs1-ts1-followedBy-ts2",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs1-ts1",
        "target": "cs1-ts2",
        "sourceLabel": "TS1: Active Recon",
        "targetLabel": "TS2: Exploit JBoss Vulnerability",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS1: Active Recon followedBy TS2: Exploit JBoss Vulnerability.",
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
        "id": "cs1-ts2-followedBy-ts3",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs1-ts2",
        "target": "cs1-ts3",
        "sourceLabel": "TS2: Exploit JBoss Vulnerability",
        "targetLabel": "TS3: Upload Webshell",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS2: Exploit JBoss Vulnerability followedBy TS3: Upload Webshell.",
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
        "id": "cs1-ts3-followedBy-ts4",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs1-ts3",
        "target": "cs1-ts4",
        "sourceLabel": "TS3: Upload Webshell",
        "targetLabel": "TS4: Custom Backdoor",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS3: Upload Webshell followedBy TS4: Custom Backdoor.",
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
        "id": "cs1-ts4-followedBy-ts5",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "cs1-ts4",
        "target": "cs1-ts5",
        "sourceLabel": "TS4: Custom Backdoor",
        "targetLabel": "TS5: Collect Client Data",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "TS4: Custom Backdoor followedBy TS5: Collect Client Data.",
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
        "id": "cs1-ts1-implements-t1",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs1-ts1",
        "target": "cs1-t1",
        "sourceLabel": "TS1: Active Recon",
        "targetLabel": "T1595",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS1: Active Recon implements T1595.",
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
        "id": "cs1-ts2-implements-t2",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs1-ts2",
        "target": "cs1-t2",
        "sourceLabel": "TS2: Exploit JBoss Vulnerability",
        "targetLabel": "T1190",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS2: Exploit JBoss Vulnerability implements T1190.",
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
        "id": "cs1-ts3-implements-t3",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs1-ts3",
        "target": "cs1-t3",
        "sourceLabel": "TS3: Upload Webshell",
        "targetLabel": "T1505.003",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS3: Upload Webshell implements T1505.003.",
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
        "id": "cs1-ts4-implements-t4",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs1-ts4",
        "target": "cs1-t4",
        "sourceLabel": "TS4: Custom Backdoor",
        "targetLabel": "T1059.001",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS4: Custom Backdoor implements T1059.001.",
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
        "id": "cs1-ts5-implements-t5",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "cs1-ts5",
        "target": "cs1-t5",
        "sourceLabel": "TS5: Collect Client Data",
        "targetLabel": "T1005",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "TS5: Collect Client Data implements T1005.",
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
        "id": "cs1-ts2-exploits-jv",
        "label": "exploits",
        "name": "exploits",
        "kind": "relationship",
        "source": "cs1-ts2",
        "target": "cs1-jv",
        "sourceLabel": "TS2: Exploit JBoss Vulnerability",
        "targetLabel": "JBoss Vulnerability",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "SoftwareVulnerability",
        "description": "TS2: Exploit JBoss Vulnerability exploits JBoss Vulnerability.",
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
        "id": "cs1-t2-exploitsVulnerability-jv",
        "label": "exploitsVulnerability",
        "name": "exploitsVulnerability",
        "kind": "relationship",
        "source": "cs1-t2",
        "target": "cs1-jv",
        "sourceLabel": "T1190",
        "targetLabel": "JBoss Vulnerability",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "SoftwareVulnerability",
        "description": "T1190 exploitsVulnerability JBoss Vulnerability.",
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
        "id": "cs1-ts2-targetsResource-jbi",
        "label": "targetsResource",
        "name": "targetsResource",
        "kind": "relationship",
        "source": "cs1-ts2",
        "target": "cs1-jbi",
        "sourceLabel": "TS2: Exploit JBoss Vulnerability",
        "targetLabel": "JBoss Server Instance",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "TS2: Exploit JBoss Vulnerability targetsResource JBoss Server Instance. Inferred from the match of the feasible step.",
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
        "id": "cs1-ts2-employs-jexi",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "cs1-ts2",
        "target": "cs1-jexi",
        "sourceLabel": "TS2: Exploit JBoss Vulnerability",
        "targetLabel": "JexBoss Instance",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "TS2: Exploit JBoss Vulnerability employs JexBoss Instance.",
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
        "id": "cs1-jexi-instanceOf-jex",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs1-jexi",
        "target": "cs1-jex",
        "sourceLabel": "JexBoss Instance",
        "targetLabel": "JexBoss",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "JexBoss Instance instanceOf JexBoss.",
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
        "id": "cs1-ts4-employs-psi",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "cs1-ts4",
        "target": "cs1-psi",
        "sourceLabel": "TS4: Custom Backdoor",
        "targetLabel": "PowerShell Instance",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "TS4: Custom Backdoor employs PowerShell Instance.",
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
        "id": "cs1-psi-instanceOf-ps",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs1-psi",
        "target": "cs1-ps",
        "sourceLabel": "PowerShell Instance",
        "targetLabel": "PowerShell",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "PowerShell Instance instanceOf PowerShell.",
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
        "id": "cs1-psi-deploys-xsi",
        "label": "deploys",
        "name": "deploys",
        "kind": "relationship",
        "source": "cs1-psi",
        "target": "cs1-xsi",
        "sourceLabel": "PowerShell Instance",
        "targetLabel": "XServer Instance",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "PowerShell Instance deploys XServer Instance.",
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
        "id": "cs1-ts5-employs-xsi",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "cs1-ts5",
        "target": "cs1-xsi",
        "sourceLabel": "TS5: Collect Client Data",
        "targetLabel": "XServer Instance",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "TS5: Collect Client Data employs XServer Instance.",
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
        "id": "cs1-xsi-instanceOf-xs",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "cs1-xsi",
        "target": "cs1-xs",
        "sourceLabel": "XServer Instance",
        "targetLabel": "XServer",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "XServer Instance instanceOf XServer.",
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
        "id": "cs1-ts5-targetsResource-data",
        "label": "targetsResource",
        "name": "targetsResource",
        "kind": "relationship",
        "source": "cs1-ts5",
        "target": "cs1-data",
        "sourceLabel": "TS5: Collect Client Data",
        "targetLabel": "Client Data",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "Asset",
        "description": "TS5: Collect Client Data targetsResource Client Data. Inferred from the match of the feasible step.",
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
        "id": "cs1-ts5-compromises-asr",
        "label": "compromises",
        "name": "compromises",
        "kind": "relationship",
        "source": "cs1-ts5",
        "target": "cs1-asr",
        "sourceLabel": "TS5: Collect Client Data",
        "targetLabel": "ASR1: Client data must remain confidential",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "TS5: Collect Client Data compromises ASR1: Client data must remain confidential. Inferred from the match of the feasible step.",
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
        "id": "cs1-t5-violates-conf",
        "label": "violates",
        "name": "violates",
        "kind": "relationship",
        "source": "cs1-t5",
        "target": "cs1-conf",
        "sourceLabel": "T1005",
        "targetLabel": "Confidentiality",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "T1005 violates Confidentiality.",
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
        "id": "cs1-infra-usedBy-u1",
        "label": "usedBy",
        "name": "usedBy",
        "kind": "relationship",
        "source": "cs1-infra",
        "target": "cs1-u1",
        "sourceLabel": "Prod-Infra",
        "targetLabel": "U1: Employee",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "User",
        "description": "Prod-Infra usedBy U1: Employee.",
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
        "id": "cs1-u1-hasUserType-ut",
        "label": "hasUserType",
        "name": "hasUserType",
        "kind": "relationship",
        "source": "cs1-u1",
        "target": "cs1-ut",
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
        "id": "cs1-n1-hostsResource-jbi",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs1-n1",
        "target": "cs1-jbi",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "JBoss Server Instance",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "N1: Web Server hostsResource JBoss Server Instance.",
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
        "id": "cs1-n1-hostsResource-osi",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "cs1-n1",
        "target": "cs1-osi",
        "sourceLabel": "N1: Web Server",
        "targetLabel": "Windows Server Instance",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "OSInstance",
        "description": "N1: Web Server hostsResource Windows Server Instance.",
        "sourceCardinality": "1..*",
        "targetCardinality": "1..*",
        "cardinality": "Node 1..* — 1..* Resource",
        "metamodelRelationship": "Node hostsResource Resource",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    }
  ]
};
