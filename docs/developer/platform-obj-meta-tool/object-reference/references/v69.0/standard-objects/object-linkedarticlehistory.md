---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f11af8791cf5f73d7f8d3f421d8c73acca7918b9beeef0f3438f80035210bd9d
title: LinkedArticleHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-linkedarticlehistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-linkedarticlehistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0feebfd99af50d7be5f1ffcdfc23395961f28b56e8da9e3fe4635e5c6f3fd9f6
products:
  - Salesforce Platform
---

# LinkedArticleHistory

Represents the history of changes made to tracked fields on a linked article.

## Version

Introduced in API version 37.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Knowledge must be enabled in your org.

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

### LinkedArticleId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the tracked linked article. The history is displayed on the detail page for this record.
- **Relationship name:** LinkedArticle
- **Relationship type:** relationship
- **Refers to:** [LinkedArticle](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-linkedarticle.html)

### NewValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The new value of the field that was changed.

### OldValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The value of the field before it was changed.

