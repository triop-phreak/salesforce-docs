---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb92b617b0a60eb8247b37b4aee09338853c11d68528a26fd65f4598a359e142
title: Build Your Own Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_four_build_own_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_build_own_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 664ca5f10fb6a0d5e8dd1abe581cd7f76c4f6a63f14b2386c6576107bff5d4ca
description: Use the Build Your Own Promotion template to design rules with nuanced eligibility criteria. Add multiple eligibility criteria, with each criterion consisting of a set of conditions. Decide the logic for each criterion and further tailor your promotion by adding product attribute–based criteria and an aggregate condition.
products:
  - Marketing
release: "264"
---
# Build Your Own Promotion

Use the Build Your Own Promotion template to design rules with nuanced eligibility criteria. Add multiple eligibility criteria, with each criterion consisting of a set of conditions. Decide the logic for each criterion and further tailor your promotion by adding product attribute–based criteria and an aggregate condition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_tip.png)

Tip The Build Your Own Promotion template seamlessly adopts to the requirements of any industry. You can design industry-specific promotion rules such as carts in retail, for bookings in travel and hospitality, purchase orders in manufacturing, and subscriptions in media and communication.

## Prerequisites for Using the Build Your Own Promotion Template

Marketing managers typically work with admins and product designers to ensure that these prerequisites are completed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6228e78">Marketing Managers Work With</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6228e81">Prerequisite</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6228e84">Resource</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Marketing Managers Work With" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d6228e78 ">Admins</td>

            <td data-label="Prerequisite" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e81 ">Create a rule library for the promotion with the custom tag mappings required
              for the promotion.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e84 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Prerequisite" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e81 ">The context definition that's associated with the promotion's rule library
              contains the context tags that are required to configure promotion eligibility
              criteria.</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e84 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Marketing Managers Work With" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e78 ">Admins and product designers</td>

            <td data-label="Prerequisite" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e81 ">
              <ul>
                <li>Product designers—To add product attributes to define promotion
                  eligibility criteria when the promotion uses a context definition built from
                  scratch.</li>

                <li>Admins and product designers—To create a custom object and to add
                  custom object records for the product attributes to define the promotion
                  eligibility criteria when the promotion uses a context definition that's created
                  by extending the CartDetailGetEligiblePromotion context definition.</li>

              </ul>
              <p style="margin-bottom:0;">If admins create a context definition from scratch for a promotion, then the
                promotion can only consist of product attributes that are defined in the Product
                Catalog Management app.</p>
            </td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e84 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Plan Your Promotion Rule's Eligibility Criteria

In a rule that's created using the Build Your Own Promotion template, you can add multiple criteria. The conditions in each criteria are based on the company's promotion context definition. Marketing managers can only create conditions using the context tags that are available in the promotion context definition. In each criteria, the marketing manager can create conditions by using context tags from only one context definition node.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_tip.png)

Tip Work with the admin to understand the structure of the company's promotion context definition. You can ask the admin to add or move context tags in the context definition based on your ease of use.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_note.png)

Note You can add up to 5 conditions per promotion rule when using Build Your Own Promotion templates.

Decide the logic that determines when a customer's cart meets a criterion. You can choose from these logic types:

- All Conditions Are Met (AND)—The customer's cart is eligible when the cart matches all the conditions in the criterion.
- Any Condition Is Met (OR)—The customer's cart is eligible when the cart matches any one of the conditions in the criterion.
- Custom Condition Logic Is Met—The customer's cart is eligible when that cart matches a condition that you enter.
    
    For example, if the custom logic is (1 AND 2) OR 3, cart is eligible when the cart matches either conditions 1 and 2, or only condition 3.

For a cart to be eligible for the promotion rule, the cart must match all the criteria. For a rule that has two criteria with one condition each, the cart has to match the conditions in both criteria. You can't decide an eligibility logic between each criterion.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_example.png)

Example <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6228e187">Promotion Scenario</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6228e190">Rule Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Promotion Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e187 ">Customers are eligible when they buy either laptops or mobiles worth
                  US$250.</td>

                <td data-label="Rule Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e190 ">
                  <ul>
                    <li>Criteria 1:<ul>
                        <li>Condition 1: The cart line product is equal to a laptop</li>
                        <li>Condition 2: The cart line product is equal to a phone</li>
                        <li>Condition logic: Any Condition Is Met (OR)</li>
                      </ul>
                    </li>

                    <li>Criteria 2:<ul>
                        <li>Condition 1: Transaction amount is greater than US$250</li>
                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Promotion Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e187 ">Customers are eligible when they buy two laptops and three phones from a
                  partner in Spain.</td>

                <td data-label="Rule Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e190 ">
                  <ul>
                    <li>Criteria 1:<ul>
                        <li>Condition 1: The cart line product is equal to a laptop</li>
                        <li>Condition 2: The cart line has at least 2 laptops</li>
                        <li>Condition 3: The cart line product is equal to mobile</li>
                        <li>Condition 4: The cart line has at least 3 mobiles</li>
                        <li>Condition logic: (1 AND 2) OR (3 AND 4)</li>
                      </ul>
                    </li>

                    <li>Criteria 2:<ul>
                        <li>Condition 1: The partner's name is Level X</li>
                        <li>Condition 2: The partner's location is Spain</li>
                      </ul>
                    </li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## Plan Your Promotion's Product Attribute-Based Rules

