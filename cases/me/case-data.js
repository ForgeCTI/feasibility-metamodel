const caseData = {
  "metadata": {
    "id": "me",
    "title": "Motivating example — Star Blizzard credential phishing",
    "shortTitle": "Star Blizzard credential phishing",
    "description": "Inspired by the spear-phishing campaigns of Star Blizzard against NATO members, the motivating example models an organization operating in the defence sector in the United Kingdom, whose mail server hosts inbox emails protected by a confidentiality requirement. The threat actor sends a PDF with a malicious link (TS1), steals the session cookie of the victim's mailbox account through an EvilGinx adversary-in-the-middle proxy (TS2), and exfiltrates the inbox emails (TS3). In variant A, the mailbox account is protected by OTP-based MFA, which the proxy can relay, so all steps are feasible; in variant B, it is protected by phishing-resistant MFA, which counters this procedure, so TS2 and TS3 are not feasible.",
    "references": [
      "https://www.ncsc.gov.uk/files/Advisory-Russian-FSB-cyber-actor-star-blizzard-continues-worldwide-spear-sphishing-campaigns.pdf",
      "https://attack.mitre.org/groups/G1033/",
      "https://evilginx.com/"
    ],
    "subtitle": "Instance of the metamodel (paper, Section 3.7; Supplementary Material, Section S3). Click a threat step to inspect its precondition and feasibility outcome in variants A and B.",
    "source": "Paper, Section 3.7 (Tables 1 and 2); Supplementary Material, Section S3",
    "determinants": [],
    "patterns": [],
    "variant": {
      "description": "The mailbox account is protected by phishing-resistant MFA instead of OTP-based MFA (variant B); the accounts of the user are declared complete",
      "affectedStep": "TS2 (T1539)",
      "outcome": "Not feasible",
      "changedSteps": 2,
      "explanation": "A security control whose type counters the adversary-in-the-middle procedure of T1539 protects the account"
    },
    "originalLabel": "Variant A (OTP-based MFA)",
    "variantLabel": "Variant B (phishing-resistant MFA)",
    "originalShort": "A",
    "variantShort": "B",
    "steps": [
      {
        "step": "TS1",
        "technique": "T1566.001",
        "precondition": "A user affected by a phishing-related human vulnerability has an account through which the lure can be delivered",
        "satisfyingEntities": "Victim user, Phishing susceptibility, Mailbox account",
        "original": "feasible",
        "variant": "feasible"
      },
      {
        "step": "TS2",
        "technique": "T1539",
        "precondition": "TS1 is feasible and exploits a human vulnerability affecting a user who has an account that is not protected by a control whose type counters the adversary-in-the-middle procedure of T1539",
        "satisfyingEntities": "Victim user, Mailbox account, MFA on mailbox account",
        "original": "feasible",
        "variant": "not-feasible"
      },
      {
        "step": "TS3",
        "technique": "T1114.002",
        "precondition": "TS2 is feasible on an account granting access to the targeted resource; the resource is hosted on a node reachable from the Internet through an inbound connection",
        "satisfyingEntities": "Mailbox account, Mailbox emails, Mail server, inbound connection on 443/TCP",
        "original": "feasible",
        "variant": "not-feasible"
      }
    ]
  },
  "nodes": [
    {
      "data": {
        "id": "me-pl-user",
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
        "x": 1296,
        "y": 377
      }
    },
    {
      "data": {
        "id": "me-org",
        "name": "OurOrg",
        "label": "OurOrg",
        "metamodelEntity": "Organization",
        "description": "OurOrg is an instance of the Organization entity. The administrative domain under analysis. It manages one or more infrastructures, defines the business requirements that must be guaranteed, operates in one or more economic sectors, and is based in at least one country.",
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
            "id": "me-org-basedIn-uk",
            "label": "basedIn",
            "name": "basedIn",
            "kind": "relationship",
            "source": "me-org",
            "target": "me-uk",
            "sourceLabel": "OurOrg",
            "targetLabel": "United Kingdom",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "HomeCountry",
            "description": "OurOrg basedIn United Kingdom.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* HomeCountry",
            "metamodelRelationship": "Organization basedIn HomeCountry",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-org-operatesIn-sector",
            "label": "operatesIn",
            "name": "operatesIn",
            "kind": "relationship",
            "source": "me-org",
            "target": "me-sector",
            "sourceLabel": "OurOrg",
            "targetLabel": "Defence",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Sector",
            "description": "OurOrg operatesIn Defence.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* Sector",
            "metamodelRelationship": "Organization operatesIn Sector",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-org-hasBusinessRequirement-br",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "me-org",
            "target": "me-br",
            "sourceLabel": "OurOrg",
            "targetLabel": "Mission content not disclosed",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "OurOrg hasBusinessRequirement Mission content not disclosed.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Organization 1 — 1..* BusinessRequirement",
            "metamodelRelationship": "Organization hasBusinessRequirement BusinessRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-org-manages-infra",
            "label": "manages",
            "name": "manages",
            "kind": "relationship",
            "source": "me-org",
            "target": "me-infra",
            "sourceLabel": "OurOrg",
            "targetLabel": "Prod. infrastructure",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Infrastructure",
            "description": "OurOrg manages Prod. infrastructure.",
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
        "x": 1218,
        "y": 1293
      }
    },
    {
      "data": {
        "id": "me-uk",
        "name": "United Kingdom",
        "label": "United Kingdom",
        "metamodelEntity": "HomeCountry",
        "description": "United Kingdom is an instance of the HomeCountry entity. Country in which the organization is based (e.g., the UK). Matched against the countries on which a campaign focuses to assess campaign relevance.",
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
            "id": "me-uk-partOf-nato",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "me-uk",
            "target": "me-nato",
            "sourceLabel": "United Kingdom",
            "targetLabel": "NATO",
            "sourceMetamodelEntity": "HomeCountry",
            "targetMetamodelEntity": "InternationalBody",
            "description": "United Kingdom partOf NATO.",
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
            "id": "me-org-basedIn-uk",
            "label": "basedIn",
            "name": "basedIn",
            "kind": "relationship",
            "source": "me-org",
            "target": "me-uk",
            "sourceLabel": "OurOrg",
            "targetLabel": "United Kingdom",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "HomeCountry",
            "description": "OurOrg basedIn United Kingdom.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* HomeCountry",
            "metamodelRelationship": "Organization basedIn HomeCountry",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-camp-focusesOn-uk",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "me-camp",
            "target": "me-uk",
            "sourceLabel": "Spear-phishing vs. NATO members",
            "targetLabel": "United Kingdom",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "HomeCountry",
            "description": "Spear-phishing vs. NATO members focusesOn United Kingdom.",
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
        "x": 1389,
        "y": 1537
      }
    },
    {
      "data": {
        "id": "me-nato",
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
            "id": "me-uk-partOf-nato",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "me-uk",
            "target": "me-nato",
            "sourceLabel": "United Kingdom",
            "targetLabel": "NATO",
            "sourceMetamodelEntity": "HomeCountry",
            "targetMetamodelEntity": "InternationalBody",
            "description": "United Kingdom partOf NATO.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..*",
            "cardinality": "HomeCountry 1..* — 0..* InternationalBody",
            "metamodelRelationship": "HomeCountry partOf InternationalBody",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-camp-focusesOn-nato",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "me-camp",
            "target": "me-nato",
            "sourceLabel": "Spear-phishing vs. NATO members",
            "targetLabel": "NATO",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "InternationalBody",
            "description": "Spear-phishing vs. NATO members focusesOn NATO.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* InternationalBody",
            "metamodelRelationship": "Campaign focusesOn InternationalBody",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1435,
        "y": 1780
      }
    },
    {
      "data": {
        "id": "me-sector",
        "name": "Defence",
        "label": "Defence",
        "metamodelEntity": "Sector",
        "description": "Defence is an instance of the Sector entity. Economic sector in which the organization operates (e.g., defense, finance). Matched against the sectors on which a campaign focuses to assess campaign relevance (determinant D1).",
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
            "id": "me-org-operatesIn-sector",
            "label": "operatesIn",
            "name": "operatesIn",
            "kind": "relationship",
            "source": "me-org",
            "target": "me-sector",
            "sourceLabel": "OurOrg",
            "targetLabel": "Defence",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Sector",
            "description": "OurOrg operatesIn Defence.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Organization 0..* — 1..* Sector",
            "metamodelRelationship": "Organization operatesIn Sector",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-camp-focusesOn-sector",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "me-camp",
            "target": "me-sector",
            "sourceLabel": "Spear-phishing vs. NATO members",
            "targetLabel": "Defence",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "Sector",
            "description": "Spear-phishing vs. NATO members focusesOn Defence.",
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
        "x": 1273,
        "y": 1523
      }
    },
    {
      "data": {
        "id": "me-br",
        "name": "Mission content not disclosed",
        "label": "Mission content not disclosed",
        "metamodelEntity": "BusinessRequirement",
        "description": "Mission content not disclosed is an instance of the BusinessRequirement entity. Mission-critical requirement that the organization must guarantee (e.g., the confidentiality of the attachments and emails stored in users' inboxes). It drives one or more asset security requirements.",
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
            "id": "me-br-drivesSecurityRequirement-asr",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "me-br",
            "target": "me-asr",
            "sourceLabel": "Mission content not disclosed",
            "targetLabel": "Confidentiality of emails",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Mission content not disclosed drivesSecurityRequirement Confidentiality of emails.",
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
            "id": "me-org-hasBusinessRequirement-br",
            "label": "hasBusinessRequirement",
            "name": "hasBusinessRequirement",
            "kind": "relationship",
            "source": "me-org",
            "target": "me-br",
            "sourceLabel": "OurOrg",
            "targetLabel": "Mission content not disclosed",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "BusinessRequirement",
            "description": "OurOrg hasBusinessRequirement Mission content not disclosed.",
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
        "x": 1498,
        "y": 1125
      }
    },
    {
      "data": {
        "id": "me-asr",
        "name": "Confidentiality of emails",
        "label": "Confidentiality of emails",
        "metamodelEntity": "AssetSecurityRequirement",
        "description": "Confidentiality of emails is an instance of the AssetSecurityRequirement entity. Application of a security requirement (confidentiality, integrity, or availability) to a mission-critical resource, i.e., an asset. Threat steps may compromise it, which links feasible steps to the business requirements they threaten (determinant D7, pattern P4).",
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
            "id": "me-asr-implementationOf-conf",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "me-asr",
            "target": "me-conf",
            "sourceLabel": "Confidentiality of emails",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "Confidentiality of emails implementationOf Confidentiality.",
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
            "id": "me-br-drivesSecurityRequirement-asr",
            "label": "drivesSecurityRequirement",
            "name": "drivesSecurityRequirement",
            "kind": "relationship",
            "source": "me-br",
            "target": "me-asr",
            "sourceLabel": "Mission content not disclosed",
            "targetLabel": "Confidentiality of emails",
            "sourceMetamodelEntity": "BusinessRequirement",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Mission content not disclosed drivesSecurityRequirement Confidentiality of emails.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "BusinessRequirement 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "BusinessRequirement drivesSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-emails-hasSecurityRequirement-asr",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "me-emails",
            "target": "me-asr",
            "sourceLabel": "Mailbox emails and attachments",
            "targetLabel": "Confidentiality of emails",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Mailbox emails and attachments hasSecurityRequirement Confidentiality of emails.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Asset 1 — 1..* AssetSecurityRequirement",
            "metamodelRelationship": "Asset hasSecurityRequirement AssetSecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ts3-compromises-asr",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "me-ts3",
            "target": "me-asr",
            "sourceLabel": "Exfiltrate inbox emails",
            "targetLabel": "Confidentiality of emails",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Exfiltrate inbox emails compromises Confidentiality of emails. Inferred from the match of the feasible step.",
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
        "x": 1660,
        "y": 839
      }
    },
    {
      "data": {
        "id": "me-conf",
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
            "id": "me-asr-implementationOf-conf",
            "label": "implementationOf",
            "name": "implementationOf",
            "kind": "relationship",
            "source": "me-asr",
            "target": "me-conf",
            "sourceLabel": "Confidentiality of emails",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "AssetSecurityRequirement",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "Confidentiality of emails implementationOf Confidentiality.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AssetSecurityRequirement 0..* — 1 SecurityRequirement",
            "metamodelRelationship": "AssetSecurityRequirement implementationOf SecurityRequirement",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ttp3-violates-conf",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "me-ttp3",
            "target": "me-conf",
            "sourceLabel": "T1114.002",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1114.002 violates Confidentiality.",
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
        "x": 1844,
        "y": 558
      }
    },
    {
      "data": {
        "id": "me-infra",
        "name": "Prod. infrastructure",
        "label": "Prod. infrastructure",
        "metamodelEntity": "Infrastructure",
        "description": "Prod. infrastructure is an instance of the Infrastructure entity. A technical environment managed by the organization (e.g., production or development). It aggregates the nodes it is made of and the users who use it.",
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
            "id": "me-infra-madeBy-ws",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "me-infra",
            "target": "me-ws",
            "sourceLabel": "Prod. infrastructure",
            "targetLabel": "Workstation",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Prod. infrastructure madeBy Workstation.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-infra-madeBy-ms",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "me-infra",
            "target": "me-ms",
            "sourceLabel": "Prod. infrastructure",
            "targetLabel": "Mail server",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Prod. infrastructure madeBy Mail server.",
            "sourceCardinality": "1",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1 — 1..* Node",
            "metamodelRelationship": "Infrastructure madeBy Node",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-infra-usedBy-user",
            "label": "usedBy",
            "name": "usedBy",
            "kind": "relationship",
            "source": "me-infra",
            "target": "me-user",
            "sourceLabel": "Prod. infrastructure",
            "targetLabel": "Victim user",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "User",
            "description": "Prod. infrastructure usedBy Victim user.",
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
            "id": "me-org-manages-infra",
            "label": "manages",
            "name": "manages",
            "kind": "relationship",
            "source": "me-org",
            "target": "me-infra",
            "sourceLabel": "OurOrg",
            "targetLabel": "Prod. infrastructure",
            "sourceMetamodelEntity": "Organization",
            "targetMetamodelEntity": "Infrastructure",
            "description": "OurOrg manages Prod. infrastructure.",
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
        "x": 1046,
        "y": 1061
      }
    },
    {
      "data": {
        "id": "me-user",
        "name": "Victim user",
        "label": "Victim user",
        "metamodelEntity": "User",
        "description": "Victim user is an instance of the User entity. Human actor who uses the infrastructure, such as an employee, and authenticates through accounts. A user may have several accounts.",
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
            "id": "me-user-hasAccount-macc",
            "label": "hasAccount",
            "name": "hasAccount",
            "kind": "relationship",
            "source": "me-user",
            "target": "me-macc",
            "sourceLabel": "Victim user",
            "targetLabel": "Mailbox account",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Account",
            "description": "Victim user hasAccount Mailbox account.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "User 1 — 0..* Account",
            "metamodelRelationship": "User hasAccount Account",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-user-hasUserType-ut",
            "label": "hasUserType",
            "name": "hasUserType",
            "kind": "relationship",
            "source": "me-user",
            "target": "me-ut",
            "sourceLabel": "Victim user",
            "targetLabel": "Employee",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "UserType",
            "description": "Victim user hasUserType Employee.",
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
            "id": "me-infra-usedBy-user",
            "label": "usedBy",
            "name": "usedBy",
            "kind": "relationship",
            "source": "me-infra",
            "target": "me-user",
            "sourceLabel": "Prod. infrastructure",
            "targetLabel": "Victim user",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "User",
            "description": "Prod. infrastructure usedBy Victim user.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Infrastructure 1..* — 1..* User",
            "metamodelRelationship": "Infrastructure usedBy User",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-hv-affects-user",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "me-hv",
            "target": "me-user",
            "sourceLabel": "Phishing susceptibility",
            "targetLabel": "Victim user",
            "sourceMetamodelEntity": "HumanVulnerability",
            "targetMetamodelEntity": "User",
            "description": "Phishing susceptibility affects Victim user.",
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
        "x": 1395,
        "y": 941
      }
    },
    {
      "data": {
        "id": "me-ws",
        "name": "Workstation",
        "label": "Workstation",
        "metamodelEntity": "Node",
        "description": "Workstation is an instance of the Node entity. Addressable computational or networked unit, such as a host, virtual machine, or container. It hosts resources, exposes ports, runs an operating system instance, and is the source or destination of connections. An attacker foothold on a node is not a separate fact: it follows from the feasible threat steps whose matches include the node.",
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
            "id": "me-ws-runsApp-client",
            "label": "runsApp",
            "name": "runsApp",
            "kind": "relationship",
            "source": "me-ws",
            "target": "me-client",
            "sourceLabel": "Workstation",
            "targetLabel": "Mail client",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "Workstation runsApp Mail client.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "metamodelRelationship": "Node runsApp ApplicationInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ws-hostsResource-client",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "me-ws",
            "target": "me-client",
            "sourceLabel": "Workstation",
            "targetLabel": "Mail client",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "Workstation hostsResource Mail client.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ws-hasNodeType-wst",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "me-ws",
            "target": "me-wst",
            "sourceLabel": "Workstation",
            "targetLabel": "Workstation",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "Workstation hasNodeType Workstation.",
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
            "id": "me-infra-madeBy-ws",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "me-infra",
            "target": "me-ws",
            "sourceLabel": "Prod. infrastructure",
            "targetLabel": "Workstation",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Prod. infrastructure madeBy Workstation.",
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
        "x": 723,
        "y": 1197
      }
    },
    {
      "data": {
        "id": "me-ms",
        "name": "Mail server",
        "label": "Mail server",
        "metamodelEntity": "Node",
        "description": "Mail server is an instance of the Node entity. Addressable computational or networked unit, such as a host, virtual machine, or container. It hosts resources, exposes ports, runs an operating system instance, and is the source or destination of connections. An attacker foothold on a node is not a separate fact: it follows from the feasible threat steps whose matches include the node.",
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
            "id": "me-ms-isDestination-conn",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "me-ms",
            "target": "me-conn",
            "sourceLabel": "Mail server",
            "targetLabel": "Internet -> MS",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "Mail server isDestination Internet -> MS.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Connection",
            "metamodelRelationship": "Node isDestination Connection",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ms-exposesPort-port",
            "label": "exposesPort",
            "name": "exposesPort",
            "kind": "relationship",
            "source": "me-ms",
            "target": "me-port",
            "sourceLabel": "Mail server",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Port",
            "description": "Mail server exposesPort 443/TCP.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Port",
            "metamodelRelationship": "Node exposesPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ms-runsApp-msvc",
            "label": "runsApp",
            "name": "runsApp",
            "kind": "relationship",
            "source": "me-ms",
            "target": "me-msvc",
            "sourceLabel": "Mail server",
            "targetLabel": "Mail service",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "Mail server runsApp Mail service.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "metamodelRelationship": "Node runsApp ApplicationInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ms-hostsResource-msvc",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "me-ms",
            "target": "me-msvc",
            "sourceLabel": "Mail server",
            "targetLabel": "Mail service",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "Mail server hostsResource Mail service.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ms-hasNodeType-srv",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "me-ms",
            "target": "me-srv",
            "sourceLabel": "Mail server",
            "targetLabel": "Mail server",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "Mail server hasNodeType Mail server.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Node 0..* — 1 NodeType",
            "metamodelRelationship": "Node hasNodeType NodeType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ms-hostsResource-emails",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "me-ms",
            "target": "me-emails",
            "sourceLabel": "Mail server",
            "targetLabel": "Mailbox emails and attachments",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "Mail server hostsResource Mailbox emails and attachments.",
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
            "id": "me-infra-madeBy-ms",
            "label": "madeBy",
            "name": "madeBy",
            "kind": "relationship",
            "source": "me-infra",
            "target": "me-ms",
            "sourceLabel": "Prod. infrastructure",
            "targetLabel": "Mail server",
            "sourceMetamodelEntity": "Infrastructure",
            "targetMetamodelEntity": "Node",
            "description": "Prod. infrastructure madeBy Mail server.",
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
        "x": 1055,
        "y": 794
      }
    },
    {
      "data": {
        "id": "me-conn",
        "name": "Internet -> MS",
        "label": "Internet -> MS",
        "metamodelEntity": "Connection",
        "description": "Internet -> MS is an instance of the Connection entity. Logical communication between endpoints, defining reachability. Each connection has a destination port and a scope: an internal connection links two nodes of the infrastructure; an inbound connection has only a destination node and represents reachability from outside (e.g., the Internet); an outbound connection has only a source node and represents the ability to reach external endpoints. The boundary of the infrastructure is therefore represented without a dedicated entity: an exposed port is reachable from outside only if an inbound connection targets it.",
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
            "id": "me-conn-hasDestinationPort-port",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "me-conn",
            "target": "me-port",
            "sourceLabel": "Internet -> MS",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "Internet -> MS hasDestinationPort 443/TCP.",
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
            "id": "me-ms-isDestination-conn",
            "label": "isDestination",
            "name": "isDestination",
            "kind": "relationship",
            "source": "me-ms",
            "target": "me-conn",
            "sourceLabel": "Mail server",
            "targetLabel": "Internet -> MS",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Connection",
            "description": "Mail server isDestination Internet -> MS.",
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
        "x": 983,
        "y": 573
      }
    },
    {
      "data": {
        "id": "me-msvc",
        "name": "Mail service",
        "label": "Mail service",
        "metamodelEntity": "ApplicationInstance",
        "description": "Mail service is an instance of the ApplicationInstance entity. Specific installed or deployed instance of an application (e.g., the mail client running on a workstation, a JBoss server on a web server). The fact that a software vulnerability affects it is inferred by matching affected versions against the inventory.",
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
            "id": "me-msvc-uses-port",
            "label": "uses",
            "name": "uses",
            "kind": "relationship",
            "source": "me-msvc",
            "target": "me-port",
            "sourceLabel": "Mail service",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Port",
            "description": "Mail service uses 443/TCP.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "ApplicationInstance 0..1 — 0..* Port",
            "metamodelRelationship": "ApplicationInstance uses Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-msvc-instanceOf-mapp",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "me-msvc",
            "target": "me-mapp",
            "sourceLabel": "Mail service",
            "targetLabel": "Mail server software",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Application",
            "description": "Mail service instanceOf Mail server software.",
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
            "id": "me-ms-runsApp-msvc",
            "label": "runsApp",
            "name": "runsApp",
            "kind": "relationship",
            "source": "me-ms",
            "target": "me-msvc",
            "sourceLabel": "Mail server",
            "targetLabel": "Mail service",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "Mail server runsApp Mail service.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "metamodelRelationship": "Node runsApp ApplicationInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ms-hostsResource-msvc",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "me-ms",
            "target": "me-msvc",
            "sourceLabel": "Mail server",
            "targetLabel": "Mail service",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "Mail server hostsResource Mail service.",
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
        "x": 799,
        "y": 562
      }
    },
    {
      "data": {
        "id": "me-macc",
        "name": "Mailbox account",
        "label": "Mailbox account",
        "metamodelEntity": "Account",
        "description": "Mailbox account is an instance of the Account entity. Identity through which a user authenticates. Its kind (e.g., local, domain, or cloud) is an attribute, and each access it grants to a node or a resource carries a privilege level. Many attack steps target identities rather than nodes (credential phishing, reuse of valid accounts, theft of session cookies); credentials and sessions obtained by an attacker are not separate facts: they follow from the feasible threat steps whose matches include the account.",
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
            "id": "me-macc-grantsAccessTo-emails",
            "label": "grantsAccessTo",
            "name": "grantsAccessTo",
            "kind": "relationship",
            "source": "me-macc",
            "target": "me-emails",
            "sourceLabel": "Mailbox account",
            "targetLabel": "Mailbox emails and attachments",
            "sourceMetamodelEntity": "Account",
            "targetMetamodelEntity": "Asset",
            "description": "Mailbox account grantsAccessTo Mailbox emails and attachments. Privilege level: User.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Resource",
            "metamodelRelationship": "Account grantsAccessTo Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false,
            "associationClass": "me-pl-user"
          }
        ],
        "incomingRelations": [
          {
            "id": "me-user-hasAccount-macc",
            "label": "hasAccount",
            "name": "hasAccount",
            "kind": "relationship",
            "source": "me-user",
            "target": "me-macc",
            "sourceLabel": "Victim user",
            "targetLabel": "Mailbox account",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "Account",
            "description": "Victim user hasAccount Mailbox account.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "User 1 — 0..* Account",
            "metamodelRelationship": "User hasAccount Account",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-sc-protects-macc",
            "label": "protects",
            "name": "protects",
            "kind": "relationship",
            "source": "me-sc",
            "target": "me-macc",
            "sourceLabel": "MFA on mailbox account",
            "targetLabel": "Mailbox account",
            "sourceMetamodelEntity": "SecurityControl",
            "targetMetamodelEntity": "Account",
            "description": "MFA on mailbox account protects Mailbox account.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControl 0..* — 0..* Account",
            "metamodelRelationship": "SecurityControl protects Account",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1427,
        "y": 603
      }
    },
    {
      "data": {
        "id": "me-sc",
        "name": "MFA on mailbox account",
        "label": "MFA on mailbox account",
        "metamodelEntity": "SecurityControl",
        "description": "MFA on mailbox account is an instance of the SecurityControl entity. Deployed defensive measure (e.g., the multi-factor authentication enforced on the mailbox accounts). It protects nodes, users, accounts, and resources and may mitigate specific vulnerabilities. Following the open-world treatment of the paper, a control that is not represented is assumed to be absent. Its optional settings record how it is configured: a counters relation that requires some settings prevents a step only through controls that record all of them.",
        "informationClass": "instance-specific",
        "informationClassLabel": "Instance specific",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "Security tool inventory",
          "EDR and antivirus consoles",
          "IAM and authentication policies (e.g., MFA enforcement)",
          "Firewall and email-gateway configurations",
          "Security awareness program records",
          "Audit reports"
        ],
        "attributes": [],
        "outgoingRelations": [
          {
            "id": "me-sc-protects-macc",
            "label": "protects",
            "name": "protects",
            "kind": "relationship",
            "source": "me-sc",
            "target": "me-macc",
            "sourceLabel": "MFA on mailbox account",
            "targetLabel": "Mailbox account",
            "sourceMetamodelEntity": "SecurityControl",
            "targetMetamodelEntity": "Account",
            "description": "MFA on mailbox account protects Mailbox account.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "SecurityControl 0..* — 0..* Account",
            "metamodelRelationship": "SecurityControl protects Account",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-sc-instanceOf-sct",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "me-sc",
            "target": "me-sct",
            "sourceLabel": "MFA on mailbox account",
            "targetLabel": "OTP-based MFA",
            "sourceMetamodelEntity": "SecurityControl",
            "targetMetamodelEntity": "SecurityControlType",
            "description": "MFA on mailbox account instanceOf OTP-based MFA.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "SecurityControl 0..* — 1 SecurityControlType",
            "metamodelRelationship": "SecurityControl instanceOf SecurityControlType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": []
      },
      "position": {
        "x": 1554,
        "y": 337
      }
    },
    {
      "data": {
        "id": "me-sct",
        "name": "OTP-based MFA",
        "label": "OTP-based MFA",
        "metamodelEntity": "SecurityControlType",
        "description": "OTP-based MFA is an instance of the SecurityControlType entity. Generic type of security control (e.g., multi-factor authentication, phishing-resistant MFA, application control), derivable from catalogues such as MITRE D3FEND and NIST SP 800-53. A control type counters the TTPs it prevents by design, according to authoritative guidance; counters is an association class whose optional attributes restrict prevention to some procedures of the technique and to controls with some required settings. This relation drives the negative patterns of feasibility evaluation.",
        "informationClass": "generic-a-priori",
        "informationClassLabel": "Generic a priori",
        "submetamodel": "infrastructure",
        "submetamodelLabel": "Infrastructure",
        "possibleSourcesOfInformation": [
          "MITRE D3FEND",
          "NIST SP 800-53",
          "CIS Controls",
          "ISO/IEC 27002",
          "Vendor documentation of security products"
        ],
        "attributes": [],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "me-sc-instanceOf-sct",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "me-sc",
            "target": "me-sct",
            "sourceLabel": "MFA on mailbox account",
            "targetLabel": "OTP-based MFA",
            "sourceMetamodelEntity": "SecurityControl",
            "targetMetamodelEntity": "SecurityControlType",
            "description": "MFA on mailbox account instanceOf OTP-based MFA.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "SecurityControl 0..* — 1 SecurityControlType",
            "metamodelRelationship": "SecurityControl instanceOf SecurityControlType",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 1585,
        "y": 80
      }
    },
    {
      "data": {
        "id": "me-port",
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
            "id": "me-conn-hasDestinationPort-port",
            "label": "hasDestinationPort",
            "name": "hasDestinationPort",
            "kind": "relationship",
            "source": "me-conn",
            "target": "me-port",
            "sourceLabel": "Internet -> MS",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Connection",
            "targetMetamodelEntity": "Port",
            "description": "Internet -> MS hasDestinationPort 443/TCP.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "Connection 0..* — 1 Port",
            "metamodelRelationship": "Connection hasDestinationPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ms-exposesPort-port",
            "label": "exposesPort",
            "name": "exposesPort",
            "kind": "relationship",
            "source": "me-ms",
            "target": "me-port",
            "sourceLabel": "Mail server",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Port",
            "description": "Mail server exposesPort 443/TCP.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "Node 0..1 — 0..* Port",
            "metamodelRelationship": "Node exposesPort Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-msvc-uses-port",
            "label": "uses",
            "name": "uses",
            "kind": "relationship",
            "source": "me-msvc",
            "target": "me-port",
            "sourceLabel": "Mail service",
            "targetLabel": "443/TCP",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Port",
            "description": "Mail service uses 443/TCP.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "ApplicationInstance 0..1 — 0..* Port",
            "metamodelRelationship": "ApplicationInstance uses Port",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 788,
        "y": 705
      }
    },
    {
      "data": {
        "id": "me-client",
        "name": "Mail client",
        "label": "Mail client",
        "metamodelEntity": "ApplicationInstance",
        "description": "Mail client is an instance of the ApplicationInstance entity. Specific installed or deployed instance of an application (e.g., the mail client running on a workstation, a JBoss server on a web server). The fact that a software vulnerability affects it is inferred by matching affected versions against the inventory.",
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
            "id": "me-client-instanceOf-app",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "me-client",
            "target": "me-app",
            "sourceLabel": "Mail client",
            "targetLabel": "Thunderbird",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Application",
            "description": "Mail client instanceOf Thunderbird.",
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
            "id": "me-ws-runsApp-client",
            "label": "runsApp",
            "name": "runsApp",
            "kind": "relationship",
            "source": "me-ws",
            "target": "me-client",
            "sourceLabel": "Workstation",
            "targetLabel": "Mail client",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "Workstation runsApp Mail client.",
            "sourceCardinality": "1",
            "targetCardinality": "0..*",
            "cardinality": "Node 1 — 0..* ApplicationInstance",
            "metamodelRelationship": "Node runsApp ApplicationInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ws-hostsResource-client",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "me-ws",
            "target": "me-client",
            "sourceLabel": "Workstation",
            "targetLabel": "Mail client",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "ApplicationInstance",
            "description": "Workstation hostsResource Mail client.",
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
        "x": 382,
        "y": 1208
      }
    },
    {
      "data": {
        "id": "me-app",
        "name": "Thunderbird",
        "label": "Thunderbird",
        "metamodelEntity": "Application",
        "description": "Thunderbird is an instance of the Application entity. Generic application product (e.g., Thunderbird, JBoss, SharePoint, Salesforce).",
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
            "id": "me-client-instanceOf-app",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "me-client",
            "target": "me-app",
            "sourceLabel": "Mail client",
            "targetLabel": "Thunderbird",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Application",
            "description": "Mail client instanceOf Thunderbird.",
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
        "x": 80,
        "y": 1286
      }
    },
    {
      "data": {
        "id": "me-emails",
        "name": "Mailbox emails and attachments",
        "label": "Mailbox emails and attachments",
        "metamodelEntity": "Asset",
        "description": "Mailbox emails and attachments is an instance of the Asset entity. A resource with an associated asset security requirement, i.e., a mission-critical resource (e.g., the emails stored on the mail server).",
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
            "id": "me-emails-hasSecurityRequirement-asr",
            "label": "hasSecurityRequirement",
            "name": "hasSecurityRequirement",
            "kind": "relationship",
            "source": "me-emails",
            "target": "me-asr",
            "sourceLabel": "Mailbox emails and attachments",
            "targetLabel": "Confidentiality of emails",
            "sourceMetamodelEntity": "Asset",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Mailbox emails and attachments hasSecurityRequirement Confidentiality of emails.",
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
            "id": "me-macc-grantsAccessTo-emails",
            "label": "grantsAccessTo",
            "name": "grantsAccessTo",
            "kind": "relationship",
            "source": "me-macc",
            "target": "me-emails",
            "sourceLabel": "Mailbox account",
            "targetLabel": "Mailbox emails and attachments",
            "sourceMetamodelEntity": "Account",
            "targetMetamodelEntity": "Asset",
            "description": "Mailbox account grantsAccessTo Mailbox emails and attachments. Privilege level: User.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1..*",
            "cardinality": "Account 0..* — 1..* Resource",
            "metamodelRelationship": "Account grantsAccessTo Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false,
            "associationClass": "me-pl-user"
          },
          {
            "id": "me-ms-hostsResource-emails",
            "label": "hostsResource",
            "name": "hostsResource",
            "kind": "relationship",
            "source": "me-ms",
            "target": "me-emails",
            "sourceLabel": "Mail server",
            "targetLabel": "Mailbox emails and attachments",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "Asset",
            "description": "Mail server hostsResource Mailbox emails and attachments.",
            "sourceCardinality": "1..*",
            "targetCardinality": "1..*",
            "cardinality": "Node 1..* — 1..* Resource",
            "metamodelRelationship": "Node hostsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ts3-targetsResource-emails",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "me-ts3",
            "target": "me-emails",
            "sourceLabel": "Exfiltrate inbox emails",
            "targetLabel": "Mailbox emails and attachments",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "Exfiltrate inbox emails targetsResource Mailbox emails and attachments. Inferred from the match of the feasible step.",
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
        "x": 1453,
        "y": 745
      }
    },
    {
      "data": {
        "id": "me-wst",
        "name": "Workstation",
        "label": "Workstation",
        "metamodelEntity": "NodeType",
        "description": "Workstation is an instance of the NodeType entity. Generic category of node, such as workstation, server, or container. Can be derived from general knowledge and frameworks such as MITRE D3FEND.",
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
            "id": "me-ws-hasNodeType-wst",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "me-ws",
            "target": "me-wst",
            "sourceLabel": "Workstation",
            "targetLabel": "Workstation",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "Workstation hasNodeType Workstation.",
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
        "x": 568,
        "y": 1423
      }
    },
    {
      "data": {
        "id": "me-srv",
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
            "id": "me-ms-hasNodeType-srv",
            "label": "hasNodeType",
            "name": "hasNodeType",
            "kind": "relationship",
            "source": "me-ms",
            "target": "me-srv",
            "sourceLabel": "Mail server",
            "targetLabel": "Mail server",
            "sourceMetamodelEntity": "Node",
            "targetMetamodelEntity": "NodeType",
            "description": "Mail server hasNodeType Mail server.",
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
        "x": 735,
        "y": 854
      }
    },
    {
      "data": {
        "id": "me-ut",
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
            "id": "me-user-hasUserType-ut",
            "label": "hasUserType",
            "name": "hasUserType",
            "kind": "relationship",
            "source": "me-user",
            "target": "me-ut",
            "sourceLabel": "Victim user",
            "targetLabel": "Employee",
            "sourceMetamodelEntity": "User",
            "targetMetamodelEntity": "UserType",
            "description": "Victim user hasUserType Employee.",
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
        "x": 1255,
        "y": 1100
      }
    },
    {
      "data": {
        "id": "me-mapp",
        "name": "Mail server software",
        "label": "Mail server software",
        "metamodelEntity": "Application",
        "description": "Mail server software is an instance of the Application entity. Generic application product (e.g., Thunderbird, JBoss, SharePoint, Salesforce).",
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
            "id": "me-msvc-instanceOf-mapp",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "me-msvc",
            "target": "me-mapp",
            "sourceLabel": "Mail service",
            "targetLabel": "Mail server software",
            "sourceMetamodelEntity": "ApplicationInstance",
            "targetMetamodelEntity": "Application",
            "description": "Mail service instanceOf Mail server software.",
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
        "x": 549,
        "y": 405
      }
    },
    {
      "data": {
        "id": "me-hv",
        "name": "Phishing susceptibility",
        "label": "Phishing susceptibility",
        "metamodelEntity": "HumanVulnerability",
        "description": "Phishing susceptibility is an instance of the HumanVulnerability entity. Weakness attributable to user behavior or practice, such as susceptibility to phishing or unsafe interaction patterns. Discovered in the specific environment, e.g., through phishing simulations.",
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
            "id": "me-hv-affects-user",
            "label": "affects",
            "name": "affects",
            "kind": "relationship",
            "source": "me-hv",
            "target": "me-user",
            "sourceLabel": "Phishing susceptibility",
            "targetLabel": "Victim user",
            "sourceMetamodelEntity": "HumanVulnerability",
            "targetMetamodelEntity": "User",
            "description": "Phishing susceptibility affects Victim user.",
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
            "id": "me-ts1-exploits-hv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "me-ts1",
            "target": "me-hv",
            "sourceLabel": "PDF with malicious link",
            "targetLabel": "Phishing susceptibility",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "PDF with malicious link exploits Phishing susceptibility. Inferred from the match of the feasible step.",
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
        "x": 1745,
        "y": 1117
      }
    },
    {
      "data": {
        "id": "me-actor",
        "name": "Star Blizzard",
        "label": "Star Blizzard",
        "metamodelEntity": "ThreatActor",
        "description": "Star Blizzard is an instance of the ThreatActor entity. The entity that originated the threat (e.g., Star Blizzard). It may have aliases, may be related to an adversary group, initiates threats, and has an expertise.",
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
            "id": "me-actor-initiates-threat",
            "label": "initiates",
            "name": "initiates",
            "kind": "relationship",
            "source": "me-actor",
            "target": "me-threat",
            "sourceLabel": "Star Blizzard",
            "targetLabel": "Credential phishing and mail theft",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Threat",
            "description": "Star Blizzard initiates Credential phishing and mail theft.",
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
        "x": 2126,
        "y": 1764
      }
    },
    {
      "data": {
        "id": "me-camp",
        "name": "Spear-phishing vs. NATO members",
        "label": "Spear-phishing vs. NATO members",
        "metamodelEntity": "Campaign",
        "description": "Spear-phishing vs. NATO members is an instance of the Campaign entity. Coherent set of threats sharing operational intent, temporal continuity, or targeting characteristics. It may focus on sectors, countries, or international bodies (pattern P1).",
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
            "id": "me-camp-focusesOn-uk",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "me-camp",
            "target": "me-uk",
            "sourceLabel": "Spear-phishing vs. NATO members",
            "targetLabel": "United Kingdom",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "HomeCountry",
            "description": "Spear-phishing vs. NATO members focusesOn United Kingdom.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* HomeCountry",
            "metamodelRelationship": "Campaign focusesOn HomeCountry",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-camp-focusesOn-nato",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "me-camp",
            "target": "me-nato",
            "sourceLabel": "Spear-phishing vs. NATO members",
            "targetLabel": "NATO",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "InternationalBody",
            "description": "Spear-phishing vs. NATO members focusesOn NATO.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* InternationalBody",
            "metamodelRelationship": "Campaign focusesOn InternationalBody",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-camp-focusesOn-sector",
            "label": "focusesOn",
            "name": "focusesOn",
            "kind": "relationship",
            "source": "me-camp",
            "target": "me-sector",
            "sourceLabel": "Spear-phishing vs. NATO members",
            "targetLabel": "Defence",
            "sourceMetamodelEntity": "Campaign",
            "targetMetamodelEntity": "Sector",
            "description": "Spear-phishing vs. NATO members focusesOn Defence.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "Campaign 0..* — 0..* Sector",
            "metamodelRelationship": "Campaign focusesOn Sector",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "me-threat-partOf-camp",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "me-threat",
            "target": "me-camp",
            "sourceLabel": "Credential phishing and mail theft",
            "targetLabel": "Spear-phishing vs. NATO members",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "Campaign",
            "description": "Credential phishing and mail theft partOf Spear-phishing vs. NATO members.",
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
        "x": 1636,
        "y": 1634
      }
    },
    {
      "data": {
        "id": "me-threat",
        "name": "Credential phishing and mail theft",
        "label": "Credential phishing and mail theft",
        "metamodelEntity": "Threat",
        "description": "Credential phishing and mail theft is an instance of the Threat entity. Threat initiated by a threat actor (e.g., a phishing attack). A threat is a sequence of atomic threat steps and starts with its first step.",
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
            "id": "me-threat-partOf-camp",
            "label": "partOf",
            "name": "partOf",
            "kind": "relationship",
            "source": "me-threat",
            "target": "me-camp",
            "sourceLabel": "Credential phishing and mail theft",
            "targetLabel": "Spear-phishing vs. NATO members",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "Campaign",
            "description": "Credential phishing and mail theft partOf Spear-phishing vs. NATO members.",
            "sourceCardinality": "1..*",
            "targetCardinality": "0..1",
            "cardinality": "Threat 1..* — 0..1 Campaign",
            "metamodelRelationship": "Threat partOf Campaign",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-threat-startsWith-ts1",
            "label": "startsWith",
            "name": "startsWith",
            "kind": "relationship",
            "source": "me-threat",
            "target": "me-ts1",
            "sourceLabel": "Credential phishing and mail theft",
            "targetLabel": "PDF with malicious link",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "ThreatStep",
            "description": "Credential phishing and mail theft startsWith PDF with malicious link.",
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
            "id": "me-actor-initiates-threat",
            "label": "initiates",
            "name": "initiates",
            "kind": "relationship",
            "source": "me-actor",
            "target": "me-threat",
            "sourceLabel": "Star Blizzard",
            "targetLabel": "Credential phishing and mail theft",
            "sourceMetamodelEntity": "ThreatActor",
            "targetMetamodelEntity": "Threat",
            "description": "Star Blizzard initiates Credential phishing and mail theft.",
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
        "x": 1954,
        "y": 1529
      }
    },
    {
      "data": {
        "id": "me-ts1",
        "name": "TS1: PDF with malicious link",
        "label": "TS1: PDF with malicious link",
        "metamodelEntity": "ThreatStep",
        "description": "PDF with malicious link is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "me-ts1-followedBy-ts2",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "me-ts1",
            "target": "me-ts2",
            "sourceLabel": "PDF with malicious link",
            "targetLabel": "Steal session cookie",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "PDF with malicious link followedBy Steal session cookie.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ts1-implements-ttp1",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "me-ts1",
            "target": "me-ttp1",
            "sourceLabel": "PDF with malicious link",
            "targetLabel": "T1566.001",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "PDF with malicious link implements T1566.001.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ts1-exploits-hv",
            "label": "exploits",
            "name": "exploits",
            "kind": "relationship",
            "source": "me-ts1",
            "target": "me-hv",
            "sourceLabel": "PDF with malicious link",
            "targetLabel": "Phishing susceptibility",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "HumanVulnerability",
            "description": "PDF with malicious link exploits Phishing susceptibility. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Vulnerability",
            "metamodelRelationship": "ThreatStep exploits Vulnerability",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "me-ts1-employs-egi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "me-ts1",
            "target": "me-egi",
            "sourceLabel": "PDF with malicious link",
            "targetLabel": "EvilGinx deployment",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "PDF with malicious link employs EvilGinx deployment.",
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
            "id": "me-threat-startsWith-ts1",
            "label": "startsWith",
            "name": "startsWith",
            "kind": "relationship",
            "source": "me-threat",
            "target": "me-ts1",
            "sourceLabel": "Credential phishing and mail theft",
            "targetLabel": "PDF with malicious link",
            "sourceMetamodelEntity": "Threat",
            "targetMetamodelEntity": "ThreatStep",
            "description": "Credential phishing and mail theft startsWith PDF with malicious link.",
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
          "technique": "T1566.001",
          "precondition": "A user affected by a phishing-related human vulnerability has an account through which the lure can be delivered",
          "satisfyingEntities": "Victim user, Phishing susceptibility, Mailbox account",
          "original": "feasible",
          "variant": "feasible"
        }
      },
      "position": {
        "x": 2048,
        "y": 1246
      }
    },
    {
      "data": {
        "id": "me-ts2",
        "name": "TS2: Steal session cookie",
        "label": "TS2: Steal session cookie",
        "metamodelEntity": "ThreatStep",
        "description": "Steal session cookie is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
        "attributes": [
          "procedure: adversary-in-the-middle"
        ],
        "outgoingRelations": [
          {
            "id": "me-ts2-followedBy-ts3",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "me-ts2",
            "target": "me-ts3",
            "sourceLabel": "Steal session cookie",
            "targetLabel": "Exfiltrate inbox emails",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "Steal session cookie followedBy Exfiltrate inbox emails.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* ThreatStep",
            "metamodelRelationship": "ThreatStep followedBy ThreatStep",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ts2-implements-ttp2",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "me-ts2",
            "target": "me-ttp2",
            "sourceLabel": "Steal session cookie",
            "targetLabel": "T1539",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "Steal session cookie implements T1539.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ts2-employs-egi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "me-ts2",
            "target": "me-egi",
            "sourceLabel": "Steal session cookie",
            "targetLabel": "EvilGinx deployment",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "Steal session cookie employs EvilGinx deployment.",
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
            "id": "me-ts1-followedBy-ts2",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "me-ts1",
            "target": "me-ts2",
            "sourceLabel": "PDF with malicious link",
            "targetLabel": "Steal session cookie",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "PDF with malicious link followedBy Steal session cookie.",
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
          "technique": "T1539",
          "precondition": "TS1 is feasible and exploits a human vulnerability affecting a user who has an account that is not protected by a control whose type counters the adversary-in-the-middle procedure of T1539",
          "satisfyingEntities": "Victim user, Mailbox account, MFA on mailbox account",
          "original": "feasible",
          "variant": "not-feasible"
        }
      },
      "position": {
        "x": 2133,
        "y": 997
      }
    },
    {
      "data": {
        "id": "me-ts3",
        "name": "TS3: Exfiltrate inbox emails",
        "label": "TS3: Exfiltrate inbox emails",
        "metamodelEntity": "ThreatStep",
        "description": "Exfiltrate inbox emails is an instance of the ThreatStep entity. Implementation, by a specific threat actor, of a generic TTP (e.g., 'phishing with a PDF with a malicious link embedded'). A threat step is feasible if and only if its precondition, a typed graph pattern over the metamodel vocabulary, has a match in the instance graph on the entities the step refers to and no negative pattern (e.g., a countering security control) applies. The progress of the adversary is represented by dependencies on the threat steps executed before, rather than by facts that these steps add to the instance. Its optional procedure names how it implements its TTP: a counters relation restricted to some procedures prevents the step only if it names one of them.",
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
            "id": "me-ts3-implements-ttp3",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "me-ts3",
            "target": "me-ttp3",
            "sourceLabel": "Exfiltrate inbox emails",
            "targetLabel": "T1114.002",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "Exfiltrate inbox emails implements T1114.002.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "ThreatStep 0..* — 1 TTP",
            "metamodelRelationship": "ThreatStep implements TTP",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ts3-targetsResource-emails",
            "label": "targetsResource",
            "name": "targetsResource",
            "kind": "relationship",
            "source": "me-ts3",
            "target": "me-emails",
            "sourceLabel": "Exfiltrate inbox emails",
            "targetLabel": "Mailbox emails and attachments",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "Asset",
            "description": "Exfiltrate inbox emails targetsResource Mailbox emails and attachments. Inferred from the match of the feasible step.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* Resource",
            "metamodelRelationship": "ThreatStep targetsResource Resource",
            "matchedMetamodelRelationship": true,
            "inferred": true
          },
          {
            "id": "me-ts3-compromises-asr",
            "label": "compromises",
            "name": "compromises",
            "kind": "relationship",
            "source": "me-ts3",
            "target": "me-asr",
            "sourceLabel": "Exfiltrate inbox emails",
            "targetLabel": "Confidentiality of emails",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AssetSecurityRequirement",
            "description": "Exfiltrate inbox emails compromises Confidentiality of emails. Inferred from the match of the feasible step.",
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
            "id": "me-ts2-followedBy-ts3",
            "label": "followedBy",
            "name": "followedBy",
            "kind": "relationship",
            "source": "me-ts2",
            "target": "me-ts3",
            "sourceLabel": "Steal session cookie",
            "targetLabel": "Exfiltrate inbox emails",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "ThreatStep",
            "description": "Steal session cookie followedBy Exfiltrate inbox emails.",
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
          "technique": "T1114.002",
          "precondition": "TS2 is feasible on an account granting access to the targeted resource; the resource is hosted on a node reachable from the Internet through an inbound connection",
          "satisfyingEntities": "Mailbox account, Mailbox emails, Mail server, inbound connection on 443/TCP",
          "original": "feasible",
          "variant": "not-feasible"
        }
      },
      "position": {
        "x": 1870,
        "y": 807
      }
    },
    {
      "data": {
        "id": "me-ttp1",
        "name": "T1566.001",
        "label": "T1566.001",
        "metamodelEntity": "TTP",
        "description": "T1566.001 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1566.001"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "me-ts1-implements-ttp1",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "me-ts1",
            "target": "me-ttp1",
            "sourceLabel": "PDF with malicious link",
            "targetLabel": "T1566.001",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "PDF with malicious link implements T1566.001.",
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
        "x": 2249,
        "y": 1425
      }
    },
    {
      "data": {
        "id": "me-ttp2",
        "name": "T1539",
        "label": "T1539",
        "metamodelEntity": "TTP",
        "description": "T1539 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1539"
        ],
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "me-ts2-implements-ttp2",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "me-ts2",
            "target": "me-ttp2",
            "sourceLabel": "Steal session cookie",
            "targetLabel": "T1539",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "Steal session cookie implements T1539.",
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
        "x": 2400,
        "y": 823
      }
    },
    {
      "data": {
        "id": "me-ttp3",
        "name": "T1114.002",
        "label": "T1114.002",
        "metamodelEntity": "TTP",
        "description": "T1114.002 is an instance of the TTP entity. Generic tactic, technique, or procedure, which may correspond to existing taxonomies such as MITRE ATT&CK. The pattern of its precondition is defined once and reused across organizations, while the dependencies of a step on preceding steps are stated for each threat. A TTP violates a security requirement and may exploit a vulnerability.",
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
          "external_id: T1114.002"
        ],
        "outgoingRelations": [
          {
            "id": "me-ttp3-violates-conf",
            "label": "violates",
            "name": "violates",
            "kind": "relationship",
            "source": "me-ttp3",
            "target": "me-conf",
            "sourceLabel": "T1114.002",
            "targetLabel": "Confidentiality",
            "sourceMetamodelEntity": "TTP",
            "targetMetamodelEntity": "SecurityRequirement",
            "description": "T1114.002 violates Confidentiality.",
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
            "id": "me-ts3-implements-ttp3",
            "label": "implements",
            "name": "implements",
            "kind": "relationship",
            "source": "me-ts3",
            "target": "me-ttp3",
            "sourceLabel": "Exfiltrate inbox emails",
            "targetLabel": "T1114.002",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "TTP",
            "description": "Exfiltrate inbox emails implements T1114.002.",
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
        "x": 2080,
        "y": 587
      }
    },
    {
      "data": {
        "id": "me-egi",
        "name": "EvilGinx deployment",
        "label": "EvilGinx deployment",
        "metamodelEntity": "AttackToolInstance",
        "description": "EvilGinx deployment is an instance of the AttackToolInstance entity. Concrete deployment of an attack tool operated during a campaign (e.g., the EvilGinx deployment operated by Star Blizzard). It has a configuration, produces indicators, and may deploy other tool instances.",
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
            "id": "me-egi-instanceOf-tool",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "me-egi",
            "target": "me-tool",
            "sourceLabel": "EvilGinx deployment",
            "targetLabel": "EvilGinx",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "EvilGinx deployment instanceOf EvilGinx.",
            "sourceCardinality": "0..*",
            "targetCardinality": "1",
            "cardinality": "AttackToolInstance 0..* — 1 AttackTool",
            "metamodelRelationship": "AttackToolInstance instanceOf AttackTool",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-egi-hasConfig-cfg",
            "label": "hasConfig",
            "name": "hasConfig",
            "kind": "relationship",
            "source": "me-egi",
            "target": "me-cfg",
            "sourceLabel": "EvilGinx deployment",
            "targetLabel": "Phishing domain, phishlet",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolConfiguration",
            "description": "EvilGinx deployment hasConfig Phishing domain, phishlet.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolConfiguration",
            "metamodelRelationship": "AttackToolInstance hasConfig AttackToolConfiguration",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-egi-produces-ind",
            "label": "produces",
            "name": "produces",
            "kind": "relationship",
            "source": "me-egi",
            "target": "me-ind",
            "sourceLabel": "EvilGinx deployment",
            "targetLabel": "nato-briefing-auth.example",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "Indicator",
            "description": "EvilGinx deployment produces nato-briefing-auth.example.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..1 — 0..* Indicator",
            "metamodelRelationship": "AttackToolInstance produces Indicator",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ],
        "incomingRelations": [
          {
            "id": "me-ts1-employs-egi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "me-ts1",
            "target": "me-egi",
            "sourceLabel": "PDF with malicious link",
            "targetLabel": "EvilGinx deployment",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "PDF with malicious link employs EvilGinx deployment.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "ThreatStep 0..* — 0..* AttackToolInstance",
            "metamodelRelationship": "ThreatStep employs AttackToolInstance",
            "matchedMetamodelRelationship": true,
            "inferred": false
          },
          {
            "id": "me-ts2-employs-egi",
            "label": "employs",
            "name": "employs",
            "kind": "relationship",
            "source": "me-ts2",
            "target": "me-egi",
            "sourceLabel": "Steal session cookie",
            "targetLabel": "EvilGinx deployment",
            "sourceMetamodelEntity": "ThreatStep",
            "targetMetamodelEntity": "AttackToolInstance",
            "description": "Steal session cookie employs EvilGinx deployment.",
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
        "x": 2356,
        "y": 1153
      }
    },
    {
      "data": {
        "id": "me-tool",
        "name": "EvilGinx",
        "label": "EvilGinx",
        "metamodelEntity": "AttackTool",
        "description": "EvilGinx is an instance of the AttackTool entity. Generic attack tool or malware (e.g., EvilGinx, Cobalt Strike). It requires a configuration and some expertise.",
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
            "id": "me-egi-instanceOf-tool",
            "label": "instanceOf",
            "name": "instanceOf",
            "kind": "relationship",
            "source": "me-egi",
            "target": "me-tool",
            "sourceLabel": "EvilGinx deployment",
            "targetLabel": "EvilGinx",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackTool",
            "description": "EvilGinx deployment instanceOf EvilGinx.",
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
        "x": 2587,
        "y": 1349
      }
    },
    {
      "data": {
        "id": "me-cfg",
        "name": "Phishing domain, phishlet",
        "label": "Phishing domain, phishlet",
        "metamodelEntity": "AttackToolConfiguration",
        "description": "Phishing domain, phishlet is an instance of the AttackToolConfiguration entity. Configuration of an attack tool instance (e.g., the phishing domain and the targeted mailbox service).",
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
            "id": "me-egi-hasConfig-cfg",
            "label": "hasConfig",
            "name": "hasConfig",
            "kind": "relationship",
            "source": "me-egi",
            "target": "me-cfg",
            "sourceLabel": "EvilGinx deployment",
            "targetLabel": "Phishing domain, phishlet",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "AttackToolConfiguration",
            "description": "EvilGinx deployment hasConfig Phishing domain, phishlet.",
            "sourceCardinality": "0..*",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..* — 0..* AttackToolConfiguration",
            "metamodelRelationship": "AttackToolInstance hasConfig AttackToolConfiguration",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2652,
        "y": 1007
      }
    },
    {
      "data": {
        "id": "me-ind",
        "name": "nato-briefing-auth.example",
        "label": "nato-briefing-auth.example",
        "metamodelEntity": "Indicator",
        "description": "nato-briefing-auth.example is an instance of the Indicator entity. Observable evidence produced by an attack tool instance, such as an IP address, a domain name, or a hash (determinant D6, pattern P5).",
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
        "outgoingRelations": [],
        "incomingRelations": [
          {
            "id": "me-egi-produces-ind",
            "label": "produces",
            "name": "produces",
            "kind": "relationship",
            "source": "me-egi",
            "target": "me-ind",
            "sourceLabel": "EvilGinx deployment",
            "targetLabel": "nato-briefing-auth.example",
            "sourceMetamodelEntity": "AttackToolInstance",
            "targetMetamodelEntity": "Indicator",
            "description": "EvilGinx deployment produces nato-briefing-auth.example.",
            "sourceCardinality": "0..1",
            "targetCardinality": "0..*",
            "cardinality": "AttackToolInstance 0..1 — 0..* Indicator",
            "metamodelRelationship": "AttackToolInstance produces Indicator",
            "matchedMetamodelRelationship": true,
            "inferred": false
          }
        ]
      },
      "position": {
        "x": 2680,
        "y": 1183
      }
    }
  ],
  "edges": [
    {
      "data": {
        "id": "me-org-basedIn-uk",
        "label": "basedIn",
        "name": "basedIn",
        "kind": "relationship",
        "source": "me-org",
        "target": "me-uk",
        "sourceLabel": "OurOrg",
        "targetLabel": "United Kingdom",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "HomeCountry",
        "description": "OurOrg basedIn United Kingdom.",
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
        "id": "me-uk-partOf-nato",
        "label": "partOf",
        "name": "partOf",
        "kind": "relationship",
        "source": "me-uk",
        "target": "me-nato",
        "sourceLabel": "United Kingdom",
        "targetLabel": "NATO",
        "sourceMetamodelEntity": "HomeCountry",
        "targetMetamodelEntity": "InternationalBody",
        "description": "United Kingdom partOf NATO.",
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
        "id": "me-org-operatesIn-sector",
        "label": "operatesIn",
        "name": "operatesIn",
        "kind": "relationship",
        "source": "me-org",
        "target": "me-sector",
        "sourceLabel": "OurOrg",
        "targetLabel": "Defence",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "Sector",
        "description": "OurOrg operatesIn Defence.",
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
        "id": "me-org-hasBusinessRequirement-br",
        "label": "hasBusinessRequirement",
        "name": "hasBusinessRequirement",
        "kind": "relationship",
        "source": "me-org",
        "target": "me-br",
        "sourceLabel": "OurOrg",
        "targetLabel": "Mission content not disclosed",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "BusinessRequirement",
        "description": "OurOrg hasBusinessRequirement Mission content not disclosed.",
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
        "id": "me-org-manages-infra",
        "label": "manages",
        "name": "manages",
        "kind": "relationship",
        "source": "me-org",
        "target": "me-infra",
        "sourceLabel": "OurOrg",
        "targetLabel": "Prod. infrastructure",
        "sourceMetamodelEntity": "Organization",
        "targetMetamodelEntity": "Infrastructure",
        "description": "OurOrg manages Prod. infrastructure.",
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
        "id": "me-br-drivesSecurityRequirement-asr",
        "label": "drivesSecurityRequirement",
        "name": "drivesSecurityRequirement",
        "kind": "relationship",
        "source": "me-br",
        "target": "me-asr",
        "sourceLabel": "Mission content not disclosed",
        "targetLabel": "Confidentiality of emails",
        "sourceMetamodelEntity": "BusinessRequirement",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Mission content not disclosed drivesSecurityRequirement Confidentiality of emails.",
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
        "id": "me-asr-implementationOf-conf",
        "label": "implementationOf",
        "name": "implementationOf",
        "kind": "relationship",
        "source": "me-asr",
        "target": "me-conf",
        "sourceLabel": "Confidentiality of emails",
        "targetLabel": "Confidentiality",
        "sourceMetamodelEntity": "AssetSecurityRequirement",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "Confidentiality of emails implementationOf Confidentiality.",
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
        "id": "me-infra-madeBy-ws",
        "label": "madeBy",
        "name": "madeBy",
        "kind": "relationship",
        "source": "me-infra",
        "target": "me-ws",
        "sourceLabel": "Prod. infrastructure",
        "targetLabel": "Workstation",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "Node",
        "description": "Prod. infrastructure madeBy Workstation.",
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
        "id": "me-infra-madeBy-ms",
        "label": "madeBy",
        "name": "madeBy",
        "kind": "relationship",
        "source": "me-infra",
        "target": "me-ms",
        "sourceLabel": "Prod. infrastructure",
        "targetLabel": "Mail server",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "Node",
        "description": "Prod. infrastructure madeBy Mail server.",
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
        "id": "me-infra-usedBy-user",
        "label": "usedBy",
        "name": "usedBy",
        "kind": "relationship",
        "source": "me-infra",
        "target": "me-user",
        "sourceLabel": "Prod. infrastructure",
        "targetLabel": "Victim user",
        "sourceMetamodelEntity": "Infrastructure",
        "targetMetamodelEntity": "User",
        "description": "Prod. infrastructure usedBy Victim user.",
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
        "id": "me-user-hasAccount-macc",
        "label": "hasAccount",
        "name": "hasAccount",
        "kind": "relationship",
        "source": "me-user",
        "target": "me-macc",
        "sourceLabel": "Victim user",
        "targetLabel": "Mailbox account",
        "sourceMetamodelEntity": "User",
        "targetMetamodelEntity": "Account",
        "description": "Victim user hasAccount Mailbox account.",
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
        "id": "me-macc-grantsAccessTo-emails",
        "label": "grantsAccessTo",
        "name": "grantsAccessTo",
        "kind": "relationship",
        "source": "me-macc",
        "target": "me-emails",
        "sourceLabel": "Mailbox account",
        "targetLabel": "Mailbox emails and attachments",
        "sourceMetamodelEntity": "Account",
        "targetMetamodelEntity": "Asset",
        "description": "Mailbox account grantsAccessTo Mailbox emails and attachments. Privilege level: User.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1..*",
        "cardinality": "Account 0..* — 1..* Resource",
        "metamodelRelationship": "Account grantsAccessTo Resource",
        "matchedMetamodelRelationship": true,
        "inferred": false,
        "associationClass": "me-pl-user"
      }
    },
    {
      "data": {
        "id": "me-sc-protects-macc",
        "label": "protects",
        "name": "protects",
        "kind": "relationship",
        "source": "me-sc",
        "target": "me-macc",
        "sourceLabel": "MFA on mailbox account",
        "targetLabel": "Mailbox account",
        "sourceMetamodelEntity": "SecurityControl",
        "targetMetamodelEntity": "Account",
        "description": "MFA on mailbox account protects Mailbox account.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "SecurityControl 0..* — 0..* Account",
        "metamodelRelationship": "SecurityControl protects Account",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "me-sc-instanceOf-sct",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "me-sc",
        "target": "me-sct",
        "sourceLabel": "MFA on mailbox account",
        "targetLabel": "OTP-based MFA",
        "sourceMetamodelEntity": "SecurityControl",
        "targetMetamodelEntity": "SecurityControlType",
        "description": "MFA on mailbox account instanceOf OTP-based MFA.",
        "sourceCardinality": "0..*",
        "targetCardinality": "1",
        "cardinality": "SecurityControl 0..* — 1 SecurityControlType",
        "metamodelRelationship": "SecurityControl instanceOf SecurityControlType",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "me-ms-isDestination-conn",
        "label": "isDestination",
        "name": "isDestination",
        "kind": "relationship",
        "source": "me-ms",
        "target": "me-conn",
        "sourceLabel": "Mail server",
        "targetLabel": "Internet -> MS",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Connection",
        "description": "Mail server isDestination Internet -> MS.",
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
        "id": "me-conn-hasDestinationPort-port",
        "label": "hasDestinationPort",
        "name": "hasDestinationPort",
        "kind": "relationship",
        "source": "me-conn",
        "target": "me-port",
        "sourceLabel": "Internet -> MS",
        "targetLabel": "443/TCP",
        "sourceMetamodelEntity": "Connection",
        "targetMetamodelEntity": "Port",
        "description": "Internet -> MS hasDestinationPort 443/TCP.",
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
        "id": "me-ms-exposesPort-port",
        "label": "exposesPort",
        "name": "exposesPort",
        "kind": "relationship",
        "source": "me-ms",
        "target": "me-port",
        "sourceLabel": "Mail server",
        "targetLabel": "443/TCP",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Port",
        "description": "Mail server exposesPort 443/TCP.",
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
        "id": "me-ms-runsApp-msvc",
        "label": "runsApp",
        "name": "runsApp",
        "kind": "relationship",
        "source": "me-ms",
        "target": "me-msvc",
        "sourceLabel": "Mail server",
        "targetLabel": "Mail service",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "Mail server runsApp Mail service.",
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
        "id": "me-msvc-uses-port",
        "label": "uses",
        "name": "uses",
        "kind": "relationship",
        "source": "me-msvc",
        "target": "me-port",
        "sourceLabel": "Mail service",
        "targetLabel": "443/TCP",
        "sourceMetamodelEntity": "ApplicationInstance",
        "targetMetamodelEntity": "Port",
        "description": "Mail service uses 443/TCP.",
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
        "id": "me-ws-runsApp-client",
        "label": "runsApp",
        "name": "runsApp",
        "kind": "relationship",
        "source": "me-ws",
        "target": "me-client",
        "sourceLabel": "Workstation",
        "targetLabel": "Mail client",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "Workstation runsApp Mail client.",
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
        "id": "me-ws-hostsResource-client",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "me-ws",
        "target": "me-client",
        "sourceLabel": "Workstation",
        "targetLabel": "Mail client",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "Workstation hostsResource Mail client.",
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
        "id": "me-ms-hostsResource-msvc",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "me-ms",
        "target": "me-msvc",
        "sourceLabel": "Mail server",
        "targetLabel": "Mail service",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "ApplicationInstance",
        "description": "Mail server hostsResource Mail service.",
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
        "id": "me-msvc-instanceOf-mapp",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "me-msvc",
        "target": "me-mapp",
        "sourceLabel": "Mail service",
        "targetLabel": "Mail server software",
        "sourceMetamodelEntity": "ApplicationInstance",
        "targetMetamodelEntity": "Application",
        "description": "Mail service instanceOf Mail server software.",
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
        "id": "me-ws-hasNodeType-wst",
        "label": "hasNodeType",
        "name": "hasNodeType",
        "kind": "relationship",
        "source": "me-ws",
        "target": "me-wst",
        "sourceLabel": "Workstation",
        "targetLabel": "Workstation",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "NodeType",
        "description": "Workstation hasNodeType Workstation.",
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
        "id": "me-ms-hasNodeType-srv",
        "label": "hasNodeType",
        "name": "hasNodeType",
        "kind": "relationship",
        "source": "me-ms",
        "target": "me-srv",
        "sourceLabel": "Mail server",
        "targetLabel": "Mail server",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "NodeType",
        "description": "Mail server hasNodeType Mail server.",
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
        "id": "me-user-hasUserType-ut",
        "label": "hasUserType",
        "name": "hasUserType",
        "kind": "relationship",
        "source": "me-user",
        "target": "me-ut",
        "sourceLabel": "Victim user",
        "targetLabel": "Employee",
        "sourceMetamodelEntity": "User",
        "targetMetamodelEntity": "UserType",
        "description": "Victim user hasUserType Employee.",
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
        "id": "me-client-instanceOf-app",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "me-client",
        "target": "me-app",
        "sourceLabel": "Mail client",
        "targetLabel": "Thunderbird",
        "sourceMetamodelEntity": "ApplicationInstance",
        "targetMetamodelEntity": "Application",
        "description": "Mail client instanceOf Thunderbird.",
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
        "id": "me-ms-hostsResource-emails",
        "label": "hostsResource",
        "name": "hostsResource",
        "kind": "relationship",
        "source": "me-ms",
        "target": "me-emails",
        "sourceLabel": "Mail server",
        "targetLabel": "Mailbox emails and attachments",
        "sourceMetamodelEntity": "Node",
        "targetMetamodelEntity": "Asset",
        "description": "Mail server hostsResource Mailbox emails and attachments.",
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
        "id": "me-emails-hasSecurityRequirement-asr",
        "label": "hasSecurityRequirement",
        "name": "hasSecurityRequirement",
        "kind": "relationship",
        "source": "me-emails",
        "target": "me-asr",
        "sourceLabel": "Mailbox emails and attachments",
        "targetLabel": "Confidentiality of emails",
        "sourceMetamodelEntity": "Asset",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Mailbox emails and attachments hasSecurityRequirement Confidentiality of emails.",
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
        "id": "me-hv-affects-user",
        "label": "affects",
        "name": "affects",
        "kind": "relationship",
        "source": "me-hv",
        "target": "me-user",
        "sourceLabel": "Phishing susceptibility",
        "targetLabel": "Victim user",
        "sourceMetamodelEntity": "HumanVulnerability",
        "targetMetamodelEntity": "User",
        "description": "Phishing susceptibility affects Victim user.",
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
        "id": "me-actor-initiates-threat",
        "label": "initiates",
        "name": "initiates",
        "kind": "relationship",
        "source": "me-actor",
        "target": "me-threat",
        "sourceLabel": "Star Blizzard",
        "targetLabel": "Credential phishing and mail theft",
        "sourceMetamodelEntity": "ThreatActor",
        "targetMetamodelEntity": "Threat",
        "description": "Star Blizzard initiates Credential phishing and mail theft.",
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
        "id": "me-threat-partOf-camp",
        "label": "partOf",
        "name": "partOf",
        "kind": "relationship",
        "source": "me-threat",
        "target": "me-camp",
        "sourceLabel": "Credential phishing and mail theft",
        "targetLabel": "Spear-phishing vs. NATO members",
        "sourceMetamodelEntity": "Threat",
        "targetMetamodelEntity": "Campaign",
        "description": "Credential phishing and mail theft partOf Spear-phishing vs. NATO members.",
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
        "id": "me-camp-focusesOn-uk",
        "label": "focusesOn",
        "name": "focusesOn",
        "kind": "relationship",
        "source": "me-camp",
        "target": "me-uk",
        "sourceLabel": "Spear-phishing vs. NATO members",
        "targetLabel": "United Kingdom",
        "sourceMetamodelEntity": "Campaign",
        "targetMetamodelEntity": "HomeCountry",
        "description": "Spear-phishing vs. NATO members focusesOn United Kingdom.",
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
        "id": "me-camp-focusesOn-nato",
        "label": "focusesOn",
        "name": "focusesOn",
        "kind": "relationship",
        "source": "me-camp",
        "target": "me-nato",
        "sourceLabel": "Spear-phishing vs. NATO members",
        "targetLabel": "NATO",
        "sourceMetamodelEntity": "Campaign",
        "targetMetamodelEntity": "InternationalBody",
        "description": "Spear-phishing vs. NATO members focusesOn NATO.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "Campaign 0..* — 0..* InternationalBody",
        "metamodelRelationship": "Campaign focusesOn InternationalBody",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "me-camp-focusesOn-sector",
        "label": "focusesOn",
        "name": "focusesOn",
        "kind": "relationship",
        "source": "me-camp",
        "target": "me-sector",
        "sourceLabel": "Spear-phishing vs. NATO members",
        "targetLabel": "Defence",
        "sourceMetamodelEntity": "Campaign",
        "targetMetamodelEntity": "Sector",
        "description": "Spear-phishing vs. NATO members focusesOn Defence.",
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
        "id": "me-threat-startsWith-ts1",
        "label": "startsWith",
        "name": "startsWith",
        "kind": "relationship",
        "source": "me-threat",
        "target": "me-ts1",
        "sourceLabel": "Credential phishing and mail theft",
        "targetLabel": "PDF with malicious link",
        "sourceMetamodelEntity": "Threat",
        "targetMetamodelEntity": "ThreatStep",
        "description": "Credential phishing and mail theft startsWith PDF with malicious link.",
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
        "id": "me-ts1-followedBy-ts2",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "me-ts1",
        "target": "me-ts2",
        "sourceLabel": "PDF with malicious link",
        "targetLabel": "Steal session cookie",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "PDF with malicious link followedBy Steal session cookie.",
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
        "id": "me-ts2-followedBy-ts3",
        "label": "followedBy",
        "name": "followedBy",
        "kind": "relationship",
        "source": "me-ts2",
        "target": "me-ts3",
        "sourceLabel": "Steal session cookie",
        "targetLabel": "Exfiltrate inbox emails",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "ThreatStep",
        "description": "Steal session cookie followedBy Exfiltrate inbox emails.",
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
        "id": "me-ts1-implements-ttp1",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "me-ts1",
        "target": "me-ttp1",
        "sourceLabel": "PDF with malicious link",
        "targetLabel": "T1566.001",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "PDF with malicious link implements T1566.001.",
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
        "id": "me-ts2-implements-ttp2",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "me-ts2",
        "target": "me-ttp2",
        "sourceLabel": "Steal session cookie",
        "targetLabel": "T1539",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "Steal session cookie implements T1539.",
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
        "id": "me-ts3-implements-ttp3",
        "label": "implements",
        "name": "implements",
        "kind": "relationship",
        "source": "me-ts3",
        "target": "me-ttp3",
        "sourceLabel": "Exfiltrate inbox emails",
        "targetLabel": "T1114.002",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "TTP",
        "description": "Exfiltrate inbox emails implements T1114.002.",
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
        "id": "me-ts1-exploits-hv",
        "label": "exploits",
        "name": "exploits",
        "kind": "relationship",
        "source": "me-ts1",
        "target": "me-hv",
        "sourceLabel": "PDF with malicious link",
        "targetLabel": "Phishing susceptibility",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "HumanVulnerability",
        "description": "PDF with malicious link exploits Phishing susceptibility. Inferred from the match of the feasible step.",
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
        "id": "me-ts1-employs-egi",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "me-ts1",
        "target": "me-egi",
        "sourceLabel": "PDF with malicious link",
        "targetLabel": "EvilGinx deployment",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "PDF with malicious link employs EvilGinx deployment.",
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
        "id": "me-ts2-employs-egi",
        "label": "employs",
        "name": "employs",
        "kind": "relationship",
        "source": "me-ts2",
        "target": "me-egi",
        "sourceLabel": "Steal session cookie",
        "targetLabel": "EvilGinx deployment",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AttackToolInstance",
        "description": "Steal session cookie employs EvilGinx deployment.",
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
        "id": "me-egi-instanceOf-tool",
        "label": "instanceOf",
        "name": "instanceOf",
        "kind": "relationship",
        "source": "me-egi",
        "target": "me-tool",
        "sourceLabel": "EvilGinx deployment",
        "targetLabel": "EvilGinx",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackTool",
        "description": "EvilGinx deployment instanceOf EvilGinx.",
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
        "id": "me-egi-hasConfig-cfg",
        "label": "hasConfig",
        "name": "hasConfig",
        "kind": "relationship",
        "source": "me-egi",
        "target": "me-cfg",
        "sourceLabel": "EvilGinx deployment",
        "targetLabel": "Phishing domain, phishlet",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "AttackToolConfiguration",
        "description": "EvilGinx deployment hasConfig Phishing domain, phishlet.",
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
        "id": "me-egi-produces-ind",
        "label": "produces",
        "name": "produces",
        "kind": "relationship",
        "source": "me-egi",
        "target": "me-ind",
        "sourceLabel": "EvilGinx deployment",
        "targetLabel": "nato-briefing-auth.example",
        "sourceMetamodelEntity": "AttackToolInstance",
        "targetMetamodelEntity": "Indicator",
        "description": "EvilGinx deployment produces nato-briefing-auth.example.",
        "sourceCardinality": "0..1",
        "targetCardinality": "0..*",
        "cardinality": "AttackToolInstance 0..1 — 0..* Indicator",
        "metamodelRelationship": "AttackToolInstance produces Indicator",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    },
    {
      "data": {
        "id": "me-ts3-targetsResource-emails",
        "label": "targetsResource",
        "name": "targetsResource",
        "kind": "relationship",
        "source": "me-ts3",
        "target": "me-emails",
        "sourceLabel": "Exfiltrate inbox emails",
        "targetLabel": "Mailbox emails and attachments",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "Asset",
        "description": "Exfiltrate inbox emails targetsResource Mailbox emails and attachments. Inferred from the match of the feasible step.",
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
        "id": "me-ts3-compromises-asr",
        "label": "compromises",
        "name": "compromises",
        "kind": "relationship",
        "source": "me-ts3",
        "target": "me-asr",
        "sourceLabel": "Exfiltrate inbox emails",
        "targetLabel": "Confidentiality of emails",
        "sourceMetamodelEntity": "ThreatStep",
        "targetMetamodelEntity": "AssetSecurityRequirement",
        "description": "Exfiltrate inbox emails compromises Confidentiality of emails. Inferred from the match of the feasible step.",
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
        "id": "me-ttp3-violates-conf",
        "label": "violates",
        "name": "violates",
        "kind": "relationship",
        "source": "me-ttp3",
        "target": "me-conf",
        "sourceLabel": "T1114.002",
        "targetLabel": "Confidentiality",
        "sourceMetamodelEntity": "TTP",
        "targetMetamodelEntity": "SecurityRequirement",
        "description": "T1114.002 violates Confidentiality.",
        "sourceCardinality": "0..*",
        "targetCardinality": "0..*",
        "cardinality": "TTP 0..* — 0..* SecurityRequirement",
        "metamodelRelationship": "TTP violates SecurityRequirement",
        "matchedMetamodelRelationship": true,
        "inferred": false
      }
    }
  ]
};
