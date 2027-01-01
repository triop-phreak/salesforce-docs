---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d9ae05466d5d3af759a83ae807199147452453f5810e065c26e2b0fd3906e34
title: How Custom Area Fields Work in Territory Planning Alignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/how_custom_area_fields_work_in_territory_planning_alignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.how_custom_area_fields_work_in_territory_planning_alignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f74450c7eb5c7d8da497533ba23a83d0c3deb96a9c9367f828d5b3fddee24cbc
description: Custom Territory Planning Area fields become area attributes in an alignment. Planners view, edit, publish, and clone them with other area data.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# How Custom Area Fields Work in Territory Planning Alignments

Custom Territory Planning Area fields become area attributes in an alignment. Planners view, edit, publish, and clone them with other area data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Sales Planning add-on license</td></tr></tbody></table>

## Fields You Import

Custom area fields are fields that you add to the Territory Planning Area object. You import those fields into an alignment as area attributes. Sales operations teams use this data for business logic at the territory level. Planners update the imported values in the alignment before they publish the alignment to a downstream application.

Territory Planning excludes system, OOTB, and custom Territory Planning fields. Territory Planning imports values that are already stored on area records in the alignment. An alignment accepts up to 20 custom area fields.

If you select the same field twice, Territory Planning shows an error and blocks the duplicate. If the alignment already has that field from a CSV import, Territory Planning rejects the new field.

Territory Planning imports these field types:

- Auto Number
- Lookup
- Formula
- Checkbox
- Currency
- Date
- Email
- Geolocation
- Number
- Percent
- Picklist
- Multi-select picklist
- Text

Territory Planning doesn't import Text Area, Text Encrypted, Time, Phone, URL, Roll-Up Summary, or Address fields.

To add or remove fields, see [Add and Remove Custom Area Fields in Territory Planning](https://help.salesforce.com/s/articleView?id=sales.add_and_remove_custom_area_fields_in_territory_planning.htm&release=264.0.0&type=5 "Select up to 20 Territory Planning Area fields for an alignment. Remove a field from the alignment when you no longer need it."). For access, cloning, calculated attributes, and snapshot behavior, see [Considerations for Custom Area Fields in Territory Planning](https://help.salesforce.com/s/articleView?id=sales.territory_planning_custom_area_fields_considerations.htm&release=264.0.0&type=5 "Review required fields, access, deleted fields, and cloning before you add custom area fields to an alignment.").

## How Planners Edit Field Values

Territory Planning adds imported fields to the legend. Planners filter, sort, and search the fields the same way they filter, sort, and search other area attributes. Planners edit supported fields inline in the legend. The same fields appear in the area editor, under the description details. A divider separates the imported fields from the description.

Field-level security keeps a field without edit access read-only in the legend and in the area editor. Territory Planning keeps auto-number fields read-only. Territory Planning also keeps formula fields for text, number, and date read-only.

The editor matches the field type.

- Text, email, number, currency, and percent fields accept a typed value.
- A picklist uses a dropdown menu.
- A multi-select picklist uses a dropdown menu and pills for selected items.
- In the legend, a single click switches a checkbox value.
- A date field uses a date picker and omits the time.
- A lookup shows the related record name. If the name isn't available, the record ID appears. Inline editing searches the related object after the planner enters at least three characters. Use a wildcard search with an asterisk (\*) if the record name is shorter than three characters.
- A geolocation value appears as separate latitude and longitude numbers.

If a selected field is missing, Territory Planning asks for confirmation before it removes the field. The user doesn't always have access to that field.

## Publish, Clone, and Remove Fields

Publish methods that already include area fields also include the imported custom area fields. CSV, PDF, and Salesforce fields are examples. When you clone an alignment, Territory Planning copies custom area fields and custom alignment fields. The cloned alignment includes the field values, the alignment configuration, and the legend preferences.

Remove any imported field from the alignment at any time.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_example.png)

Example

A territory planner updates an imported field on an area, and then publishes the alignment. A downstream application uses that value.

1. **[Considerations for Custom Area Fields in Territory Planning](https://help.salesforce.com/s/articleView?id=sales.territory_planning_custom_area_fields_considerations.htm&release=264.0.0&type=5)**  
    Review required fields, access, deleted fields, and cloning before you add custom area fields to an alignment.
2. **[Add and Remove Custom Area Fields in Territory Planning](https://help.salesforce.com/s/articleView?id=sales.add_and_remove_custom_area_fields_in_territory_planning.htm&release=264.0.0&type=5)**  
    Select up to 20 Territory Planning Area fields for an alignment. Remove a field from the alignment when you no longer need it.