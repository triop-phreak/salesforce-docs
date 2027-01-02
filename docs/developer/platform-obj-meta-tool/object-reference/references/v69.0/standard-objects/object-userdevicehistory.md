---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f34b7594565435430302589897995ef431237e0122d8e2c7670850a5c8fa042
title: UserDeviceHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userdevicehistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userdevicehistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e09434863adc2ad1ad46b6d3dee08cf280ff1c7ae53edbc6e10f5025d95dd101
products:
  - Salesforce Platform
---

# UserDeviceHistory

Represents tracking information on the UserDevice sObject.

## Version

Introduced in API version 50.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### DataType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of data that has changed.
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
- **Description:** The field that has changed.

### NewValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The value after a change has occurred.

### OldValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The value before a change has occurred.

### UserDeviceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the UserDevice object.
- **Relationship name:** UserDevice
- **Relationship type:** relationship
- **Refers to:** [UserDevice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userdevice.html)

