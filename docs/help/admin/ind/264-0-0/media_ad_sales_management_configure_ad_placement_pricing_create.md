---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81f032b4e305f38b4d93e008ebc637040784bb1e2ef987081bbac3d41507f382
title: Configure Ad Product and Service Prices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_pricing_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_pricing_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e4216322feb9374b00aac06f0b5531c5357ecf15e59e29037fabeb7e7b7d5b6
description: Add your company's ad product pricing model and create a price book for your complete product portfolio. After you've decided on the pricing of your ad products and services, you can configure attribute-based discounts.
products:
  - Media
release: "264"
---
# Configure Ad Product and Service Prices

Add your company's ad product pricing model and create a price book for your complete product portfolio. After you've decided on the pricing of your ad products and services, you can configure attribute-based discounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40214e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40214e62 ">To add pricing model, create price books, and configure attribute-based
              offers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40214e62 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40214e62 ">To select pricing impacting attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40214e62 ">Product Catalog Management Designer permission set</td>

          </tr>
        </tbody>
      </table>

## Add Pricing Models

Advertising Sales Management supports two ad product pricing models by default: Cost Per Mille (CPM) and Cost Per Click (CPC). Before you add the pricing for your products, configure these two pricing models as attributes for your ad products and assign the ad products to their applicable pricing models.

1. Add an attribute definition for the pricing model with these values:
    
    - Name: Rate Type
    - Label: Pricing Model
    - API Name: RateType
    - Data Type: **Picklist**
    - Code: ADS-RATE-TYPE
    - Active: Selected
    
    See [Create Product Attributes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attributes.htm&language=en_US).
2. Add the pricing model picklist with these picklist values.
    
    - Name: RateType
    - Status: **Active**
    - Data Type: **Text**
    - Values: CPM and CPC
    
    See [Create Picklists for Attributes in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_picklists.htm&language=en_US).
3. Save the pricing picklist and the pricing model.
4. Assign the Rate Type attribute to the product classifications that you have created for your ad products.
    
    After you assign an attribute to a product classification, the products that are created using the product classification automatically inherit the attributes of the product classification.
    
    See [Assign Attributes to a Product Classification](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_attributes_to_a_product_classification.htm&language=en_US).
5. To ensure that the product prices are calculated as per their applicable pricing model in media proposals and media plans, edit the Rate Type attribute in the product classifications and select **Is Price Impacting**.

Unlike other attributes, the pricing model attribute is available on the Line Item tab of the Line Item Configuration panel in media plans. Media planners and sales reps can select the pricing model for ad placements from the Line Item tab.

## Create a Price Book with Price Book Entries

A price book consists of the pricing of all the product that your company offers to advertisers and agencies.

1. Create a standard price book.
    
    See [Create a Price Book](https://help.salesforce.com/s/articleView?id=ind.pricing_define_prices_in_price_books.htm&language=en_US).
2. Add entries in the price book with the ad product and service prices.
    
    See [Add Price Book Entries](https://help.salesforce.com/s/articleView?id=ind.pricing_define_prices_in_price_books.htm&language=en_US).

## Select Price-Impacting Attributes

Out of all the attributes that you configure for ad products and services, some of the attributes can decide the price of the product in a media plan or a media proposal. Select the attributes that can impact the price of ad products and services when they are added to media plans and media proposals. For example, an attribute such as Skippable for pre-roll and post-roll ad products can impact the price of the product in a media plan or media proposal.

1. Find a price impacting attributes from your product classifications.
2. Edit each attribute and select **Is Price Impacting**.
3. Save your changes.
4. Repeat steps 1 to 3 for all the price impacting attributes.

## Add Attribute-Based Pricing Offers

Publishers offer different types of discounts or price adjustments to advertisers and agencies based on the various attributes of the ad products.

1. Before you create attribute-based pricing offers, verify whether the Standard Attribute Based Adjustment price adjustment schedule work for your company's pricing requirements or whether you must create an attribute price adjustment schedule.
    
    See [Create and Manage Price Adjustment Schedules](https://help.salesforce.com/s/articleView?id=ind.pricing_create_price_adjustment_schedules.htm&language=en_US).
2. Configure discounts for each ad product and service whose price is impacted by either their pricing model or other associated price impacting attributes.
    
    See [Create Attribute Based Adjustments](https://help.salesforce.com/s/articleView?id=ind.pricing_create_attribute_based_adjustments.htm&language=en_US).