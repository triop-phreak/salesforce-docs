---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0547f2939ff260e0c9e0e7ebb23f3482567fc83174edc4ae1ec86492a9583952
title: MacroInstruction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-macroinstruction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-macroinstruction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5358f3755d7d170e1a0b82516ec33c14e1fa6d33afacce002fe96da3633e2255
products:
  - Salesforce Platform
---
# MacroInstruction

Represents an instruction in a macro. An instruction can specify the object that the macro interacts with, the context or publisher that the macro works within, the operation or action that the macro performs, and the target of the macro’s actions.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### MacroId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the macro that contains this instruction.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, Sort
- **Description:** Name of the instruction.

### Operation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The action that the macro instruction performs. 



To create macro instructions that execute conditionally, these values are available in API version 46.0 and later.
- **Possible values:**
  - **Select**
  - **Set**
  - **Insert**
  - **Submit**
  - **Close**
  - **IF** — To create macro instructions that execute conditionally, these values are available in API version 46.0 and later.
  - **ELSEIF** — To create macro instructions that execute conditionally, these values are available in API version 46.0 and later.
  - **ELSE** — To create macro instructions that execute conditionally, these values are available in API version 46.0 and later.
  - **ENDIF** — To create macro instructions that execute conditionally, these values are available in API version 46.0 and later.

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Order of this instruction in the macro.

### Target

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The object that’s the target of the operation. For example, the target for the active case tab (Tab.Case) or a quick action, like the Send Email action on the case object (QuickAction.Case.SendEmail).

In Lightning Experience, macros are supported on standard and custom objects that allow quick actions and have a customizable page layout.

In Salesforce Classic, macros are supported on objects with feed-based layouts and quick actions.

You can specify relative dates and times for the following targets.

- DateTime
- Date
- Time
- DueDate
- Birthday

### Value

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Value of a field. If the operation is Select, then the value is null, because the operation selects the object on which the macro performs an action. An instruction can contain both a `Value` field and a `ValueRecord` field, but only one of these fields can have a value. The other field value must be null.

To create relative dates and times, specify a valid Salesforce formula, prefaced by `MacroFormula`. For example, the following formula creates a date that is 1 day from now:

`MacroFormula:NOW() + 1`

You can’t edit custom relative formulas in the Macro Builder.

### ValueRecord

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the value or record. The `ValueRecord` can be either a value or a record, but not both. An instruction can contain both a `Value` field and a `ValueRecord` field, but only one of these fields can have a value. The other field value must be null.

## Usage

MacroInstructions can specify objects, operations, conditions, and targets. For example, a macro containing these instructions performs a quick action that sends an email.



```
Select Email QuickAction
      Set Subject…
      Set To…
      Set Body…
      Submit
```



You can create conditional macros using `IF`, `ELSEIF`, `ELSE`, and `ENDIF` as operations. In a conditional statement, the [ExpressionFilter](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expressionfilter.md) and [ExpressionFilterCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expressionfiltercriteria.md) objects are used to control which instructions execute. The ExpressionFilter object lets you define a logical expression with one or more conditions. It uses a child object, ExpressionFilterCriteria, to represent each condition that is evaluated.

For example, consider the following conditional statement and macro instructions.



```
IF (Case.Status EQUALS New) AND (Case.Origin EQUALS Phone)
      Select Email QuickAction
      Set Subject…
      Set To…
      Set Body…
      Submit
ELSE
      Select Update Case Detail
      Update Case Description…
      Submit
ENDIF
```



The ExpressionFilter object includes a `FilterConditionLogic` field containing `1 AND 2`, where 1 and 2 are ExpressionFilterCriteria objects. The SortOrder field in the ExpressionFilterCriteria object maps condition 1 to `Case.Status EQUALS New`, and condition 2 to `Case.Origin EQUALS Phone`. If the conditional statement evaluates to true, then the instructions in the `IF` block are executed; otherwise, the instructions in the `ELSE` block are executed.

Any number of macro instructions can be present inside an `IF`, `ELSEIF`, or `ELSE` block. In addition, conditions can be nested.

## Data Model

![The MacroInstruction data model.](https://developer.salesforce.com/docs/platform/object-reference/references/images/Sforce_macroinstruction.png)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MacroInstructionChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

