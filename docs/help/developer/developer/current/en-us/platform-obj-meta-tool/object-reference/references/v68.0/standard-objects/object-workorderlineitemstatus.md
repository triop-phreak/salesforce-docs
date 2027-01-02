---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42f10dc35075fa54d5f2ad2c0149a04483f85550ed95cc699a1032cbb9ba2654
title: WorkOrderLineItemStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workorderlineitemstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitemstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0e337ede02aad70e7960efe902a053f41ec4e81429977996ee64556310b9e16
products:
  - Salesforce Platform
---
# WorkOrderLineItemStatus

Represents a possible status of a work order line item in field service.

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

The Status field on work order line items comes with the following values:

- New—Line item was created, but there hasn’t yet been any activity.
- In Progress—Work has begun.
- On Hold—Work is paused.
- Completed—Work is complete.
- Cannot Complete—Work could not be completed.
- Closed—All work and associated activity is complete.
- Canceled—Work is canceled, typically before any work began.

The WorkOrderLineItemStatus object corresponds to the Status field. Adding a value to the Status field—for example, Canceled By Customer—creates a work order line item status record, and vice versa.

**note:** Work order line items also come with a StatusCategory field whose values are identical to the default Status values. If you create custom Status values, you must indicate which category it belongs to. For example, if you create a `Customer Absent` value, you may decide that it belongs in the `Cannot Complete` category. To learn which processes reference StatusCategory, see [How are Status Categories Used?](https://help.salesforce.com/articleView?id=fs_status_categories.htm)

