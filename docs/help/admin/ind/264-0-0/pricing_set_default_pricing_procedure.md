---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29d27f197efbebc2512d62300f1db6f4769ff9432b4a832b79d7067123ec3066
title: Select a Pricing Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_set_default_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_set_default_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 844f1be1c36e55ff01fa1485b10c9b772b703a172cbb163128ea4fe1515b9ad7
description: To apply pricing rules and logic to calculate the final net price of a product, you must first clone a predefined pricing procedure available with Salesforce Pricing or build a custom one. This is necessary because Salesforce ships a predefined template, not an executable procedure, meaning templates can’t be directly configured for use.
products:
  - Revenue Cloud
release: "264"
---
# Select a Pricing Procedure

To apply pricing rules and logic to calculate the final net price of a product, you must first clone a predefined pricing procedure available with Salesforce Pricing or build a custom one. This is necessary because Salesforce ships a predefined template, not an executable procedure, meaning templates can’t be directly configured for use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131359e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131359e79 ">To create, update, delete, and clone pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131359e79 ">Salesforce Pricing Design Time User</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Before you start working with pricing procedures, you'll need to understand the different pricing procedures used in Revenue Cloud.

- The pricing procedure selected in **Product Discovery Settings** is used to calculate the list price of a product.
- The pricing procedure selected in **Salesforce Pricing Setup** is used to make headless calls only.
- The pricing procedure selected in **Revenue Settings** is used to determine accurate pricing for quotes and orders.

Here are some important things to remember when you're cloning your procedure.

- When saving the cloned expression set as a new pricing procedure, you can assign a custom context definition.
- You can only provide a version name and version number to a cloned expression set when you save it as a new pricing procedure version.
- The cloned procedure's start date must be later than the Effective From date of it's context definition.

1. Let's start by cloning an expression template.
    1. From the App Launcher, find and select **Expression Set Templates**.
    2. Select the expression set template that you want to clone.
        
        ![Clone pricing procedure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_clone_pricing_procedure.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note To price quotes and orders, use the **Revenue Cloud Default Pricing Procedure**.
    3. Click **Save As**.
        
        The template can be cloned and saved as a new pricing procedure or a new version of a pricing procedure. You can find the newly cloned pricing procedure in the Pricing Procedures list.
2. To select a pricing procedure in the Product Discovery Settings page.
    1. From Setup, in the Quick Find box, enter Product Discovery, and then select **Product Discovery Settings**.
    2. In the Select a Pricing Procedure section, select the pricing procedure.
3. To select a pricing procedure in the Salesforce Pricing Setup page.
    1. From Setup, in the Quick Find box, enter Salesforce Pricing, and then select **Salesforce Pricing Setup**.
    2. In the Select a Pricing Procedure section, select the pricing procedure.
4. To set a default pricing procedure for your Revenue Cloud org, do the following: 
    1. From Setup, in the Quick Find box, enter Revenue Settings, and then select **Revenue Settings.**.
    2. In the Set Up Salesforce Pricing section, select the pricing procedure.

#### See Also

- [Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_procedures.htm&type=5&language=en_US)
- [Configure Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_procedure.htm&type=5&language=en_US)
- [Simulate and Activate Your Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.pricing_simulate_activate_pricing_procedure.htm&type=5&language=en_US)
- [Create Procedure Plan Definitions by Using Templates](https://help.salesforce.com/s/articleView?id=ind.product_catalog_procedure_plan_for_pd.htm&type=5&language=en_US)