---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01afdcb7591b4f2225401b826fa69112dc0541669e72ccd18f6f8db5b2274c0d
title: Maximum Application for B2C Commerce Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_maximum_application_for_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_maximum_application_for_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 926a242196278b3b989bb25f19b72f260d7cfd0146e9701c3c8136ca37c241fd
description: Limit how many times a promotion can apply per order using the maximum application limit.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Maximum Application for B2C Commerce Promotions

Limit how many times a promotion can apply per order using the maximum application limit.

Configure max applications for the following discount types:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d177981e37">Promotion class</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d177981e40">Promotion type</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Promotion class" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e37 ">Product</td>

          <td data-label="Promotion type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e40 ">
            <p>Without qualifying products</p>
            <p>With amount of qualifying products</p>
            <p>With number of qualifying products</p>
            <p>Buy X/Get Y</p>
            <p style="margin-bottom:0;">Buy X for Total</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Promotion class" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e37 ">Shipping</td>

          <td data-label="Promotion type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e40 ">
            <p>With amount of shipment merchandise total</p>
            <p style="margin-bottom:0;">With number of qualifying products</p>
          </td>

        </tr>
      </tbody>
    </table>

Apply free shipping to only one shipment of a multi-shipment order. Limit the number of times a bonus discount applies to an order.

When the maximum application setting is used, it affects [promotion priority rules.](https://help.salesforce.com/s/articleView?id=cc.b2c_promotion_priority_rules.htm&release=264.0.0&type=5 "Promotion priority rules exist to prevent unpredictable or undesirable effects when multiple promotions are applicable for a basket. These rules are hardcoded but you can adjust certain promotion attributes, such as exclusivity and rank, to manipulate promotions application. B2C Commerce doesn't evaluate all sequences of promotions. The sequencing resulting from prioritization doesn't always provide the best value to shoppers.")

## Maximum Application Limits for Choice of Bonus Product Discounts

You can configure a maximum application for Choice Bonus Product discounts as follows:

   
| Promotion class | Promotion type | Maximum applications | Description |
| --- | --- | --- | --- |
| Product | Without qualifying products | No limit | At most, one BonusDiscountLineItem added to cart |
| Product | Without qualifying products | Limit | At most, one BonusDiscountLineItem added to cart |
| Product | With amount X of qualifying products | No limit | At most, one BonusDiscountLineItem added to cart |
| Product | With amount X of qualifying products | Limit | At most, one BonusDiscountLineItem added to cart |
| Product | With number X of qualifying products | No limit | One BonusDiscountLineItem added per multiple of X qualifying products in the cart |
| Product | With number X of qualifying products | Limit | One BonusDiscountLineItem added per multiple of X qualifying products in the cart |
| Order | With amount X of order merchandise total | No limit | At most, one BonusDiscountLineItem added to cart |
| Order | With amount X of order merchandise total | Limit | At most, one BonusDiscountLineItem added to cart |

The maximum applications setting is only meaningful for product promotions with an amount of qualifying products.

For example, you run the promotion, Buy 3 pairs of pants and get a choice of 1 bonus shirt. A shopper buys 12 pairs of pants and gets to choose four bonus shirts. In contrast, you run the promotion Buy $100 worth of widgets and a get a choice of 1 bonus shirt. A shopper buys $500 worth of widgets but only gets a single bonus shirt, not five.

## Example

In this example, the maximum application limits how many free silk ties are shipped with an order.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d177981e289">Promotion rules</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d177981e292">Maximum application #</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d177981e295">Results</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Promotion rules" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e289 ">Buy any shirt and get bonus silk tie for free</td>

            <td data-label="Maximum application #" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e292 ">1</td>

            <td data-label="Results" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e295 ">A shopper buys two shirts and gets one free silk
              tie.</td>

          </tr>
          <tr class="">
            <td data-label="Promotion rules" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e289 ">Buy any shirt and get bonus silk tie for free</td>

            <td data-label="Maximum application #" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e292 ">3</td>

            <td data-label="Results" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e295 ">
              <p>A shopper buys three shirts and gets three free silk ties.</p>
              <p style="margin-bottom:0;">A shopper buys four shirts but still only gets three free silk ties.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Promotion rules" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e289 ">Buy three shirts and get bonus silk tie for free</td>

            <td data-label="Maximum application #" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e292 ">1</td>

            <td data-label="Results" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e295 ">
              <p>A shopper buys three shirts and gets one free silk tie.</p>
              <p style="margin-bottom:0;">A shopper buys six shirts but still only gets one free silk tie.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Promotion rules" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e289 ">Buy three shirts and get silk tie for free</td>

            <td data-label="Maximum application #" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e292 ">2</td>

            <td data-label="Results" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e295 ">
              <p>A shopper buys six shirts and gets two free silk ties.</p>
              <p style="margin-bottom:0;">A shopper buys nine shirts but still only gets two free silk ties.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Promotion rules" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e289 ">Buy three shirts and get silk tie for free</td>

            <td data-label="Maximum application #" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e292 ">3</td>

            <td data-label="Results" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d177981e295 ">
              <p>A shopper buys three shirts and gets one free silk tie.</p>
              <p>A shopper buys six shirts and gets two free silk ties.</p>
              <p>A shopper buys nine shirts and gets three free silk ties.</p>
              <p style="margin-bottom:0;">A shopper buys 12 shirts but still only gets three free silk ties.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Configure Promotion Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_promotion_preferences.htm&release=264.0.0&type=5 "Configure many of the promotion settings as site preferences, giving you much flexibility in how your promotions are handled. These settings include Buy X/Get Y promotion behavior, discount precision, and how the tax basis is calculated for line items with discounts.")
