---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9cea9f780673ba45a47967a4a83289fa198d17ebbdc5f64611a66406c344e57
title: "Flow Core Action: Override Approval Work Item"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_core_actions_override_approval_work_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_core_actions_override_approval_work_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9d561e95ef571b3065029f26f4ded6469fd4a6372d7aab161efcc7d273b86f0
description: Update the status of an approval work item to reflect the approval admin's decision, allowing admins to override the decision for any assignee.
products:
  - Revenue Cloud
release: "264"
---
# Flow Core Action: Override Approval Work Item

Update the status of an approval work item to reflect the approval admin's decision, allowing admins to override the decision for any assignee.

| required editions |
| --- |
| [View supported editions for Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&language=en_US) |

## Special Access Rules

- To use this action, you need the Approval Admin user permission.

To override the approval work item, go to Flow Builder, add an Action element to your flow. In the New Action field, enter Override and select **Override Approval Work Item**.

## Set Input Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242082e93">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242082e96">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e93 ">
              <strong class="uicontrol">Approval Decision</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e96 ">
              <p>This is a required field. Action that the approval admin took for the
                unreviewed approval work item. Valid values are: </p>
              <ul>
                <li><kbd>Approve</kbd></li>

                <li><kbd>Reject</kbd></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e93 "><strong class="uicontrol">Approval Work Item ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e96 ">This is a required field. ID of the unreviewed approval work item to be
              reviewed by the approval admin.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e93 "><strong class="uicontrol">Channel Type</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e96 ">
              <p>This is an optional field. Type of channel where the request to review the
                approval work item originated. Valid values are: </p>
              <ul>
                <li><kbd>InvocableAction</kbd></li>

                <li><kbd>Slack</kbd></li>

                <li><kbd>ApprovalRecord</kbd></li>

              </ul>
              <p style="margin-bottom:0;">The default value is <kbd>InvocableAction</kbd>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e93 ">
              <strong class="uicontrol">Comments</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e96 ">This is an optional field. Comments that the approval admin enters about their
              decision to approve or reject an unreviewed approval work item.</td>

          </tr>
        </tbody>
      </table>

## Usage

- This action requires API version 62.0 or a later version in the flow.
- You can only override an approval submission if it's status is Assigned.

#### See Also

- [Provided Flow Core Actions](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_list.htm&language=en_US)
- [Flow Approval Processes Flow Core Actions](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_flow_approval_processes.htm&language=en_US)