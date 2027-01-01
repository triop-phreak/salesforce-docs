---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daeeff5c2066839d1011f95cdcd9f5ba12791bf46e77ec5d2be89cb96a5c166b
title: Add a Product to a Reward (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_products_rewards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_products_rewards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6473025e4dae651222da12adfc5c75b3bdd3605009c28c3814d0b65912d868a
description: Define promotion reward products for a specific reward of a selectable promotion.
products:
  - Consumer Goods
release: "264"
---
# Add a Product to a Reward (Enhanced Model)

Define promotion reward products for a specific reward of a selectable promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33720e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e64 ">To assign child promotion templates to promotion templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

This related list is available only for those selectable promotions for which the Consider Promotion Rewards is selected in promotion templates.

If you add a reward product with Percentage Discount, Flat Rate, Special Base Price, or Amount per unit reward type, then a staging condition and pricing condition is created.

1. From the App Launcher, find and select **Promotions**.
2. Select a promotion.
3. In the Reward Groups related list, select a reward group.
4. In the Reward related list, select a reward.
5. In the Products related list, click **New**.
6. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33720e151">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33720e154">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d33720e151 d33720e154 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e151 ">Promotion Reward</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e154 ">Reward of a promotion.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e151 ">Product</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e154 ">Name of a product. The sales org of the product and the selected reward group must
                  be the same.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e151 ">Logistic Unit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e154 ">
                  <p>Logistic unit of a product. Logistic units maintained for a product ensure proper
                    use of products in order and distribution and are significant for the accurate price
                    calculation of products. The supported logistic units are:</p>
                  <ul>
                    <li>Consumer Unit</li>
                    <li>Sales Unit</li>
                    <li>Layer</li>
                    <li>Pallet</li>
                  </ul>
                  <p style="margin-bottom:0;">The combination of logistic unit and product must be unique.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e151 ">Reward Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e154 ">
                  <p>Type of reward of a reward group. The options are:</p>
                  <ul>
                    <li>Special Base Price</li>
                    <li>Percentage Discount</li>
                    <li>Amount Per Unit</li>
                    <li>Flat Rate</li>
                    <li>Free Item</li>
                    <li>Special</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e151 ">Max Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e154 ">Maximum value that can be assigned to a product. This value can't be a decimal value
                  if the selected reward type is a free item.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e151 ">Default Value</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e154 ">Default value of this product. This value can't be a decimal value if the selected
                  reward type is a free item.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e151 ">Included</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e154 ">Indicates whether a reward product must be considered in pricing calculations in the
                  context of selectable promotions. When you create a promotion reward group, this field is
                  selected by default.</td>

              </tr>
            </tbody>
          </table>
7. Save your changes.