---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ca0c61c57412411a2daa63c50d78257ce54ca51af108777d35ab23d278752c3
title: Plan Your Product Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_plan_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_plan_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 922395b5e6108c4afa7c5db419756d1cf8327a9528579c21af78a50862ee5a59
description: Learn how to plan your product catalog implementation and explore sample catalog configurations.
products:
  - Revenue Cloud
release: "264"
---
# Plan Your Product Catalog

Learn how to plan your product catalog implementation and explore sample catalog configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If you're not familiar with Product Catalog Management (PCM) basics, we recommend starting with these Trailhead resources:

- [Discover PCM](https://trailhead.salesforce.com/content/learn/modules/product-catalog-management-quick-look/discover-product-catalog-management)
- [Set Up Your Product Offerings](https://trailhead.salesforce.com/content/learn/modules/revenue-cloud-design/set-up-your-product-offerings)

## Core Concepts

Planning your product catalog starts with assessing all your product and service offerings and translating them into the data model that Product Catalog Management uses.

At its core, Product Catalog Management consists of catalogs, categories, dynamic attributes, product, and of course the products themselves.

Catalogs and categories are your high-level organizational tools. Dynamic attributes specify the characteristics of each individual product. You assign attributes to products using product. Additionally, products can be sold individually or bundled and sold together as a package.

Let's unpack these elements a bit more and explore how you can implement your product catalog using this model.

## Product Catalog Implementation Workflow

- First, define your catalogs. Catalogs are your curated collection of products and the highest-level container in the Product Catalog Management model. You need to create at least one catalog, but some companies have many catalogs. Catalogs can represent types of products, services, or even sales territories or business units. It's all up to you.
- Second, define your categories. Categories are hierarchical groupings within a catalog that organize similar products and services. Categories can have subcategories for even more granular organization. For example, within a Software catalog, you might have categories for Collaboration Tools, Security Apps, or Games. Under Security Apps, you could have an Antivirus subcategory.
- Next, define the characteristics for each of your products using dynamic attributes. These attributes are assigned through product. Attributes offer product personalization and customization, for example, size, color, storage, resolution, and so forth. A big benefit of attributes is that they reduce the number of individual products you need to build. Imagine a new model of mobile phone. You only need one product with attributes that define the different colors, storage options, and data plans.
- Finally, create your products! This is the fun part where it all comes together. Products can be plain simple products like a bottle of shampoo, simple but configurable products like a t-shirt offered in various sizes, or complex groupings of products associated together in a product bundle.

Now, let's explore some examples and see how all the components interact with each other to create the rich detail found in a complete product catalog.

## Example 1: Men's Polo Shirt

In this example, we'll explore a simple product with configurable options. One product SKU along with attributes so customers can choose their shirt size and color. Here are the elements required to create this product in PCM:

- Catalog: Men's Clothing
    - Category: Men's Shirts
- Attributes
    - Polo Color: navy, black, gray, striped, yellow, white
    - Polo Size: small, medium, large, extra large
- Product Classification: Polo Attributes
    - Contains both Polo Color and Polo Size attributes.
- Product Name: The Pleasant Polo

Here's an example of The Pleasant Polo as it appers for configuration in a quote:

![The Pleasant Polo as it appers in the quote line editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_pleasant_polo.png)

Going further, imagine a large product catalog where you have dozens or even hundreds of color combinations in your clothing catalog. To help organize and manage large attribute lists, use Attribute Categories. For example, you could create an Attribute Category for Shirt Size and another for Shirt Color, that groups all available colors and sizes into categories. This helps product designers manage large lists of attributes.

## Example 2: Laptop Packages

In this example, we need several products bundled together. There's the laptop itself and then its accessories, software, and services like an extended warranty and technical support. Here are the elements required to create a product bundle like this in PCM:

- Computer Hardware Catalog
    - Categories: Laptops, Desktops, Tablets
    - Attributes: Memory, CPU Speed, Storage, Color
    - Product Classification: Laptop Attributes
    - Products: Travel Laptop, Developer Desktop, Handy Tablet
- Accessories Catalog
    - Categories: Keyboards, Pointing Tools, External Monitors, USB Hubs, Webcams
    - Attributes: Monitor Size, Monitor Resolution, Connection Type (wireless, bluetooth)
    - Product Classification: Monitor Attributes, Connectivity Attributes
    - Products: Basic Keyboard, Gaming Keyboard, Basic Mouse, Personal Webcam
- Software Catalog
    - Categories: Collaboration, Security, Productivity, Media
    - Attributes: License Type (commercial, educational), Operating System (Windows, Linux, MacOS)
    - Product Classification: Software Attributes
    - Products: Awesome Anti-Virus, Spreadsheets 3.0, Home Video Editor
- Product Support Catalog
    - Categories: Warranties, Support Plans
    - Attributes: Warranty Period (2-year, 3-year, 5-year), Support Tiers (basic, standard, enterprise, premium)
    - Products: Laptop Warranty, Desktop Warranty, Technical Support Add-On

After defining all of these product catalog details, product attributes, and product records, you can assemble the products into bundles. There are many possible combinations we could create. For example, a premium laptop bundle could have this configuration:

- Laptop with 1TB storage, 2.33Ghz processor, and 32GB of RAM.
- Wireless Keyboard and Mouse
- 4K resolution external monitor
- Antivirus software
- 5-year extended warranty with premium support plan

Here's an example of the product bundle structure as it appears in the bundle editor:

![Example of a laptop bundle structure as it appears in the bundle editor.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_laptop_bundle.png)

Going further, some companies create two kinds of complimentary catalogs: commercial, and technical product catalogs.

The distinction between a commercial and a technical catalog is crucial for bridging the gap between sales and fulfillment. The commercial catalog is what your customers see and interact with – it showcases the finished products or services they can browse and purchase. The technical catalog contains the granular, underlying components and services that are necessary to actually provision and deliver what the customer bought from the commercial catalog. It's the detailed blueprint for order fulfillment, and part of order orchestration.

These distinctions in the product catalogs are handled using Product Types and Product Record Types.

## What's Next

As part of your catalog planning process, it's a good idea to get some hands-on experience. In a developer edition or sandbox, build out a sample product catalog using your company's actual products or services as examples. Once you've worked through the process a couple of times, you'll have a better understanding of how to scale up and tackle your entire catalog.

There's even more to discover about Product Catalog Management and related Revenue Cloud features like Salesforce Pricing and Product Discovery. As you're working on your product catalog, explore the rest of Revenue Cloud to understand how your product catalog fits into the bigger picture of your CRM solution.

#### See Also

- [Sign Up for Revenue Cloud Developer Edition](https://trailhead.salesforce.com/promo/orgs/transaction-management-with-revenue-cloud)
- [Organize Your Products with Catalogs and Categories](https://help.salesforce.com/s/articleView?id=ind.product_catalog_catalogs.htm&release=264.0.0&type=5 "A catalog is a collection of the products that you sell, organized into categories for easier browsing. You must create a catalog before you create catalog categories and assign products to the categories.")
- [Manage Dynamic Attributes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dynamic_attributes.htm&release=264.0.0&type=5 "Attributes are the key characteristics or properties of products. Define your attributes, and then assign them to your products using product classifications.")
- [Create Product Templates Using Product Classifications](https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_classifications.htm&release=264.0.0&type=5 "Product classifications are templates that organize your product catalog and streamline product creation. Define attributes once, and let subclassifications automatically inherit them, while still allowing you to manually override attributes as needed. Product classifications help you maintain data consistency and reduce repetitive manual tasks, allowing you to quickly define and launch products with shared characteristics.")
- [Create Products and Product Bundles in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_products.htm&release=264.0.0&type=5 "Products are all the items and services that you sell to customers. There are two types of products: simple products and bundled products. Simple products are single-element products with no dependencies on any other products. Bundled products are a group of products that are sold together as one unit.")