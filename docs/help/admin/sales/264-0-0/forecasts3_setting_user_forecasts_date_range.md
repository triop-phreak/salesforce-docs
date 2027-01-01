---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5b4e0f95add502eb9833cbbd3d43e2fa472a59a61dbb5e52c8775e43358e7ff
title: Change Your Forecast Date Range on the Forecasts Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_setting_user_forecasts_date_range.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_setting_user_forecasts_date_range.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9459b0444fb077e24394df94638f64dd19700a446a5df007055cf79ee59fe60
description: Your Salesforce admin sets up a default forecast date range display. For example, your default can be three months into the future. Use this range, or change the date range that’s shown for your own forecast.
products:
  - Sales Cloud
release: "264"
---
# Change Your Forecast Date Range on the Forecasts Page

Your Salesforce admin sets up a default forecast date range display. For example, your default can be three months into the future. Use this range, or change the date range that’s shown for your own forecast.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21748e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21748e76 ">To use Salesforce Forecasting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21748e76 ">
              <p>View All Forecasts</p>
              <p>OR</p>
              <p>Allow Forecasting</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Delegated forecast manager
                status</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21748e76 ">To access role-based forecasts in Lightning Experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21748e76 ">View Roles and Role Hierarchy</td>

          </tr>
        </tbody>
      </table>

The range that you select is relative to the current month or quarter. For example, in January, you select January as your beginning month and April as the ending month. In February, the date range becomes February to May, and so on. Your date range selection remains until you choose another one.

1. Click the **Forecasts** tab.
2. If you’re using Lightning Experience, select the **Showing** dropdown. If you’re using Salesforce Classic, click **Change** in the rollup table.
3. Select a beginning and ending period.
4. Save your changes.

#### See Also

- [Managing Common Pipeline Forecast Types](https://help.salesforce.com/s/articleView?id=sales.forecasts3_types_intro.htm&release=264.0.0&type=5 "Forecasts types specify how Salesforce calculates forecasts and projects sales from a different perspective. Learn about managing these common pipeline forecast types.")