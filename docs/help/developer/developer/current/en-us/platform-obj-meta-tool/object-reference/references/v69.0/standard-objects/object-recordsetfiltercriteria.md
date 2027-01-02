---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6679c6dbb746481e63c0f74e681bef02348151a20c64368af6de37e3e16e3b96
title: RecordsetFilterCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-recordsetfiltercriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordsetfiltercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7913fa9f2384737e01d41c41c93402c3bdd60d54007355b668d476c1220982ce
products:
  - Salesforce Platform
---
# RecordsetFilterCriteria

Represents a set of filters that can be used to match service appointments or assets based on your criteria fields.

## Version

Introduced in API version 49.0.

This object is available in API version 50.0 and later. Assets and maintenance work rules are available in API version 52.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### CustomLogic

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the recordset filter criteria.

### FilteredObject

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 52.0
- **Description:** The object used to define the filter criteria.
- **Possible values:**
  - **Asset** — Asset
  - **ServiceAppointment** — ServiceAppointment

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the recordset filter criteria is associated with shifts or maintenance work rules (`true`) or not (`false`).
- **Default value:** false

### LogicalOperator

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 53.0
- **Description:** Defines the logic to evaluate multiple recordset filter criteria rules.
- **Possible values:**
  - **AND** — AND
  - **OR** — OR

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the recordset filter criteria.

### SourceObject

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 52.0
- **Description:** The source object that the filtered criteria are applied to. Shifts and maintenance work rules are available in API version 52.0 and later. Appointment bundle objects are available in API version 53.0 and later.
- **Possible values:**
  - **ApptBundleAggrPolicy** — ApptBundleAggrPolicy — Appointment Bundle Aggregation Policy
  - **ApptBundleConfig** — ApptBundleConfig — Appointment Bundle Config
  - **Shift** — Shift
  - **ContractLineOutcome** — ContractLineOutcome
  - **MaintenanceWorkRule** — MaintenanceWorkRule

## Usage

Let's say an employee is open to working a 9 am to 5 pm shift on a Sunday but only for emergency appointments. In this case, the `SourceObject` is `Shift` and the `FilteredObject` is `ServiceAppointment`. The service appointments available for that shift are filtered for emergency appointments using the `RecordsetFilterCriteriaRule` object.

RecordSetFilterCriteria isn’t available for report types.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [RecordsetFilterCriteriaFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [RecordsetFilterCriteriaHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [RecordsetFilterCriteriaOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [RecordsetFilterCriteriaShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

