---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 906a9c8a62171e10616abf0ff25749bbec98132d3518e359660b88da4a40307b
title: Create Goals and Set Thresholds with Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_goals_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_goals_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 149f94d4c760851eb33f96f82a18b5b4ac790307b04eec48933a5246e214ee5a
description: With Tableau Next, you can track important metrics and receive updates right where you’re working in Salesforce or in Slack. When you set a goal in Tableau Next, you can also track a metric’s progress toward that goal. And you can set thresholds to add context to your metrics. For example, if you have a metric that tracks sales over time, you can set a goal and turn on forecasting to monitor your progress toward that goal. And you can add labels for ranges such as “at risk,” “healthy,” for more context. Or set thresholds independently of goals, which is particularly valuable for noncumulative metrics. For example, you could set a threshold that indicates that it’s time to investigate when a metric is less than a specified value.
products:
  - Tableau Next
release: "264"
---
# Create Goals and Set Thresholds with Tableau Next

With Tableau Next, you can track important metrics and receive updates right where you’re working in Salesforce or in Slack. When you set a goal in Tableau Next, you can also track a metric’s progress toward that goal. And you can set thresholds to add context to your metrics. For example, if you have a metric that tracks sales over time, you can set a goal and turn on forecasting to monitor your progress toward that goal. And you can add labels for ranges such as “at risk,” “healthy,” for more context. Or set thresholds independently of goals, which is particularly valuable for noncumulative metrics. For example, you could set a threshold that indicates that it’s time to investigate when a metric is less than a specified value.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42293e52">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42293e52 ">To create goals: </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42293e52 "><span>Tableau Unmetered Consumer or Tableau Next Consumer</span> or <span>Tableau Unmetered Self-Service Consumer or Tableau Next Self-Service Consumer</span>
            permission set</td>

        </tr>
      </tbody>
    </table>

When you create a goal or threshold, the goal and thresholds are visible to anyone who views that metric. And all users can create, edit, or delete a goal or thresholds for a metric.

When you create a goal or threshold, it’s based on the metric’s current filters. Goals and thresholds also use the time range selected by the user. For example, if the metric’s time range is quarter to date, then the goal and thresholds set are from the beginning of the quarter to the end of the quarter.

When the goal’s time period has passed, the goal and thresholds don’t recur. If you have recurring goals and thresholds, then set them at the beginning of each time period.

![The goals and thresholds window shows a goal of 350,000 with a blue reference line. There are thresholds for healthy, at risk, and watch.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_goals_thresholds.png)

- **[Set Goals and Thresholds for Tableau Next Metrics](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_goals.htm&release=264.0.0&type=5)**  
    When you set a goal, you see your progress toward that goal on your Tableau Next Following page. And thresholds give more context to your metric's value. For example, you can create thresholds for performance ranges, such as "healthy," "at risk," and "critical." You can set thresholds with or without goals. And you can also set goals without thresholds.
- **[Edit or Delete Tableau Next Goals or Thresholds](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_goals_edit.htm&release=264.0.0&type=5)**  
    Editing a goal or deleting a goal or threshold changes them for all users who follow that Tableau Next metric.