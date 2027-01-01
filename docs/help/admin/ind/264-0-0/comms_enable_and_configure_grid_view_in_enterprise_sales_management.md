---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17acd950ecfb1bd9cf2a61a9e42130a3f648cfe9fd9834beb9266628ddc116bc
title: Enable and Configure Grid View in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_and_configure_grid_view_in_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_and_configure_grid_view_in_enterprise_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75bc7fc3050f236eaa3650b952def1051dbf68cfff8102224bb7754e42a8ab21
description: Configure the spreadsheetViewerConfig session variable as per your use case. Define the maximum number of line items that your sales rep can select on the Summary tab, the size of the data fetched in chunks, and the columns that appear in the grid.
products:
  - Communications
release: "264"
---
# Enable and Configure Grid View in Enterprise Sales Management (Managed Package)

Configure the spreadsheetViewerConfig session variable as per your use case. Define the maximum number of line items that your sales rep can select on the Summary tab, the size of the data fetched in chunks, and the columns that appear in the grid.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

1. In the App Launcher, find and select **Vlocity Cards**.
2. In the Layouts and Cards section, click **b2bSampleAppCard**.
3. Click **Edit JSON**.
4. Modify the spreadsheetViewerConfig session variable.
    
    The default value of this session variable is `{"enableSpreadsheet":false,"rootLineItemsLimit":300,"chunkSize":500,"columnsToShow": []}`
    
     
    | Attribute | Description |
    | --- | --- |
    | enableSpreadsheet | Enables the Grid View feature when set to true. |
    | rootLineItemsLimit | The maximum number of root line items that you can select on the Summary tab that you want to show in a grid view. If your product bundle is complex, you can lower the default value. This value also determines the time taken for the grid view to fully load after you make your selections on the Summary tab. |
    | chunkSize | The size of the data fetched in chunks for both root line items and child line items. If your product bundle contains a large number of attributes, then you can lower the default value to avoid an Apex limit exception. This value also determines the time taken for the grid view to fully load after you make your selections on the Summary tab. |
    | columnsToShow | Is used to configure the other columns (fields) to be shown for each row (quote line item) in the grid view. Any column configured with this attribute is read-only. For example, to show the quantity for each quote line item, you can use this configuration: `"columnsToShow":[{"fieldName":"Quantity","label":"Quantity","type":"number"}]` |
5. Save your changes.

See Also:

[Modify Products in a Quote or Order in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_modify_products_in_an_enterprise_quote_or_enterprise_order_in_enterprise_sales_management.htm&release=264.0.0&type=5 "Sales resp can edit an enterprise quote or enterprise order to modify products. Modifying products includes adding or removing child products and changing attributes.")