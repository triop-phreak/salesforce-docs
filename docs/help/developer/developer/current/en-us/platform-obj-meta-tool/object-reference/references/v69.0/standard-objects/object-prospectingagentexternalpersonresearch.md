---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f14bdab8f41a1f0bce00abb57185a190bdc5e221fbb563664d43fcf2bcc514b
title: ProspectingAgentExternalPersonResearch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-prospectingagentexternalpersonresearch.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentexternalpersonresearch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e88d3d38245f16e1c26cf9561d87e4b89c030fd3cbf7470df656e0a6bb20bdb
products:
  - Salesforce Platform
---
# ProspectingAgentExternalPersonResearch

Represents research done by a prospecting agent on an external person.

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
- **Description:** The source of the external person.

