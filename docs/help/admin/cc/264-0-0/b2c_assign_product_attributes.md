---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e5f03ee1f9b9aa93733c0847f4a9a4d099ce7481106db758c5754b8238d2ef3
title: Assign Product Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_assign_product_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_assign_product_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb384d0b0c95acc63548dbf6da16ede61bc813bef8b0f029d618a970018b87f8
description: Set the product attributes that appear in the B2C Commerce storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Assign Product Attributes

Set the product attributes that appear in the B2C Commerce storefront.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Catalogs** | **catalog**.
    
    Make sure product attribute definitions belong to a Product Attribute Group.
2. Click **Edit** beside a catalog in the Catalogs pane.
3. Click the **Product Attribute Definitions tab.**
    
    The attributes you specify on this tab affect all ways of viewing a product on the storefront, including:
    
    - On the product details page
    - In a search result set
    - During a product comparison operation
4. Create a group for the attributes.
5. Specify an ID and name for the attribute group and click **Add**.
    
    The newly created group appears in the table.
6. Click the **Edit** link in the Attributes column for the appropriate group to add attributes to the group.
7. Click the **ellipsis** on the Attribute Assignments page, and select attributes (defined for your organization) from the table. Alternatively, you can enter the name or ID of an existing attribute and click **Add**.
8. Select the attributes you want to include in the group and click **Apply**. (Attributes can belong to more than one group.) The table containing the attribute definitions included in the group appears.
    
    In this table, add or unassign attributes and sort them. Check the attribute whose order you want to change, then use the sort arrows to move the attribute up or down in the list.
9. On the Product attribute definitions details page, create new product attributes.
10. Rebuild the product indexes so that these changes take effect.