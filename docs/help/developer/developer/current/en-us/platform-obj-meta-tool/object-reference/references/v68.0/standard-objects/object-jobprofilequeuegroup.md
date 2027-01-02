---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 298908c14dadb49a441af4472cb8a3f242322c0c08e16c2948e4bade5c1aacbb
title: JobProfileQueueGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-jobprofilequeuegroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-jobprofilequeuegroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 263debefaab34b5e948e89f480fd7a987e11477b2b356877b7249b1027dc09d0
products:
  - Salesforce Platform
---
# JobProfileQueueGroup

JobProfileQueueGroup defines the mapping between Queue and JobProfile and configurations for capacity plans in Workforce Engagement.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Org must have the Workforce Engagement, Workforce Engagement Configuration, and Omni org preferences enabled. User must have the Workforce Engagement Analyst or Planner user permission set.

## Fields

### AnswerTime

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The answer time (in seconds) for a specific group.

### CapacityPerJobProfile

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The max number of work units that an agent can handle for a specific job profile.

### GroupCapacity

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The distributed number of work units among groups to which a specific job profile is associated.

### GroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Identifies the group or queue record.

This is a relationship field.
- **Relationship name:** Group
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### JobProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Identifies the job profile record.

This is a relationship field.
- **Relationship name:** JobProfile
- **Relationship type:** relationship
- **Refers to:** [JobProfile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-jobprofile.html)

### JobProfileShrinkage

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** The shrinkage for a specific job profile.

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The priority of a group per job profile.

### ServiceLevelAgreementPerc

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** The expected SLA percentage for a specific group.

### WorkType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** A type of group, indicating whether a queue is synchronous or asynchronous.

The default value is 'S'.
- **Possible values:**
  - **A** — A — Async
  - **S** — S — Sync

