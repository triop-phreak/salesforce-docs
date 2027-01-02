---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddc51ddca1b79d9b99cf395413977b9e921274584cbbe1990c04f3efac8ad50d
title: Macro
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-macro.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-macro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4be14ee70981a2164e2d87d94747fe67bf20a2f0c2f9a69da2b865d66b479b9b
products:
  - Salesforce Platform
---
# Macro

Represents a macro, which is a set of instructions that tells the system to perform one or more tasks.

## Version

Introduced in API version 32.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of what this macro does.

### FolderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Returns the ID of the folder that contains the macro.

### FolderName

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** Name of the folder that contains the macro.

### IsAlohaSupported

- **Type:** boolean
- **Properties:** Defaulted on create, Filter
- **Description:** Specifies whether the macro is supported in Salesforce Classic.

### IsLightningSupported

- **Type:** boolean
- **Properties:** Defaulted on create, Filter
- **Description:** Specifies whether the macro is supported in Lightning Experience.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time that the macro record was last referenced.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time that the macro record was last viewed.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the macro.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** ID of the owner of the session record.

### StartingContext

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The object the macro performs actions on. In Salesforce Classic, macros are supported on objects with both feed-based layouts and quick actions. In Lightning Experience, macros are supported on standard and custom objects that allow quick actions and have a customizable page layout.

## Usage

A macro definition consists of a Macro object and several associated [MacroInstruction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-macroinstruction.md) objects.

First, create a Macro object. Then, create MacroInstructions that specify objects, operations, conditions, and targets for the macro.

A macro contains an ordered list of macro instructions whose index field, `sortOrder`, is 0-based. If there’s an incorrect sequence of macro instructions, the macro doesn’t execute.

If you update a macro definition or add or remove instructions from a macro, make sure that the `sortOrder` field that defines the execution order is correct. To delete an entire macro definition, invoke the delete operation on the Macro object.

The table describes the supported macro instruction targets and how they relate to each other.

**note:** Strings indicated by `<brackets>` are variables. The variable description describes the required type. For example, `Tab.<EntityApiName>` requires the entity name. If your custom entity name is `MyCustomObject`, your target API is `Tab.MyCustomObject__c`.

If a macro instruction listed in the table supports an implicit operation, you can use that operation as a direct child instruction without explicitly specifying a target. The hyphens used in the table illustrate the hierarchical relationship between targets. A target isn't available if its parent isn’t.

### Macro Instruction Target Grammar and Hierarchy

| Target API Name | Supported Operations |
| --- | --- |
| `Tab.<EntityApiName>` | SELECT, CLOSE (implicit) |
| `- QuickAction.<EntityApiName>.<QuickActionName>` | SELECT, SUBMIT (implicit) |
| `- - Field.<QATargetEntityApiName>.<FieldApiName>` | SET |
| `- - Field.<QATargetEntityApiName>.<MultilineTextFieldApiName>.cursor` | INSERT |
| `- - Field.<QATargetEntityApiName>.<SinglelineTextFieldApiName>.end` | INSERT |
| `- QuickAction.Case.Email` | SELECT, SUBMIT (implicit) |
| `- - Field.EmailMessage.<FieldApiName>` | SET |
| `- - Field.EmailMessage.<MultilineTextFieldApiName>.cursor` | INSERT |
| `- - Field.EmailMessage.<SinglelineTextFieldApiName>.end` | INSERT |
| `- - Field.EmailTemplate` | SET |
| `- SidebarCmp.Knowledge` | SELECT |
| `- - SearchAction.KnowledgeArticle` | SELECT |
| `- - - Field.SearchString` | SET, INSERT |
| `- - - Command.Search` | SUBMIT |
| `- - SearchResult.KnowledgeArticle.MostRecentItem` | SELECT |
| `- - - Command.AttachToRecord` | SUBMIT |
| `- - - Command.InsertToEmail` | SUBMIT |
| `- - - Command.AttachToEmailAsPDF` | SUBMIT |

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MacroChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [MacroHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [MacroOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [MacroShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

## Additional Information

This example describes a macro that opens a quick action, sets some fields in the quick action, and submits the quick action. 

```
0. SELECT Tab.Case
1.   SELECT QuickAction.Case.Email
2.     SET Field.EmailMessage.Subject
3.     SET Field.EmailMessage.ToAddress
4.     INSERT Field.EmailMessage.HtmlBody.cursor
5.     SUBMIT
```

