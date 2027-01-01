---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da6e9085c534078ea6b1ef577f99bf5681bb0391cc068b617c71d18f1b944b2e
title: Modify Price Adjustment Matrices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_modify_price_adjustment_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_modify_price_adjustment_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 911d1710fbad6c0f9fe64770a724bef8aa553a44a4ffa02e6b2d0faa72430cfa
description: Customize your pricing recipes by associating them with decision tables, allowing you to offer customers discounts based on specific conditions.
products:
  - Revenue Cloud
release: "264"
---
# Modify Price Adjustment Matrices

Customize your pricing recipes by associating them with decision tables, allowing you to offer customers discounts based on specific conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d211675e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d211675e38 ">To manage pricing recipes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d211675e38 ">
              <p style="margin-bottom:0;">Salesforce Pricing Design Time</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Pricing Recipes**.
2. Choose the pricing recipe that you want to modify.
3. On the Price Adjustment Matrix tab, click **Modify**.
    
    ![Modify price adjustment matrix](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_modify_pricing_recipe.png)
4. Select or deselect the decision tables you want to associate or disassociate with this recipe.
5. If necessary, set the default mapping to the output variables for your pricing elements.
    
    1. Select a pricing component type.
    2. Map the rule variables associated with the decision table.
    
    ![Variable mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_output_variables.png)
6. Save your changes.