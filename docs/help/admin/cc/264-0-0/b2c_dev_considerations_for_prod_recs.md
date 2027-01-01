---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 074799d8598fcfe2627faf139e41dbd95537189ef19811c8be422e4a3baf007d
title: Developer Considerations for B2C Commerce Einstein Product Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_dev_considerations_for_prod_recs.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_dev_considerations_for_prod_recs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6c448e6d6a4f374bfcca966c2388084da8026ea5c76b97025b88b7379c990b5
description: In B2C Commerce Einstein, a Product to Product recommender uses the product the shopper views as its anchor. Developers can pass multiple product anchors from the cart, wish list, or order history.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Developer Considerations for B2C Commerce Einstein Product Recommendations

In B2C Commerce Einstein, a Product to Product recommender uses the product the shopper views as its anchor. Developers can pass multiple product anchors from the cart, wish list, or order history.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

A product-to-product recommender needs the product the shopper is viewing. That product is the anchor.

## Anchor Rules for B2C Commerce Einstein Product to Product Recommenders

In B2C Commerce Einstein, a _Product to Product_ rule applies only when the product a shopper views matches the rule's _anchor field_ and _anchor field value_.

Einstein uses the anchor field and anchor field value to decide whether to apply the rest of the rule. The rest of the rule works the same as rules for other recommender types.

For example, if a shopper views a product, and the product contains a field that matches the anchor field and its anchor field value. Einstein evaluates the remainder of the rule, and the action applies for matching items.

But if a shopper views a product that doesn't match any configured anchor field and anchor field value. Einstein ignores the remainder of the rule and applies no action.

## Pass Multiple Product Anchors from the Cart to B2C Commerce Einstein

Pass multiple product anchors to B2C Commerce Einstein to provide product recommendations based on customer-specific items.

We recommend passing the basket object as a context-object in the isslot tag. If you add criteria for filtering out products, we recommend that you use the approach described here to assemble a collection of products for the context-object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Use this approach wherever you want to pass multiple anchors to the B2C Commerce Einstein recommender. For example, use it in the shopper's cart, product wish list, and order history. Einstein uses the first four products from the passed context-object as anchors for the recommendations.

To pass multiple product anchors to Einstein from a shopper's cart:

1. In `cart.isml`, after the `LOOP TO SEPARATE DIFFERENT SHIPMENTS` comment, add the following code to create a productCollection array that gathers product anchors from the shopper's cart:
    
    ```
    <isscript>
        var ArrayList = require('dw/util/ArrayList');
        var productCollection = new ArrayList();
        for (var itemIndex in pdict.Basket.productLineItems) {
            var lineItem = pdict.Basket.productLineItems[itemIndex];
            if (lineItem.catalogProduct) {
                productCollection.add(lineItem.product);
            }
        }
    </isscript>
    ```
2. After the cart footer `isslot` (`id="cart-footer"`), add the following slot definition:
    
    ```
    <isslot id="slot-cart-reco-einstein" context="global" context-object="${productCollection}"
               description="Einstein Recommendations on cart page"/>
    ```
3. Save the file.
    
    Einstein product recommendations appear below the shopper's cart footer on the page.

#### See Also

- [Configure a B2C Commerce Einstein Recommender for Product Recommendations](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_config_product_recommendation.htm&release=264.0.0&type=5 "Create a B2C Commerce Einstein recommender in Einstein Configurator, choose its type and strategies, and add optional rules.")
- [Add Rules to a B2C Commerce Einstein Recommender](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_create_apply_rules.htm&release=264.0.0&type=5 "Add a rule to a B2C Commerce Einstein recommender in Einstein Configurator to show, hide, promote, or demote products.")
- [B2C Commerce Einstein Recommendation Validator](https://help.salesforce.com/s/articleView?id=cc.b2c_einstein_recommendation_validator.htm&release=264.0.0&type=5 "The Einstein Recommendation Validator is a Chrome extension that validates B2C Commerce Einstein recommendations for SiteGenesis and Storefront Reference Architecture (SFRA) storefronts. It doesn't validate recommendations for PWA Kit or Storefront Next storefronts.")