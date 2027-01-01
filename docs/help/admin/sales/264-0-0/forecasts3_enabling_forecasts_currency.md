---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 838b4719eedd991b467c14ce9332bd245498da287c744b4e51564b75b5932a24
title: Select a Forecast Currency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_enabling_forecasts_currency.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_enabling_forecasts_currency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7090a004a7ad4e1db4dde79d1a985119fa0472755d1d329fc89dcba2bee2e758
description: If your company uses multiple currencies, select whether to use your corporate currency in forecasts, or to use each forecast manager’s personal currency.
products:
  - Sales Cloud
release: "264"
---
# Select a Forecast Currency

If your company uses multiple currencies, select whether to use your corporate currency in forecasts, or to use each forecast manager’s personal currency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7410e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7410e73 ">To view the Forecasts Settings page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7410e73 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View All Forecasts OR Allow
                Forecasting OR delegated forecast manager</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7410e73 ">To edit the Forecasts Settings page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7410e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you start, make sure that you’re working in Lightning Experience and that [Salesforce Forecasting is turned on](https://help.salesforce.com/s/articleView?id=sales.forecasts3_defining_forecasts_settings.htm&release=264.0.0&type=5 "Starting in Winter ‘24, forecasting is automatically enabled with default pipeline forecasting settings configured for you. In orgs created before Winter ‘24, you can manually enable forecasting and take advantage of the same default settings for your opportunity-based forecasts. To update the configuration to meet your business processes, visit the Forecasts Settings page in Salesforce Setup."). Then review the information about [using multiple currencies](https://help.salesforce.com/s/articleView?id=sales.forecasts3_multiple_currencies.htm&release=264.0.0&type=5 "If your company uses forecasts and multiple currencies, your Salesforce admin chooses a forecast currency and enables forecast types. The forecast currency is your corporate currency or each forecast owner’s personal currency.").

1. Review the information in [Multiple Currencies in Forecasts](https://help.salesforce.com/apex/HTViewHelpDoc?id=forecasts3_multiple_currencies.htm&language=en_US).
2. From Setup, in the Quick Find box, enter Forecasts Settings, and then select **Forecasts Settings**.
3. In the Select a Default Currency section, next to Forecast Currency, choose an option.
4. Save your changes.

#### See Also

- [Adjustments in Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_adjustments_overview.htm&release=264.0.0&type=5 "A forecast adjustment indicates an assessment about the sales value that a forecast manager or sales rep feels confident of closing during of the forecast period. Adjusting Best Case and Commit forecasts values is a way to accurately gauge where a sales team is on their path to hitting its sales numbers. An adjustment doesn’t change the underlying gross rollup and doesn’t appear in reports. It just adds a layer of detail to a forecast.")