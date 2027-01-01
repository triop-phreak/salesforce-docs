---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62ca5f37cab856a35ec94d4e1c43604476c09566d5988795f317d765982eb2b2
title: Bulk Updates of Line Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_bulk_update_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_bulk_update_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c65186531657615237370bc4e805ef11c9e53d2d53a39a6a9db0c9a5594aea07
description: The bulk updates feature significantly enhances the efficiency of the media planning process. It helps users perform mass updates directly within the Media Planning Grid. To save time and reduce errors when managing media plans with multiple placements, configure line items in bulk rather than individually. This feature eliminates individual line item configuration, saving you time and reducing errors when managing media plans with multiple placements.
products:
  - Media
release: "264"
---
# Bulk Updates of Line Items

The bulk updates feature significantly enhances the efficiency of the media planning process. It helps users perform mass updates directly within the Media Planning Grid. To save time and reduce errors when managing media plans with multiple placements, configure line items in bulk rather than individually. This feature eliminates individual line item configuration, saving you time and reducing errors when managing media plans with multiple placements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

Bulk operations streamline your workflow by applying new values to common editable fields, such as start dates and pricing, across multiple line items simultaneously. When you update the child products within a product bundle, the updates apply only to the child products, not on the parent. Visual indicators show the ongoing processing status of your updates, and a summary notification confirms the successful and failed items after the grid refreshes.

- **[Bulk Updates Validation Rules](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_bulk_update_validation.htm&release=264.0.0&type=5)**  
    To protect your data integrity, Salesforce validates your bulk edits. If a line item update fails a validation rule, the system ignores the edit, shows an error message on the Media Planning Grid. The system also creates an ad operation job run outcome record with the error details.
- **[Update Media Plan Line Items in Bulk](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_bulk_update.htm&release=264.0.0&type=5)**  
    To streamline your workflow, update multiple line items simultaneously by using bulk actions in the media planning grid. Apply new values to common fields or configure complex targeting across multiple categories.