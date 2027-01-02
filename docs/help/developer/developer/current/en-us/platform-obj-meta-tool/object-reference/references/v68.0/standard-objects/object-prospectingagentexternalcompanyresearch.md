---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7de3dcacd6f2247fce1088c75b6da19f55c218dd0447238f73594d5640581e81
title: ProspectingAgentExternalCompanyResearch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-prospectingagentexternalcompanyresearch.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentexternalcompanyresearch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4d556b3d0c742d111be4300c7888e575123af6b5e08e1410724f90e03a26cb0
products:
  - Salesforce Platform
---
# ProspectingAgentExternalCompanyResearch

Represents research done by a prospecting agent on an external company.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available if Agentforce Prospecting is enabled in your org and your org has an Agentforce for Sales or an Agentforce for an Industry add-on license. To access this object, you need the Sales Agentic Prospecting Manager user permission.

## Fields

### ExternalIdentifier

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The external ID associated with the lead or contact the AI agent researched.

### IsQualified

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** The default value is false.
- **Default value:** false

### OwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** This field is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Rationale

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The explanation of why the account was qualified or not. The rationale provides extra context to guide human users in their decision making.

### ResearchRunKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date and time the research was complete.

### Source

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The source of the external company.

