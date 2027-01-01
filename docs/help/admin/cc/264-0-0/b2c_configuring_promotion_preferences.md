---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62cae21c09eb12d0d41be5a0122746d43ec53119991dc405cda8e4f037606da1
title: Configure Promotion Preferences for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_promotion_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_promotion_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4e5c951e78ed78334bcdc9aeeda44a17d97eb022250658ab37456c91513a491
description: Configure many of the promotion settings as site preferences, giving you much flexibility in how your promotions are handled. These settings include Buy X/Get Y promotion behavior, discount precision, and how the tax basis is calculated for line items with discounts.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Promotion Preferences for B2C Commerce

Configure many of the promotion settings as site preferences, giving you much flexibility in how your promotions are handled. These settings include Buy X/Get Y promotion behavior, discount precision, and how the tax basis is calculated for line items with discounts.

The steps explain each preference, how it works, and the difference between options.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Site Preferences** | **Pricing and Promotions**.
2. Configure Buy X/Get Y promotion behavior. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <td style="vertical-align:top;" headers="d58595e61-option" id="d58595e65">Discount Next Most Expensive Products (default)</td>

            <td style="vertical-align:top;" headers="d58595e61-desc d58595e65">
              <ul>
                <li>Qualifying products are the X most expensive products satisfying the
                  promotion's qualifying product rule.</li>

                <li>Products receiving the discount are the Y next most expensive (or same
                  price) of the remaining products satisfying the promotion's discounted
                  product rule.</li>

                <li>Discounted items must be less expensive than related qualifying item
                  price.</li>

              </ul>

            </td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d58595e61-option" id="d58595e86">Discount Least Expensive Products</td>

            <td style="vertical-align:top;" headers="d58595e61-desc d58595e86">
              <ul>
                <li>Qualifying products are the X most expensive products satisfying the
                  promotion's qualifying product rule.</li>

                <li>Products receiving the discount are the Y least expensive of the
                  remaining products satisfying the promotion's discounted product
                  rule.</li>

                <li>Discounted items are less expensive than the related qualifying item
                  price.</li>

              </ul>

            </td>

          </tr>
        </tbody></table>
3. Configure Buy X/Get Y discount eligibility.
    
    This setting only applies to Buy X/Get Y promotions and not Buy X and Y Get Z or other promotion types. For those promotions, the maximum price on the discounted products setting always describes the promotion discount behavior.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td style="vertical-align:top;" headers="d58595e115-option" id="d58595e119">Maximum Price on Discounted Products (default)</td><td style="vertical-align:top;" headers="d58595e115-desc d58595e119">Only products with a price less than or equal to the least expensive qualifying product are eligible to receive the discount. This setting prevents the creation of promotions that increase the price of the discounted product.</td></tr><tr class=""><td style="vertical-align:top;" headers="d58595e115-option" id="d58595e128">All Products Eligible for Discounts</td><td style="vertical-align:top;" headers="d58595e115-desc d58595e128">Products that satisfy the promotion discount rule are eligible to receive the discount. This setting is only relevant for promotions with discounted products that aren't identical to qualifying products.</td></tr></tbody></table>
4. Configure price book discount behavior.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td style="vertical-align:top;" headers="d58595e142-option" id="d58595e146">Discount Allowed To Increase Item Price (Default)</td><td style="vertical-align:top;" headers="d58595e142-desc d58595e146">Discounts can increase the price of an item in the cart. This isn't a good idea.</td></tr><tr class=""><td style="vertical-align:top;" headers="d58595e142-option" id="d58595e155">Discount Not Allowed to Increase Item Price</td><td style="vertical-align:top;" headers="d58595e142-desc d58595e155">Prevents Price from Price Book discounts from increasing the price of an item in the cart. For example, your promotion uses two price books. The sales price for a product in one price book is greater than the standard price in the other price book.</td></tr></tbody></table>
5. Configure bonus product positioning.
    
    Use this setting to control where bonus products appear in the cart. It only applies to product promotions `with number of qualifying products` that grant a `bonus` product discount.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td style="vertical-align:top;" headers="d58595e178-option" id="d58595e182">Always at End of Cart (default)</td><td style="vertical-align:top;" headers="d58595e178-desc d58595e182">Bonus products go to the end of the basket with a quantity of 1.</td></tr><tr class=""><td style="vertical-align:top;" headers="d58595e178-option" id="d58595e191">After Qualifying Products</td><td style="vertical-align:top;" headers="d58595e178-desc d58595e191">Bonus products appear after their qualifying products, and are consolidated together if their quantity is greater than 1.</td></tr></tbody></table>
6. Configure discount precision.
    
    Half-way values, both positive and negative, are often rounded up. This practice is called half-up rounding, and it's commonly used. For example, the value 23.5 is rounded to 24, while the value −23.5 is rounded to −23.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td style="vertical-align:top;" headers="d58595e209-option" id="d58595e213">Precision of Site Currency (default)</td><td style="vertical-align:top;" headers="d58595e209-desc d58595e213">Discounts are calculated based on the precision of site currency. The rounding mode is half-up.</td></tr><tr class=""><td style="vertical-align:top;" headers="d58595e209-option" id="d58595e222">No Fractions</td><td style="vertical-align:top;" headers="d58595e209-desc d58595e222">Discounts are always rounded to the full amount and contain no fractions (that is, precision=0). The rounding mode is half-up.</td></tr></tbody></table>
