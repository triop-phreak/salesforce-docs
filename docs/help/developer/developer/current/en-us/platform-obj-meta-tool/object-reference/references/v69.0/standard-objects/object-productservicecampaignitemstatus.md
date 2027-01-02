---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a8eeee99ecd4f8f951b2d5617971f85047c355b52d799b3e08959534c9d233b
title: ProductServiceCampaignItemStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productservicecampaignitemstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaignitemstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1f5e7112f54dbc6aafd3945f920a8778f7aed987f56060b244b5ef66548a3b7
products:
  - Salesforce Platform
---
# ProductServiceCampaignItemStatus

Represents a status for a product service campaign item in field service.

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
- **Description:** Indicates that the status value is the default status on product service campaign items when `true`. Only one status value can be the default.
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

The Status field on product service campaign items comes with the following values:

- New—Product service campaign item created, but there hasn’t been any activity.
- In Progress—Work has begun.
- On Hold—Work is paused.
- Completed—Work is complete.
- Cannot Complete—Work couldn’t be completed.
- Closed—All work and associated activity is complete.
- Canceled—Work is canceled, typically before any work began.

The ProductServiceCampaignItemStatus object corresponds to the Status field. Adding a value to the Status field—for example, Canceled By Supplier—creates a product service campaign item status record, and vice versa.

**note:** Product service campaign items also come with a Status Category field whose values are identical to the default status values. If you create custom status values, you must indicate which category it belongs to. For example, if you create a `Customer Absent` value, add it to the `Cannot Complete` category. To learn which processes reference StatusCategory, see [How are Status Categories Used?](https://help.salesforce.com/articleView?id=fs_status_categories.htm)

