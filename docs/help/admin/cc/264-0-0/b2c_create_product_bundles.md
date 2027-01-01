---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c14601817d6fbdd0fa4fa015f4b2f6346ea64ee4f252c33eea4bddb4ec8b5a35
title: Create Product Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_product_bundles.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_product_bundles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83c2f00259bb8f1db69636746fe6861c424233ee80908b4c289f389664ca1841
description: Create product bundles from multiple products in B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create Product Bundles

Create product bundles from multiple products in B2C Commerce.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Products and Catalogs** | **Products**.
2. On the Simple Product Search page, click **New** and the following parameters to create two new products.
    
    For Product 1/2
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e69">ID</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e69">fabulous_toner / fabulous_cleanser</td></tr><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e78">Catalog</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e78">Select <strong class="uicontrol">apparel-catalog</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e90">Tax Class</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e90">Standard</td></tr><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e99">Online</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e99">Yes</td></tr><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e108">Online From</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e108">Use Default</td></tr><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e118">Online To</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e118">Use Default</td></tr><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e127">Searchable</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e127">Yes</td></tr><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e136">Name</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e136">Fabulous Facial Toner / Fabulous Facial Cleanser</td></tr><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e145">Brand</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e145">Fabulous Skin</td></tr><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e154">Manufacturer</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e154">InstantLook</td></tr><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e163">Manufacturer Product ID</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e163">F0000919 / F0000921</td></tr><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e173">Description</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e173">Fabulous all-natural, sensitive skin toner 8 Oz / Fabulous all-natural, gentle cream cleanser 8 Oz</td></tr><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e182">Product Details</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e182">Gentle enough for all skin types, this toner leaves your skin clean, refreshed, and satiny smooth. / Gentle enough for all skin types, this gentle cleanser soothes and removes all traces of makeup and impurities without stripping your skin of essential oils.</td></tr><tr class=""><th style="vertical-align:top;" headers="d229207e65-option" id="d229207e191">Images</th><td style="vertical-align:top;" headers="d229207e65-desc d229207e191">Select images as required</td></tr></tbody></table>
    
    B2C Commerce automatically locks each product.
3. With the second product (fabulous\_cleanser) still open, click the **Bundles** tab.
4. To create a bundle, on the Product page Bundles tab, click **New**.
5. On the New Bundled Products page, search for the first product (fabulous\_toner), select it and click **OK**.
    
    You have created a bundle that includes two products. The product bundle is now of type Product Bundle, while the product we added to the bundle is of type Bundled Product.
6. To bundle existing products, select **Products and Catalogs** | **Products**, and create a product with these parameters:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e258">ID</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e258">fabulous_exfoliant</td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e267">Catalog</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e267">Select <strong class="uicontrol">apparel-catalog</strong></td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e279">Tax Class</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e279">Standard</td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e288">Online</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e288">Yes</td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e297">Online From</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e297">Use Default</td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e307">Online To</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e307">Use Default</td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e316">Searchable</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e316">Yes</td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e325">In Stock</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e325">Yes</td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e334">Name</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e334">Fabulous Exfoliant</td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e343">Brand</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e343">Fabulous Skin</td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e352">Manufacturer</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e352">InstantLook</td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e362">Manufacturer Product ID</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e362">F0000923</td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e371">Description</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e371">"Fabulous all-natural, exfoliant 8 Oz."</td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e380">Product Details</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e380">"This natural exfoliant contains peach and sea algae extracts to revitalize your skin and replenish essential minerals, leaving your face clean and nourished."</td></tr><tr class=""><td style="vertical-align:top;" headers="d229207e254-option" id="d229207e389">Images</td><td style="vertical-align:top;" headers="d229207e254-desc d229207e389">Select images as required</td></tr></tbody></table>
    
    1. Open Product 2 (fabulous\_cleanser).
    2. Click the **Bundles** tab.
    3. Lock the product.
    4. To add the new product to the bundle click **New**.
    5. Add the new product you created. The new product appears in the bundle.