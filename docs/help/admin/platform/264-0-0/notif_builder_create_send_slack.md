---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 271acd704d3e5ffd5c74b2e7f0ddf3d70174444307449ab019370d8cfc62578c
title: Create and Send Custom Slack Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/notif_builder_create_send_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.notif_builder_create_send_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e03d8103e075700e25dceeaa40c7355efd03c2876b2e115ba7680b11fd75714
description: Create custom notifications that appear on Slack when important events occur. Use a flow in Flow Builder or the invocable action API to send the notification.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create and Send Custom Slack Notifications

Create custom notifications that appear on Slack when important events occur. Use a flow in Flow Builder or the invocable action API to send the notification.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158326e79">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158326e79 ">To view notification types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158326e79 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158326e79 ">To create and edit notification types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158326e79 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

- **[Create a Slack Notification](https://help.salesforce.com/s/articleView?id=platform.notif_builder_create_slack.htm&release=264.0.0&type=5)**  
    Define the custom notification’s details, select which Slack app distributes the notification, and then configure the Slack message.
- **[Clone a Standard Notification Into a Custom Slack Notification](https://help.salesforce.com/s/articleView?id=platform.notif_builder_clone_slack.htm&release=264.0.0&type=5)**  
    When you clone a Slack-enabled standard notification, you can use it as a template and then modify the content into a custom notification that meets your specific needs.
- **[Ways to Send a Slack Notification](https://help.salesforce.com/s/articleView?id=platform.notif_builder_send_slack.htm&release=264.0.0&type=5)**  
    Use a flow in Flow Builder to configure how your Slack notification is sent using clicks, not code. But if your business needs are more complex, you can use the invocable action API to send your notification.