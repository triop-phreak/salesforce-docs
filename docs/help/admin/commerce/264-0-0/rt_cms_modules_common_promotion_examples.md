---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40003e97daa882f497112cee725921287d094b7597d32f8337232ab1530cd74a
title: Common Promotions Examples in Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_modules_common_promotion_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_common_promotion_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d0faf5b200ee0b3ad3a793e3a728e437b928c41cc335e9050cd5672f18b11e3
description: Learn how to create promotions with use cases to help you engage shoppers with discounts and offers.
products:
  - Commerce
release: "264"
---
# Common Promotions Examples in Point of Sale

Learn how to create promotions with use cases to help you engage shoppers with discounts and offers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td></tr></tbody></table>

For the basics of creating promotions, see [Creating Promotions](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_create_promotions.htm&release=264.0.0&type=5 "Learn how to configure promotions in Point of Sale CMS, including basic information, promotion configuration, and promotion codes.").

## Use Cases

See the table for use cases and steps to create the promotion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Example Promotion</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Steps to Create Promotion</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">All t-shirts on sale for $10</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: Fixed Price.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>- In promotion configuration, select Fixed Price Amount (example, $10).</p>
              <p>- Select Product or Category promotion rule to only apply it to Product X.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">$10 off all dresses</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: Amount Off.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>- In the promotion configuration, select Amount Off (example, $10).</p>
              <p>- Select Product or Category promotion rule to only apply it to Product X.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">10% off all dresses</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: Percentage Off.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>- In promotion configuration, select Percentage Off (example, 10%)</p>
              <p>- Select Product or Category promotion rule to only apply it to Product X.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two chairs for 50$ </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: Buy X for Y.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>- In promotion configuration, select Fixed Price Amount (example, $50).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                to apply the discount to.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two chairs and get one table 40% off</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: BOGO.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>- In promotion configuration, select percentage off (example, 40%).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                to buy.</p>
              <p>- In Promotion rules, add discounted products, select the quantity (example qty. 1), and
                select the discounted products X.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two chairs, get one table for no additional cost</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: BOGO.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>- In promotion configuration, select fixed Amount (example, qty. 0).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                to buy.</p>
              <p>- In Promotion rules, add discounted products select the quantity (example, qty. 1), and
                select the discounted products X.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy one cardigan, and get 20%. Buy two cardigans and get 30%, buy three cardigans, and
              get 40% off.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">- Create multiple BOGO promotions for each quantity and percentage
              combination.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">30% off all clothing on February 14 between 11 AM–2 PM PST</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- In the Promotion configuration, provide the start date and end date in UTC for the
                future date.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two bottles of wine and get $10 off</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>There are two ways to create this promotion: </p>
              <p>- Create a Promotion of type: BOGO.</p>
              <p>- Fill in the basic promotion information. In promotion configuration, select Amount Off
                (example, $10).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                to buy.</p>
              <p>Don’t select discounted products if there are no discounted products. Qualifying products
                are treated as discounted products.</p>
              <p>(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
              <p>OR</p>
              <p>- Create a Promotion of type: Amount Off. - Fill in the basic promotion information.</p>
              <p>- In the promotion configuration, select Amount Off (example, $10).</p>
              <p>- Select Product or Category promotion rule to only apply it to Product X.</p>
              <p>- In Promotion rules, select Order rules and create an order rule with an order total &gt;=
                100.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Spend 100$ on suits and get $10 off</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: Amount Off. - Fill in the basic promotion information.</p>
              <p>- In the promotion configuration, select Amount Off (example, $10).</p>
              <p>- Select Product or Category promotion rule to only apply it to Product X.</p>
              <p>- In Promotion rules, select Order rules and create an order rule with an order total &gt;=
                100.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants and get one shirt for $10</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: BOGO.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>- In promotion configuration, select Fixed Amount (example, $10).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                (example, pants) to buy.</p>
              <p>- In Promotion rules, add discounted products, select the quantity (example, qty. 1), and
                select the discounted products Y (example, shirt).</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants and get $10 off one shirt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: BOGO.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>- In the promotion configuration, select Amount Off (example, $10).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                (example, pants) to buy.</p>
              <p>- In Promotion rules, add discounted products, select the quantity (example, qty. 1), and
                select the discounted products Y (example, shirt).</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants and get one shirt at no additional cost</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: BOGO.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>- In promotion configuration, select Fixed Amount (example, $0).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                (example, pants) to buy.</p>
              <p>- In Promotion rules, add discounted products, select the quantity (example, qty. 1), and
                select the discounted products Y (example, shirt).</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants and get 40% off one shirt</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: BOGO.</p>
              <p>- Fill in the basic promotion information. In promotion configuration, select Percentage
                Off (example, 40%).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                (example, pants) to buy.</p>
              <p>- In Promotion rules, add discounted products, select the quantity (example, qty. 1) and
                select the discounted products Y (example, shirt).</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants and one shirt for $100</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: Buy X for Y.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>- In promotion configuration, select Fixed Price Amount (example, $100).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                (example, pants) to apply the discount to.</p>
              <p>- In the Qualifying product, again, add a new rule select the quantity (example, qty. 1)
                and select the product X (example, shirt) to apply the discount to.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants and one shirt and get 40% off</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: BOGO.</p>
              <p>- Fill in the basic promotion information. In promotion configuration, select Percentage
                Off (example, 40%).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                (example, pants) to buy. Then, select the quantity (example, qty. 1) and select the product
                Y (example, shirt) to buy.</p>
              <p>Don’t select discounted products if there are no discounted products. Qualifying products
                are treated as discounted products</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants or two shirts for $30</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>No OR Product selection logic exists in the Rules. Here, we will have to create two
                separate promotions.</p>
              <p>- Create one Promotion for Pants and one Promotion for Shirts.</p>
              <p style="margin-bottom:0;">- The Promotion will be of type Buy X for Y with qualifying groups.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants and one shirt, get one tie for $5</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: BOGO.</p>
              <p>- Fill in the basic promotion information. In promotion configuration, select Fixed Price
                (example, $5).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                (example, pants) to buy.</p>
              <p>- Add one more rule selecting the quantity (example, qty. 1) and select the product Y
                (example, shirt).</p>
              <p>- In Promotion rules, add discounted products, select the quantity (example, 1), and
                select the discounted products Z (example, Tie).</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants and one shirt, and get one tie at no additional cost</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: BOGO. </p>
              <p>- Fill in the basic promotion information. In promotion configuration, select Fixed Price
                (example, $0).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                (example, pants) to buy.</p>
              <p>- Add one more rule selecting the quantity (example, qty. 1) and select the products Y
                (example, shirt).</p>
              <p>- In Promotion rules, add discounted products, select the quantity (example, qty. 1), and
                select the discounted products Z (example, Tie).</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants, one shirt, and one tie for $199</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: Buy X for Y. - Fill in the basic promotion information.</p>
              <p>- In promotion configuration, select Fixed Price Amount (example, $199).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                (example, pants) to apply the discount to.</p>
              <p>- In the Qualifying product, again, add a new rule select the quantity (example, qty. 1)
                and select the products Y (example, shirt) to apply the discount to.</p>
              <p>- In the Qualifying product, again, add a new rule, select the quantity (example, qty.
                1), and select the products Z (example. Tie) to apply the discount to.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy three sandals and get the cheapest at no additional cost</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: BOGO.</p>
              <p>- Fill in the basic promotion information. In promotion configuration, select Fixed Price
                (example, $0).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 3) and select the products
                (X, Y, and Z) to buy.</p>
              <p>- In Promotion rules, add discounted products, select the quantity (example, qty. 1), and
                select the discounted products (X, Y, and Z) to discount.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants, get 40% off one shirt and one tie</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: BOGO.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>- In promotion configuration, select Percentage Off (example, 40%).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                (example, pants) to buy.</p>
              <p>- In Promotion rules, add discounted products, select the quantity (example, qty. 1), and
                select the discounted products Y (example, Shirt).</p>
              <p>- Add one more rule selecting the quantity (example, qty. 1) and select the product Z
                (example, Tie).</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants, get one shirt or one tie at no additional cost</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: BOGO.</p>
              <p>- Fill in the basic promotion information. In promotion configuration, select Fixed Price
                (example, $0).</p>
              <p>- In Promotion rules, add qualifying products rules.</p>
              <p>- In Qualifying products, select the quantity (example, qty. 2) and select the products X
                (example, pants) to buy.</p>
              <p>- Add one more rule selecting the quantity (example, qty. 1) and select the products Y
                (example, shirt).</p>
              <p>- In Promotion rules, add discounted products, select the quantity (example, qty. 1), and
                select the discounted products Z (example, Tie).</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants for $29 each, three pants for $25 each, four pants for $19 each</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create multiple promotions of type, Buy X for Y, and stack them based on the
                priority.</p>
              <p style="margin-bottom:0;">- Put "Buy 4 for $36" at the top and "Buy 2 for 58" last.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants get $2 off, buy three pants get $3 off, buy four pants get $4
              off</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Same as the previous use case but use BOGO Promotion with Amount Off.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two pants get 10% off, buy three pants get 15% off, buy four pants get 20%
              off</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Same as the previous use case but use BOGO Promotion with Percent Off.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Spend 100$ on pants and get $10 off</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: Amount Off. - Fill in the basic promotion information.</p>
              <p>- In the promotion configuration, select Amount Off (example, $10).</p>
              <p>- Select Product or Category promotion rule to only apply it to Product X (example,
                Pants).</p>
              <p>- In Promotion rules, select Order Rules and create an order rule with an order total &gt;=
                100.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Spend $100 and get $20 off the order</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: Amount Off. - Fill in the basic promotion information.</p>
              <p>- In the promotion configuration, select Amount Off (example, $20).</p>
              <p>- In Promotion rules, select Order Rules and create an order rule with an order total &gt;=
                100.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Spend $100 and get 25% off the order</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: Percentage Off.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>- In promotion configuration, select Percentage Off (example, 25%).</p>
              <p>- In Promotion rules, select Order Rules and create an order rule with an order total &gt;=
                100.</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two items store-wide and get $10 off</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">We don’t have a quantity rule as of now.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Buy two items store-wide and get 15% off</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">We don’t have a quantity rule as of now.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Offer exclusive member pricing to signed-up members</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: Fixed Price.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>- In promotion configuration, locate the Amount Expression field.</p>
              <p>- Enter the product field name that contains your member prices (example,
                $CustomDecimal0).</p>
              <p>- In the Customer section, configure the customer group type to define which customers receive member pricing (example, Member, VIP, Loyalty).</p>
              <p style="margin-bottom:0;">(As it’s an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Get two skincare samples at no additional cost if you buy hand lotion</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: SAMPLES AT NO ADDITIONAL COST.</p>
              <p>- Fill in the basic promotion information. In Promotion Rules, select at no additional
                cost samples (Product Y).</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">No additional cost standard shipping over $50</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>- Create a Promotion of type: NO ADDITIONAL COST SHIPPING.</p>
              <p>- Fill in the basic promotion information.</p>
              <p>In Promotion Rules Order Rules, add a rule using the attribute Shipping Method. Enter the
                shipping method ID related to Shipping Method (for example, standard shipping).</p>
              <p>- In the Order rules, add another rule for attribute type Order Total with &gt;= operator
                and value as # (example, $50).</p>
              <p style="margin-bottom:0;">(As it's an auto-apply in promotion codes, turn on the Auto Apply Flag). </p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Spend $100 and receive a $25 gift card (bounce-back promotion)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">An associate signs into the POS app and scans products using either a fixed POS
              scanner or an iPhone camera for mPOS. They check if the customer's purchase qualifies for a
              "Spend $100, get $25 Gift Card" promotion and add the gift card if eligible. To account for
              the promotion, they reduce the order total by $25 using a transaction discount, which is
              applied to all items except the gift card. Finally, the associate completes the
              transaction.</td>

          </tr>
        </tbody>
      </table>