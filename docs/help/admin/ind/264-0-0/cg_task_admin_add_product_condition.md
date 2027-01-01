---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71cc5fe434b97a034a00a8dd18518621715ebbee376f9fbd26741c6a3d9522f9
title: Add Product Conditions in Penny Perfect Pricing (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_product_condition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_product_condition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85279796a8772b291b4021063a9bf2bbc9bff7a29faa64a731db8af756de987d
description: Use product conditions to specify product prices for order value calculation. You can create product conditions only from condition templates with a product reference. You can specify multiple product conditions for a product based on different combinations of price type and price list. Each product condition has a validity period.
products:
  - Consumer Goods
release: "264"
---
# Add Product Conditions in Penny Perfect Pricing (Enhanced Model)

Use product conditions to specify product prices for order value calculation. You can create product conditions only from condition templates with a product reference. You can specify multiple product conditions for a product based on different combinations of price type and price list. Each product condition has a validity period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76907e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e64 ">To create product conditions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

Product conditions are interfaced from an ERP system. Product conditions added to a product appears in the Product Conditions related list of a product record.

1. From App Launcher, find and select **Products**.
2. Select a product.
3. In the Product Conditions related list, click **New**.
4. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76907e135">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76907e138">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d76907e135 d76907e138 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e135 ">Condition Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e138 ">
                  <p>Condition template used for creating the product condition. </p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The sales org of
                        the condition template and the product must be the same.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e135 ">Product</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e138 ">Product to which the condition is added.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e135 ">Price List Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e138 ">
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
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e135 ">Price Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e138 ">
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
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e135 ">Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e138 ">Value assigned to a product condition. The value can be percentage or amount,
                  depending on the configuration of the condition template used.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e135 ">Valid From</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e138 ">Start date of the validity period of a condition.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e135 ">Valid Thru</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76907e138 ">End date of the validity period of a condition.</td>

              </tr>
            </tbody>
          </table>
5. Save your changes.