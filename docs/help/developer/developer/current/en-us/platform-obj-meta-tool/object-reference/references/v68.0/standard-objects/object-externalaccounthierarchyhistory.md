---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85b3e8ca948bdbbe715c7f731e34ba7165242ed5a55da849d3cb75d41dccbd55
title: ExternalAccountHierarchyHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-externalaccounthierarchyhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalaccounthierarchyhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0af6c17dc3791cb0df13149522c0ff844404ab880557a6040dae403b591664e
products:
  - Salesforce Platform
---

# ExternalAccountHierarchyHistory

Represents the history of changes to values in the fields of an external account hierarchy.

## Version

Introduced in API version 50.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- You must have a Partner or Customer Community Plus license.

## Fields

### DataType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of data in the field.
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

### ExternalAccountHierarchyId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the external account hierarchy.
- **Relationship name:** ExternalAccountHierarchy
- **Relationship type:** relationship
- **Refers to:** [ExternalAccountHierarchy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externalaccounthierarchy.html)

### Field

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Possible values are:

- Account
- HierarchyType - Hierarchy Type
- IsAccessibleToParent - Is Accessible to Parent
- IsActive - Is Hierarchy Active
- Name
- Owner
- Parent
- Created - Created.
- FeedEvent - Feed Event
- IndividualMerged - Individual Merged
- Locked - Record Locked
- OwnerAccepted - Owner (Accepted)
- OwnerAssignment - Owner (Assignment)
- Unlocked - Record unlocked

### NewValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The updated value of the changed field.

### OldValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The previous value of the changed field.

