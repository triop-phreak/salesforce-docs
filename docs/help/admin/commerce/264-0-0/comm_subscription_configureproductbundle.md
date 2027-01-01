---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac3355ad5168fdb28efad4a69dbbad0230646710170f3c6d63369386194d1f7a
title: Configure the Subscription Product Bundle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_subscription_configureproductbundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_subscription_configureproductbundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dc85fc06131ac0286b888b25cc24f113a0388903f4ffd1791b81231cdd8635f
description: After you've created your subscription product bundle, configure the bundle from the bundle's record page.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Configure the Subscription Product Bundle

After you've created your subscription product bundle, configure the bundle from the bundle's record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. In the Product Workspace, select the product bundle that you want to configure. Or if you just created your bundle, skip to the next step.
2. Add a product selling model.
    
    You can add multiple product selling models to a subscription bundle. The product selling model must also be supported by the child products in the bundle. If you add a product selling model that isn't supported by the child products in the bundle, then the subscription bundle isn't shown in the store. If a buyer navigates directly to your bundle's product details page, by using a bookmarked URL, for example, and attempts to add it to the cart, the action will fail.
    
    1. On the Related tab, in the Product Selling Model Option, click **New**.
    2. Select the product selling model and save your changes.
3. Assign categories.
    1. On the Related tab, in the Categories section, click **Assign**.
    2. Select the category, and save your changes.
4. If you're using entitlement policies, assign one or more entitlement policies.
    1. On the Related tab, in the Commerce Entitlement Policies section, click **Assign**.
    2. Select the policy, and save your changes.
5. Add pricing.
    1. On the Related tab, in the Price Books section, click **New**.
    2. For Price Book, select your store's standard price book.
    3. Enter a list price.
    4. (Optional) Select a currency.
    5. Save your changes.
    6. Create any additional price book entries as required.
6. Add child products to the bundle.
    
    If you don't see the Child Components section, add it to the Product page layout. See [Prepare Your Commerce Store to Sell Product Bundles and Sets](https://help.salesforce.com/s/articleView?id=commerce.comm_prereq_product_bundles_and_sets.htm&language=en_US).
    
    1. On the Related tab, in the Child Components section, click **Add**.
    2. Select the child products and click **Next**.
    3. Set the quantity for each child product.
    4. For Product Relationship Type, select **Bundle to Bundle Component Relationship**.
        
        If you don't see the bundle product relationship type, see [Prepare Your Commerce Store to Sell Product Bundles and Sets](https://help.salesforce.com/s/articleView?id=commerce.comm_prereq_product_bundles_and_sets.htm&language=en_US).
    5. Save your changes.
7. To make the subscription bundle you created visible in the store, [update the Commerce search index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&language=en_US).