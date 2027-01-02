---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b87398d8bce376dd93eaa537e2c73e4a40b1e03620003377a7d5ae5935398779
title: OperatingHoursHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-operatinghourshistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghourshistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69399a642c77df3ceda14f1cb288b12d969da8a73d8d44a4f1ecf105be235154
products:
  - Salesforce Platform
---

# OperatingHoursHistory

Represents the history of changes made to tracked fields on an operating hours record.

## Version

Introduced in API version 38.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Field Service must be enabled in your organization, and field tracking for operating hours fields must be configured.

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

### TimeSlotId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the operating hours record being tracked. The history is displayed on the detail page for this record.

