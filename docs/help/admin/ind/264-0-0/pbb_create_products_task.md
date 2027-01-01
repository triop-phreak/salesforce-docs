---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fbba823a8021812fe7f4123003c98b7311bd87ae1085a341be2d70e6d241ff1
title: Add Customer and Supplier Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_create_products_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_create_products_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d20de0a3f4d84f6623ab41b37aa66febb337addc79e53235aa62ab9fea591e5
description: Add your products and your customer’s products. Program Managers can then create relationships between them using the Product Related Material object.
products:
  - Manufacturing
release: "264"
---
# Add Customer and Supplier Products

Add your products and your customer’s products. Program Managers can then create relationships between them using the Product Related Material object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102600e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e69 ">To modify objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e69 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Products**.
2. Click **New**.
3. Specify these values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102600e128">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102600e131">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e128 ">Product Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e131 ">Name of the product.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e128 ">Product Family</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e131 ">Product family to which the product belongs.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e128 ">Product Code</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e131 ">Unique identifier for the product.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e128 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e131 ">Specify whether the product is active.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e128 ">Product Purpose</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e131 ">
                  <p>Indicate the purpose of the product. </p>
                  <ul>
                    <li>Sell: Select this option for your product.</li>
                    <li>Plan: Select this option for a customer product.</li>
                    <li>Purchase: Select this option for a product that you plan to purchase.</li>
                  </ul>
                  <p style="margin-bottom:0;">Only products with the Sell product purpose are included in Data Processing Engine
                    runs.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e128 ">Description</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d102600e131 ">Number of units of the component required per unit of the product.</td>

              </tr>
            </tbody>
          </table>
    
    ![Create a customer product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_mfg_oem_product.png)
4. Save your work.