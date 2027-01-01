---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21fad78118f5e977ee6fb0219fe2a85311ff935712d20df6911f8a95667898a5
title: Set up Point of Sale for Exporting Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_exporting_inventory_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_exporting_inventory_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63881da7fbcd9c767f717011dc6ba1057909075421e36a4b50b2f31f532a575e
description: Create inventory event export jobs in Point of Sale so that you can listen to inventory events.
products:
  - Commerce
release: "264"
---
# Set up Point of Sale for Exporting Inventory

Create inventory event export jobs in Point of Sale so that you can listen to inventory events.

## Create a New Export

1. Go to **Feeds > Export Jobs**.
2. Create an export and select **Inventory Event Export** for real-time exports. Or, select **Bulk Inventory Event Export** to schedule exports at a set frequency and time.
3. Provide a name for the export.
4. For **Events**, select inventory events to export. You can subscribe to a maximum of 100 inventory events. Exceeding this limit may result in subscription failures or dropped events.
5. Turn on **Use Mapping** to match the export file format with your configured Export Inventory Event field mappings.
6. Under **Destination**, enter the FTP or SFTP details where you want the inventory events exported as CSV files, including the protocol, URL, username, password, and folder path. You can also configure file name options (prefix and suffix) and set retry attempts if file delivery fails.