---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab8412257117330753b05b32e74aa4948ecb07a6b4b395b09dce66ed484b0b82
title: Clone a Standard Notification Into a Custom Slack Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/notif_builder_clone_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.notif_builder_clone_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcc61bf1be5c6e874b10bc7f209e9d2e0b64cf76dbbe9494ba229f5c8d2bf399
description: When you clone a Slack-enabled standard notification, you can use it as a template and then modify the content into a custom notification that meets your specific needs.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Clone a Standard Notification Into a Custom Slack Notification

When you clone a Slack-enabled standard notification, you can use it as a template and then modify the content into a custom notification that meets your specific needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27908e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27908e79 ">To view notification types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27908e79 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27908e79 ">To create and edit notification types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27908e79 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you create a custom Slack notification, you must enable Salesforce for Slack Integrations and configure the [Slack app that distributes your notification](https://help.salesforce.com/s/articleView?id=platform.notif_builder_supported_slack_apps.htm&release=264.0.0&type=5 "Learn the Slack apps that can distribute your Slack notification to recipients.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note As of Summer ’22, the clone option is available only for certain standard notification types that are enabled for Slack.

1. From Setup, in the Quick Find box, enter Notification Builder, and then select **Notification Delivery Settings**.
2. Select the Slack-enabled standard notification type that you want to clone, and then select **Clone** in the dropdown menu.
3. Add your notification name and API name.
4. Select the Slack app that distributes the Slack message to recipients.
5. Modify the Slack message title, body, and buttons as needed.
6. Save your notification.