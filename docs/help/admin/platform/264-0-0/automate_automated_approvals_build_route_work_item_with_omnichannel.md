---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7c51a2595af9800fbe6da4966f2b0063063d59dc2f8c68ed8c619245d2f7c50
title: Route Approval Work Items with Omni-Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_build_route_work_item_with_omnichannel.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_route_work_item_with_omnichannel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cb74c698f880cd50876e2d303c6162f68fc1c33900ff7962ed10a6073490083
description: To use Omni-Channel routing in Service with approval work items, you must have at least 1 queue associated with the Approval Work Item object. When you assign an approval step to that queue, members of the queue receive notifications via the Omni-Channel widget based on your routing logic. Unless you disable default email notifications for approval work items, queue members also receive email notifications.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Route Approval Work Items with Omni-Channel

To use Omni-Channel routing in Service with approval work items, you must have at least 1 queue associated with the Approval Work Item object. When you assign an approval step to that queue, members of the queue receive notifications via the Omni-Channel widget based on your routing logic. Unless you disable default email notifications for approval work items, queue members also receive email notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27671e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27671e61 ">To open, edit, or create a flow approval process in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27671e61 "><span>Manage Flow</span></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27671e61 ">To complete assigned approval work items</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27671e61 "><span>Run Flows</span></td>

          </tr>
        </tbody>
      </table>

When you assign an approval step to a group or queue, each group or queue member receives an email notification by default. The email notification contains a link to the record where one of the members can complete the assigned work.

When a queue associated with the Approval Work Item object is assigned to an approval step, the approval work item owner is the queue.

1. [Set up Omni-Channel](https://help.salesforce.com/s/articleView?id=service.service_presence_intro.htm&language=en_US).
2. Associate a queue with the Approval Work Item object.
3. Assign an approval step to a queue associated with the Approval Work Item object.