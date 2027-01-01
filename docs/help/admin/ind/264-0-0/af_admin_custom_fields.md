---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf763564c9038971d067ae5a98418abeb917f34a68f372a3e706ab07c2941675
title: Create Custom Fields for Account Product Forecast and Account Product Period Forecast Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/af_admin_custom_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.af_admin_custom_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9972b2f964f5c832989225083b0ca2696d71d409c4f77ce056a7348fef22977a
description: You can create custom fields for the Account Product Forecast and Account Product Period Forecast objects and define a unique mapping for these fields. This mapping creates a metric that you can add to an account forecast. Use these custom metrics to track account forecasts better.
products:
  - Manufacturing
release: "264"
---
# Create Custom Fields for Account Product Forecast and Account Product Period Forecast Objects

You can create custom fields for the Account Product Forecast and Account Product Period Forecast objects and define a unique mapping for these fields. This mapping creates a metric that you can add to an account forecast. Use these custom metrics to track account forecasts better.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70358e96">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70358e96 "> To create custom metrics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70358e96 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Add a custom field for Account Product Forecast.
    1. In Object Manager, select **Account Product Forecast**.
    2. Click **Fields & Relationships**, then click **New**.
    3. Select the data type for the custom field and click **Next**.
    4. Provide the field label.
    5. Provide the required field-level access to your key account managers.
    6. Select the Dynamic Forms-enabled Lightning record pages that should include the field, then click **Next**.
        
        If you don’t have any Dynamic Forms-enabled Lightning record pages for the object, this step doesn’t appear.
    7. Add the field to the page layout and click **Save**.
2. Add a custom field for Account Product Period Forecast.
    
    1. In Object Manager, select **Account Product Period Forecast**.
    2. Click **Fields & Relationships**, then click **New**.
    3. Select the data type for the custom field and click **Next**.
    4. Provide the field label.
    5. Provide the required field-level access to your key account managers.
    6. Select the Dynamic Forms-enabled Lightning record pages that should include the field, then click **Next**.
        
        If you don’t have any Dynamic Forms-enabled Lightning record pages for the object, this step doesn’t appear.
    7. Add the field to the page layout and click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note
    
    - You can create custom fields for currency, number, and percentage field types.
    - You can’t create Roll-Up Summary fields for Account Product Period Forecast.
    - You can update multiple values of a single custom metric for multiple products and periods during the account forecast adjustment window.

#### See Also

- [Create Custom Fields](https://help.salesforce.com/s/articleView?id=platform.adding_fields.htm&type=5&language=en_US)