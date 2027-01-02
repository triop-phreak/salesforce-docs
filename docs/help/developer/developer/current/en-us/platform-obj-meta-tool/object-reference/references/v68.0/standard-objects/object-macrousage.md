---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af529979469c25304789a0454076f3df2dd427ce82c95b441509558d6be012e3
title: MacroUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-macrousage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-macrousage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a89a740845b80e863043760defada52f37be3c250b032f4875d1483697d79439
products:
  - Salesforce Platform
---
# MacroUsage

Represents macro usage on a record, including which macro was used, who used it, and how they used it.

## Version

Introduced in API version 47.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `delete()`

describeSObjects(), getDeleted(), getUpdated(), query(), retrieve()

delete() is supported in API version 55.0 and later.

## Special Access Rules
- This object is always read-only. Only users with “Modify All Data” permission can delete MacroUsage records.

## Fields

### AppContext

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Context in which the macro was run.
- **Possible values:**
  - **Aloha** — Salesforce Classic
  - **Lightning** — Lightning Experience
  - **Unknown**

### ConditionCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of conditional instructions contained in the macro at execution.

### ContextRecord

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the record on which the macro was run.

### DurationInMs

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The execution time, in milliseconds, for the macro.

### ExecutedInstructionCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of macro instructions that ran successfully. If the macro completed successfully, this value is the same as `InstructionCount`.

### ExecutionEndTime

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time at which macro execution completed.

### ExecutionState

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The end state of macro execution.
- **Possible values:**
  - **SUCCESS**
  - **FAILURE**
  - **CANCELED**

### FailureReason

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** If `ExecutionState` is failure, this field stores the reason for the failure.
- **Possible values:**
  - **ACCESS**
  - **GENERIC**
  - **TIMEOUT**
  - **UNSUPPORTED**

### FolderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the folder containing the macro at the time it was used.

### InstructionCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of instructions in the macro at the start of execution.

### IsFromBulk

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If true, the macro was run as a bulk macro. When a bulk macro is run on multiple records, usage is recorded per record.

### MacroID

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the macro.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Name of the macro.

### OwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the group or user that owns the macro.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the user that ran the macro.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MacroUsageOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [MacroUsageShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

