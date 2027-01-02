---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2b37aa028b547add795c9d554c89cb3c4dc6b036f9198e1033a873bd839b9ae
title: ProductServiceCampaignStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productservicecampaignstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaignstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7378c06e322c412a8efc60eb758bf8791fd7d3728fcbe2601d734fb47d2813b6
products:
  - Salesforce Platform
---
# ProductServiceCampaignStatus

Represents a status for a product service campaign in field service.

## Version

Introduced in API version 51.0.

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
- **Description:** Indicates that the status value is the default status on product service campaigns when `true`. Only one status value can be the default.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label for the picklist value in the UI.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The value’s position in the dropdown list in the UI.

### StatusCode

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status category that the value corresponds to. The Status Category field has seven values that are identical to the default Status values.

## Usage

The Status field on product service campaigns comes with the following values:

- New—Product service campaign created, but there hasn’t been any activity.
- In Progress—Work has begun.
- On Hold—Work is paused.
- Completed—Work is complete.
- Cannot Complete—Work couldn’t be completed.
- Closed—All work and associated activity is complete.
- Canceled—Work is canceled, typically before any work began.

The ProductServiceCampaignStatus object corresponds to the Status field. Adding a value to the Status field—for example, Canceled By Supplier—creates a product service campaign status record, and vice versa.

**note:** Product service campaigns also come with a Status Category field whose values are identical to the default status values. If you create custom status values, you must indicate which category it belongs to. For example, if you create a `Customer Absent` value, add it to the `Cannot Complete` category. To learn which processes reference StatusCategory, see [How are Status Categories Used?](https://help.salesforce.com/articleView?id=fs_status_categories.htm)

