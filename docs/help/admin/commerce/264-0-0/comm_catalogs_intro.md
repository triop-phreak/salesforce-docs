---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51d9b27f30ebaf62142030f298dbbe99f2582c79ec627d84bc12ce5bfb9b3481
title: Catalogs for a Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_catalogs_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_catalogs_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e08b752d6e249f6a911eedbb90eb3134985f2a36e7fa97da5a437c525f018e91
description: A B2B Commerce store must have only one catalog that represents the entire collection of products offered through your store. To make it easier for shoppers and buyers to find products, you can group them into categories.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Catalogs for a Store

A B2B Commerce store must have only one catalog that represents the entire collection of products offered through your store. To make it easier for shoppers and buyers to find products, you can group them into categories.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

After you've created your catalog, monitor the readiness of your catalog by using the merchant agent insights. See [Manage Catalogs with the Merchant Agent](https://help.salesforce.com/s/articleView?id=commerce.comm_merchantagent_managecatalogs.htm&release=264.0.0&type=5 "The B2B Commerce merchant agent audits your catalog for missing product descriptions, images, and SEO URL slugs. The agent shows your catalog health score on the Store home page in Top Insights and Recommendations. Click Fix Catalog Issues to go to the Catalog Audit page. From Catalog Audit, review the products that need information, edit AI-generated recommendations as needed, and approve the changes you want to apply. Changes aren't applied until you approve them.").

- **[Create a Catalog and Assign It to a Store](https://help.salesforce.com/s/articleView?id=commerce.comm_catalog_create_assign.htm&release=264.0.0&type=5)**  
    Before you can make products available to buyers and shoppers, your B2B Commerce store must have a catalog. A catalog is the entire collection of products that you offer through your store. When you create a store, a default catalog is assigned to the store. You can use the default catalog or assign a different catalog to the store. You can assign a catalog to more than one store, but a store can have only one catalog at a time.
- **[Verify That a Catalog Is Assigned to the Store](https://help.salesforce.com/s/articleView?id=commerce.comm_store_catalog_verify.htm&release=264.0.0&type=5)**  
    Your B2B store must have an associated catalog.
- **[Use External Product Media URLs in B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_productmediaurls.htm&release=264.0.0&type=5)**  
    Add external URLs for product media instead of uploading them to Salesforce CMS. This feature is useful for large catalogs, where adding media for every product to Salesforce CMS individually can take days. This setting applies to all stores in your org, affects only product media (not category media, which continues to use Salesforce CMS), and takes effect immediately. After you enable the feature, add media URLs directly on the product.
- **[Product Readiness](https://help.salesforce.com/s/articleView?id=commerce.comm_product_readiness.htm&release=264.0.0&type=5)**  
    Improve your customers’ shopping experience with a comprehensive, consistent level of detail for all products on your B2B storefront. Use Product Readiness to find any products that are missing important elements that can make the product difficult for a customer to understand and purchase. Ensure that all the products in a catalog are storefront ready before you set the catalog to live.
- **[Manage Product Readiness for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_product_readiness.htm&release=264.0.0&type=5)**  
    Product Readiness is available in the Product Workspace. Anytime a custom rule set is enabled or disabled, build an initial score for your catalogs.
- **[Prepare Your B2B Store Catalog with Product Readiness](https://help.salesforce.com/s/articleView?id=commerce.comm_prepare_catalog_product_readiness.htm&release=264.0.0&type=5)**  
    Before activating your catalog, run Product Readiness. After checking all products in the catalog against the default rule set, Product Readiness displays which products still need some attention.