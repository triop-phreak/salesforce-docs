---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 058bc41ae0a10c040f354b5c57a8f58c7ba8f5c820cae8f8ae692826d95e4541
title: CaseHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-casehistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-casehistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05b98ce9562ee44c463d38b9c572f15563867b833179970b13b9aa1150854c95
products:
  - Salesforce Platform
---

# CaseHistory

Represents historical information about changes that have been made to the associated Case.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is always read-only.

## Fields

### CaseId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the Case associated with this record.

This is a relationship field.
- **Relationship name:** Case
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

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
- **Description:** Name of the case field that was modified, or a special value to indicate some other modification to the case. The possible values, in addition to the case field names, are:

- **ownerAssignment**—The owner of the case was changed.
- **ownerAccepted**—A user took ownership of a case from a queue.
- **ownerEscalated**—The owner of the case was changed due to case escalation.
- **external**—A user made the case visible to customers in the Customer Self-Service Portal.

### IsDeleted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter
- **Description:** Indicates whether the object has been moved to the Recycle Bin (`true`) or not (`false`). Label is **Deleted**.

### NewValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** New value of the modified case field. Maximum of 255 characters.

### OldValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** Previous value of the modified case field. Maximum of 255 characters.

## Usage

Case history entries are indirectly created each time a case is modified.

Two rows are added to this record when foreign key fields change. One row contains the foreign key object names that display in the online application. For example, `Jane Doe` is recorded as the name of a Contact. The other row contains the actual foreign key ID that is only returned to and visible from the API.

This object respects field level security on the parent object.

