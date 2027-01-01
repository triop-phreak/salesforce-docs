---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d67ef0b823fd200122f92d01ab13fdfdba6e10808ea69a6be46393cd716be6c
title: Use Metric Forecasting in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_forecast.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_forecast.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 000fccd99e65ef8961878004afeba4be00ce5cea27096bfd5546460ee592108a
description: When you follow a metric, you can see the data that’s most important to you at a glance. And when you turn on forecasting, you can also see the metric’s predicted performance. When forecasting is turned on, Tableau Next uses historical data to anticipate future trends. The forecast extends only as far into the future as Tableau Next can maintain 95% confidence. For example, if there isn’t data for the previous year, Tableau Next won’t provide a forecast for the entire period because it doesn’t have enough historical data to forecast with high accuracy. When forecasting is turned on, the metric’s historic value is a solid line, the forecasted value appears in a dashed line, and the confidence range appears as a shaded band around the line.
products:
  - Tableau Next
release: "264"
---
# Use Metric Forecasting in Tableau Next

When you follow a metric, you can see the data that’s most important to you at a glance. And when you turn on forecasting, you can also see the metric’s predicted performance. When forecasting is turned on, Tableau Next uses historical data to anticipate future trends. The forecast extends only as far into the future as Tableau Next can maintain 95% confidence. For example, if there isn’t data for the previous year, Tableau Next won’t provide a forecast for the entire period because it doesn’t have enough historical data to forecast with high accuracy. When forecasting is turned on, the metric’s historic value is a solid line, the forecasted value appears in a dashed line, and the confidence range appears as a shaded band around the line.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6436e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6436e56 ">To create goals: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6436e56 "><span>Tableau Unmetered Consumer or Tableau Next Consumer</span> or <span>Tableau Unmetered Self-Service Consumer or Tableau Next Self-Service Consumer</span>
              permission set</td>

          </tr>
        </tbody>
      </table>

1. Open a metric in Tableau Next, and select the filters and time period most important to you.
2. Follow the metric.
3. From the chart configuration menu (slider icon), turn on the toggle for **Forecast**.

You can also turn on forecasting when creating or editing a goal or thresholds. Or from a dashboard in Tableau Next, edit the dashboard, select the metric, and check the box for Show Forecast.

![A metric with the Forecast toggle setting turned on. A shaded band shows the forcasted range for the metric.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_forecast.png)

#### See Also

- [_Salesforce Help_: Create Goals and Set Thresholds with Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_goals_about.htm&language=en_US)