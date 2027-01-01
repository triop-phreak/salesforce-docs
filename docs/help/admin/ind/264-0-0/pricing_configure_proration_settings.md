---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a2f4ba758dd7e8b82eb86770fa45c5d09fd540146e009b209a665fa04a717ea
title: Configure Proration Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_configure_proration_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_configure_proration_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2eb81e776163b73b0688a3bf59767781acbc2040097915cf851af5dccdadd01
description: Set custom pricing term values to calculate product prices based on your customer's subscription length.
products:
  - Revenue Cloud
release: "264"
---
# Configure Proration Settings

Set custom pricing term values to calculate product prices based on your customer's subscription length.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65959e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65959e82 ">To configure proration settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65959e82 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

The pricing term count determines how many billing periods are used to calculate a product's subscription price. When you use the Proration or Subscription element in a pricing procedure, the selling model type variable is automatically populated with the values you configure here. Configure default pricing term count values for two selling model types: Evergreen and One Time.

If you leave a field blank, the pricing term count is calculated dynamically from the subscription start and end dates during pricing procedure execution.

1. From Setup, in the Quick Find box, enter Salesforce Pricing, and then select **Salesforce Pricing Setup**.
2. Enter values for Evergreen and One Time fields and save your changes.
    
      
    | Field | Description | Example |
    | --- | --- | --- |
    | Evergreen | The default pricing term count for subscriptions with no end date. Because evergreen subscriptions recur indefinitely, this value represents how many billing periods to include in the subscription price calculation. | A value of `1` means the subscription price equals one billing period. For a monthly subscription priced at $50/month, the Subscription element calculates a total price of $50. |
    | One Time | The default pricing term count for one-time purchases. This value determines how many billing periods the one-time price covers. | A value of `1` means the price covers a single billing period. A value of `12` means the one-time price covers 12 periods. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note You can only enter numeric values. Leave a field blank to calculate the pricing term count dynamically from the subscription start and end dates during pricing procedure execution.
    
    ![Proration Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_proration_settings.png)