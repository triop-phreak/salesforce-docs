---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bab2ed1022ec832328906450c3289e95e58b22107a7ec78a6a9b5ac8c14164d8
title: SiteHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-sitehistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sitehistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e55d42bffc7dc28a0f319272d83716f67e3014f3131b490ae22023689cf40ce9
products:
  - Salesforce Platform
---

# SiteHistory

Represents the history of changes to the values in the fields of a site.

To access this object, Salesforce Sites must be enabled for your organization.

## Version

This object is generally available in API version 18.0 and later.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- - Customer Portal users can't access this object.
- To view this object, you must have the “View Setup and Configuration” permission.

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
- **Description:** The last value of the field before it was changed.

### SiteId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the associated Site.

This is a relationship field.
- **Relationship name:** Site
- **Relationship type:** relationship
- **Refers to:** [Site](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-site.html)

