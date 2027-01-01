---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 910ca59b28b64b9c4cbf139eae3b86b333a5a46eea75be50cd7f1723ab759c83
title: "Subagent: Approval Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_topic_approval_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_approval_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15a58087c515945eb7abb4f20f9738ac481b3de0fa0f133c6946f65846036719
description: Manage approval work items and submissions by summarizing, approving, rejecting, or recalling requests, with optional comments.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Approval Management

Manage approval work items and submissions by summarizing, approving, rejecting, or recalling requests, with optional comments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ApprovalManagement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US" target="_blank">Identify Record by Name</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;language=en_US" target="_blank">Get Record Details</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_it_srvcs_reviewapprovalworkitem.htm&amp;language=en_US" target="_blank">Review Approval Work Item</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_recall_approval_submission.htm&amp;language=en_US" target="_blank">Recall Approval Submission</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances Classified to This Subagent

  
| User Sample Input | Action Engaged | Agent Response |
| --- | --- | --- |
| "Find the approval work item named AWI-000000001." | Identify Record by Name | The agent looks up the approval work item by the provided name and returns the matching record. |
| "Do we have an approval submission called AS-000000006?" | Identify Record by Name | The agent checks whether an approval submission with that name exists and returns the matching record reference. |
| "Summarize this approval request." | Get Record Details | The agent resolves the approval work item from the current page context and returns a concise summary of its key fields. |
| "What's the reviewer and status on AWI-000000008?" | Get Record Details | The agent retrieves the approval work item's details and reports the assigned reviewer and current status. |
| "Go ahead and approve AWI-000000008." | Review Approval Work Item | The agent confirms the approval decision, asks whether the user wants to add a comment, and submits the approval. |
| “Reject this work item with the comment 'budget exceeded.'" | Review Approval Work Item | The agent confirms the rejected decision and exact comment text, then submits the rejection. |
| "I need to withdraw the approval I submitted for this quote." | Recall Approval Submission | The agent finds the approval submission related to the current quote, confirms the recall, asks for an optional comment, and recalls the submission. |
| "Recall the approval submission for this lead." | Recall Approval Submission | The agent finds the approval submission related to the current lead, confirms the recall, asks for an optional comment, and recalls the submission. |