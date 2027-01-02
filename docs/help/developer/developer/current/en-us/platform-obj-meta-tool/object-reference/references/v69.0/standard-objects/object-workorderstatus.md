---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a67504550a873be811333b1f5493ef6907a054f3b21d9011f1537911cc4854d6
title: WorkOrderStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workorderstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db1b225e23ee66d4592a61a451f79e9d95e892b1665c642090a8fa941397b0c3
products:
  - Salesforce Platform
---
# WorkOrderStatus

Represents a possible status of a work order in field service.

## Version

Introduced in API version 40.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The API name of the status value.

### IsDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates that the status value is the default status on work orders. Only one status value can be the default.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label for the picklist value that appears in the UI.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The value’s position in the drop-down list of values in the UI.

### StatusCode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status category that the value corresponds to. The Status Category field has seven values which are identical to the default Status values.

## Usage

The Status field on work orders comes with the following values:

- New—Work order was created, but there hasn’t yet been any activity.
- In Progress—Work has begun.
- On Hold—Work is paused.
- Completed—Work is complete.
- Cannot Complete—Work could not be completed.
- Closed—All work and associated activity is complete.
- Canceled—Work is canceled, typically before any work began.

The WorkOrderStatus object corresponds to the Status field. Adding a value to the Status field—for example, Canceled By Customer—creates a work order status record, and vice versa.

**note:** Work orders also come with a StatusCategory field whose values are identical to the default Status values. If you create custom Status values, you must indicate which category it belongs to. For example, if you create a `Customer Absent` value, you may decide that it belongs in the `Cannot Complete` category. To learn which processes reference StatusCategory, see [How are Status Categories Used?](https://help.salesforce.com/articleView?id=fs_status_categories.htm)

