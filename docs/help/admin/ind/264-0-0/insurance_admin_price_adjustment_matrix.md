---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa41ddc7fa515d2c4930a15a8179bfcb6e57b985c528c0e7f7c7570df618ec51
title: Modify the Price Adjustment Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_price_adjustment_matrix.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_price_adjustment_matrix.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3250b7f371236aead7d24ad5e7c67472a2eb38ec46be0be2da480a09b67f68d2
description: To account for different products, different territories, and other factors, modify your price adjustment matrix. Use this information to set discounts and other price adjustments.
products:
  - Insurance
release: "264"
---
# Modify the Price Adjustment Matrix

To account for different products, different territories, and other factors, modify your price adjustment matrix. Use this information to set discounts and other price adjustments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d404431e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d404431e46 ">To add and use price adjustment matrices:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d404431e46 ">Salesforce Pricing Design Time</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d404431e46 ">To create pricing recipes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d404431e46 ">Salesforce Pricing Design Time</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Pricing, and then select **Pricing Recipes**.
2. Verify that NGPDefaultRecipe is set as the default recipe.
3. Click **NGPDefaultRecipe** to open it, and then click the **Price Adjustment Matrix** tab.
4. Click **Modify**, and then add the required decision matrices.
5. Save your work.

#### See Also

- [Modify Price Adjustment Matrices](https://help.salesforce.com/s/articleView?id=ind.pricing_modify_price_adjustment_matrices.htm&language=en_US)