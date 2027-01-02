---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bcd31679e5e61833ed6764ed4162424858d9164d69e0f51495765de3b3bdadb
title: IndividualHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-individualhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individualhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4c1630f7bab5e0cfbee86f7227e5f02b5b03bfda2c767fc36883d83346f133c
products:
  - Salesforce Platform
---

# IndividualHistory

Represents the history of changes to values in the fields of a data privacy record, based on the Individual object.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available if Data Protection and Privacy is enabled.
- The Individual object isn’t available to Customer Community, Partner Community, and Customer Portal users.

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
- **Description:** The name of the changed field.

### IndividualId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the data privacy record. Label is **Individual ID**.

This is a relationship field.
- **Relationship name:** Individual
- **Relationship type:** relationship
- **Refers to:** [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html)

### NewValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The updated value of the changed field.

### OldValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The previous value of the changed field.

## Usage

Use this object to identify changes to data privacy records.

This object respects field-level security on the parent object.

