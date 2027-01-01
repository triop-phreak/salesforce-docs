---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe08be0dfee6c7495179205afcd02c733c883e33307e75a6a4d48cffe879cf30
title: Download Active Data on Production
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_downloading_active_data_on_production.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_downloading_active_data_on_production.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ffe736034a5cadc726c3989099544e6d057502d2ac256267c0451424aadba6a
description: If active data is enabled for your B2C Commerce site, all data is accumulated from your Production instance and automatically imported into your Production and Staging instances.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Download Active Data on Production

If active data is enabled for your B2C Commerce site, all data is accumulated from your Production instance and automatically imported into your Production and Staging instances.

To use this data on your Sandbox instance, download the file from the Production instance and import it into your Sandbox instance. You can also obtain the .csv file via WebDAV from the impex directory on your Production instance.

1. On your Production instance, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Online Marketing** | **Active Data** | **Import & Export**.
2. On the Active Data Import & Export page, click **Download**.
    
    You can't import a file into the Salesforce B2C Commerce database without first uploading it.
3. On the Manage Import Files page, select the file you want to download.
    
    The active data feed name has the following format:
    
    ```
    activedata-product-sitename-YYYYMMDD.csv
    ```
    
    _For example: activedata-product-MySite-20250115.csv_
4. Click **Uncompress** or **Compress**.
    
    When you uncompress a .zip file, you create a .csv file. When you compress a .csv file, you create a .zip file.