---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c6288e980fd560b1c6289fa7560db88da35c8cabeaac16c30fd4ae55d61ee99
title: Enable Slack for Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_enable_slack_collab.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a26956e6f0d35cd9edfaae8f4b4229631809571a6088f32ba5987cc42fde642
description: When enabled, users can share Tableau Next links in Slack with a preview of the metric. After an admin Connects Salesforce and Slack, previews sent in Slack are displayed according to the senders’ permission access that is governed by Tableau Next. And this seamless integration between Slack and Tableau Next requires no additional apps. From Slack or Tableau Next, users can view related conversations that they have access to about Tableau Next analytics that have been shared in Slack.
products:
  - Tableau Next
release: "264"
---
# Enable Slack for Tableau Next

When enabled, users can share Tableau Next links in Slack with a preview of the metric. After an admin Connects Salesforce and Slack, previews sent in Slack are displayed according to the senders’ permission access that is governed by Tableau Next. And this seamless integration between Slack and Tableau Next requires no additional apps. From Slack or Tableau Next, users can view related conversations that they have access to about Tableau Next analytics that have been shared in Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18645e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18645e54 ">To enable Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18645e54 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
        </tbody>
      </table>

For a streamlined setup, use the [Salesforce Go feature for Tableau Next with Slack](https://login.salesforce.com/lightning/setup/page/featureset/tableau_slack_integration/home?topic=SalesforceGo). Or follow these steps.

1. From Setup, in the Quick Find box, enter Session Settings, and then select **Session Settings**.
2. Confirm that the settings for both **Lock sessions to the IP address from which they originated** and **Enforce login IP ranges on every request** aren't enabled.
3. [Connect Slack to Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)
4. In Tableau Next, click **Administration**, and then click **Settings**.
5. Under General Settings, click **Tableau Next Features**.
6. Turn on **Collaborate with Slack and Tableau Next**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Session Settings that restrict IPs impact the integration between Slack and Salesforce. To resolve this, Session Settings for **Lock sessions to the IP address from which they originated** and **Enforce login IP ranges on every request** must not be enabled.

#### See Also

- [_Salesforce Help_: Share Tableau Next Metrics in Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm&language=en_US)
- [_Salesforce Help_: Enable Agentforce for Analytics in Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_conciergeqa_slack.htm&language=en_US)