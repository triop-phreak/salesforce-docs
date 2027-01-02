---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e19d27e26ac80897a90b8545503a1ca93cef1587ab7c1e1b6b0326b2418f7571
title: Brief
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-brief.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-brief.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 051e17a38f118832ae9e46ea5abe358847a990dcd8710f8117bb97c7bf52fc8d
products:
  - Salesforce Platform
---

# Brief

Represents a marketing brief. A brief contains information that’s used for positioning and grounding a marketing campaign. Agentforce can help you create a campaign that best fits the goals and requirements in your brief.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionalNotes

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 62.0
- **Description:** Context related to the campaign that isn’t represented in the other fields.

### AgentGuardrails

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0
- **Description:** Guardrails that the agent must follow when creating a campaign. Use these guardrails to prevent damage to your brand and to ensure safety and compliance.

### BrandId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The unique ID of your brand.

This field is a relationship field.
- **Relationship name:** Brand
- **Relationship type:** relationship
- **Refers to:** [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html)

### BusinessUnitId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Relationship name:** BusinessUnit
- **Relationship type:** relationship
- **Refers to:** BusinessUnit

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 61.0
- **Description:** A description of the brief.

### IsConversational

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 66.0
- **Description:** Indicates whether the campaign contains conversational elements.

The default value is `false`.
- **Default value:** false

### KeyMessage

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 61.0
- **Description:** The main theme or message that you want to deliver to your customers through the campaign that’s associated with the brief.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the brief.

### PlanName

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0
- **Description:** An agent-generated name for the campaign. When you save a campaign preview, the resulting campaign has this name.

### PrimaryCtas

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0
- **Description:** The main calls-to-action (CTAs) for the brief. The agent uses this information to understand the actions that it can use to meet the goals of the campaign.

### PrimaryGoal

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0
- **Description:** The goal of the campaign that’s associated with the brief. The agent uses this field to understand the main objective of the campaign.

### PrimaryKpi

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0
- **Description:** The main key performance indicator (KPI) for measuring progress toward the goal. The agent uses this field to prioritize actions that contribute to the goal of the campaign.

### Priority

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0
- **Description:** The priority of the brief. The agent uses this field to prioritize actions that contribute to the goal of the campaign.

### TargetAudience

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 61.0
- **Description:** A description of the characteristics of the audience that you want to reach through the campaign that’s associated with this brief.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BriefFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

