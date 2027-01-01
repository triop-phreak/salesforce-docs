---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75063470c41869516fb06eede825b3e30bfb9f4632b1cd812f9125e083d14c18
title: Send a Custom Notification from a Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/process_action_customnotification.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.process_action_customnotification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd282ba8e7a28725f8d851cd0941f7ae0836f1e514ba7a039c933d34c191341e
description: Send customized notifications when important events occur. Alert an account owner if a new support case is logged while trying to close a deal, or send a notification for a workflow built entirely with custom objects. Add recipients and content to your custom notification, then add it to your process.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send a Custom Notification from a Process

Send customized notifications when important events occur. Alert an account owner if a new support case is logged while trying to close a deal, or send a notification for a workflow built entirely with custom objects. Add recipients and content to your custom notification, then add it to your process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class="" id="process_action_customnotification__d5838e343"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="process_action_customnotification__d5838e347"><a name="process_action_customnotification__d5838e347"></a><strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d341584e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d341584e84 ">To create, edit, or view processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d341584e84 ">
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

Before you begin, make sure that the notification type you want to call from your process exists. If not, [create a custom notification type](https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom_type.htm&language=en_US).

After you’ve created an action and selected **Send Custom Notification** for the type, fill in the relevant fields to add the action to your process.

1. Enter an easily recognizable name for this action. The name appears on the canvas and helps you differentiate this action from others in your process. The name truncates to fit on the canvas.
2. Select a notification type.
3. Select a recipient category, and designate or find a recipient ID.
    - Current User — The user who initiated the record change, platform event, or process that triggered the process. This option is useful for confirmation notifications, such as a successful submission of a form.
    - Find User — The user who receives the notification each time this action is executed.
    - User Field from a Record — A user referenced via UserId on the record that initiated the process or on a related record.
    - Find Group — All users in the group that receives the notification each time this action is executed.
    - Find Queue — All users in the queue that receives the notification each time this action is executed.
    - Account Field from a Record — All users on the account team for an account referenced via AccountId on the record that initiated the process or on a related record. This option is available if you’ve enabled account teams for your org.
    - Opportunity Field from a Record — All users on the opportunity team for an opportunity referenced via OpportunityId on the record that initiated the process or a related record. This option is available if you’ve enabled team selling for your org.
    - Owner Field from a Record — An owner or queue referenced via OwnerId on the record that initiated the process or a related record. With this option, you can send a notification to all record owners, regardless of whether the owner is an individual owner or a queue.
4. Write a helpful notification title and body using text and merge fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)
    
    Note The content of custom push notifications depends on the [Display full content push notifications setting](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_notifications_full_content_enable.htm&language=en_US). If full content push notifications aren’t enabled, only the notification title is sent.
5. Save the action.