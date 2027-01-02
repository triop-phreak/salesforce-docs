---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c284ede2bfad14de6ca2e820ff6724b5135e79ae7f987ba9d2265081f2d63dcf
title: ApprovalDelegation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-approvaldelegation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approvaldelegation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 258c3270098ec57ba10411cbcfb24d015729c8f1fd05451d8dc727f56edabced
products:
  - Salesforce Platform
---
# ApprovalDelegation

Represents an approval delegation that transfers a user's approval responsibilities to another user, group, or queue for a specified date range.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available in Enterprise, Unlimited, and Developer Editions where Advanced Approvals is enabled.

## Fields

### Comments

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Description:** The comments added by the user creating the delegation record.

### DelegatedFromUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 68.0
- **Description:** The ID of the user delegating their approval responsibilities to another user, group, or queue.

This field is a relationship field.
- **Relationship name:** DelegatedFromUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### DelegatedToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 68.0
- **Description:** The ID of the user, group, or queue receiving the delegated approval responsibilities.

This field is a polymorphic relationship field.
- **Relationship name:** DelegatedTo
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### EndDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Description:** The date and time when the delegation becomes inactive, adjusted according to the delegator's timezone. If left empty, the delegation remains active indefinitely.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated name of the approval delegation record, for example AD-000000001.

### StartDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Introduced:** API version 68.0
- **Description:** The date and time when the delegation becomes active, adjusted according to the delegator's timezone.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ApprovalDelegationHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

## Associated Objects

[ApprovalDelegationHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): History is available for tracked fields of the object.

