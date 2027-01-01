---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2ca98969abc7b1985b7ea0c8052562fefd1ac6fa16f06fcb36211f5cd2b20a9
title: Order Limits for Retail Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_retail_order_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_retail_order_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ce4d9bc6dc0a1eeded09265ab0af03ad19c579ccb33cce1dc5612b5b09e4778
description: These limits apply to the order-taking process.
products:
  - Consumer Goods
release: "264"
---
# Order Limits for Retail Execution

These limits apply to the order-taking process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101944e66">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101944e69">Limit</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101944e72">Consumer Goods Data Model</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d101944e75">Comments</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e66 ">Historical orders per store on the mobile device</td>

          <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e69 ">5</td>

          <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e72 ">Enhanced</td>

          <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e75 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e66 ">Number of promotions available for selection per order</td>

          <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e69 ">40</td>

          <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e72 ">Enhanced</td>

          <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e75 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e66 ">Number of items in disposal list per order</td>

          <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e69 ">2400</td>

          <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e72 ">Enhanced</td>

          <td data-label="Comments" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d101944e75 ">
            <p>Applies to the Consumer Goods Cloud offline mobile app and the desktop app.</p>
            <p style="margin-bottom:0;">Each unit of measure, item type such as free item,
              promotion, and reward reference is considered as a line item. Pricing log must be
              turned off. A very complex pricing configuration with a mix of multiple
              sophisticated condition determination steps such as multiple groupings, hierarchical
              searches, customer sets, and intensive generation of free items in combination with
              a very high volume of conditions impacts the maximum number of order
              items.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e66 ">Number of ordered line items per order</td>

          <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e69 ">350</td>

          <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e72 ">Enhanced</td>

        </tr>
        <tr class="">
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e66 ">Number of reward groups per order</td>

          <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e69 ">160</td>

          <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e72 ">Enhanced</td>

          <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e75 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e66 ">Number of hurdles per order</td>

          <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e69 ">400</td>

          <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e72 ">Enhanced</td>

          <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e75 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e66 ">Number of rewards per order</td>

          <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e69 ">160</td>

          <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e72 ">Enhanced</td>

          <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e75 ">-</td>

        </tr>
        <tr class="">
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e66 ">Products for an online order</td>

          <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e69 ">-</td>

          <td data-label="Consumer Goods Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e72 ">Base</td>

          <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d101944e75 ">You can only add products to an order that are part of the standard price
            book.</td>

        </tr>
      </tbody>
    </table>