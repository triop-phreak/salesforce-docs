---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdd99dac3f839e17fe5b564ec4b5f85494962f31a0797337d7a2bd65085bce0a
title: Add Tableau Next Metrics, Dashboards, and Visualizations to a Slack Canvas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_slack_canvas.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_canvas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0cae4e6db50fd9dcc446ce803cb8eaf9820a83aae66df73df9f44614c40736e
description: When you paste a Tableau Next link into a Slack canvas, you can choose to display a preview of the metric, dashboard, or visualiation (viz) as a card. Unlike sharing a Tableau Next link in a direct message or channel, previews in Slack canvases regularly refresh data from each viewer’s perspective. And you can see when the data was last refreshed at the bottom of the card in the canvas.
products:
  - Tableau Next
release: "264"
---
# Add Tableau Next Metrics, Dashboards, and Visualizations to a Slack Canvas

When you paste a Tableau Next link into a Slack canvas, you can choose to display a preview of the metric, dashboard, or visualiation (viz) as a card. Unlike sharing a Tableau Next link in a direct message or channel, previews in Slack canvases regularly refresh data from each viewer’s perspective. And you can see when the data was last refreshed at the bottom of the card in the canvas.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6543e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6543e56 ">To share metrics in Slack: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6543e56 "><span>Tableau Unmetered Consumer or Tableau Next Consumer</span> or <span>Tableau Unmetered Self-Service Consumer or Tableau Next Self-Service Consumer</span>
              permission set</td>

          </tr>
        </tbody>
      </table>

Ask your Slack and Salesforce admins to [Enable Slack for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm&release=264.0.0&type=5 "When enabled, users can share Tableau Next links in Slack with a preview of the metric. After an admin Connects Salesforce and Slack, previews sent in Slack are displayed according to the senders’ permission access that is governed by Tableau Next. And this seamless integration between Slack and Tableau Next requires no additional apps. From Slack or Tableau Next, users can view related conversations that they have access to about Tableau Next analytics that have been shared in Slack.").

1. Open a canvas in Slack.
2. Paste a Tableau Next link to a metric, dashboard, or viz.
3. From the **Paste As** menu, choose **Card**.
4. Click **Refresh** to see the latest data within Slack.

Because a preview in a Slack canvas has live data, a viewer must have access to the object and its data in Tableau Next to view the preview. If the user doesn’t have access to the object in Tableau Next, then they see a message encouraging them to ask their Tableau Next admin for access.