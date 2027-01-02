---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0858bcd64ef65cd3dfe210468be14462ee485a8c23b61ec666662cd180718eb
title: ExpressionFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-expressionfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expressionfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8946cc19726286ea1ee26f88e2528c5066ee1e583640e2af70feec0dd0c849d
products:
  - Salesforce Platform
---
# ExpressionFilter

Represents a logical expression that’s used to control the execution of macro instructions.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContextId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID of the MacroInstruction object that contains the expression.

### FilterConditionLogic

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Optional. The filter conditions to use and the order in which to apply them. For example, ‘1 AND 2’ evaluates condition 1 and then condition 2.

### FilterDescription

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Optional. A description of the filter expression that helps to explain the logic to users. For example, ‘Applies to New cases.’

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Optional. A label for the expression.

## Usage

The ExpressionFilter object is used with the `IF` and `ELSEIF` operations in a [MacroInstruction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-macroinstruction.md). It lets you specify a logical expression that determines whether macro instructions are executed. The object indicates whether any or all conditions must be true.

To represent the conditions that are evaluated, this object uses one or more [ExpressionFilterCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-expressionfiltercriteria.md) child objects. The ExpressionFilter to be used with each criteria is specified in the ExpressionFilterCriteria’s ExpressionFilterId field.

For example, to represent the following conditional statement, the ExpressionFilter object specifies the `FilterConditionLogic` field as `1 AND 2`, where 1 and 2 are ExpressionFilterCriteria objects. In this example, condition 1 is `Case.Status EQUALS New`, and condition 2 is `Case.Origin EQUALS Phone`.



```
IF (Case.Status EQUALS New) AND (Case.Origin EQUALS Phone)
      Select Email QuickAction
      Set Subject…
      Set To…
      Set Body…
      Submit
ENDIF
```

