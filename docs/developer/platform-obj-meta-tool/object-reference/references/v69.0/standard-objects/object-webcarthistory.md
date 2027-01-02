---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07cb1d11864979a16d89ae068da235259f807ed063f733bb0ec2d85f33303875
title: WebCartHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-webcarthistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcarthistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c29be65a4b37d9d8d6cb983c1fe82e45933e4cefda8d71b4b0ac01d15d6f397
products:
  - Salesforce Platform
---

# WebCartHistory

WebCartHistory represents the history of changes to the values in the fields of the `WebCart` object.
For specific version information, see the documentation for [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.md).

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- For specific special access rules, if any, see the documentation for [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.md).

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
- **Description:** Name of the field that was changed.

### NewValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** New value of the field that was changed.

### OldValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** Old value of the field that was changed.

### WebCartId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The unique ID of the `WebCart`.
- **Relationship name:** WebCart
- **Relationship type:** relationship
- **Refers to:** [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html)

