---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d5211851bb71b77fc69d5a883b73d00230d5874c6d0352877ef503e9034a06b
title: ProspectingAgentRcmdTarget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-prospectingagentrcmdtarget.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-prospectingagentrcmdtarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07a5d66346a12d2aa18d51291282d02106b2404f99acba39e357f956cb0c0423
products:
  - Salesforce Platform
---
# ProspectingAgentRcmdTarget

Represents prospecting information suggested by generative AI.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Agentforce Prospecting is enabled in your org and your org has an Agentforce for Sales or an Agentforce for an Industry add-on license. To access this object, you need the Sales Agentic Prospecting Manager user permission.

## Fields

### ExpirationDate

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date the recommendation expires, after which the recommendation is automatically deleted.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Required. The ID associated with the owner of the AI-generated recommendation. The owner can be an individual user or a list.

This field is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Rationale

- **Type:** textarea
- **Properties:** Create, Nillable
- **Description:** The explanation of why the agent recommended the target contact or lead. The rationale provides context to guide users in their decision making.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the AI-generated recommendation.
- **Possible values:**
  - **Accepted**
  - **New** — Default
  - **Rejected**

### TargetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Required. The ID associated with the contact or lead recommended by the AI agent.

This field is a polymorphic relationship field.
- **Relationship name:** Target
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

