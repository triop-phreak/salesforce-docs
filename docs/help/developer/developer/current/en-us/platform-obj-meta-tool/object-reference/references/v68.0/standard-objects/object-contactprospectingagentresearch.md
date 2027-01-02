---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5226aa07fdfbf8c9ab9c2fb9c6de782a85e64a5fed60bfa101b3a7a9cf453db2
title: ContactProspectingAgentResearch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contactprospectingagentresearch.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactprospectingagentresearch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96648ee5f93a68f6dc651f795caceb6839d5dcd5e15f58051a4a76f91f2475d0
products:
  - Salesforce Platform
---
# ContactProspectingAgentResearch

Represents research done by a prospecting agent on a contact record.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available if Agentforce Prospecting is enabled in your org and your org has an Agentforce for Sales or an Agentforce for an Industry add-on license. To access this object, you need the Sales Agentic Prospecting Manager user permission.

## Fields

### ContactId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** This field is a relationship field.

Contact (the master object)
- **Relationship name:** Contact
- **Relationship type:** masterdetail
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### IsQualified

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** The default value is false.
- **Default value:** false

### Rationale

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The explanation of why the account was qualified or not. The rationale provides extra context to guide human users in their decision making.

### RelatedResearchId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** This field is a polymorphic relationship field.
- **Relationship name:** RelatedResearch
- **Relationship type:** relationship
- **Refers to:** AccountPrspAgntRsrch, PrspAgntExtlCoRsrch

### ResearchRunKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date and time the research was complete.

