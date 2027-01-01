---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12f64f52bcfdbf80d3decc7dc527b8a7f7396e528c021f4b1af9fb07591064af
title: Create Stores in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_stores.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_stores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d8a2d4ea48dc6c74fd18fcd14024951ec8da01e2a8a592eb98de1aab0968ba0
description: Use Business Manager to manage store location information, such as addresses, locations, and hours of business, which appears in your storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create Stores in B2C Commerce

Use Business Manager to manage store location information, such as addresses, locations, and hours of business, which appears in your storefront.

You can also associate a store with an inventory list.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Online Marketing** | **Stores**.
    
    Right-click links on this grid to perform standard actions such as opening the selection in a new tab or window.
2. To create a store:
    1. On the Stores page, click **New**.
    2. On the Create Store page, click the following tabs, and enter the details.
        
        - Basic Attributes: Enter ID, name, and select an inventory list.
        - Address: Enter the address, including the longitude and latitude.
        - Contact Details
        - Store Details: For store hours and store events, edit the text in the HTML editor. To add images in the File Browser window, click the **Select** link beside the image input field.
        - Inventory: Enter the store inventory list ID.
    3. Click **Save**.
3. To search for a store:
    1. On the Stores page, enter the applicable search criteria and click the search icon.
        
        A list of stores that fill that criteria appears beneath the search field.
    2. Click the filter icon, select a filter criteria, and then enter the text. For example, select **Store Name** and enter electronics.
        
        A list of stores that fill that criteria appears beneath the search field.
4. To edit an existing store:
    1. On the Stores page, select a store, click the dropdown on the right, and select **Edit**.
    2. On the Edit Store `store` page, click the tabs and edit the details as previously described.
    3. Click **Save**.
5. To delete a store:
    1. On the Stores page, select one or more stores and click **Delete**.
    2. On the Stores page, click the dropdown on the right for a store, and select **Delete**.
6. Check that the geolocation data contains ZIP codes relevant to your stores. If these ZIP codes aren’t included in the data, import more recent or complete geolocation data. See Store Geolocation Data.