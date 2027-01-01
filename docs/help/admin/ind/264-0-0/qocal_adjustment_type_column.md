---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c3018ca4ae1ab207574d92aaeb049c6cdd4d9c02dd9328be5495ff1832d44f7
title: Adjustment Type Column
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_adjustment_type_column.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_adjustment_type_column.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8250abd1351b451b7f3833695331babfe858aed1a35d2b52c14ea1ef0cdfe1be
description: The Adjustment Type column merges multiple adjustment fields into a single column so that sales reps can make pricing adjustments more efficiently.
products:
  - Revenue Cloud
release: "264"
---
# Adjustment Type Column

The Adjustment Type column merges multiple adjustment fields into a single column so that sales reps can make pricing adjustments more efficiently.

## Supported Fields

The Adjustment Type column supports editable currency and percent fields from both quote and order line items and their associated groups. Fields of other data types aren’t supported and don’t appear in this column.

To include a field in the Adjustment Type column, add the field to the Display Columns and select the same field in Select Fields to Group and Display in the Adjustment Type column. Only add fields that are editable and designed for pricing adjustments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note In Lightning App Builder, don’t select Start Date or End Date in the field selection for the Adjustment Type column. If these fields are included, editing an adjustment type can reset the start and end dates on ramped quote lines.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Don’t add read-only or calculated fields (such as Total Adjustment) to the Adjustment Type column. When you include non-editable fields, the system attempts to set values on these fields during pricing, which causes errors. If you encounter pricing errors after adding a field to the Adjustment Type column, remove any non-editable fields from the field selection list.

## Default Adjustment Fields

- Discount Amount
- Discount (Percentage)
- Margin Amount
- Margin (Percentage)
- Unit Cost

These adjustment types are available on Quote Line Items, Quote Line Groups, Order Line Items, and Order Item Groups objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note You can add custom currency or percent fields to the Adjustment Type column, but verify that the fields are editable. Don't add read-only, calculated, or formula fields.