---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bfdbc28432073facba1057b0008cf7ae1a0d0737186f3cf458965dc9c53b7a2
title: Replicate Products with Granular Replication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_replicate_products_with_granular_replication.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_replicate_products_with_granular_replication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac923c598e9e071dd39c3071c78e238111ca31bc6a64412bdbe6ba470c863aba
description: Replicate products and product images from staging to production on your B2C Commerce site.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Replicate Products with Granular Replication

Replicate products and product images from staging to production on your B2C Commerce site.

Turn on Granular Replication. See [Set Up Granular Replication](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_granular_replication_for_your_site.htm&release=264.0.0&type=5 "Turn on granular replication in your staging and production B2C Commerce instances, and give merchandisers permission to publish individual objects.").

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Products**.
    
    You can't replicate products that don't yet exist on production instances.
2. Enter the product name or ID, and click **Find**.
3. Select the product to replicate.
    
    To update the product before you replicate it, lock the product for editing. Make your changes, and then unlock the product.
4. Click **Publish**.
    
    ![Click Publish for a product.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_granular_repl_1.png)
    
    ![A message appears stating that the product is queued for publication.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_granular_repl_2.png)
    
    ![Click Publish from the Product Search list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_granular_repl_3.png)

#### See Also

- [Use Granular Replication (Video)](https://salesforce.vidyard.com/watch/SwPFKZcE94jzWyxUS6G79w)