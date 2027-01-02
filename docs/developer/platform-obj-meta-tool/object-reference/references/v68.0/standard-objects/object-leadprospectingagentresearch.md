---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3681649886e48baae067bb24eb835b8048892fbdb6981405878cffd23a4ed322
title: LeadProspectingAgentResearch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-leadprospectingagentresearch.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-leadprospectingagentresearch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9cf3fd9eeeea4c008395c0ef6023aeef35450fb5aaa6c476aa653607f6abf13
products:
  - Salesforce Platform
---
# LeadProspectingAgentResearch

Represents research done by a prospecting agent on a lead record.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available if Agentforce Prospecting is enabled in your org and your org has an Agentforce for Sales or an Agentforce for an Industry add-on license. To access this object, you need the Sales Agentic Prospecting Manager user permission.

## Fields

### IsQualified

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** The default value is false.
- **Default value:** false

### LeadId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** This field is a relationship field.

Lead (the master object)
- **Relationship name:** Lead
- **Relationship type:** masterdetail
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### Rationale

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The explanation of why the account qualified or not. The rationale provides extra context to guide human users in their decision making.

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

