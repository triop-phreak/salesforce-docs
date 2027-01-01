---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da431b163f99bb5cf1e9694bef18dbac73757a7be8e72e3a244d3c9cde595f12
title: Control Email Completion of Flow Approval Processes Approval Work Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_manage_control_email_responses_to_approval_work_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_email_responses_to_approval_work_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b6e2ec7a79c0ed3b4cf9e5162d10e4f4910ad2474a1059bddbf36db4a4e4b9f
description: By default, assigned approvers and their delegates receive email notifications when an approval work item is created or reassigned. When approvers and their delegates receive email notifications, you can make it possible for them to complete approval work items associated with Flow Approval Processes approval submissions by replying to their email notifications.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Control Email Completion of Flow Approval Processes Approval Work Items

By default, assigned approvers and their delegates receive email notifications when an approval work item is created or reassigned. When approvers and their delegates receive email notifications, you can make it possible for them to complete approval work items associated with Flow Approval Processes approval submissions by replying to their email notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134514e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134514e66 ">To edit process automation settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134514e66 ">Customize Applications</td>

          </tr>
        </tbody>
      </table>

If Send Approval Work Item Assignment Emails to Approvers in Approval Settings is deselected, approvers and their delegates can’t complete approval work items by using email. See [Manage Approval Email Notifications](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_email_notifications.htm&release=264.0.0&type=5 "By default, a flow approval process sends email notifications to assigned approvers, their delegates, and approval submitters. Use approval email settings to manage emails sent to these groups.").

You can also stop email notifications for specific flow approval processes. If you select the advanced setting Don’t send approver notifications for a specific flow approval process, approvers and their delegates also for approval can’t complete approval work items by using email. See [Control Approver Emails for a Flow Approval Process](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_approver_emails_for_specific_approval_orchestration.htm&release=264.0.0&type=5 "To stop sending email notifications to approvers and their delegates for approval submissions based on a specific flow approval process, use the advanced setting Don’t send approver notifications.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important The Enable email approval response setting is shared with Classic Approval Processes. Selecting or deselecting this setting affects whether assigned approvers and delegates can complete approval work items for both Flow Approval Processes and Classic Approval Processes.

1. From Setup, in the Quick Find box, enter process automation, and then select **Process Automation Settings**.
2. Set **Enable email approval response** according to whether you want to allow assigned approvers and their delegates to approve or reject Flow Approval Processes approval work items by email.
    - To make it possible for assigned approvers and their delegates to approve or reject Flow Approval Processes approval work items by email, select **Enable email approval response**.
    - To stop assigned approvers and their delegates from approving or rejecting Flow Approval Processes approval work items by email, deselect **Enable email approval response**.