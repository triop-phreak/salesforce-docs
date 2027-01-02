---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8901e9dba975c8fd56e12d513678dd6fa5086f309cc7b6bffe09503767918ca
title: AutomatedAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-automatedaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-automatedaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8866ccfc34bf56593924822096aa7cea7ad89a6005b1211349dda70e8692822
products:
  - Salesforce Platform
---

# AutomatedAction

Represents the configuration of an automated action, such as a workflow rule.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the automated action.

### ErrorDetail

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The source of the error encountered when executing the automated action.
- **Possible values:**
  - **invalidCondition** — invalidCondition
  - **invalidConditionReference** — invalidConditionReference
  - **invalidConditionValue** — invalidConditionValue
  - **invalidInvocableAction** — invalidInvocableAction
  - **invalidInvocableActionParam** — invalidInvocableActionParam
  - **invalidReferenceEntity** — invalidReferenceEntity
  - **unknownError** — unknownError

### ErrorMessage

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the error encountered when executing the automated action.

### EvalType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** When the automated action runs.
- **Possible values:**
  - **OnCreate** — OnCreate
  - **OnCreateAndUpdate** — OnCreateAndUpdate

### ExecutionType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0
- **Description:** Whether the action runs automatically or generates a reminder.
- **Possible values:**
  - **Automatic** — Automatic
  - **Reminder** — Reminder

### ExecutionUser

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0

### ExtraFilterExpression

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Additional condition logic for cross-object filters.

### ExtraFilterType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Additional criteria for cross-object filters.
- **Possible values:**
  - **Advanced** — Advanced
  - **And** — And
  - **Or** — Or

### FilterExpression

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** If `FilterType` is `Advanced`, this field contains the condition logic.

### FilterType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Criteria for filters.
- **Possible values:**
  - **Advanced** — Advanced
  - **And** — And
  - **Or** — Or

### InvocationName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Invocable action to execute.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the automated action.

### ReferenceEntity

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Entity on which the automated action operates.

### RuleType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0
- **Description:** The type of workflow rule.
- **Possible values:**
  - **ManagerAssigned** — ManagerAssigned
  - **ManagerSubscribed** — ManagerSubscribed
  - **Personal** — Personal
  - **SdrAgent** — SdrAgent

### State

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the alert.
- **Possible values:**
  - **Active** — Active
  - **Error** — Error
  - **Inactive** — Inactive

### SubscriptionState

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 58.0
- **Description:** For users who don’t have an override, the default value of the subscription.
- **Possible values:**
  - **Active** — Active
  - **Inactive** — Inactive

### Summary

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** A human-readable explanation of the automated action, its conditions, and its parameters.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AutomatedActionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AutomatedActionShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

