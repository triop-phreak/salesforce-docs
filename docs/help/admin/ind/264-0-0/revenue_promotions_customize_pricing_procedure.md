---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fa1b8995df754e51e4aa63faa6715fb46753ef7914e19ccf1ab1853b2b1759e
title: Configure Your Pricing Procedure for Promotions in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_customize_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_customize_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5a23c217d89b8416da6d92e01417bf2490aff93f9c3b99927c4fd49d6f75db3
description: Add the Promotion Execution element to your default transaction pricing procedure to apply promotion-related discounts during price calculation.
products:
  - Revenue Cloud
release: "264"
---
# Configure Your Pricing Procedure for Promotions in Revenue Cloud

Add the Promotion Execution element to your default transaction pricing procedure to apply promotion-related discounts during price calculation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49162e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49162e86 ">To update pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49162e86 ">Salesforce Pricing Design Time
              User</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important You can’t use derived pricing and promotions together in the same pricing procedure.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note A promotion isn't recorded as a manual discount, and it doesn't appear as a distinct adjustment against a line item—it appears only in the price waterfall. You can include both a Promotion Execution element and a manual discount element in the same pricing procedure. Revenue Management honors both, based on their placement in the procedure.

If you’re using the default pricing procedure, perform these steps to add the Promotion Execution element.

1. From the App Launcher, enter Pricing Procedures, and then select **Pricing Procedures**.
2. Open the pricing procedure for quotes and orders.
    
    See [Enable Revenue Settings](https://help.salesforce.com/s/articleView?id=ind.qocal_turn_on_quote_and_order_capture.htm&type=5&language=en_US).
3. After the Apply bundle-based adjustments container that has the Bundle-Based Price element, click ![Add component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/add_component_button.jpg) and select **List Group**.
4. Modify the List Operation element.
    1. For Filter Condition Requirements, select **Custom Condition Logic is Met**.
    2. For Resource, enter IsContracted; and For Operator, select **Is Null**.
    3. Click **Add Condition**.
    4. For Resource, enter IsContracted; for Operator, select **Equals**; and for Value, enter false.
    5. Click **Add Condition**.
    6. For Resource, enter ItemPricingSource; for Operator, select **Not Equals**; and for Value, enter LastTransaction.
    7. For Custom Condition Logic, enter (1 OR 2) AND 3.
5. In List Group, after List Operation, click ![Add component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/add_component_button.jpg) and select **Promotion Execution**.
    
    1. Select your rule library.
    2. For Promotion Scope, select **Line**.
    3. Map these input variables.
        
        - Subtotal: ItemNetTotalPrice
        - Quantity: LineItemQuantity
        - Input Unit Price: NetUnitPrice
    4. Map these output variables.
        
        - Net Unit Price: NetUnitPrice
        - Subtotal: ItemNetTotalPrice
    
    ![The List Group element, containing the List Operation and Promotion Execution elements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/revenue_promotions_execution_element.png)
6. Delete the Derived Price element. Click ![Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/qocal_pricing_settings.png) on the element, and then select **Delete**.
7. Click ![Expression Set Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/qoc/expression_set_properties.png), and enter a rank.
8. Save your pricing procedure.
9. [Activate your pricing procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_simulate_activate_pricing_procedure.htm&language=en_US&type=5).