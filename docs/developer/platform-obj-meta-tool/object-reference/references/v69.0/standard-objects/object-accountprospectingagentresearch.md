---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41064a351a3ca4d07522db87a6307e3b34025b07ff2338686ea437b64a9b9697
title: AccountProspectingAgentResearch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountprospectingagentresearch.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountprospectingagentresearch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 916e7fd2f55c1a5ef0ea7d34e461333dbfebab90890643695e7040ee891b8f4c
products:
  - Salesforce Platform
---

# AccountProspectingAgentResearch

Represents research done by a prospecting agent on an account record.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available if Agentforce Prospecting is enabled in your org and your org has an Agentforce for Sales or an Agentforce for an Industry add-on license. To access this object, you need the Sales Agentic Prospecting Manager user permission.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** This field is a relationship field.

Account (the master object)
- **Relationship name:** Account
- **Relationship type:** masterdetail
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### IsQualified

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** The default value is false.
- **Default value:** false

### Rationale

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The explanation of why the account was qualified or not. The rationale provides extra context to guide human users in their decision making.

### ResearchRunKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date and time the research was complete.

