---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a95cb1aa034b3f552018b46c7a02d78bf5c6a4ac12c20f63aa873fd83a14e87f
title: Custom Permissions in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/custom_permissions_in_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.custom_permissions_in_enterprise_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 942d542ea673c42fb773e99a0be6fd369b79c88b5acc239fc9597275f237dd98
description: Control user access to functionalities and UI elements in ESM with custom permissions to streamline the user experience and maintain a clear division of responsibilities.
products:
  - Communications
release: "264"
---
# Custom Permissions in Enterprise Sales Management (Managed Package)

Control user access to functionalities and UI elements in ESM with custom permissions to streamline the user experience and maintain a clear division of responsibilities.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Admins can use this user-based access control to tailor which functionalities and UI elements users can view, edit, and delete. This control ensures that each user profile only interacts with components required for their role and responsibilities.

Here are the custom permissions provided with the ESM managed package.

   
| Feature Name | Label | Custom Permission Name (API Name) | Description |
| --- | --- | --- | --- |
| Clone Enterprise Quote | Clone Enterprise Quotes | ESMQuoteClone | Gives users access to clone enterprise quotes. |
| Apply Templates to Cart | Apply Enterprise Cart Template | ESMApplyQuoteTemplate | Gives user access to apply cart templates in the working cart to load pre-configured product details. |
| Apply Standard Discount | Apply Discounts on Line Items in Enterprise Quotes and Orders | ESMApplyDiscount | Give users access to apply standard discounts on quote line items in an enterprise quote from the Summary tab. |
| Create Custom Discount | Create Custom Discounts for Enterprise Quotes | ESMCreateCustomDiscount | Gives users access to apply custom discounts on quote line items. |
| Create Enterprise Order | Create Orders for Enterprise Quotes | ESMCreateEnterpriseOrder | Gives users access to create an enterprise order from an enterprise quote. |
| Create Final Order | Create Final Order for Enterprise Quotes and Orders | ESMCreateFinalOrder | Gives users access to create a final order from enterprise quotes. |
| Bulk Edit | Edit Line Items in Bulk for Enterprise Quotes and Orders | ESMBulkLineItemEdit | Gives users access to bulk edit line items in an enterprise quote from the Summary tab. |
| Inline Attribute Edit | Edit Attributes Inline for Enterprise Quotes and Orders | ESMInlineAttributeEdit | Gives users access to bulk-edit quote line items by making inline attribute edits in the grid view from the Summary tab. |
| Edit Single Line Item | Edit Line Item in Enterprise Quotes and Orders | ESMSingleLineItemEdit | Give users access to edit a quote line item in an enterprise quote from the Summary tab. |
| Delete Single Line Item | Delete Line Item in Enterprise Quotes and Orders | ESMSingleLineItemDelete | Give users access to delete a quote line item in an enterprise quote from the Summary tab. |
| Delete Bulk Line Item | Delete Multiple Line Items in Enterprise Quotes and Orders | ESMBulkLineItemsDelete | Give users access to delete multiple quote line items in an enterprise quote from the Summary tab. |
| Add Assets Within Quote | Add Assets to Enterprise Quotes | ESMAddAssetInEnterpriseQuote | Gives users access to add assets to enterprise quotes from the Asset Viewer table or the Quote Summary page. |
| Apply Bulk Price Adjustment | Apply Multiple Line Item Price Adjustments in Enterprise Quotes and Orders | ESMApplyBulkPriceAdjustment | Gives users access to apply price adjustments in bulk to multiple quote line items from the Summary tab. |
| Save Attribute Edit | Edit Attributes in Enterprise Quotes and Orders using Classic CPQ APIs | ESMSaveAttributeEdit | Gives users access to edit and save attribute modifications on working carts using CPQ Classic APIs. This permisssion is invalid when CPQ Standard Cart APIs are used. |
| Apply Adjustment on Single Product Line Item | Apply Line Item Price Adjustment in Enterprise Quotes and Orders | ESMApplySinglePriceAdjustment | Gives users access to apply price adjustments to single product line item from the working cart. |
| Price Override | Override Price in Enterprise Quotes and Orders | ESMPriceOverride | Gives users access to override price for a single product line item from the working cart. |
| Single Move | Move Asset in Enterprise Quotes and Orders | ESMAssetMove | Gives users access to move an asset from one location to another from the Summary tab. |
| Bulk Move | Move Multiple Assets in Enterprise Quotes and Orders | ESMBulkAssetMove | Gives users access to move multiple assets in bulk from the old location to another from the Summary tab. |
| Single Change of Plan | Manage Change of Plan for Asset in Enterprise Quotes and Orders | ESMSingleChangeOfPlan | Gives users access to perform 'change of plan' on a single asset from the Summary tab. |
| Bulk Change of Plan | Manage Changes of Plans for Multiple Assets in Enterprise Quotes and Orders | ESMBulkChangeOfPlan | Gives users access to manage changes of plans for multiple assets in from the Summary tab. |
| Single Disconnect | Disconnect Asset in Enterprise Quotes and Orders | ESMAssetDisconnect | Gives users access to disconnect an asset from the Summary tab. |
| Bulk Disconnect | Disconnect Multiple Assets in Enterprise Quotes and Orders | ESMBulkAssetDisconnect | Gives users access to disconnect multiple assets in bulk from the Summary tab. |
| Undo MACD Changes | Undo MACD Changes in Enterprise Quotes | ESMUndoMACDChanges | Gives users access to undo the MACD changes that they've made in an enterprise quote in the working cart. |
| ESM Inflight Order Amendment via Enterprise Quote | Amend Inflight Orders of Enterprise Quotes | ESMInflightOrderAmend | Gives users access to amend inflight orders by creating an enterprise quotes. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note To control user access for the Inflight Order Amend feature, you need to explicitly add a permission filter to the Amend Order to Quote button. For more information, see [Apply Special Handling to Inflight Order Amend](https://help.salesforce.com/s/articleView?id=ind.comms_apply_special_handling_to_inflight_order_amend.htm&release=264.0.0&type=5 "To control user access for the Inflight Order Amend feature, which allows users to modify in-progress orders, you need to explicitly add a permission filter to the Amend Order to Quote button.").