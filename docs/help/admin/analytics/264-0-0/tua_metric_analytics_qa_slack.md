---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f204ac3d832b58469aff56f68021ec4452cfc4bbc5f58a79ed551bc2ffea8aa
title: Ask Questions About Shared Metrics and Dashboards in Slack Using Tableau Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_analytics_qa_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d19e1f4d2d87e3e6cc09198f5bf46082177cf0c3a5b1c6459f0ab45aa37afa83
description: When an agent based on the Analytics and Visualization template is installed and enabled in Slack, you can use Tableau Agent to ask questions and dive deeper into your shared Tableau Next metric and dashboard data.
products:
  - Tableau Next
release: "264"
---
# Ask Questions About Shared Metrics and Dashboards in Slack Using Tableau Agent

When an agent based on the Analytics and Visualization template is installed and enabled in Slack, you can use Tableau Agent to ask questions and dive deeper into your shared Tableau Next metric and dashboard data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35755e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35755e56 ">To explore metrics and insights, and ask questions in the agent: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35755e56 "><span>Tableau Unmetered Consumer or Tableau Next Consumer</span> or <span>Tableau Unmetered Self-Service Consumer or Tableau Next Self-Service Consumer</span>
              permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35755e56 ">To use the agent in Slack: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35755e56 ">Agent user permission from Salesforce for the relevant agent</td>

          </tr>
        </tbody>
      </table>

To use Tableau Agent in Slack:

- Salesforce and Slack must be connected.
- Tableau Next and Slack integration must be enabled.
- Tableau Agent needs to be set up in Salesforce and Slack.
- A Tableau Next metric or dashboard has been shared to Slack.

There are two ways to engage the agent:

- Click **Ask Agentforce for Analytics** in a metrics card or dashboard that has been shared in Slack.
- Mention the agent name in a thread about a shared metric or dashboard in Slack.

To ask questions in Slack:

1. In Slack, open a metric or dashboard shared from Tableau Next.
2. In the metrics card or dashboard menu, click **Ask Agentforce for Analytics**.
    1. Enter a question in the Agentforce panel. For example, "Break down total sales this quarter by product family."
3. Or, in a Slack thread that includes a shared metric or dashboard, enter the @ symbol and the agent name, for example @Analytics and Visualization. Enter a question after the mentioned agent, for example: "@Analytics and Visualization Break down total sales by product family for this year." If the named agent isn't in the channel, click **Add Them**.
    1. The agent responds with a preview of the response to let you decide if you want to share it. Click **Share in Thread** to reveal the response in the thread.
        
        Note that the thread needs to include the metric or dashboard you are asking about to have context for the data it is analyzing.

Your user permissions determine the data and agents that you can access. Tableau Agent analyzes your question based on the data for the metric and other data in the semantic model that the metric or dashboard is built on.

For more examples of the types of questions you can ask the analytics agent, see [Supported Questions and Surfaces for Tableau Agent with Data Analysis](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_surfaces_questions.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Enable Agentforce for Analytics in Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_conciergeqa_slack.htm&language=en_US)