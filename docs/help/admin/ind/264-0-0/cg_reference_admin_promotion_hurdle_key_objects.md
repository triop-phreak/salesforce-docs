---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: feb90c943d91f2161d9c44b01d48025bec883555e4af8c0ae5321546570a317d
title: Promotion Hurdle Key Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_promotion_hurdle_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_promotion_hurdle_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27cdc3cf9bd25592b1f4a3acf09864ab01347d7071e758009c66cf71b2a01695
description: Use hurdles and expressions, and apply rewards associated with reward groups to a sellable promotion.
products:
  - Consumer Goods
release: "264"
---
# Promotion Hurdle Key Objects

Use hurdles and expressions, and apply rewards associated with reward groups to a sellable promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The image shows objects that are part of the Promotion Hurdles.

![Objects under Promotion Hurdle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_promotionhurdles_keyobjects.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103408e74">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103408e77">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103408e80">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e74 ">Advanced Promotion</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e77 ">cgcloud__Promotion__c</td>

            <td data-label="Description" class="slds-cell-wrap" id="cg_reference_admin_promotion_hurdle_key_objects__advanced_promotion" style="vertical-align:top;" headers="d103408e80 ">Agreements between a manufacturer and a customer to increase
              revenue and market share by using temporary price reductions or in-store displays.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e74 ">Job Definition Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e77 ">cgcloud__Job_Definition_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e80 ">
              <p>The information that you gather for a store or products,
                and configure as job definition templates or jobs. Jobs can be a question— to gather
                store-related information, such as:</p>
              <ul>
                <li>Does the store have advertising materials?</li>
                <li>How many shelves are available at a store?</li>
              </ul>
              <p>Or, jobs can be a survey question— to gather product-related information, such as:</p>
              <ul>
                <li>Has the store properly placed the products on shelves?</li>
                <li>Does the store offer the product at a promotional price?</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e74 ">Pricing Condition Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e77 ">cgcloud__CP_Pricing_Condition_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e80 ">A pricing condition template defines the type of condition, such as a discount or
              surcharge, which is used in the calculation step of a calculation schema. The template also
              defines the relevant search strategy.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e74 ">Product</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e77 ">Product2</td>

            <td data-label="Description" class="slds-cell-wrap" id="cg_reference_admin_promotion_hurdle_key_objects__product" style="vertical-align:top;" headers="d103408e80 ">Product details and related information, such as product parts, product
              conditions, unit of measure, product managers, and warehouses.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e74 ">Promotion Expression</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e77 ">cgcloud__Promotion_Hurdle_Expression__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e80 ">Defines the evaluation criteria for applying rewards to a sellable promotion.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e74 ">Promotion Hurdle</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e77 ">cgcloud__Promotion_Hurdle__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e80 ">Parameters that you evaluate to assign a reward to a sellable promotion.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e74 ">Promotion Reward Group</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e77 ">cgcloud__Promotion_Reward_Group__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e80 ">A group of rewards that you assign to a sellable promotion. Rewards are assigned to a
              promotion based on the results of the promotion hurdles and expressions.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e74 ">Promotion Reward Product</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e77 ">cgcloud__Promotion_Reward_Product__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d103408e80 ">Products you assign to a promotion reward.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Components of Selectable Promotional Order](https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_components_promotions.htm&type=5&language=en_US)