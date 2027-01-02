---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8721008af800e31bd2d5b95af33bee3c6ee14feaf9f9b639fee9cc7d68e9628
title: ServiceResourceCapacityHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-serviceresourcecapacityhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresourcecapacityhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efacda629d0278f71277aedf799a016110dabded8622f11cc349d2bd78acf16a
products:
  - Salesforce Platform
---

# ServiceResourceCapacityHistory

Represents the history of changes made to tracked fields on a service resource capacity record.

## Version

Introduced in API version 38.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Field Service must be enabled in your organization, and field tracking for service resource capacity fields must be configured.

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

### ServiceResourceCapacityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the service resource capacity being tracked. The history is displayed on the detail page for this record.
- **Relationship name:** ServiceResourceCapacity
- **Relationship type:** relationship
- **Refers to:** [ServiceResourceCapacity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresourcecapacity.html)

