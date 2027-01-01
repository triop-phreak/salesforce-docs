---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 914aae9e2e41c0a7d7192d88615a572f0c63a1ccfd47d598f36296a80759142f
title: Create New Product Attribute Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_create_new_product_attribute_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_create_new_product_attribute_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfab58614e7d02a40eef4d3e89e4497e4a0dda36c2024b617d9f5d0dd3053c5a
description: Attribute categories group attributes. They also appear as headings at run time in Vlocity Cart’s Filter and Configuration windows. Attribute categories are required to create product attributes. The type of attribute is defined at the Attribute Category level. You must create Attributes Categories before adding new attributes to the category.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Create New Product Attribute Categories

Attribute categories group attributes. They also appear as headings at run time in Vlocity Cart’s Filter and Configuration windows. Attribute categories are required to create product attributes. The type of attribute is defined at the Attribute Category level. You must create Attributes Categories before adding new attributes to the category.

To create a product attribute category:

1. On the Vlocity Attribute Designer tab, click **New**.
2. In the **Name** field, enter the attribute category name (for example, Color).
3. In the **Display Sequence** field, enter a number to indicate the sequence in which the category is to be displayed on the record detail page or Housing Listing.
4. In the **Code** field, enter a unique code for the category.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_tip.png)
    
    Tip
    
    The code is not visible in the user interface.
5. Select the **UI Control Type** for the attributes in the new category.
    
    Each attribute category has a specific user interface control type for its attributes:
    
    - Select **On-Off** to add or remove attributes from categories.
    - Select **3-State** to set attributes to positive, neutral, or negative.
    - Select **1-5 Scale** to set attributes to a number from 1 to 5.
    - Select **Text Comment** to add text to attributes.
    - Select **Multi-Select** for housing filters.
6. From the **Applicable Types** list, select **Product2**.
    
    When creating housing filters, select **Any**.
7. From the **Applicable Subtype** picklist, select one of the following:
    
    - **Product Attribute**: For Product records.
    - **Profile Attribute**: For Profile records.
    - **Inventory Item**: For attributes to set up housing filters.
8. Select **Filterable** to be able to use the attribute category to filter products or housing.
9. Update the **Color Code** is used to determine the color of the category tag. Enter the color code using a [hex value](https://en.wikipedia.org/wiki/List_of_colors:_A%E2%80%93F).
10. Click **Save**.