- [Assign a Price Book or Promotion to a Specific Store in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_assigning_a_pricebook_or_promotion_specific.htm&release=264.0.0&type=5 "With Store-Specific Pricing and Promotions, select a price book for each of your stores, up to 2,000. The assignments framework lets merchants and developers set qualifiers, such as a store that activates certain experiences, such as a promotion. You can also assign a promotion to a specific store. This feature is only supported via XML import. To use a site assignment, a developer must first edit the assignments XML to include a store assignment. Currently only stores can be listed as assignments.")
- [Promotion Schedules in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_schedules.htm&release=264.0.0&type=5 "Schedule campaigns, A/B tests, promotions, and content slots in B2C Commerce. A scheduled experience (promotion or content slot) has to coincide with a container (campaign or A/B test), or it can't run.")
- [Tiered Discounts in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_tiered_discounts.htm&release=264.0.0&type=5 "Tier discounts so that the discount amount increases as the shopper buys more products or spends more money. Configure tiered discounts in a promotion with multiple threshold levels for conditional parameters, where the discount varies by threshold and can't be combined.")
- [B2C Commerce Promotion Compatibility](https://help.salesforce.com/s/articleView?id=cc.b2c_promotion_compatibility.htm&release=264.0.0&type=5 "Use compatibility rules to control the application of promotions. Compatibility rules prevent a shopper from qualifying for every possible promotion. Use the rank and exclusivity system attributes to control your promotion compatibility.")
- [Specify Who Qualifies for an Experience in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_add_a_qualifier_to_an_experience.htm&release=264.0.0&type=5 "Specify who qualifies for an experience and how the promotion is redeemed using qualifiers. A qualifier can be a customer group, a coupon, or a source code. Add a qualifier to a promotion in two ways: assign the qualifier to a campaign, which affects all included promotions, or assign the qualifier to a specific promotion.")
- [Qualifying and Discounted Products in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_qualifying_and_discounted_products.htm&release=264.0.0&type=5 "Define promotions that specify qualifying products, the products shoppers buy and how much to be eligible for a discount. Also specify which products are discounted.")
- [Promotion Restrictions to Identical Products](https://help.salesforce.com/s/articleView?id=cc.b2c_restricting_promotions_to_identical_products.htm&release=264.0.0&type=5 "The restrictions setting limits product selection to identical products. When you set restrictions for a B2C Commerce product promotion rule, you configure a single product promotion that can apply to multiple products.")
- [Qualify or Disqualify Promotions Based on Active Price Book](https://help.salesforce.com/s/articleView?id=cc.b2c_qualify_disqualify_promotions_based_on_active_price_book.htm&release=264.0.0&type=5 "Include or exclude B2C Commerce products from promotions using the price book condition.")