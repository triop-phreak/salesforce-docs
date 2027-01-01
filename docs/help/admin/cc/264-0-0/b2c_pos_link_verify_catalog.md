---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d3e51178bb3fb403003ffbf7fe698c58bc9880dac5e79534a8a92104764c1f0
title: Link and Verify Site Catalog for B2C Commerce and POS Catalog Unification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_pos_link_verify_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_pos_link_verify_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0da0cec2dafb622bfa146fd3e9e00a1cc50eab9f0eba2749d20ee43796bc89d1
description: To synchronize catalog data across B2C Commerce and Point of Sale, link each B2C Commerce site to its corresponding Point of Sale Merchant Locale Region (MLR), then verify the catalog configuration.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Link and Verify Site Catalog for B2C Commerce and POS Catalog Unification

To synchronize catalog data across B2C Commerce and Point of Sale, link each B2C Commerce site to its corresponding Point of Sale Merchant Locale Region (MLR), then verify the catalog configuration.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site Preferences** | **Point of Sale**.
2. In the Site dropdown menu, select the site you want to link.
3. In the table, find the MLR that you want to link.
4. From the dropdown menu next to the MLR, select **Link Site**.
5. Click **Connect**.
    
    ![Screenshot showing the linked MLR in the Point of Sale configuration table.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_catalogs_unification_linkMLR.png)
6. Click the linked MLR to open its configuration page.
    
    ![Screenshot of the Merchant Locale Region configuration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_catalogs_unification_clickMLR.png)
7. Click the **Products** tab and then go to the **Catalog** section.
8. Verify that the correct catalog is selected.
    
    ![Screenshot of the Products tab showing the selected catalog in the Catalog section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_catalogs_unification_catalog.png)

#### See Also

- [B2C Commerce and POS Catalog Unification](https://help.salesforce.com/s/articleView?id=cc.b2c_pos_catalog_unification.htm&release=264.0.0&type=5 "Use catalog unification to manage product data in B2C Commerce and automatically sync updates to Salesforce Point of Sale.")