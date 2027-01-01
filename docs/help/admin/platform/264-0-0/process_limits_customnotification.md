---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f57d958340c07bf24fff198e569f2451887fd8fe632a6e76214d262bae111d74
title: Considerations for Processes that Send Custom Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_limits_customnotification.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_limits_customnotification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b94d80a6d09a5ee05e36bfb86aad59b5046e380c979d8dbcb62f4d379dc236b
description: Before you begin sending custom notifications, learn about important storage, recipient, and org limits.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Processes that Send Custom Notifications

Before you begin sending custom notifications, learn about important storage, recipient, and org limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d228265e78">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="" id="process_limits_customnotification__d4632e977">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228265e78 ">To create, edit, or view processes:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228265e78 ">
            <p>Manage Flow</p>
            <p>AND</p>
            <p style="margin-bottom:0;">View All Data</p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Support and updates for Process Builder have ended as of December 31, 2025. This means that support won't be provided for any process and bugs in the Process Builder product won't be fixed. See [Workflow Rules & Process Builder End of Support](https://help.salesforce.com/s/articleView?id=001096524&type=1&language=en_US).

After December 31, 2025, existing processes continue to run, and you can activate, deactivate, and edit them; however, we recommend using Flow Builder. To migrate existing processes, plan your [switch to Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow_learning_map.htm&release=264.0.0&type=5 "Flow Builder combines the capabilities of workflow rules and Process Builder in a single point-and-click tool, making it easier to create a triggered process. If you created triggered processes with workflow rules or Process Builder, use the Migrate to Flow tool to move them to Flow Builder. Start by migrating and testing in a sandbox environment before moving your new flows to production.") and use the [Migrate to Flow](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions.") tool. For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

- You can create up to 500 custom notification types.
- Each notification can have up to 10,000 users as recipients. However, you can add an action to the same process within Process Builder or to the same flow in Flow Builder to have more recipients.
- Your org saves your most recent 1 million custom notifications for view in notification trays. Your org can save up to 1.2 million custom notifications, but it trims the amount to the most recent 1 million notifications when you reach the 1.2 million limit.
- An org can execute up to 10,000 notification actions per hour. When you exceed this limit, no more notifications are sent in that hour, and all unsent notifications are lost. Notification actions resume in the next hour.
    
    For example, your notification action processes are triggered 10,250 times between 4:00 and 4:59. Salesforce executes the first 10,000 of those actions. The remaining 250 notifications aren’t sent and are lost. Salesforce begins executing notification actions again at 5:00.
- **Handle the hourly limit in your automation.** When a flow’s Send Custom Notification action exceeds the hourly limit, the action returns an error. In Flow Builder, this error behaves like any other fault: if you don’t connect a fault path to the action, the error propagates and rolls back the transaction that triggered the flow—for example, the record save that started a record-triggered flow. To keep unrelated business processes from failing when this limit is reached, connect a fault path to the Send Custom Notification action and handle the fault gracefully—for example, log it to a custom object or notify an admin through a different channel—instead of letting it interrupt the triggering transaction.
- **Design automations to stay within the hourly limit.** Automations that call Send Custom Notification in a loop or in bulk—such as Email-to-Case cycles, record-triggered flows that fire on every save, or bulk updates—can exhaust the hourly limit quickly. Before you enable them at scale, add recursion protection so a single event can’t repeatedly trigger the same notification, test with realistic and bulk volumes to confirm you stay within the hourly limit, and connect a fault path on the notification action so that hitting the limit degrades gracefully instead of failing the triggering transaction.
- When you send a custom notification from a process, the Target ID for the notification is the record that started the process. However, target records that don't have their own detail page (for example, a case comment, which appears only in a Case Comment related list) don't support direct navigation. Use Flow Builder to send the notification from a flow and specify either a different Target ID or Target Page Reference.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)
    
    Tip To see how to specify the target using JSON, see [pageReference](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_navigation_page_definitions.htm).
- Custom notification title and body fields support plain text only.
- The content of custom push notifications depends on the [Display full content push notifications setting](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_full_content_enable.htm&language=en_US). If full content push notifications aren’t enabled, only the notification title is sent.