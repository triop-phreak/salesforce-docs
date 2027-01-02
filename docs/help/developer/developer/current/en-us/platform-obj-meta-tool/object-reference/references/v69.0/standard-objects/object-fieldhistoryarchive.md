---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d069c4b6e0e276572a873e593dea1a49487d785606e76932efd7657f9483e28
title: FieldHistoryArchive
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-fieldhistoryarchive.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-fieldhistoryarchive.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f7f5dfcbb4cfd4bcfe8bcd05e922a0bcee7edd5d9c382cd75318be7f88811f0
products:
  - Salesforce Platform
---
# FieldHistoryArchive

Represents field history values for all objects that retain field history. `FieldHistoryArchive` is a big object, available only to users with the “Retain Field History” permission.

Each instance of the `FieldHistoryArchive` object represents a single change in the value of a field. `FieldHistoryArchive` stores history for both standard and custom fields.

The `Field` field returns the name of the field unless the parent field or object is deleted, in which case it returns the field ID. You can use the ID to retrieve the old field and object name from the `FieldNameAfterArchival` and `ParentNameAfterArchival` fields, respectively.

## Version

Introduced in API version 29.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### ArchiveFieldName

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** The name of the field at the time the data was archived. If the field name changed, the name is sometimes not the same for all records related to a single field.

### ArchiveParentName

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** The name of the parent object at the time the data was archived. If the object name changed, the name is sometimes not the same for all records related to a single field.

### ArchiveParentType

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** The type of the field at the time the data was archived. If the field type changed, the type is sometimes not the same for all records related to a single field.

### ArchiveTimestamp

- **Type:** datetime
- **Properties:** Nillable
- **Description:** The date and time at which the data was archived.

### Field

- **Type:** picklist
- **Properties:** Group, Restricted picklist
- **Description:** The name of the field that was changed. If the field is deleted from the parent object, the `Field` field contains the field ID instead.

### FieldHistoryType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The name of the object that contains the field history.
- **Possible values:**
  - **Account** — Account
  - **Article** — Article
  - **Asset** — Asset
  - **AuthorizationFormConsent** — AuthorizationFormConsent — Available in version 58.0 and later.
  - **Case** — Case
  - **CommSubscriptionConsent** — CommSubscriptionConsent — Available in version 58.0 and later.
  - **Contact** — Contact
  - **ContactPointConsent** — ContactPointConsent — Available in version 58.0 and later.
  - **ContactPointTypeConsent** — ContactPointTypeConsent — Available in version 58.0 and later.
  - **Contract** — Contract
  - **ContractLineItem** — ContractLineItem
  - **Crisis** — Crisis
  - **Employee** — Employee
  - **EmployeeCrisisAssessment** — EmployeeCrisisAssessment
  - **Entitlement** — Entitlement
  - **Individual** — Individual
  - **InternalOrganizationUnit** — InternalOrganizationUnit
  - **Knowledge** — Knowledge
  - **Lead** — Lead
  - **Opportunity** — Opportunity
  - **Order** — Order
  - **OrderItem** — OrderItem
  - **PartyConsent** — PartyConsent — Available in version 58.0 and later.
  - **Pricebook2** — Pricebook2
  - **PricebookEntry** — PricebookEntry
  - **Product2** — Product2
  - **ServiceAppointment** — ServiceAppointment
  - **ServiceContract** — ServiceContract
  - **Solution** — Solution
  - **WorkOrder** — WorkOrder
  - **WorkOrderLineItem** — WorkOrderLineItem

### HistoryId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 42.0
- **Description:** The ID of the relevant history object (for example, AccountHistory). This field is available in versions 42.0 and later.

### NewValue

- **Type:** anytype
- **Properties:** Nillable
- **Description:** The new value of the modified field.

### OldValue

- **Type:** anytype
- **Properties:** Nillable
- **Description:** The previous value of the modified field.

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the object that contains the field (the parent object).

## Usage

When sorting fields, order them as follows:

1. `FieldHistoryType` `ASC`
2. `ParentID` `ASC`
3. `CreatedDate` `DESC`

