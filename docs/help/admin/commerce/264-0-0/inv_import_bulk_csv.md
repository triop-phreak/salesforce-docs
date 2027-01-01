---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cddccada9f8c6209d700818a883b717a2ac3bea9ff2a92b5aa595e826a03f05b
title: Import or Delete Inventory with a CSV or JSON File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_import_bulk_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_import_bulk_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5091a4cccd88158b21a872c18eb3abc4f8c70d803ffc8d12001c2ea4cdd93724
description: Use the Omnichannel Inventory app to add, update, or delete inventory in bulk. You can use either a CSV or JSON file that contains the inventory SKUs.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Import or Delete Inventory with a CSV or JSON File

Use the Omnichannel Inventory app to add, update, or delete inventory in bulk. You can use either a CSV or JSON file that contains the inventory SKUs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.inv_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

If you haven’t created a CSV file, click **Download Sample File** and use the file to prepare your inventory.

1. In the Omnichannel Inventory app, go to the Lookup tab.
2. Click **Import** or **Delete**.
3. Upload your file, and click **Import** or **Delete**. Confirm your action as necessary.
4. To monitor the progress, click the refresh button. When the summary appears, click **Done**.
5. To view any import details, click **View Import History** and select the related log file.

#### See Also

- [File Format Guidelines for Modifying SKUs with Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.inv_import_bulk_guidelines.htm&release=264.0.0&type=5 "Use a CSV or JSON file to import, update, or delete SKUs. When you construct the inventory file, specify column headings that correspond to location, SKU, quantity, and availability information. If other fields are included, they’re ignored. We recommend that you use the provided sample CSV filei.")
- [Omnichannel Inventory App](https://help.salesforce.com/s/articleView?id=commerce.inv_omnichannel_inventory_app.htm&release=264.0.0&type=5 "Use the Omnichannel Inventory app to view, add, and edit inventory SKU counts and manage locations, location groups, and location group assignments.")
- [Cap Safety Stock](https://help.salesforce.com/s/articleView?id=commerce.inv_safety_stock_cap.htm&release=264.0.0&type=5 "Safety stock acts as a buffer to control a location’s inventory and reduce the risk of running out of stock. Although safety stock works on a location level, it aggregates up to the group level and can impact other locations in the group. A safety stock quantity that exceeds a location’s on-hand stock can limit the available stock across the network when it aggregates to the group. Prevent underselling by capping your safety stock to prevent it from exceeding on-hand counts.")