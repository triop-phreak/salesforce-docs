---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31919aba1a3ae16ca880f2169129362dbddd8880db7859b3ab6cb26d1d85e870
title: Simulate and Activate Your Pricing Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_simulate_activate_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_simulate_activate_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c40b23b8a0e86e435f73c1b262b1a27b0e6ed57fea6ab3cfa481dd2d8dc5af7
description: Test and validate that your pricing rules and values added to your pricing procedure return accurate results. If your procedure doesn’t work as expected, edit your values or variables, and try again. When you’re satisfied, activate your pricing procedure.
products:
  - Revenue Cloud
release: "264"
---
# Simulate and Activate Your Pricing Procedure

Test and validate that your pricing rules and values added to your pricing procedure return accurate results. If your procedure doesn’t work as expected, edit your values or variables, and try again. When you’re satisfied, activate your pricing procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87167e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87167e82 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87167e82 ">Salesforce Pricing Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87167e82 ">To use pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87167e82 ">Salesforce Pricing Run Time User</td>

          </tr>
        </tbody>
      </table>

1. Open a pricing procedure in the Pricing Procedure builder.
2. Add your elements, map them to the appropriate tags, choose a rank, enable the option to include the output, and then save your pricing procedure.
3. Click **Simulate**.
    
    To view the **Simulate** button, users may need to deactivate, save, and reactivate procedures that include List Price or Price Adjustment Matrix elements.
4. Select an input mode to pass simulation data to the pricing procedure.
    - Simplified: Enter values for the variables defined in the pricing procedure.
    - Advanced: Enter the values for the variables in JSON format in the JSON Input box. Modify the values directly or download the JSON input file, modify its values, and paste it back in the box.
5. To verify if the pricing procedure can be simulated with various context definition data, select a context definition from the list.
6. If you want to pass line item details automatically as input variables, select **Auto-fill line items** and provide the object ID.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Only tags with sObject mapping and a corresponding field value in the record will auto-fill the line items.
7. You can locate the value of your variable by going to the associated record. For example, to locate a price adjustment schedule ID, open the price adjustment schedule record page. The price adjustment schedule ID is shown in the browser’s URL.![Locate ID](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_locate_product_id.png)
8. If you make more edits, click **Simulate** again.
    
    The Waterfall View shows every step of the pricing calculation from the list price, the discounts applied, and the changes or taxes on the product to arrive at its final net price. If you’ve set up profile access, only the profiles that you selected at the element-level can see the pricing information displayed.
9. When you’re happy with the simulation result, click **Activate**.![Simulation View](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_waterfall_view_simulation.png)

#### See Also

- [Set Up Price Waterfall in Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_set_up_price_waterfall_salesforce_pricing.htm&type=5&language=en_US)