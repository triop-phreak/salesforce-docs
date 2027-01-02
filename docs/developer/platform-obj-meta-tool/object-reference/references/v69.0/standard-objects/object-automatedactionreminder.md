---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a1e2f934963197249c260dfc99e698bd9fec75ace7c27ccce187644263e018e
title: AutomatedActionReminder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-automatedactionreminder.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-automatedactionreminder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccc0ac18116e123cfa17eba227a93d87867b5329d3c73fce9e1a5a1d296bfd2d
products:
  - Salesforce Platform
---

# AutomatedActionReminder

Represents a reminder to the end user to take an action in the future.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionTakenDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Timestamp of when the user took the action suggested by the reminder.

### AutomatedActionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the automated action.

This field is a relationship field.
- **Relationship name:** AutomatedAction
- **Relationship type:** relationship
- **Refers to:** [AutomatedAction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-automatedaction.html)

### IsValidForUser

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the automated action is active and accessible to the user who owns the record (`true`) or not (`false`).

The default value is `false`.
- **Default value:** false

### ReferenceRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The record that triggered the reminder. For example, when a rule is set to Case, the value of this field is `CaseId`.

This field is a polymorphic relationship field.
- **Relationship name:** ReferenceRecord
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### StartDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time this reminder is scheduled to be displayed to the user.

### State

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the reminder.
- **Possible values:**
  - **Active** — Active
  - **Completed** — Completed
  - **Disabled** — Disabled
  - **Dismissed** — Dismissed
  - **Expired** — Expired

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of automated action reminder.
- **Possible values:**
  - **Reminder** — Reminder

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AutomatedActionReminderOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AutomatedActionReminderShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

