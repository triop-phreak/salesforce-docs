---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b90803fabcc151b523eb48c3a13649bc4882e566daab8b293b74f9c340936908
title: Add Customer-Specific Conditions in Penny Perfect Pricing (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_customerspecific_product_condition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_customerspecific_product_condition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d302ecc3252c04a8e7db8f06c5ae427d8e036093d235275e8ad719a694228cd6
description: To set up personalized pricing or discounts for specific products and customers, create customer-specific product conditions. Consumer Goods Cloud doesn’t support adding customer-specific product conditions out-of-the-box. However, you can customize the pricing conditions by using these customer-specific product condition templates that include references to customers and products.
products:
  - Consumer Goods
release: "264"
---
# Add Customer-Specific Conditions in Penny Perfect Pricing (Enhanced Model)

To set up personalized pricing or discounts for specific products and customers, create customer-specific product conditions. Consumer Goods Cloud doesn’t support adding customer-specific product conditions out-of-the-box. However, you can customize the pricing conditions by using these customer-specific product condition templates that include references to customers and products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37108e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e65 ">To create customer-specific product conditions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e65 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **Products**.
2. Select a product.
3. In the Customer Specific Product Conditions related list, click **New**.
4. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37108e133">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37108e136">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d37108e133 d37108e136 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e133 ">Condition Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e136 ">The template to create a customer-specific product condition.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e133 ">Product</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e136 ">Product for which a condition is created.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e133 ">Price List Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e136 ">
                  <p>The price list type of a condition. Price list type identifies the base
                    price of a product for simple order value calculation. The options are: </p>
                  <ul>
                    <li>None</li>
                    <li>Wholesaler</li>
                    <li>Direct</li>
                    <li>Customer</li>
                    <li>Not Relevant</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e133 ">Price Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e136 ">
                  <p>The price list type of a condition. Price type identifies the base price of
                    a product for simple order value calculation. The options are: </p>
                  <ul>
                    <li>None</li>
                    <li>Factory</li>
                    <li>Consumer</li>
                    <li>Not Relevant</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e133 ">Customer</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e136 ">Customer for whom a condition is created. This field can’t be edited after a
                  condition is created.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e133 ">Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e136 ">The value assigned to a product condition. The value can be a percentage or
                  amount, depending on the configuration of the condition template.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e133 ">Valid From</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e136 ">Start date of the validity period of a condition.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e133 ">Valid Thru</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e136 ">End date of the validity period of a condition.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e133 ">Quantity</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d37108e136 ">Quantity for which the condition is applicable.</td>

              </tr>
            </tbody>
          </table>
5. Save your changes.