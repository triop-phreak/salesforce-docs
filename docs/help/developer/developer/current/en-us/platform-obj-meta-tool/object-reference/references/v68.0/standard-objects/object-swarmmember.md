---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d3343ab0e47cc4918d77f104382383720afa9033a78b150c9341bfc4326a481
title: SwarmMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-swarmmember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-swarmmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e8cc919c85ca1289aba0f9a3a84efef79614bc4792d2f966b41a5b858798ed3
products:
  - Salesforce Platform
---
# SwarmMember

Represents a Salesforce member, such as an agent, of a swarm.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object for swarming in Salesforce, enable the Run Flows and Service Cloud User user permissions. For swarming in Slack, connect Salesforce to Slack and enable the Run Flows and Slack Service User user permissions.

## Fields

### AssignedDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date and time the member is added to the swarm.

### CompletedDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date and time the member exits the swarm or the swarm closes.

### HelpNeeded

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Short description of the problem that the swarm is trying to solve.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the swarm or record number.

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the record the swarm’s problem is related to. The record can be of, for example, a case, incident, sales opportunity, or change request.

This field is a polymorphic relationship field.
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), FinancialDeal, [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html), Release, [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Status of the swarm member or swarm.

The default value is `New`.
- **Possible values:**
  - **Closed** — Closed
  - **In Progress** — In Progress
  - **New** — New (default)
- **Default value:** New

### SwarmId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the swarm the member belongs to.

This field is a relationship field.
- **Relationship name:** Swarm
- **Relationship type:** relationship
- **Refers to:** [Swarm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-swarm.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SwarmMemberFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [SwarmMemberHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [SwarmMemberOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SwarmMemberShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

