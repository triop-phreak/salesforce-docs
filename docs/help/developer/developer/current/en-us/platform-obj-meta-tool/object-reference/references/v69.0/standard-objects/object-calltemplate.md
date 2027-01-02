---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56d66fbf98cfe9db2f6b844e422e71d3f91731cdac625d0eee02185abbe9c39a
title: CallTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-calltemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calltemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7674de4b17cb0cd0d0f3632dc9717a7d5c9e2cff1621d696b7ca4a219b6dafd9
products:
  - Salesforce Platform
---

# CallTemplate

Represents a call script for users to read when making calls.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The description of the call script.

### HtmlBody

- **Type:** textarea
- **Properties:** Nillable
- **Description:** The body content of the call script.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time stamp that indicates when the current user last viewed a record that is related to this CallTemplate.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time stamp that indicates when the current user last viewed this CallTemplate. If this value is null, this record might have been only referenced (`LastReferencedDate`) and not viewed.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the call script.

### OwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the user who owns the call script.

### TemplateType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of call template.
- **Possible values:**
  - **Text**

### TotalCalls

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total number of calls that use the CallTemplate.

### TotalCallsCallBackLater

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total Call Back Later call results that use the CallTemplate.

### TotalCallsLeftVoicemail

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total Left Voicemail call results that use the CallTemplate.

### TotalCallsMeaningfulConnect

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total Meaningful Connect call results that use the CallTemplate.

### TotalCallsNotInterested

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total Not Interested call results that use the CallTemplate.

### TotalCallsUncategorized

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total uncategorized call results that use the CallTemplate.

### TotalCallsUnqualified

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total Unqualified call results that use the CallTemplate.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CallTemplateChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

