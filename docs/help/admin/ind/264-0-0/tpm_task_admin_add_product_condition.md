---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dd3e4c105a8e281f80cfc91ca1bc7a33d79cb2eaaaa33a1f2b3c0a682106ade
title: Add Product Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_add_product_condition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_add_product_condition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27fd9ecbcdfce292a77cd95d673baf78697db337a4bfb5330c6a8aa0e96f2989
description: Add a product condition from a condition template to set a product's price type, price list, and value for order value calculations, with a defined validity period.
products:
  - Consumer Goods
release: "264"
---
# Add Product Conditions

Add a product condition from a condition template to set a product's price type, price list, and value for order value calculations, with a defined validity period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

You can import product conditions from an ERP system.

You can create product conditions only from condition templates that have a product reference.

You can specify multiple product conditions for a product based on various combinations of price type and price list. Each product condition has a validity period.

1. In the App Launcher, find and select **Products**.
2. Select a product.
3. In the Product Conditions related list, click **New**.
4. Provide these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12527e113">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12527e116">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d12527e113 d12527e116 ">
                  <strong>Identification</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e113 ">Condition Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e116 ">The condition template used for creating the product condition. The condition
                  template and the product must have the same sales org.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e113 ">Product</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e116 ">The product to which the condition is added.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e113 ">Price List Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e116 ">
                  <p>Price list type of a condition. Price list type identifies the base price of a
                    product for simple order value calculation. The options are: </p>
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
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e113 ">Price Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e116 ">
                  <p>Price type of a condition. Price type identifies the base price of a product for
                    simple order value calculation. The options are: </p>
                  <ul>
                    <li>None</li>
                    <li>Factory</li>
                    <li>Consumer</li>
                    <li>Not Relevant</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e113 ">Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e116 ">Value assigned to a product condition. The value can be a percentage or amount,
                  depending on the configuration of the condition template used.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e113 ">Valid From</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e116 ">Start date of the validity period of the condition.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e113 ">Valid Thru</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d12527e116 ">End date of the validity period of the condition.</td>

              </tr>
            </tbody>
          </table>
5. Save your changes.