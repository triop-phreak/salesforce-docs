---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9906916601e5966408980dfa288dd9f0d3509bd353c1521eade994a0a1a8cc8b
title: WorkOrderLineItemHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workorderlineitemhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitemhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a967de0866e6ccdc93b965106de3df08de64b682c867902d1a46c82654230fef
products:
  - Salesforce Platform
---

# WorkOrderLineItemHistory

Represents the history of changes made to tracked fields on a work order line item.

## Version

Introduced in API version 36.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Work orders or Field Service must be enabled in your organization, and field tracking for work order line item fields must be configured.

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

### WorkOrderLineItemId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the work order line item being tracked. The history is displayed on the detail page for this record.

This is a relationship field.
- **Relationship name:** WorkOrderLineItem
- **Relationship type:** relationship
- **Refers to:** [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html)

