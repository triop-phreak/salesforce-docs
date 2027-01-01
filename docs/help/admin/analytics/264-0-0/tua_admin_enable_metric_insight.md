---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7b42b531a5385e0004d96f75fe1824ae2ae8962256263147bd03b71e3d66e3e
title: Enable Metric Insight Summaries in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_enable_metric_insight.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a75dd128080630308e719069824f24aa2aa6d8e2c22e0cb3633dbf07269cf95
description: Tableau Metric Insight Summaries give users a personalized overview of the most important insights from the metrics that they care about. The Metric Insight Summaries feature is built natively into Tableau Next and is independent of the Agentforce platform. The summary is generated based on the metrics that a user follows and is displayed on the Following page in Tableau Next. Only users with permission can access the metric summaries.
products:
  - Tableau Next
release: "264"
---
# Enable Metric Insight Summaries in Tableau Next

Tableau Metric Insight Summaries give users a personalized overview of the most important insights from the metrics that they care about. The Metric Insight Summaries feature is built natively into Tableau Next and is independent of the Agentforce platform. The summary is generated based on the metrics that a user follows and is displayed on the Following page in Tableau Next. Only users with permission can access the metric summaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57613e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57613e56 ">To enable Metric Insight Summaries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57613e56 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57613e56 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57613e56 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

For more information, see [About Metric Insight Summaries](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_insight_summaries.htm&release=264.0.0&type=5 "Tableau Next displays a summary of the insights related to those metrics. Tableau Next creates the insight summary differently, depending on whether Tableau Agent with conversational analytics is enabled or not. When the agent isn't enabled, insight summaries are created based on the metrics you follow (two or more required). When the agent is enabled, Tableau Next creates insight summaries using Agentforce (no followed metrics needed).") in Tableau Next.

## Enable Metric Insight Summaries

1. In Tableau Next, click **Administration**, and then click **Settings**.
2. Under General Settings, click **Tableau Next Features**.
3. Turn on **Metric Insight Summary**.
    
    When this setting is turned off, users still see descriptive and predictive insights associated with individual metrics. Insights that don't require generative AI or LLM are enabled by default and aren't affected by this setting.

## Assign the Follow Tableau Next Metrics permission set

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Select **Follow Tableau Next Metrics** under Available Permission Sets and click **Add**.
5. Click Save.