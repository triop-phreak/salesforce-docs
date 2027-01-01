---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dec54dc2c6b1af76f5302056a1379dc5c359f9d628cd8cf11aff650a9699b36b
title: Turn On Salesforce Forecasting and Define Forecast Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_defining_forecasts_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_defining_forecasts_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b87e7aa17b688e8dd715e484f791e4a049e7873111908c9f3325392f2c9a0db2
description: Starting in Winter ‘24, forecasting is automatically enabled with default pipeline forecasting settings configured for you. In orgs created before Winter ‘24, you can manually enable forecasting and take advantage of the same default settings for your opportunity-based forecasts. To update the configuration to meet your business processes, visit the Forecasts Settings page in Salesforce Setup.
products:
  - Sales Cloud
release: "264"
---
# Turn On Salesforce Forecasting and Define Forecast Settings

Starting in Winter ‘24, forecasting is automatically enabled with default pipeline forecasting settings configured for you. In orgs created before Winter ‘24, you can manually enable forecasting and take advantage of the same default settings for your opportunity-based forecasts. To update the configuration to meet your business processes, visit the Forecasts Settings page in Salesforce Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Forecasts Settings available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Forecasts Hierarchy available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15830e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15830e79 ">To view the Forecasts Settings page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15830e79 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View All Forecasts OR Allow
                Forecasting OR delegated forecast manager</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15830e79 ">To edit the Forecasts Settings page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15830e79 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15830e79 ">To customize the opportunity list in a forecast type: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15830e79 ">
              <p>Customize Application </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Manage Public List Views</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15830e79 ">To enable forecasts users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15830e79 ">
              <p>Manage Internal Users</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you start, make sure that you’re working in Lightning Experience.

1. From Setup, in the Quick Find box, enter Forecasts Settings, and then select **Forecasts Settings**.
2. If needed, enable forecasts.
    
    These default for pipeline forecasts are set for you. You can adjust these settings to meet your business requirements.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d15830e168-option" id="d15830e172">Pipeline Forecast Type</th>

            <td style="vertical-align:top;" headers="d15830e168-desc d15830e172">A pipeline forecast type with the following parameters is created for you.
              <p>Object: Opportunity</p>
              <p>Measure: Amount</p>
              <p>Date: Close date</p>
              <p>Hierarchy:
                User</p>
              <p>Role Filters: None</p>
              <p>Custom Columns: Gap to Quota, Pipeline
                Coverage</p>
              <p>You can modify the opportunity list, select the columns to show in
                the forecast summary, apply filters, and modify the custom columns for that type.
                Or, create your own types to meet your business needs.</p>
              <p>If your org existed
                before Winter ’24, make sure that the default type is activated as part of your
                settings review.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d15830e168-option" id="d15830e197">Adjustments</th>

            <td style="vertical-align:top;" headers="d15830e168-desc d15830e197">Manager Adjustments </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d15830e168-option" id="d15830e206">Forecast Rollups</th>

            <td style="vertical-align:top;" headers="d15830e168-desc d15830e206">Cumulative Category Rollups</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d15830e168-option" id="d15830e215">Currency</th>

            <td style="vertical-align:top;" headers="d15830e168-desc d15830e215">Org Currency</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d15830e168-option" id="d15830e224">Date Range</th>

            <td style="vertical-align:top;" headers="d15830e168-desc d15830e224">
              <p>Forecast Period: Monthly</p>
              <p>Starting On: Current Month</p>Extending for: 1
              month
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d15830e168-option" id="d15830e238">Show Quotas</th>

            <td style="vertical-align:top;" headers="d15830e168-desc d15830e238">Selected <p>The forecasts page includes a quota column, attainment percentages,
                and progress bars. Be sure to enter your quota data in the Forecasts Quota page in
                setup.</p>
            </td>

          </tr>
        </tbody></table>
3. To complete your forecast setup, [give access to the users who forecast](https://help.salesforce.com/s/articleView?id=sales.forecasts3_setup_users.htm&release=264.0.0&type=5 "Sales reps, sales managers, and sales executives need permission to use forecasts and access to the Forecasts tab. They must also be part of the forecast hierarchy.") and add them to the [forecast hierarchy](https://help.salesforce.com/s/articleView?id=sales.forecasts3_hierarchy_overview.htm&release=264.0.0&type=5 "Your position in the forecast hierarchy determines whose forecasts you can see. By default you see your forecast, which is made up of the reps and other forecast managers below you in the hierarchy. You can select other users below you in the hierarchy to view their forecasts. You cannot select people above you in the hierarchy.").

To get the most out of forecasts in Salesforce, set up forecast quotas, and review the other customizable options to fit your business. We also recommend [turning on historical trending](https://help.salesforce.com/s/articleView?id=sales.forecasts3_charts_setup.htm&release=264.0.0&type=5 "To give sales leaders the data they need when viewing forecasting charts, ensure that historical trending is on for Forecasting Item. Also verify that the retention period is set appropriately.") for the ForecastingItem, and setting the retention period to 13 months. Historical data gives sales leaders the data required to populate forecast charts and reports, and to show highlights about changes in forecast values in the last 7 days.

#### See Also

- [View Other Users’ Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_hierarchy_overview.htm&release=264.0.0&type=5 "Your position in the forecast hierarchy determines whose forecasts you can see. By default you see your forecast, which is made up of the reps and other forecast managers below you in the hierarchy. You can select other users below you in the hierarchy to view their forecasts. You cannot select people above you in the hierarchy.")