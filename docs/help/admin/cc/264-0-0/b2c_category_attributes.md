---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e952cce29a3c2eda30b815b5897c6e3847de06663aba7963bbc9c819eaa369f
title: Define Category Attributes for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_category_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_category_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecb49f1b2ba81454501f00738890124cf6041571edcd24213527949ac457049e
description: Create custom category attributes to show extra information on your storefront, such as a size chart.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Define Category Attributes for B2C Commerce

Create custom category attributes to show extra information on your storefront, such as a size chart.

1. In Business Manager, select **Administration** | **Site Development** | **System Object Types**.
2. Click **Category**.
3. On the **Attribute Definitions** tab, click **New**.
4. Enter an ID, select a **Value Type**, and click **Apply**.
5. On the **Attribute Grouping** tab, click the number in the attribute count column for the group that you want to use.
    
    The attribute appears on the **Category Attributes** tab of a category only if it belongs to a group.
6. Under **Assign Attribute Definition**, enter the attribute ID, and click **Add**.

To enter values for the attribute on several categories at once, see [Manage Category Attributes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_set_category_attributes.htm&release=264.0.0&type=5 "Set category attributes so they’re appropriate for the products associated with the category. For example, products whose primary category assignment is Women's Dresses need a clothing size chart, so you create a size chart attribute for the Women's Dresses category. You can add, update, or delete attributes.").

#### See Also

- [Categories for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_categories.htm&release=264.0.0&type=5 "Create and organize categories and subcategories to group products in your catalog and on your storefront. Design your categories so that customers can find products quickly and you can manage products in Business Manager. For example, an outdoors outfitter site uses Boots, Climbing Gear, and Outerwear categories to organize products on their storefront.")