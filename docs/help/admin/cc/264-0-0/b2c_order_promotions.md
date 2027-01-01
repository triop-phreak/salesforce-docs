---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aac196d92e3da8485e18f7601e619f8ab88043d96e8098b4381cf26d5bcf32bb
title: Order Promotions in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_order_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_order_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb54f46ccd3c451a9b54377797e56a71daafc82d0dfd2b00d5d8d64837933b0a
description: Use Salesforce B2C Commerce to configure order promotions for percentage discounts, fixed price discounts, and free shipping. Offer a bonus product or a choice of bonus products, and tier order discounts.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Order Promotions in B2C Commerce

Use Salesforce B2C Commerce to configure order promotions for percentage discounts, fixed price discounts, and free shipping. Offer a bonus product or a choice of bonus products, and tier order discounts.

Create an order promotion that requires a specific number of qualifying products that triggers an order-level discount. For example, Buy 3 products in a specific category and get 10% off entire order. This promotion type is different than a typical order promotion that is based on the merchandise amount (for example, Spend $50 and get 10% off order). This promotion type is similar to product and shipping promotions, except for bonus discount handling. Product promotions of this type can grant multiple bonus products, while order promotions of this type can only grant one.

An order promotion is calculated one time at the order level, and rounded off one time, if necessary. This is different than a product promotion, where the promotion is prorated, calculated, and rounded per product in the order. See [Prorating Promotions](https://help.salesforce.com/s/articleView?id=cc.b2c_prorating_promotions.htm&release=264.0.0&type=5 "Promotion discounts aren't prorated for each line item during the actual shopping process. However, B2C Commerce provides an API that calculates the prorated values in-memory and returns them to the caller upon request. Prorated price information is typically used to integrate with back-end order management and accounting systems that require all discounts to be itemized.").

The order promotion class supports these discount types:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.4%">
        <col style="width:33.2%">
        <col style="width:33.4%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d82902e54">Type</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d82902e57">Description</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d82902e60">Available discounts</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d82902e54 ">With amount of qualifying products</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d82902e57 ">
            <p>The customer must purchase a minimum amount of merchandise to qualify for
              the discount. This is calculated based on the merchandise total for a given
              order after product promotions and order promotions have been applied. For
              example, Buy $100 or more, get 10% off.</p>
            <ul class="tablelistbullet">
              <li class="tablelistbullet">B2C Commerce gift certificates don't count
                as merchandise. However, if you define a gift certificate with an SKU, it
                counts toward the merchandise total, unless you exclude it when
                configuring the promotion.</li>

              <li class="tablelistbullet">Tax and shipping don’t count toward the
                merchandise total.</li>

              <li class="tablelistbullet">Product options count toward the
                merchandise total.</li>

              <li class="tablelistbullet">Exclude items from the promotion. Their
                value isn't included in the merchandise total.</li>

            </ul>
          </td>

          <td data-label="Available discounts" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d82902e60 ">
            <ul>
              <li>Percent off</li>

              <li>Amount off</li>

              <li>Bonus Products</li>

              <li>
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_choice_of_bonus_product_discount.htm&amp;release=264.0.0&amp;type=5" title="Offer your shoppers a choice of bonus product as a discount. For example, spend at least $1,000 on living room furniture and get your choice of three different types of televisions.">Choice of Bonus Product Discount</a>
              </li>

              <li>
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_choice_of_bonus_product_discount.htm&amp;release=264.0.0&amp;type=5" title="Offer your shoppers a choice of bonus product as a discount. For example, spend at least $1,000 on living room furniture and get your choice of three different types of televisions.">Choice On Bonus Products (List)</a>
              </li>

              <li>
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_choice_of_bonus_product_discount.htm&amp;release=264.0.0&amp;type=5" title="Offer your shoppers a choice of bonus product as a discount. For example, spend at least $1,000 on living room furniture and get your choice of three different types of televisions.">Choice On Bonus Products (Rule)</a>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d82902e54 ">With number of qualifying products</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d82902e57 ">
            <p>The customer must purchase a minimum number of qualifying products to
              qualify for the discount, for example, Buy 3 pair of shoes and get 10% of
              the merchandise total.</p>
            <ul class="tablelistbullet">
              <li class="tablelistbullet">B2C Commerce gift certificates don't count
                as merchandise. However, if you define a gift certificate with an SKU, it
                counts toward the merchandise total, unless you exclude it when
                configuring the promotion.</li>

              <li class="tablelistbullet">Tax and shipping don’t count toward the
                merchandise total.</li>

              <li class="tablelistbullet">Product options count toward the
                merchandise total.</li>

              <li class="tablelistbullet">Exclude items from the promotion. Their
                value isn’t included in the merchandise total</li>

            </ul>
          </td>

          <td data-label="Available discounts" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d82902e60 ">
            <ul>
              <li>Percent off</li>

              <li>Amount off</li>

              <li>Bonus Products</li>

              <li>
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_choice_of_bonus_product_discount.htm&amp;release=264.0.0&amp;type=5" title="Offer your shoppers a choice of bonus product as a discount. For example, spend at least $1,000 on living room furniture and get your choice of three different types of televisions.">Choice On Bonus Products (List)</a>
              </li>

              <li>
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_choice_of_bonus_product_discount.htm&amp;release=264.0.0&amp;type=5" title="Offer your shoppers a choice of bonus product as a discount. For example, spend at least $1,000 on living room furniture and get your choice of three different types of televisions.">Choice On Bonus Products (Rule)</a>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d82902e54 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_with_a_combination_of_products_promotion.htm&amp;release=264.0.0&amp;type=5" title="Configure a Combination of Product discount for product, order, and shipping promotions.">With Combination of Qualifying Products</a>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d82902e57 ">
            <p>The customer must purchase a specific combination of products, for example,
              two products from category A and one product from category B in the order to
              trigger the discount.</p>
            <p>This configuration is similar to the With Number of Qualifying Products
              promotion except:</p>
            <ul>
              <li>The promotion can't be tiered.</li>

              <li>The promotion has a qualifying product combination instead of a simple
                qualifying products rule.</li>

              <li>The Disable global product exclusions flag is managed on the promotion
                details page instead of within the qualifying products window.</li>

              <li>There’s no selection for Discounted Products Equals Qualifying
                Products.</li>

            </ul>
            <p>This type of promotion applies only after in the storefront when the
              customer has the qualifying product combination in their basket.</p>
            <p style="margin-bottom:0;">An excluded product (either locally or globally excluded) can't be used to
              satisfy a purchase combination condition.</p>
          </td>

          <td data-label="Available discounts" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d82902e60 ">
            <ul>
              <li>Percent off</li>

              <li>Amount off</li>

              <li>Bonus Products</li>

              <li>
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_choice_of_bonus_product_discount.htm&amp;release=264.0.0&amp;type=5" title="Offer your shoppers a choice of bonus product as a discount. For example, spend at least $1,000 on living room furniture and get your choice of three different types of televisions.">Choice On Bonus Products (List)</a>
              </li>

              <li>
                <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_choice_of_bonus_product_discount.htm&amp;release=264.0.0&amp;type=5" title="Offer your shoppers a choice of bonus product as a discount. For example, spend at least $1,000 on living room furniture and get your choice of three different types of televisions.">Choice On Bonus Products (Rule)</a>
              </li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>