If a promotion rule is targeted toward a specific product variant, use product attribute–based rules. With the Build Your Own Promotion template, you can create a criteria that checks whether the customer's cart contains the product variant that the promotion is for. For more nuanced scenarios, the product attribute criteria can contain multiple conditions, one for each attribute. In a rule, you can only add one product attribute criteria.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_example.png)

Example <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6228e287">Promotion Scenario</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6228e290">Rule Configuration</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Promotion Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e287 ">Customers are eligible when they buy a black 512-GB phone.</td>

                <td data-label="Rule Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e290 ">
                  <ul>
                    <li>Condition 1: The product's storage is equal to 512</li>

                    <li>Condition 2: The product's color is equal to black</li>

                    <li>Condition logic: All Conditions Are Met (AND)</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Promotion Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e287 ">Customers are eligible when they buy either a black phone or a 512-GB
                  phone.</td>

                <td data-label="Rule Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e290 ">
                  <ul>
                    <li>Condition 1: The product's storage is equal to 512</li>

                    <li>Condition 2: The product's color is equal to Black</li>

                    <li>Condition logic: Any Condition Is Met (OR)</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Promotion Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e287 ">Customers are eligible when they buy a black 512-GB phone or a model A+
                  phone.</td>

                <td data-label="Rule Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e290 ">
                  <ul>
                    <li>Condition 1: The product's storage is equal to 512</li>

                    <li>Condition 2: The product's color is equal to black</li>

                    <li>Condition 3: The product's model is A+</li>

                    <li>Condition logic: (1 AND 2) OR 3</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## Plan Your Promotion Rule's Aggregate Condition

An aggregate condition enables a rule to check whether the customer's cart contains a specific aggregated value. For example, check if the customer's cart contains items from a specific product line worth a specific value.

Here are the key fields that you define when you add an aggregated condition:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6228e392">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6228e395">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6228e398">Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e392 ">Attribute</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e395 ">The attribute that you want to aggregate by.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e398 ">
              <ul>
                <li>Product</li>

                <li>Category</li>

                <li>Brand</li>

                <li>Partner</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e392 ">Attribute Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e395 ">The attribute value that the rule validates the cart against.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e398 ">
              <ul>
                <li>Y Phone</li>

                <li>All phones</li>

                <li>Vintage Line of Phones</li>

                <li>Level X Partners</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e392 ">Measure</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e395 ">The cart value that the rule validates. You can select only a number type field
              in Measure.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e398 ">
              <ul>
                <li>Transaction amount</li>

                <li>Quantity</li>

                <li>Distance traveled</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e392 ">Operator</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e395 ">The operator that decides how the rule validates the cart.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e398 ">
              <ul>
                <li>Equals</li>

                <li>Less than</li>

                <li>Greater than</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e392 ">Measure Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e395 ">The actual measure value that the rule validates the cart again.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e398 ">Any numeric value.</td>

          </tr>
        </tbody>
      </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_example.png)

Example <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6228e537">Promotion Scenario</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6228e540">Aggregate Conditions</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Promotion Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e537 ">Customers have to purchase at least 5 products from Level X.</td>

                <td data-label="Aggregate Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e540 ">
                  <ul>
                    <li>Attribute: Partner</li>

                    <li>Attribute Value: Level X</li>

                    <li>Measure: Transaction Quantity</li>

                    <li>Measure Operator: Greater than or equal to</li>

                    <li>Measure Value: 5</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Promotion Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e537 ">Customers are eligible when they travel on business class for 1,000
                  miles.</td>

                <td data-label="Aggregate Conditions" class="slds-cell-wrap" style="vertical-align:top;" headers="d6228e540 ">
                  <ul>
                    <li>Attribute: Traveled fare class</li>

                    <li>Attribute Value: Business</li>

                    <li>Measure: Distance</li>

                    <li>Measure Operator: Greater than or equal to</li>

                    <li>Measure Value: 1000</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## Plan Your Promotion Rule's Rewards

With the Build Your Own Promotion template, marketing managers can offer these types of rewards to:

- Customers
    - Discount on cart
    - Discount on line item
    - Discount on unit price of item
    - Discounted combo
    - Vouchers
    - Games
- Loyalty program members
    - Discount on cart
    - Discount on line item
    - Discount on unit price of item
    - Discounted combo
    - Vouchers
    - Points
    - Badges
    - Games

- **[What Customers Do Section in the Build Your Own Promotion Template](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_build_own_promotion_customers_do.htm&release=264.0.0&type=5)**  
    Decide the eligibility criteria of the promotion rule using condition-based criteria, product attribute-based criteria, and an aggregate condition in a combination of your choice.
- **[What Customers Get Section in the Build Your Own Promotion Template](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_build_own_promotion_customers_get.htm&release=264.0.0&type=5)**  
    Offer customers a wide variety of rewards with the Build Your Own Promotion template. You can offer customers discounts on their cart, cart items, and combos. Along with cart-level discounts, you can also offer rewards such as vouchers, games, points, and badges.