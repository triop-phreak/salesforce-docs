---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c290fd54bba27fa2f6c1ce548a3e32d1286e6d68fe496ad74e57ff1dbd7589a
title: Create a Product Variation Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_a_product_variation_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_product_variation_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5b9f8568aed6ef604efcd957d508584181d9af3a6c249094ca997b6aa4511de
description: Import variation groups or create variation groups in B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Product Variation Group

Import variation groups or create variation groups in B2C Commerce.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Products**.
2. Search for the variation base product that you want to create a variation group for.
3. On the Products page General tab, click the **variations** tab.
4. Click **Lock**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note It isn't possible to create variation groups unless the product is locked.
5. Add variation product and configure values for all variation attributes. Create these values before selecting them for variation groups.
6. Under Variation Groups, enter a unique ID for your variation group and click **Add**. Take note of any warnings that appear before clicking **OK** to continue.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note You can also click **Clone** to clone an existing variation group.
7. Select a value for at least one variation attribute.
8. Click **Apply**.
9. To display the list of SKUs assigned to the variation group. Click the group **ID**.
10. On the General Tab, click **Lock**.
11. Arrange your variation group in the order in which you want it to inherit properties. See the section on property inheritance for more information.
12. In the Searchable list, select the sites where you want to be able to search for the variation group.
13. In the Online list, select the site that contains the category where you want to see the variation group. Click **Apply**.
14. Click the **Categories** tab.
15. Click **Edit** and assign the variation group to the categories in which you want it to appear.
16. To save your changes. Click **Apply**.
17. Position the variation group order in the category using category position or drag the variation group to the desired position.
18. Reindex the product index.

#### See Also

- [Variation Groups](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_variation_groups.htm&language=en_US)
- [Configure Variation Groups Display Mode](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_variation_groups_display_mode.htm&language=en_US)