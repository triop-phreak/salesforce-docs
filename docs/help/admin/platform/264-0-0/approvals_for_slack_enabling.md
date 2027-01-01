---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c09d4dd5e0d667161c6dcd6e6a75012c643207da47f86a5d87762127b61ea99f
title: Enable Approval Notifications for Classic Approval Processes in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_for_slack_enabling.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_for_slack_enabling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af60e282bca692ad14106fd4608cc8192e63f93adca4e7bd7c2b033650b69c26
description: If your org uses both classic Approval Processes and Salesforce Digital HQ app, approval notifications are automatically enabled in Slack. Users receive approval requests as messages on the Salesforce Digital HQ’s Messages tab.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Enable Approval Notifications for Classic Approval Processes in Slack

If your org uses both classic Approval Processes and Salesforce Digital HQ app, approval notifications are automatically enabled in Slack. Users receive approval requests as messages on the Salesforce Digital HQ’s Messages tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="approvals_for_slack_enabling__d4695e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d233700e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233700e75 ">To enable approvals in Slack:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233700e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Slack notifications are turned on automatically. Admins can turn off Slack notifications from Setup on the Notification Delivery Settings page.

1. From Setup, in the Quick Find box, enter Notification Delivery Settings, and select **Notification Delivery Settings**.
2. From the Approval requests dropdown menu, select **Edit**.
3. Select **Slack**, and enable **Salesforce Digital HQ**.

#### See Also

- [Salesforce for Slack](https://help.salesforce.com/s/articleView?id=slack.slack_apps_digital_hq.htm&language=en_US)