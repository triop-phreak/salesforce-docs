---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 300d204943b56fb0ddebfa5730033e7c3d13335a4202b870890d8126e1a33877
title: Use Opportunity Probability to Calculate Account Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_account_forecasting_opportunity_probability.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_account_forecasting_opportunity_probability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdfff210d065bb405748b33b7a1ca7a8930dd4a11194d06597558bbc0c6587f0
description: Enable Opportunity Probability to calculate opportunity quantity and revenue values in account forecasts.
products:
  - Manufacturing
release: "264"
---
# Use Opportunity Probability to Calculate Account Forecasts

Enable Opportunity Probability to calculate opportunity quantity and revenue values in account forecasts.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note

There’s a newer version of forecasting available called Advanced Account Forecasting. To learn about how the features are different, review this [comparison](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_comparison_pictoral_concept.htm&release=264.0.0&type=5 "Compare Account Forecasting and Advanced Account Forecasting to make an informed decision about the feature you want to use for account forecast calculations in your org. We recommend that you enable only one of these features in your org based on your decision."). For new implementations, use [Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_parent_concept.htm&release=264.0.0&type=5 "Generate comprehensive, multi-horizon forecasts for sales, operations, inventory, service, and other aspects of your business. Tailor your forecasting configurations to your objectives to generate accurate, relevant forecasts. Generate forecasts based on the data sources of your choice, such as opportunities, orders, and sales agreements, and define sophisticated calculation logic. Help different teams collaborate on forecasts and fine-tune forecasts."). For existing implementations, plan your [migration](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_migrate_af.htm&release=264.0.0&type=5 "You can use Advanced Account Forecasting to generate forecasts based on opportunities, orders, sales agreements, historical orders, and any other custom measures considering all aspects of business from Salesforce and beyond. If you’re an existing customer using Account Forecasting, follow these steps to migrate to Advanced Account Forecasting.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57723e96">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57723e96 ">To modify forecast settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57723e96 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Manufacturing, and then select **Account Forecasting**.
2. In the Account Forecast Calculation Settings section, enable Opportunity Probability.
3. Save your changes.

To view the latest account forecast values after enabling Opportunity Probability, click **Recalculate All Forecasts**. You can also ask your users to recalculate each account’s forecast individually.