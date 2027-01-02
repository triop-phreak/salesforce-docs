---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fe0253b248d72d71d2837aa2e3b131b1d899bf67e2b1e4fdb623a8397a8fc3c
title: LiveAgentSessionHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-liveagentsessionhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-liveagentsessionhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80990293175683a7ee8b18c1f3597b6d85e4f680404d5ecbaf739adbbbfce106
products:
  - Salesforce Platform
---

# LiveAgentSessionHistory

This object is automatically created for each Chat session and stores information about changes made to the session.

**note:** Standard fields for the LiveAgentSession object can only be modified if your administrator has given you editing permissions for these records.

## Version

Introduced in API version 28.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### DataType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Data type of the field that was changed.
- **Possible values:**
  - **Address** — Address
  - **AnyType** — AnyType
  - **AutoNumber** — AutoNumber
  - **Base64** — Base64
  - **BitVector** — BitVector
  - **Boolean** — Boolean
  - **Content** — Content
  - **Currency** — Currency
  - **DataCategoryGroupReference** — DataCategoryGroupReference
  - **DateOnly** — DateOnly
  - **DateTime** — DateTime
  - **Division** — Division
  - **Double** — Double
  - **DynamicEnum** — DynamicEnum
  - **Email** — Email
  - **EncryptedBase64** — EncryptedBase64
  - **EncryptedText** — EncryptedText
  - **EntityId** — EntityId
  - **EnumOrId** — EnumOrId
  - **ExternalId** — ExternalId
  - **Fax** — Fax
  - **File** — File
  - **HtmlMultiLineText** — HtmlMultiLineText
  - **HtmlStringPlusClob** — HtmlStringPlusClob
  - **InetAddress** — InetAddress
  - **Json** — Json
  - **Location** — Location
  - **MultiEnum** — MultiEnum
  - **MultiLineText** — MultiLineText
  - **Namespace** — Namespace
  - **Percent** — Percent
  - **PersonName** — PersonName
  - **Phone** — Phone
  - **Raw** — Raw
  - **RecordType** — RecordType
  - **SfdcEncryptedText** — SfdcEncryptedText
  - **SimpleNamespace** — SimpleNamespace
  - **StringPlusClob** — StringPlusClob
  - **Switchable_PersonName** — Switchable_PersonName
  - **Text** — Text
  - **TimeOnly** — TimeOnly
  - **Url** — Url
  - **YearQuarter** — YearQuarter

### Field

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The name of the field that was changed in a session record.

### LiveAgentSessionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the session record that was changed.
- **Relationship name:** LiveAgentSession
- **Relationship type:** relationship
- **Refers to:** [LiveAgentSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-liveagentsession.html)

### NewValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The new value of the field that was changed.

### OldValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The original value of the field that was changed.

## Usage

Use this object to identify changes to chat session records.

