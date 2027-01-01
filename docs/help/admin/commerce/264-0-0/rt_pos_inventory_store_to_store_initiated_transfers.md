---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec05c92e310bd27fd6672d2c4d0ac5f3538e513542dc30352f0620b90603a8ca
title: Inventory Management - Store to Store Initiated Transfers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_inventory_store_to_store_initiated_transfers.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_initiated_transfers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f414193a3fd868dd992927ba4190f6afb8471f21d69c51f5763dcac04394d898
description: Merchants can create Corporate Transfers (CTS) in the Point of Sale CMS automatically by uploading a CSV file with inventory transfer information. This action will initiate a store-to-store transfer. After the file is uploaded, it'll be sent to the store's POS app. Store associates can then start packing the products for the store-to-store transfer.
products:
  - Commerce
release: "264"
---
# Inventory Management - Store to Store Initiated Transfers

Merchants can create Corporate Transfers (CTS) in the Point of Sale CMS automatically by uploading a CSV file with inventory transfer information. This action will initiate a store-to-store transfer. After the file is uploaded, it'll be sent to the store's POS app. Store associates can then start packing the products for the store-to-store transfer.

On the next screen, click Add to create a new transfer.

1. In CMS, go to **Inventory** | **Store to Store CSV Upload**.
2. On the next screen, click **Add** to create a new transfer.
    
    ![Store to Store CSV upload screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_store_to_store_initiated_transfers1.png)
3. When prompted to upload a file, please ensure that it is not a duplicate and does not have any missing field data (e.g., ProductID) or the wrong file format. Failure to do so may result in an error after uploading. Sample files can be found at the bottom of this article. The required fields for CTS uploads are UploadNumber, FromStoreID, ToStoreID, ProductID, and Quantity. All other fields are related to Advanced Shipping Notices (ASNs).
    
    ![CSV upload screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_store_to_store_initiated_transfers2.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)
    
    Important All files must be saved in UTF-8 format (without BOM), as using UTF-8 with BOM will result in an invalid column name error during upload.
4. The added file will be shown in a list before upload. You can upload multiple files at once. You can also remove files from the list using the delete icon.
    
    ![Store to store csv upload list view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_store_to_store_initiated_transfers3.png)
5. After an upload completes, a message will show either the upload is successful or failed due to errors.
    
    ![Store to store csv upload message screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_inventory_store_to_store_initiated_transfers4.png)

To learn how to locate and manage transfers on the POS app, please refer to this [article](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_store_to_store_xfer.htm&release=264.0.0&type=5 "Facilitate the movement of merchandise between stores, allowing merchants to optimize inventory levels, aligning with regional demands.").

Sample Files: [Single Transfer](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/CTSSampleofSingleTransfer.csv), [Multiple Transfers](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/CTSSampleofMultipleTransfers.csv)