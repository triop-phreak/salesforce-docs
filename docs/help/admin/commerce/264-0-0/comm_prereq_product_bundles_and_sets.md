---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe0ed7f4cdeffc5f9d672edd0c4593317e5b75ef3cd9381017328bc672e893d3
title: Prepare Your Commerce Store to Sell Product Bundles and Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_prereq_product_bundles_and_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_prereq_product_bundles_and_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 746a2ffd034ade6ca282f83b0f6f71b7a2bd752fe08bfec1056dc15251130acd
description: To sell product bundles and sets, you add the Child Components related list to the Product object’s page layout. If you’ve set up your store using the Commerce Setup Assistant or created product sets before, the related list is already added. You then create a product relationship type for both bundles and sets. Most stores already have the product relationship types created. For out-of-the box product bundle support, your store must have the Cart Calculate API enabled.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Prepare Your Commerce Store to Sell Product Bundles and Sets

To sell product bundles and sets, you add the Child Components related list to the Product object’s page layout. If you’ve set up your store using the Commerce Setup Assistant or created product sets before, the related list is already added. You then create a product relationship type for both bundles and sets. Most stores already have the product relationship types created. For out-of-the box product bundle support, your store must have the Cart Calculate API enabled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

## Enable the Cart Calculate API (CCA)

Make sure that CCA is enabled for your store before you create a product bundle or set. As of the Spring '24 release, CCA is enabled by default for LWR stores.

If CCA isn’t enabled, product bundles and sets require further customization. See [Cart Calculate API](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/cart-calculate-api.html).

## Add the Child Components Related List to the Product Page Layout

The Child Components related list is required to add products to a bundle or set. If you’ve set up your store using the Commerce Setup Assistant, this list is already added and you can skip this task. If you haven’t created product sets before, add this list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Most B2B stores already have the Child Components related list and product relationship types for bundles and sets. However, you have to work through these tasks to verify that your org has these prerequisites set up.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) at the top of the page, and select **Setup**.
2. From the Object Manager, find and select **Product**.
3. On the Page Layouts tab, select **Product Layout**.
4. Select **Related Lists**, and drag the **Child Components** related list to the Related Lists section.
    
    Search results on the child components related list ignores applied filters.
5. Save your changes.

## Create a Product Relationship Type for Bundles and Sets

This relationship type specifies how child products in a bundle relate to the parent product. If you already see these relationship types created for bundles and sets then you can skip this task.

1. In the App Launcher, find and select **Product Relationship Types.**
2. If your list view is set to Recently Viewed, select the dropdown (1) and set it to **All product relationship types**.
    
    ![List view control for PRT.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_prt_list_view.png)
3. If you don’t see a Bundle to Bundle Component Relationship or Set to Set Component Relationship type, create one for each product type.
4. Create the product bundle relationship type.
    1. Click **New**.
    2. Name the product relationship type Bundle to Bundle Component Relationship.
    3. For Main Product Role Category, select **Bundle Parent**.
    4. For Associated Product Role Category, select **Bundle Component**.
    5. Save your changes, or to continue to create the product set relationship type, select **Save & New**.
5. Create the product set relationship type.
    1. Click **New**.
    2. Name the product relationship type Set to Set Component Relationship.
    3. For Main Product Role Category, select **Set Parent**.
    4. For Associated Product Role Category, select **Set Component**.
    5. Save your changes.

#### See Also

- [Create and Configure a Product Bundle](https://help.salesforce.com/s/articleView?id=commerce.comm_create_and_configure_a_product_bundle.htm&type=5&language=en_US)
- [Create and Configure a Product Set](https://help.salesforce.com/s/articleView?id=commerce.comm_create_and_configure_a_product_set.htm&type=5&language=en_US)