7. Configure discount taxation.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td style="vertical-align:top;" headers="d58595e236-option" id="d58595e240">Tax Products, Shipping, and Discounts Based on Price (default)</td><td style="vertical-align:top;" headers="d58595e236-desc d58595e240">All line items are taxed separately using net or gross price as tax basis. Product and shipping costs receive a positive tax, while price adjustments receive a negative tax.</td></tr><tr class=""><td style="vertical-align:top;" headers="d58595e236-option" id="d58595e249">Tax products and Shipping Only Based on Adjusted Price</td><td style="vertical-align:top;" headers="d58595e236-desc d58595e249">Price adjustments aren’t taxed. Instead, product line items use prorated price and shipping line items use adjusted price as the tax basis. Tax values are positive or zero.</td></tr></tbody></table>
8. Configure multiple coupon codes per order promotion.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td style="vertical-align:top;" headers="d58595e263-option" id="d58595e267">Coupon Code Stacking Prevented (default)</td><td style="vertical-align:top;" headers="d58595e263-desc d58595e267">Prevent redemption of multiple coupon codes in an order promotion.</td></tr><tr class=""><td style="vertical-align:top;" headers="d58595e263-option" id="d58595e276">Coupon Code Stacking Allowed</td><td style="vertical-align:top;" headers="d58595e263-desc d58595e276">Allow multiple coupon codes to be redeemed in an order promotion. When this setting is enabled for a coupon, it is only validated at the coupon add-time.</td></tr></tbody></table>
9. Configure Shop the Future.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td style="vertical-align:top;" headers="d58595e290-option" id="d58595e294">Disabled (default)</td><td style="vertical-align:top;" headers="d58595e290-desc d58595e294">Future promotions aren’t available for shoppers during checkout.</td></tr><tr class=""><td style="vertical-align:top;" headers="d58595e290-option" id="d58595e303">Enabled</td><td style="vertical-align:top;" headers="d58595e290-desc d58595e303">Shoppers can use promotions active on a future date. To retrieve promotions that are active within a particular time window, set an effective date. See <a href="https://developer.salesforce.com/docs/commerce/commerce-api/guide/shopper-context-api-future.html" target="_blank">Shop the Future</a>.</td></tr></tbody></table>
10. Enter the Maximum Product Promotions Per Basket. Enter the default value 0, if there’s no limit on product promotions.
11. Enter the Maximum Order Promotions Per Basket. Enter the default value 0, if there’s no limit on order promotions.
12. Enter the Maximum Discount Amount Per Basket. Enter the default value 0, if there’s no limit on discounts.
13. Save your changes.

#### See Also

- [Assign a Price Book or Promotion to a Specific Store in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_assigning_a_pricebook_or_promotion_specific.htm&release=264.0.0&type=5 "With Store-Specific Pricing and Promotions, select a price book for each of your stores, up to 2,000. The assignments framework lets merchants and developers set qualifiers, such as a store that activates certain experiences, such as a promotion. You can also assign a promotion to a specific store. This feature is only supported via XML import. To use a site assignment, a developer must first edit the assignments XML to include a store assignment. Currently only stores can be listed as assignments.")
- [Promotion Schedules in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_schedules.htm&release=264.0.0&type=5 "Schedule campaigns, A/B tests, promotions, and content slots in B2C Commerce. A scheduled experience (promotion or content slot) has to coincide with a container (campaign or A/B test), or it can't run.")
- [Tiered Discounts in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_tiered_discounts.htm&release=264.0.0&type=5 "Tier discounts so that the discount amount increases as the shopper buys more products or spends more money. Configure tiered discounts in a promotion with multiple threshold levels for conditional parameters, where the discount varies by threshold and can't be combined.")
- [B2C Commerce Promotion Compatibility](https://help.salesforce.com/s/articleView?id=cc.b2c_promotion_compatibility.htm&release=264.0.0&type=5 "Use compatibility rules to control the application of promotions. Compatibility rules prevent a shopper from qualifying for every possible promotion. Use the rank and exclusivity system attributes to control your promotion compatibility.")
- [Maximum Application for B2C Commerce Promotions](https://help.salesforce.com/s/articleView?id=cc.b2c_maximum_application_for_promotions.htm&release=264.0.0&type=5 "Limit how many times a promotion can apply per order using the maximum application limit.")
- [Specify Who Qualifies for an Experience in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_add_a_qualifier_to_an_experience.htm&release=264.0.0&type=5 "Specify who qualifies for an experience and how the promotion is redeemed using qualifiers. A qualifier can be a customer group, a coupon, or a source code. Add a qualifier to a promotion in two ways: assign the qualifier to a campaign, which affects all included promotions, or assign the qualifier to a specific promotion.")
- [Qualifying and Discounted Products in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_qualifying_and_discounted_products.htm&release=264.0.0&type=5 "Define promotions that specify qualifying products, the products shoppers buy and how much to be eligible for a discount. Also specify which products are discounted.")
- [Promotion Restrictions to Identical Products](https://help.salesforce.com/s/articleView?id=cc.b2c_restricting_promotions_to_identical_products.htm&release=264.0.0&type=5 "The restrictions setting limits product selection to identical products. When you set restrictions for a B2C Commerce product promotion rule, you configure a single product promotion that can apply to multiple products.")
- [Qualify or Disqualify Promotions Based on Active Price Book](https://help.salesforce.com/s/articleView?id=cc.b2c_qualify_disqualify_promotions_based_on_active_price_book.htm&release=264.0.0&type=5 "Include or exclude B2C Commerce products from promotions using the price book condition.")