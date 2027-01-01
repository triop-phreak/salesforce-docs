---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8764817ebd0dcf89cbc430a0174feb1d8f7433a473f5bdd6bf26890d592b2d5f
title: Reports and Dashboards Administration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_reports_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_reports_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48c5f825727763c055319279ac7630ac5e52cd780c1a6fa8a3cb026d863da3d5
description: Use reports and dashboards to deliver information to your Life Sciences Cloud mobile app users in the ways that work best for them.
products:
  - Life Sciences
release: "264"
---
# Reports and Dashboards Administration

Use reports and dashboards to deliver information to your Life Sciences Cloud mobile app users in the ways that work best for them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Manage Reports and Dashboards Settings

Define settings for the reports and dashboards shown to users on the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156243e95">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156243e95 ">To manage reports and dashboards settings:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156243e95 ">
                  <p>Life Sciences Commercial Admin permission set</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Customize Application</p>
                </td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Reports and Dashboards**, and then select **Reports and Dashboards Settings**.
3. Select the mobile report settings based on your business needs.
    
    | Setting | Description |
    | --- | --- |
    | Show Sales Data Chart | Controls whether the Sales Chart appears in the Reports tab. When it's turned on, users see the Sales Chart in the Reports tab. When it's turned off, users don't see the Sales Chart in the Reports tab. |
    | Show reports | Controls whether Salesforce native reports appear. When it's turned on, the app shows the reports that the user has access to, organized by folder. When it's turned off, no Salesforce reports appear. |
    
    If you turn off both settings, the Reports tab shows an empty list, but the tab still appears in the navigation.
4. Select the refresh frequency.
5. Save the settings.

Under the Mobile tile, the **Let users view reports** setting in Application Settings controls whether the View Report action appears when a user taps the options menu (the three dots) on a report chart or dashboard component. When it's turned on, the menu shows both **Refresh** and **View Report**, and the user can tap View Report to open the full report in a detailed view. When it's turned off, the menu shows only **Refresh**. In both cases, the chart or dashboard visualization renders normally with all its data; only the drill-down to the detailed report view is affected. See [Configure Application Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_configure_application_settings.htm&release=264.0.0&type=5 "Configure essential Life Sciences Cloud mobile app settings, including default browser behavior, security controls such as password type, and user access to supported features. By using these settings, you can also control notifications, search capabilities, and the overall UI to customize the app to your needs.").

## Limitations for Charts and Dashboards in the Life Sciences Cloud Mobile App

Learn about the limitations for report charts and dashboards in the Life Sciences Cloud mobile app. Not all chart types render correctly or are supported.

After you set up reports and dashboards, you can add them to Lightning page components to help users visualize data from the Customer Engagement home page and record detail pages. In Lightning App Builder, you can add these standard components to Lightning pages.

- Dashboard: Supported on the home page
- Report Chart: Supported on the home page and Lightning record pages

You can also show reports or dashboards in separate tabs within the Life Sciences Cloud mobile app.

### Limitations for Bar and Column Charts

Standard bar charts and column charts are replaced with stacked charts in the Life Sciences Cloud mobile app.

### Unsupported Chart Types

These chart types aren’t supported in the Life Sciences Cloud mobile app

- Funnel charts
- Scatter charts

### Unsupported Report Formats

Joined reports aren't supported in the Life Sciences Cloud mobile app. If a report chart or dashboard component is based on a report in joined format, it doesn't render in the mobile app; the tile or report appears blank, with no error message. To show report or dashboard data on mobile, use a report in tabular, summary, or matrix format instead.

#### See Also

- [Customize Reports and Dashboards](https://help.salesforce.com/s/articleView?id=xcloud.customize_reports_and_dashboards.htm&language=en_US)
- [Reports and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.analytics_overview.htm&language=en_US)
- [Get Help for Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&language=en_US)