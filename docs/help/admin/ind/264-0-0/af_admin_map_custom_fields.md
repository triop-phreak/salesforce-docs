---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 304a3976f0aca4f8ab37c2cdbcbb12ea3731dec8d3b3916fab1db9fc47700d84
title: Map Custom Fields of Account Product Forecast and Account Product Period Forecast
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/af_admin_map_custom_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.af_admin_map_custom_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eac8dfb800b67b1358cff664c729fb32979136bb1d5d33cb98e32a211776d57b
description: Add custom metrics to the Forecast tab of an account by mapping custom fields of Account Product Forecast and Account Product Period Forecast. Make each mapping unique.
products:
  - Manufacturing
release: "264"
---
# Map Custom Fields of Account Product Forecast and Account Product Period Forecast

Add custom metrics to the Forecast tab of an account by mapping custom fields of Account Product Forecast and Account Product Period Forecast. Make each mapping unique.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78379e96">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78379e96 "> To create custom metric mapping:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78379e96 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note You can create a mapping only for currency, number, decimal, and percentage data types.

1. In Setup, enter Account Forecasting in the Quick Find box.
2. In Feature Settings, under Manufacturing, select **Account Forecasting**.
3. In the Metrics Mapping section, all custom fields are listed under Product Period Metrics. For each row, click the corresponding dropdown value for **Product Metrics**.
4. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example For the Product Period metric, select Inventory Quantity. Select Inventory Level as the corresponding Product metric.

#### See Also

- [Create Custom Fields for Account Product Forecast and Account Product Period Forecast Objects](https://help.salesforce.com/s/articleView?id=ind.af_admin_custom_fields.htm&release=264.0.0&type=5 "You can create custom fields for the Account Product Forecast and Account Product Period Forecast objects and define a unique mapping for these fields. This mapping creates a metric that you can add to an account forecast. Use these custom metrics to track account forecasts better.")