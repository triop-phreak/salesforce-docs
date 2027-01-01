---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbc50d61aa347450680de80b7c65301cce0811ddaa6dad52790cc2732c3db757
title: Modify Products in a Quote or Order in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_modify_products_in_an_enterprise_quote_or_enterprise_order_in_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_modify_products_in_an_enterprise_quote_or_enterprise_order_in_enterprise_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73c7e4dc8662fcbf2011966cc75da5de4d8cf689cb8450d7dd52d0aa1dd50471
description: Sales resp can edit an enterprise quote or enterprise order to modify products. Modifying products includes adding or removing child products and changing attributes.
products:
  - Communications
release: "264"
---
# Modify Products in a Quote or Order in Enterprise Sales Management (Managed Package)

Sales resp can edit an enterprise quote or enterprise order to modify products. Modifying products includes adding or removing child products and changing attributes.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

- **[Make Bulk or Unique Inline Edits in a Grid View (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_modify_products_in_an_enterprise_quote_or_enterprise_order_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    View and edit the attributes of quote line items or order line items with the same product in a grid view from the Summary tab.
- **[Modify Quote Line Items or Enterprise Order Line Items with the Same Product in Bulk (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_modify_products_in_an_enterprise_quote_or_enterprise_order_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    Edit multiple quote line items or enterprise order line items with the same product ID simultaneously instead of modifying each line item individually.
- **[Modify Quote Line Items or Enterprise Order Line Items Individually (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_modify_products_in_an_enterprise_quote_or_enterprise_order_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    Modify one quote line item or enterprise order line item at a time in Enterprise Sales Management.

## Make Bulk or Unique Inline Edits in a Grid View (Managed Package)

View and edit the attributes of quote line items or order line items with the same product in a grid view from the Summary tab.

Consider the case where you want to update the download speed of Business Internet Essential to 250 megabits per second (Mbps) for eight quote line items, and to 300 Mbps for one quote line item. You can make these modifications in a grid view at once.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note Grid view editing is available in Summer '24 or later releases.

1. Go to the Summary tab of the enterprise quote page or enterprise order page.
2. To group quote line items or order line items, select the appropriate option from the View By dropdown.
3. Make your selections.
    
    Ensure that the Product Name column contains the same product for all selections.
    
    The Multi-Edit button ![Multi-Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/multi-edit-button-esm2.png) is enabled.
4. Click **Edit Attributes Inline**.
    
    All attributes of a selected product appear as separate columns.
    
    For example, if you selected quote line items with the product Installation, then in-building charges, conduit charges, contact name, and so on are shown as separate columns.
5. To edit a child product line item, select it in the Product section of the grid view so that the columns are updated with the attributes of the child line item.
6. Click the table icon ![Table icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/table_icon_esm.png), select your grid column preferences, and then click **Apply**.
    
    For example, to show only the in-building charges and conduit charges, select these attributes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Use the `columnsToShow` attribute to configure the other columns (fields) from the Summary tab that you want to show for each row (quote line item) in the grid view. For more information, see [Enable and Configure Grid View in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_enable_and_configure_grid_view_in_enterprise_sales_management.htm&release=264.0.0&type=5 "Configure the spreadsheetViewerConfig session variable as per your use case. Define the maximum number of line items that your sales rep can select on the Summary tab, the size of the data fetched in chunks, and the columns that appear in the grid.").
7. To change an attribute for a single quote line item, click the pencil icon ![Pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/pencil_icon_grid_view_esm.png) for that attribute, and then update it.
    
    For example, you can change the first name of the contact.
    
    ![Contact First Name field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/contact_first_name_attribute.png)
8. To change an attribute for multiple quote line items, select the associated quote members, and then click the pencil icon ![Pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/pencil_icon_grid_view_esm.png) for that attribute.
    1. Update the attribute value, and then select the checkbox to update the selected items.
        
        ![The checkbox to update all the selected items](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/bulk_inline_esm.png)
    2. Click **Apply**.
9. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note This process is asynchronous and the time of its completion depends on product complexity, the number of quote line items, the validation rules configured for the updated attributes, and so on.
    
    You're notified when your changes are saved. The Summary tab shows the updated attributes.
10. To see errors, select **Errors** from the Displaying dropdown.
    
    The Error column shows the errors.
11. Select the line items with the same product that show an error, and then modify them in the grid view to fix the errors.
    
    In the grid view, child line items with errors show the error sign![Error sign](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/esm_error_grid_view.png).
12. Save your changes.

## Modify Quote Line Items or Enterprise Order Line Items with the Same Product in Bulk (Managed Package)

Edit multiple quote line items or enterprise order line items with the same product ID simultaneously instead of modifying each line item individually.

To apply the same changes to multiple line items simultaneously:

1. Go to the Summary tab of the enterprise quote page or enterprise order page.
2. Make your selections.
    
    Ensure that the Product Name column contains the same product for all selections.
    
    The Multi-Edit button ![Multi-Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/multi-edit-button-esm.png) is enabled.
3. Click **Bulk Edit**.
4. Make the appropriate changes.
5. Review the edit summary.
6. Click **Continue** to save your changes.

## Modify Quote Line Items or Enterprise Order Line Items Individually (Managed Package)

Modify one quote line item or enterprise order line item at a time in Enterprise Sales Management.

1. On the enterprise quote page or enterprise order page, go to the Summary subtab.
2. Go to the quote line item or enterprise order line item that you want to remove or modify.
3. To modify a product:
    1. In the overflow menu, click **Edit**.
    2. On the product configuration page, reconfigure the product as required.
4. To remove a product from the quote or enterprise order:
    1. If there is a promotion added to a product, delete the promotion.
    2. In the overflow menu, click **Delete**.
5. To add and configure a product, click **Add Products** and follow the steps to add and configure products and then assign services to add the products to specified subscribers or locations.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note When configuring a picklist attribute in the working cart, you can type to find the value you're looking for. This saves you from having to scroll through a long list of options.

Related Information

- [Create an Enterprise Quote](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_an_enterprise_quote_55685.htm&type=5&language=en_US)
- [Upload a File Containing Locations or Subscribers for an Account](https://help.salesforce.com/s/articleView?id=ind.comms_t_upload_a_file_containing_locations_or_subscribers_for_anaccount_55951.htm&type=5&language=en_US)
- [Create Groups in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_groups_in_enterprise_salesmanagement_56170.htm&type=5&language=en_US)