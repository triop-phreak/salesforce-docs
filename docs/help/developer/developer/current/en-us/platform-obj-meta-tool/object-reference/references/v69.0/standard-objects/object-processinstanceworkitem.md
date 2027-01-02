---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ba47dbd12921879538ec0109ac5526cc2264fc901a5b258200d098a40d3136d
title: ProcessInstanceWorkitem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-processinstanceworkitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processinstanceworkitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 729128d6e3bd4fa56492f8fdde84706eeae2e557b6420fa6bd82998f2bed5582
products:
  - Salesforce Platform
---
# ProcessInstanceWorkitem

Represents a user’s pending approval request.

ProcessInstanceWorkitem fields are never populated for approval process instances that were completed before the Summer ’14 rollout. For approval process instances that were pending during the Summer ’14 rollout, all ProcessInstanceWorkitem fields are populated after the approval process instance is next acted upon after the Summer ’14 rollout, with three exceptions. The `ElapsedTimeInDays`, `ElapsedTimeInHours`, and `ElapsedTimeInMinutes` fields are never populated in ProcessInstanceWorkitem records for which equivalent ProcessInstanceStep records were created before the Summer ’14 rollout.

For all other ProcessInstanceWorkitem records, these three fields are populated after the approval process instance is next acted upon after the Summer ’14 rollout.

ProcessInstanceHistory combines fields from ProcessInstanceStep and ProcessInstanceWorkitem. As a result, incorrect elapsed times of 0 can appear in ProcessInstanceHistory records because the elapsed time fields were never populated in the related ProcessInstanceWorkitem record.

**note:** Exceptions apply to approval history data retrieved with this object and are available only via SOAP API. For each approval process instance that was pending when Summer '14 became available for your organization, some field values are never populated or are populated only after the rollout. Other fields are populated only after the approval process instance is next acted upon—such as when a user approves, rejects, or reassigns an approval request—after the Summer '14 rollout.

**note:** Knowledge articles use ProcessInstanceWorkitem records to track the article history, so ProcessInstanceWorkitems records associated with Knowledge articles can’t be deleted.

## Version

Introduced in API version 8.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Fields

### ActorId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** ID of the user responsible for approving an approval request.

This field is a polymorphic relationship field.
- **Relationship name:** Actor
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### ElapsedTimeInDays

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 31.0
- **Description:** The total time in days since this approval request was started.

### ElapsedTimeInHours

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 31.0
- **Description:** The total time in hours since this approval request was started.

### ElapsedTimeInMinutes

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 31.0
- **Description:** The total time in minutes since this approval request was started.

### OriginalActorId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the user originally assigned this approval request.

This field is a polymorphic relationship field.
- **Relationship name:** OriginalActor
- **Relationship type:** polymorphic
- **Refers to:** Queue, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ProcessInstanceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the ProcessInstance associated with this approval request.

This field is a relationship field.
- **Relationship name:** ProcessInstance
- **Relationship type:** relationship
- **Refers to:** [ProcessInstance](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processinstance.html)

## Usage

Use this object to manage a pending approval request for a user.

