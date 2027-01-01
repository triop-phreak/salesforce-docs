---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bca2760f4d6de776dac521eb75ba5f93fb8d02cf900317ed0606235461cd9f08
title: Revenue | Recall Approval Submission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_revenue_recall_approval_submission.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_recall_approval_submission.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd5e88429814f8391fb2db4088a4e9ddb4327913c82b1aa800b87e6c02f7343c
description: Recalls a submitted approval request, withdrawing it before a final decision. Use this when an in-progress approval needs to be canceled, such as when it was submitted in error, the record changed, or approval is no longer required. The user provides the approval submission name and may optionally add recall comments. The action returns a result summary and success indicator confirming whether the recall was completed.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Revenue | Recall Approval Submission

Recalls a submitted approval request, withdrawing it before a final decision. Use this when an in-progress approval needs to be canceled, such as when it was submitted in error, the record changed, or approval is no longer required. The user provides the approval submission name and may optionally add recall comments. The action returns a result summary and success indicator confirming whether the recall was completed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud Advanced and Revenue Cloud Billing with the Agentforce Employee Agent add-on. It requires Einstein GPT, the Agentforce Service Agent add-on, the Flex Credits Metering add-on, and the Usage Management add-on.</td></tr></tbody></table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">RecallApprovalSubmission</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Flow</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">RecallAppvlSbms</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Yes</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></p>
            </td>

          </tr>
        </tbody>
      </table>

Input

- Approval Submission Name: The auto-generated name of the approval submission record.
- Comments: The comments provided by the user for recalling the approval submission. Optional

Output

- Recall Result Summary: Stores the message notifying the user about the result of the recall action.

## Guidelines and Considerations

- Only the original submitter and approval admins will be able to recall the approval submission.