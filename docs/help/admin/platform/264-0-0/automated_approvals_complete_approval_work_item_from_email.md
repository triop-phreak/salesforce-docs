---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b083cb2f50d34aa971eebb6cb40086a3570ba2bb1ebe73b403635941018779d
title: Complete an Approval Work Item from an Email Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automated_approvals_complete_approval_work_item_from_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automated_approvals_complete_approval_work_item_from_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efe9aa9ae2cc778d1c02162c3a46e1170639f43b29824577250a85d916d04ac1
description: When the flow approval process assigns you an approval work item, you receive an email notification. If your org has email reply enabled, you can complete the work item by replying to the email with a keyword. You can also click the record link to complete the approval step in the Orchestration Work Guide.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Complete an Approval Work Item from an Email Notification

When the flow approval process assigns you an approval work item, you receive an email notification. If your org has email reply enabled, you can complete the work item by replying to the email with a keyword. You can also click the record link to complete the approval step in the Orchestration Work Guide.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d368108e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d368108e61 ">To complete an approval work item in the Orchestration Work Guide:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d368108e61 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

Before you complete your approval work item, review the record awaiting approval to confirm you have enough information to make your decision.

#### See Also

- [Control Email Completion of Flow Approval Processes Approval Work Items](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_email_responses_to_approval_work_items.htm&release=264.0.0&type=5 "By default, assigned approvers and their delegates receive email notifications when an approval work item is created or reassigned. When approvers and their delegates receive email notifications, you can make it possible for them to complete approval work items associated with Flow Approval Processes approval submissions by replying to their email notifications.")
- [Manage Approval Email Notifications](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_control_email_notifications.htm&release=264.0.0&type=5 "By default, a flow approval process sends email notifications to assigned approvers, their delegates, and approval submitters. Use approval email settings to manage emails sent to these groups.")

## Complete an Approval Work Item by Email Reply

Reply to your email notification with a keyword to approve or reject your assigned approval work item. The screen flow associated with the approval step doesn't run when you complete a work item by email reply.

1. Reply to the email notification for your assigned approval work item.
2. On the first line of your reply, enter a valid keyword.
    
    - To approve, enter APPROVE, APPROVED, or YES (case-insensitive).
    - To reject, enter REJECT, REJECTED, or NO (case-insensitive).
    
    If the first line has no valid keyword, the system doesn't record a decision and sends you an error reply. Keywords can have a trailing period.
3. (Optional) On the second line of your reply, add a comment.
    
    The Comments field of the approval work item record stores the comment from only the second line of your email reply. The system stops reading at the first blank line. Some email clients wrap long lines, which can split your comment across multiple lines. The system reads this split as a new line and truncates the wrapped portion. The system also ignores any quoted history after an -----Original Message----- line in your email.
4. Send the email.

## Complete an Approval Work Item from the Record

Click the record link in your email notification to open the record awaiting approval. In the Orchestration Work Guide, select the approval work item to complete. This method runs the screen flow that the approval step calls.

To complete an approval work item in the Orchestration Work Guide, you need edit access to the record awaiting approval.

If your email notification doesn't include a record link, see [Complete an Approval Work Item from the Approval Work Items List View](https://help.salesforce.com/s/articleView?id=platform.automated_approvals_complete_approval_work_item_from_list_view.htm&release=264.0.0&type=5 "Use the Approval Work Items list view to find and complete your assigned approval work items. From the list view, you can select the Review action to complete an approval work item with the default approval screen flow. You can also open the record to complete the approval work item with the screen flow that the approval step calls.").

1. Open the email notification for your assigned approval work item.
2. Click the link to view the record awaiting approval.
    
    The record page opens.
3. In the Orchestration Work Guide, complete your assigned approval work item.
    - If you have only one assigned approval work item for the record, the Orchestration Work Guide opens the screen flow automatically. Complete the screen flow and click **Next**.
    - If you have multiple, assigned approval work items for the record, the Orchestration Work Guide shows a list of your assigned work items. Click ![Open work item](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow_builder_chevron_right.png) next to the work item that you want to complete. Complete the screen flow and click **Next**.

The Orchestration Work Guide refreshes.

- If you have remaining assigned approval work items, the Orchestration Work Guide shows an updated list of them.
- If you have only one assigned approval work item, the Orchestration Work Guide automatically opens the screen flow.
- If you completed your assigned approval work items, the Orchestration Work Guide shows a message that you have no assigned work items for the record.