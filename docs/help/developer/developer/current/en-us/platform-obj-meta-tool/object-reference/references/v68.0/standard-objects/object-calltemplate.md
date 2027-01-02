---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d089a0c0596b6462bc70f36fca4d30a0f616a510ff8b460a59bceb119e81e48
title: CallTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-calltemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-calltemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c3f01d7f6dde835438768f8a000f501f58c43e08f9463a8a217547c48fa9f13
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

