---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e718ba39587b276275e39e1603728af51c880f66d6f650bcbafd32925fc964b
title: Set Goals and Thresholds for Tableau Next Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 607c817e29e795d44263a7dc6da0b9cf20790a23b395a408f67756d825e1e36d
description: When you set a goal, you see your progress toward that goal on your Tableau Next Following page. And thresholds give more context to your metric's value. For example, you can create thresholds for performance ranges, such as "healthy," "at risk," and "critical." You can set thresholds with or without goals. And you can also set goals without thresholds.
products:
  - Tableau Next
release: "264"
---
# Set Goals and Thresholds for Tableau Next Metrics

When you set a goal, you see your progress toward that goal on your Tableau Next Following page. And thresholds give more context to your metric's value. For example, you can create thresholds for performance ranges, such as "healthy," "at risk," and "critical." You can set thresholds with or without goals. And you can also set goals without thresholds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38089e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38089e56 ">To create goals: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38089e56 "><span>Tableau Unmetered Consumer or Tableau Next Consumer</span> or <span>Tableau Unmetered Self-Service Consumer or Tableau Next Self-Service Consumer</span>
              permission set</td>

          </tr>
        </tbody>
      </table>

1. Open a metric from the Tableau Next Following page. Analysts can also add a goal or thresholds when creating a metric.
2. From the Metric page, apply filters and set the time range, if you want.
3. Click **Set Goal**.
4. Select a color, enter the goal’s label, choose an operator, and enter a value. You can enter positive numbers, negative numbers, or 0 as values.
5. Optionally, you can show the pace to the goal based on the forecast for your metric’s value.
6. To add thresholds, select a color, enter the threshold’s label, choose an operator, and enter a value. You can enter positive numbers, negative numbers, or 0 as values. Add up to five thresholds by clicking **Add Threshold**.
7. Click **Save**.

![The goals and thresholds window shows a goal of 350,000 with a blue reference line. There are thresholds for healthy, at risk, and watch.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_goals_thresholds.png)