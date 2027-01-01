---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da110a4797f34f99f3f75e3840f4cd014314fd08c020ca9aa46220846950fafe
title: Review Approval Work Item Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/core_actions_review_approval_work_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.core_actions_review_approval_work_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bfe8e2d81148dff9a1007421efb0303dc7bd1733817aca249a04b3f01fca466
description: Use this action to update an approval work item status on a pending work item.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Review Approval Work Item Action

Use this action to update an approval work item status on a pending work item.

| required editions |
| --- |
| [View supported editions for Flow Approval Processes.](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&language=en_US) |

## Special Access Rules

- To run this action, you need to be an assignee of the approval work item, or belong to the group or queue to which the approval work item is assigned.

In Flow Builder, add an Action element to your Screen flow. In the New Action field, enter Review and select **Review Approval Work Item**.

## Set Input Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120200e93">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120200e96">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d120200e93 ">
              <strong class="uicontrol">Approval Decision</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120200e96 ">
              <p>This is a required field. Action that the assigned approver made for the
                approval work item. Valid values are:</p>
              <ul>
                <li><kbd>Approve</kbd></li>

                <li><kbd>Reject</kbd></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d120200e93 "><strong class="uicontrol">Approval Work Item ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120200e96 ">This is a required field. ID of the approval work item to be reviewed by the
              assigned approver.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d120200e93 "><strong class="uicontrol">Channel Type</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120200e96 ">
              <p>This is an optional field. Type of channel where the request to review the
                approval work item originated. Valid values are: </p>
              <ul>
                <li><kbd>InvocableAction</kbd></li>

                <li><kbd>Slack</kbd></li>

                <li><kbd>ApprovalRecord</kbd></li>

              </ul>
              <p style="margin-bottom:0;"> The default value is <kbd>InvocableAction</kbd>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d120200e93 ">
              <strong class="uicontrol">Comments</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120200e96 ">This is an optional field. Approval comments for the decision.</td>

          </tr>
        </tbody>
      </table>

## Usage

- This action requires API version 62.0 or a later version in the flow.
- You can only review an approval work item if it's status is Assigned.
- This action can also be used if inherited access to the group or queue membership, nested group membership, roles hierarchy, or delegates is available.