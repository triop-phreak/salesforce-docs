---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04496baf68e9b2ea5bdb6a8f857ad443034fa6a3782bb14fc0611f7fd9c9f2d4
title: "Context Rules or Advanced Rules: What Type to Use?"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_context_rules_or_advanced_rules__what_type_to_use_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_context_rules_or_advanced_rules__what_type_to_use_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce284b69325aaec2073d002901fdb876ad809297f9f39d3496672b086651c7a0
description: Because context rules and the advanced rules frameworks work together, you must determine what type of rule to use to accomplish your business objective.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Context Rules or Advanced Rules: What Type to Use?

Because context rules and the advanced rules frameworks work together, you must determine what type of rule to use to accomplish your business objective.

Always prefer context rules unless key functionality is not supported.

Context rules and advanced rules support slightly different functionality, so it's important to understand these differences to determine the best type of rule to use. You must fully define your requirements end-to-end before you can map your requirements to the rules functionality matrix below.

Here are some questions to help you define your requirements and select the best rule framework to meet those requirements.

What will the rule apply to?

What object will the rule apply to? Will it be used to determine eligibility for a product or promotion? Will it apply pricing? Will it apply a penalty when canceling a promotion or a contract?

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103493e51">
              <p style="margin-bottom:0;">Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103493e57">
              <p style="margin-bottom:0;">Context Rules</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103493e63">
              <p style="margin-bottom:0;">Advanced Rules</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e51 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e57 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e63 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e51 ">
              <p style="margin-bottom:0;">Promotion</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e57 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e63 ">
              <p style="margin-bottom:0;">Not supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e51 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e57 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e63 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e51 ">
              <p style="margin-bottom:0;">Price List / Price List Entry</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e57 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e63 ">
              <p style="margin-bottom:0;">Not supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e51 ">
              <p style="margin-bottom:0;">Pricebook / Pricebook Entry</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e57 ">
              <p style="margin-bottom:0;">Not supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e63 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e51 ">
              <p style="margin-bottom:0;">Adjustment Data Virtual Object</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e57 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e63 ">
              <p style="margin-bottom:0;">Not supported</p>
            </td>

          </tr>
        </tbody>
      </table>

**When will the rule apply?**

At what point in the order capture process will this rule apply? Will the rule evaluate items before they are placed in the cart in an order, quote, or opportunity? Will it be used to evaluate the line items after they are in the cart?

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103493e223">
              <p style="margin-bottom:0;">Stage</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103493e229">
              <p style="margin-bottom:0;">Context Rules</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103493e235">
              <p style="margin-bottom:0;">Advanced Rules</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e223 ">
              <p style="margin-bottom:0;">Order</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e229 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e235 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e223 ">
              <p style="margin-bottom:0;">Quotes</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e229 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e235 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e223 ">
              <p style="margin-bottom:0;">Opportunity</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e229 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e235 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Stage" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e223 ">
              <p style="margin-bottom:0;">Order Line Item</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e229 ">
              <p style="margin-bottom:0;">Not supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e235 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

          </tr>
        </tbody>
      </table>

Why do you need this rule?

Why do you need this rule? Do you need to check product compatibility? Do you need to check whether a customer is eligible for a product? Or whether a product is available in a geographic region? Do you need to apply a penalty? Do you need to weigh multiple prices and then apply a single price? Do you need to automatically add a product to the cart based on other conditions in the cart?

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103493e350">
              <p style="margin-bottom:0;">Why do you need this rule?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103493e356">
              <p style="margin-bottom:0;">Context Rules</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103493e362">
              <p style="margin-bottom:0;">Advanced Rules</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Why do you need this rule?" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e350 ">
              <p style="margin-bottom:0;">To check product compatibility</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e356 ">
              <p style="margin-bottom:0;">Not supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e362 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Why do you need this rule?" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e350 ">
              <p style="margin-bottom:0;">To check product availability</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e356 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e362 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Why do you need this rule?" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e350 ">
              <p style="margin-bottom:0;">To check customer eligibility</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e356 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e362 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Why do you need this rule?" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e350 ">
              <p style="margin-bottom:0;">To automatically add products based on other
                products in the cart</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e356 ">
              <p style="margin-bottom:0;">Not supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e362 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Why do you need this rule?" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e350 ">
              <p style="margin-bottom:0;">To automatically add products based on an applied
                promotion</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e356 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e362 ">
              <p style="margin-bottom:0;">Not supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Why do you need this rule?" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e350 ">
              <p style="margin-bottom:0;">To apply a penalty for a promotion or contract
                cancellation</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e356 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e362 ">
              <p style="margin-bottom:0;">Not supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Why do you need this rule?" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e350 ">
              <p style="margin-bottom:0;">To select a single price when a customer is
                eligible for multiple prices (tightest match)</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e356 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e362 ">
              <p style="margin-bottom:0;">Not supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Why do you need this rule?" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e350 ">
              <p style="margin-bottom:0;">To restrict manual pricing adjustments</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e356 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e362 ">
              <p style="margin-bottom:0;">Not supported</p>
            </td>

          </tr>
        </tbody>
      </table>

**How will you manage this rule?**

How will you administer or manage the rule? Will this rule apply to a single product or to thousands? Do you need maximum performance?

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103493e564">
              <p style="margin-bottom:0;">How will you manage this rule?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103493e570">
              <p style="margin-bottom:0;">Context Rules</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d103493e576">
              <p style="margin-bottom:0;">Advanced Rules</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="How will you manage this rule?" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e564 ">
              <p style="margin-bottom:0;">I need to apply this rule to a large number of
                products.</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e570 ">
              <p style="margin-bottom:0;">Not supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e576 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="How will you manage this rule?" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e564 ">
              <p style="margin-bottom:0;">I need maximum performance using
                caching.</p>
            </td>

            <td data-label="Context Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e570 ">
              <p style="margin-bottom:0;">Supported</p>
            </td>

            <td data-label="Advanced Rules" class="slds-cell-wrap" style="vertical-align:top;" headers="d103493e576 ">
              <p style="margin-bottom:0;">Not supported</p>
            </td>

          </tr>
        </tbody>
      </table>