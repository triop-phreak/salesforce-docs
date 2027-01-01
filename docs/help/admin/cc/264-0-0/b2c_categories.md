---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 057ad62d98ed4c4f4105816b76640f4e8f39322046d2855a2d42be1c2ac859b6
title: Categories for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19cf560117ac88043bc466ebb95f3e51880ba09f2cf0e0a6c1163c657545a372
description: Create and organize categories and subcategories to group products in your catalog and on your storefront. Design your categories so that customers can find products quickly and you can manage products in Business Manager. For example, an outdoors outfitter site uses Boots, Climbing Gear, and Outerwear categories to organize products on their storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Categories for B2C Commerce

Create and organize categories and subcategories to group products in your catalog and on your storefront. Design your categories so that customers can find products quickly and you can manage products in Business Manager. For example, an outdoors outfitter site uses Boots, Climbing Gear, and Outerwear categories to organize products on their storefront.

In B2C Commerce, categories configured for storefront navigation appear in these places on your storefront.

 
| Category | Where It Appears |
| --- | --- |
| Root categories | At the top level of the navigation bar |
| Subcategories | When you click their parent category |
| Full navigation structure | In the left sidebar on the storefront window |

You can also create categories that are part of your catalog but aren’t part of your storefront navigation. For example, link your Tent Accessories category from Tents, but keep Tent Accessories out of your storefront menu navigation.

Use the **Show in Menu Navigation** category attribute to control whether the category appears in the storefront navigation. Note that this feature isn’t available if your storefront is based on SiteGenesis.

You can assign products to more than one category within and across catalogs. For example, your product category has an Electronics category, with Cell Phones, Computers, and Televisions subcategories. Create a new category named "Electronics Sale" and then assign last year's model to the Televisions category and the new Electronics Sale category. In addition, you have a micro site storefront where you sell clearance items. In your micro storefront catalog, you can also assign last year’s television models to a Clearance Televisions category.

- **[Categorization Rule Sets for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_dynamic_categories.htm&release=264.0.0&type=5)**  
    Rule-based categorization assigns products to specific categories automatically by using rule sets. To create a rule set, use attributes, operators, and values to define the conditions a product must meet to belong to a particular category.
- **[Add Product Categories Using AI Suggestions](https://help.salesforce.com/s/articleView?id=cc.b2c_aicategorization.htm&release=264.0.0&type=5)**  
    Categorize your products in B2C Commerce faster by using AI-generated suggestions based on your catalog and product data. Review each suggestion, set a primary category, and organize your catalog for shoppers.
- **[Create a Category or Subcategory for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_category.htm&release=264.0.0&type=5)**  
    Create a category or subcategory in Business Manager to organize products for your B2C Commerce storefront. A subcategory nests under an existing category, so you can build multiple layers.
- **[Modify Category Display Order for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_modifying_category_display_order.htm&release=264.0.0&type=5)**  
    Control the order of categories and subcategories in your B2C Commerce catalog, which sets the order they appear in storefront navigation.
- **[Modify Product Display Order for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_modifying_product_display_order.htm&release=264.0.0&type=5)**  
    Sort and reposition the products in a category to control their order on your B2C Commerce storefront.
- **[Define Category Attributes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_category_attributes.htm&release=264.0.0&type=5)**  
    Create custom category attributes to show extra information on your storefront, such as a size chart.
- **[Manage Category Attributes for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_set_category_attributes.htm&release=264.0.0&type=5)**  
    Set category attributes so they’re appropriate for the products associated with the category. For example, products whose primary category assignment is Women's Dresses need a clothing size chart, so you create a size chart attribute for the Women's Dresses category. You can add, update, or delete attributes.
- **[Set a Category Alternative URL for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_set_category_alternative_url.htm&release=264.0.0&type=5)**  
    Point a category's storefront navigation link to another URL, such as a category that you already merchandised. For example, send shoppers from What's Trending > Women's Dresses to the merchandised Women's Dresses category.
- **[Copy One or Multiple Categories for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_copying_categories.htm&release=264.0.0&type=5)**  
    Copy categories to other catalogs, or to other categories in the same catalog. You can include the subcategories, product assignments, and search refinements of the categories you copy.
- **[Schedule Categories for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_schedule_categories.htm&release=264.0.0&type=5)**  
    Schedule a category to go online and offline on specific dates, such as for a flash sale or seasonal offering. A category and its products appear in your storefront only while the category is online.
- **[Link Categories for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_link_categories.htm&release=264.0.0&type=5)**  
    Link categories to each other so that products in one category also belong to another category. For example, link an Accessories category to a Women's category. The link identifies certain products in the Women's category as accessories, such as scarves, jewelry, belts, or shoes.