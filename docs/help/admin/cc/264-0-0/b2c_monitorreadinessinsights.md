---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb04a009417368fa9a88bdc61aa014e65fd8f1e391bed4d02704732c965acebe
title: Monitor Product Readiness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_monitorreadinessinsights.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_monitorreadinessinsights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88c3a4d4197364b7f6b3459d97e198474a06db2da7172fc65790f7fdf87e0249
description: View insights into the readiness status of the products in your B2C Commerce catalog from the Merchant Tools Home page or the product list.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Monitor Product Readiness

View insights into the readiness status of the products in your B2C Commerce catalog from the Merchant Tools Home page or the product list.

For localized attributes, such as the product name and description, the readiness insights consider the default site locale.

In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Home**. Under Product Readiness, view the products in your catalog that aren't storefront-ready or that aren't assigned a category. To navigate to a filtered list of products that aren't storefront-ready, click **View Details**.

![Product Readiness tile on the Merchant Tools Home page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_productlists_readinessinsightstile.png)

Alternatively, to view a list of products that are not storefront-ready, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then go to **Merchant Tools** | **Home**, filter by the product field **Is Ready**, and select **false**. Then click **Apply**. Products that aren't storefront-ready appear.

![Filter showing the Is Ready field with the value set to false](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_productlists_isreadyfilter.png)

The Readiness column in the Product List displays the readiness status for each of the products in your catalog.

![Readiness checks for a product where all checks have passed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_productlists_readinesschecks.png)

By default, the system runs these checks for each product in your site catalog:

- **Name**. A product name is added.
- **Image**. At least one product image is assigned.
- **Online Status**. The product is visible on the storefront.
- **Inventory Status**. The product is available in the inventory.
- **Price Availability**. The price is specified for the product.
- **Search Status**. The product is included in the search index.
- **Short Description**. A product short description is available.
- **Product Details**. The long description is available.

If required, you can customize the readiness checks.

Hover over the readiness score to view the details of the readiness checks. If any of the data is missing, see [Edit Product Details](https://help.salesforce.com/s/articleView?id=cc.b2c_edit_product_details.htm&language=en_US) to add or update the corresponding field.

By default, the Readiness column is included in product lists created in the B2C Commerce 26.4 release and later. If you're using an older product list and want to include the Readiness column, add it using the column picker. See [Product Lists for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_product_lists.htm&language=en_US).

View the jobs for analyzing product readiness from **App Launcher** | **Administration** | **Jobs**. The job run time depends on the size of your catalogs and the number of stores.

- sfcc-calculate-product-readiness. Calculates the data for Price and Stock filters.
- sfcc-calculate-product-insight. Calculates the data for the Is Ready filter.

## Customize a Product Readiness Check

A product readiness check confirms that a product is storefront ready. Specify the fields that a product must have for it to be considered storefront ready.

1. In Merchant Tools, select **Product List**.
2. Click the gear icon and select **Custom Readiness**.
3. Select up to 20 fields required for product readiness.
4. Apply your changes.
    
    When you apply the changes, the product readiness insights job runs.

Monitor the status of the product readiness insights job (sfcc-calculate-product-insight) on the Administration console.

#### See Also

- [Site-Specific Product Attributes](https://help.salesforce.com/s/articleView?id=cc.b2c_site_specific_product_attributes.htm&language=en_US)
- [Edit Product Details](https://help.salesforce.com/s/articleView?id=cc.b2c_edit_product_details.htm&language=en_US)
- [Product Lists for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_product_lists.htm&language=en_US)