---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f1edb0a36e3ed68ae71d30e1fa35aeec24489e7a10dfacc499afd526322c43b
title: Swarm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-swarm.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-swarm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ef0c0bbdbab40197ec851fdc7eaa46823efdc35ff964c955907e3bbf837f137
products:
  - Salesforce Platform
---
# Swarm

Represents a team of agents, Salesforce users, or Slack users in a Slack channel or thread dedicated to solving a problem. This problem can be related to a support case, incident, sales opportunity, or change request.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object for swarming in Salesforce, enable the Run Flows and Service Cloud User user permissions. For swarming in Slack, connect Salesforce to Slack and enable the Run Flows and Slack Service User user permissions.

## Fields

### CollaborationRoomId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the collaboration room.

This field is a relationship field.
- **Relationship name:** CollaborationRoom
- **Relationship type:** relationship
- **Refers to:** [CollaborationRoom](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationroom.html)

### CollaborationTool

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Tool used for swarming.
- **Possible values:**
  - **None** (default)
  - **Slack**
- **Default value:** None

### CollaborationUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** URL of the Slack channel or thread.

### EndedDateTime

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date and time the swarm ended.

### HelpNeeded

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Short description of the problem that the swarm is trying to solve.

### IsDedicatedChannel

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates if the swarm is happening in a dedicated channel (`true`) or in an existing channel (`false`).
- **Default value:** false

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### MessageKey

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the Slack thread or message.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the swarm.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** ID of the swarm owner.

This field is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the record the swarm’s problem is related to. The record can be of, for example, a case, incident, sales opportunity, or change request.

This field is a polymorphic relationship field.
- **Relationship name:** RelatedRecord
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### StartedDateTime

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Date and time the swarm started.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Status of the swarm.
- **Possible values:**
  - **Closed**
  - **In Progress**
  - **New** (default)
  - **Waiting (Custom)**
- **Default value:** New

### UsageType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Type of swarm.
- **Possible values:**
  - **CareMgmt** — Care Coordination
  - **DealRoom** — Sales Channel
  - **PartnerChannel** — Partner Account Channel
  - **Swarming** (default)
- **Default value:** Swarming

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SwarmFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [SwarmHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [SwarmOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SwarmShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

