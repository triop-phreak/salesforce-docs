---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0baf66a2e9d530ba4079c0d73f10539fd2c1e024aa89a0aff9b9932423e8184
title: What Customers Do Section in the Build Your Own Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_four_build_own_promotion_customers_do.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_four_build_own_promotion_customers_do.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5a07b039a2afe231991061f37c13cd41a38daf672dbd1163d8b01fd72b96a30
description: Decide the eligibility criteria of the promotion rule using condition-based criteria, product attribute-based criteria, and an aggregate condition in a combination of your choice.
products:
  - Marketing
release: "264"
---
# What Customers Do Section in the Build Your Own Promotion Template

Decide the eligibility criteria of the promotion rule using condition-based criteria, product attribute-based criteria, and an aggregate condition in a combination of your choice.

![What Customers Do section of the Build Your Own Promotion template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_promotion_pricing_build_own_promotion_customers_do.png) <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3878e42">Callout</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3878e45">What It Is</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3878e48">What It Does</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e42 ">1</td>

          <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e45 ">No qualification criteria checkbox</td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e48 ">Select this checkbox if your promotion rule doesn't have a qualification criteria
            for customers. If there’s no rule qualification criteria, then customer carts that are
            eligible for the promotion are also eligible for the rule.</td>

        </tr>
        <tr class="">
          <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e42 ">2</td>

          <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e45 ">Rule criterion</td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e48 ">Add conditions in a criterion that decide when a customer cart is eligible for
            the promotion. You can decide the logic for the conditions in a criteria and add
            multiple criteria in a rule.</td>

        </tr>
        <tr class="">
          <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e42 ">3</td>

          <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e45 ">Product attribute-based criterion</td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e48 ">
            <p>Define the attribute conditions that decide when a customer cart is eligible. A
              cart is only eligible when the cart contains a product that matches the product
              attribute conditions.</p>
            <p style="margin-bottom:0;">If a condition uses the cartLineProductCategoryList__std
              attribute, enter the category ID instead of the category name as the
              value.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e42 ">4</td>

          <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e45 ">
            <ul>
              <li>Add Criteria button</li>

              <li>Add Custom Criteria button</li>

            </ul>
          </td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e48 ">Use the Add Criteria button to add a criteria and use the Add Custom Criteria
            button to select the product and attributes for which you want to add a product
            attribute-based rule.</td>

        </tr>
        <tr class="">
          <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e42 ">5</td>

          <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e45 ">Aggregation condition</td>

          <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d3878e48 ">Add an aggregate condition for the rule. The aggregate rule helps the rule
            evaluation the cart against an aggregated value of your choice.</td>

        </tr>
      </tbody>
    </table>