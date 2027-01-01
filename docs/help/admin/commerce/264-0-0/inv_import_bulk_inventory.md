---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0b8fea6e545455568120f7edf9636e21b8183cccc4c71dd376b2f489977778f
title: Import and Delete Inventory in Bulk Using Omnichannel Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/inv_import_bulk_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.inv_import_bulk_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a00a76e36a988125e91d51c7e5b11d488017593152a955ba7959f75c7d7d898
description: Add inventory, update existing records, and delete records in bulk instead of using APIs or adding records individually. Modify records using either a CSV or JSON file.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Import and Delete Inventory in Bulk Using Omnichannel Inventory

Add inventory, update existing records, and delete records in bulk instead of using APIs or adding records individually. Modify records using either a CSV or JSON file.

- **[File Format Guidelines for Modifying SKUs with Omnichannel Inventory](https://help.salesforce.com/s/articleView?id=commerce.inv_import_bulk_guidelines.htm&release=264.0.0&type=5)**  
    Use a CSV or JSON file to import, update, or delete SKUs. When you construct the inventory file, specify column headings that correspond to location, SKU, quantity, and availability information. If other fields are included, they’re ignored. We recommend that you use the provided sample CSV filei.
- **[Cap Safety Stock](https://help.salesforce.com/s/articleView?id=commerce.inv_safety_stock_cap.htm&release=264.0.0&type=5)**  
    Safety stock acts as a buffer to control a location’s inventory and reduce the risk of running out of stock. Although safety stock works on a location level, it aggregates up to the group level and can impact other locations in the group. A safety stock quantity that exceeds a location’s on-hand stock can limit the available stock across the network when it aggregates to the group. Prevent underselling by capping your safety stock to prevent it from exceeding on-hand counts.
- **[Import or Delete Inventory with a CSV or JSON File](https://help.salesforce.com/s/articleView?id=commerce.inv_import_bulk_csv.htm&release=264.0.0&type=5)**  
    Use the Omnichannel Inventory app to add, update, or delete inventory in bulk. You can use either a CSV or JSON file that contains the inventory SKUs.