---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5eb76222256d168e212be2c672d6a1955c2001811bbb52e31e1872fa43ca8dae
title: ShiftHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-shifthistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shifthistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f00f16afd18b6a96556f5616f63615d0d1e2a4b072d685a169424134fa707808
products:
  - Salesforce Platform
---

# ShiftHistory

Represents the history of changes made to tracked fields on a time sheet.

## Version

Introduced in API version 46.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Field Service must be enabled in your organization, and field tracking for shift fields must be configured.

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
- **Description:** The name of the field that was changed.

### NewValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The new value of the field that was changed.

### OldValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The value of the field before it was changed.

### ShiftId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the shift being tracked. The history is displayed on the detail page for this record.

This is a relationship field.
- **Relationship name:** Shift
- **Relationship type:** relationship
- **Refers to:** [Shift](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shift.html)

## Usage

Scheduling and dispatching service resources using shift data is not supported in API version 46.0.

