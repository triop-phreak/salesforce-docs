---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f05aca695ec5847ba910d2546b0a8f1991d26006cd4396c4b44f1eb8c50b7a28
title: Select Fields for the Line Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_select_fields_for_the_line_editor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_select_fields_for_the_line_editor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a2e85d2731d77f3698728d12a653fe790428c843190cb7088c81bbf1b0ad1e9
description: Select line-level fields, group fields, and related record fields in the Display Columns to manage which fields appear in the line editor.
products:
  - Revenue Cloud
release: "264"
---
# Select Fields for the Line Editor

Select line-level fields, group fields, and related record fields in the Display Columns to manage which fields appear in the line editor.

- Line-level fields, such as Quantity, Description, and Total Price, appear as individual columns in the editor.
- Group fields, such as \[Quote Line Group\] Subtotal or \[Order Line Group\] Subtotal, appear only when a quote or order includes groups. If a transaction isn’t grouped, these fields don’t appear in the editor.
- Fields from related records, such as \[Account\] Name, appear as individual columns in the editor. If the related record doesn’t exist, the column shows empty cells that you can’t edit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If you add custom fields to the Transaction Line Editor or Sales Transaction Line Editor columns, add those fields to the context definition used for sales transactions. Otherwise, changes made to those fields in the editor aren’t saved when you save your changes.

If you’re using Transaction Line Editor, select both Discount (Percentage) and Discount (Amount) fields in the Display Columns. When both fields are present, the editor merges them into a single Discount column.

If you’re using Sales Transaction Line Editor, configure the Adjustment Type column. See [Adjustment Type column](https://help.salesforce.com/s/articleView?id=ind.qocal_adjustment_type_column.htm&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important If you want the product and group names to appear in Sales Transaction Line Editor, add \[Product\] Product Name and \[Quote Line Group\] Quote Line Group Name or \[Order Line Group\] Order Line Group Name fields to the Display Columns. We recommend you to place the \[Product\] Product Name field as the first column in the editor.

## Merged Columns in Sales Transaction Line Editor

When you add a group field and its corresponding line field to the Display Columns, Sales Transaction Line Editor automatically merges them into a single column. This behavior improves data visibility across group and line levels. The merging applies only to standard fields.

The merged column uses the line-level field name as the header and appears in the position of the first selected field in the Display Columns. When you view groups, the editor shows values from the group record. When you view line items, the editor shows values from the line record.

By default, these group-level and line-level fields merge into a single column when you add them to the Display Columns in Sales Transaction Line Editor.

   
| QuoteLineItem Field | QuoteLineGroup Field | OrderItem Field | OrderItemGroup Field |
| --- | --- | --- | --- |
| Product.Name | Name | Product.Name | Name |
| NetTotalPrice | SummarySubtotal | NetTotalPrice | SummarySubtotal |
| SortOrder | SortOrder | SortOrder | SortOrder |
| Description | Description | Description | Description |
| StartDate | StartDate | ServiceDate | ServiceDate |
| EndDate | EndDate | EndDate | EndDate |
| SegmentType | SegmentType | SegmentType | SegmentType |
| TotalLineAmount | SummaryTotalAmount | TotalLineAmount | SummaryTotalAmount |
| TotalCost | TotalCost | TotalCost | TotalCost |
| TotalAdjustment | TotalAdjustment | TotalAdjustment | TotalAdjustment |
| TotalAdjustmentAmount | TotalAdjustmentAmount | TotalAdjustmentAmount | TotalAdjustmentAmount |
| TotalMargin | TotalMargin | TotalMargin | TotalMargin |
| TotalMarginAmount | TotalMarginAmount | TotalMarginAmount | TotalMarginAmount |
| QuoteLineGroup | ParentQuoteLineGroup | OrderItemGroup | ParentOrderItemGroup |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If a field supports both group-line merging and Adjustment Type merging, the Adjustment Type merge takes precedence. The field appears in the Adjustment Type column instead of merging with its related group or line field.