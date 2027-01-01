---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 420daeaa2998401ada99b933c800abca4488a7c97c18b1fa39b752b3f7f76f8f
title: Configure Account Forecast Generation Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_account_forecasting_generation_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_account_forecasting_generation_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74bc6008878fdb8c4573024083eecdb4e50cf08aeea44804279ced2f1607d510
description: Select the list views for accounts and products in the Setup page of Account Forecasting. Forecasts are generated only for the selected accounts.
products:
  - Manufacturing
release: "264"
---
# Configure Account Forecast Generation Filters

Select the list views for accounts and products in the Setup page of Account Forecasting. Forecasts are generated only for the selected accounts.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18249e96">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18249e96 ">To modify forecast settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18249e96 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Create list views for accounts and products.
    
    1. On the Accounts page, create a list view of all the accounts that you want to forecast for.
    2. On the Products page, create a list view of all the products that you want to include in the account forecasts.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)
    
    Important Key account managers can generate forecasts only if either **All users can see this list view** or **Share list view with groups of users** is selected for the list views.
2. Select the list views for account forecasting.
    
    1. From Setup, enter Manufacturing in the Quick Find box, and then select **Account Forecasting**.
    2. In the Account Forecast Generation Filters section, select the list views in the two fields, and save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d18249e177-option" id="d18249e181">Accounts</th><td style="vertical-align:top;" headers="d18249e177-desc d18249e181">Select the account list view</td></tr><tr class=""><th style="vertical-align:top;" headers="d18249e177-option" id="d18249e190">Products</th><td style="vertical-align:top;" headers="d18249e177-desc d18249e190">Select the product list view</td></tr></tbody></table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note If no list views are selected, forecasts for all the accounts and active products in your Salesforce org are generated.

#### See Also

- [Recalculate All Account Forecasts](https://help.salesforce.com/s/articleView?id=ind.admin_account_forecasting_recalculate_all.htm&release=264.0.0&type=5 "Recalculate forecasts for all the identified accounts at any time during your company's fiscal year.")
- [Create or Clone a List View in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customviews_lex.htm&type=5&language=en_US)