---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7c4f8b75c04cd368bfc1c2b4be0788c7655675c86a63c8d935f246cd1e34cd1
title: "Subagent: Summarize Multiple Approval Work Items"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_topic_summarize_multiple_approval_work_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_summarize_multiple_approval_work_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 301856b40ec53c894ed8c2d427a5bdc20df1f992ce4383ca37ac3ae23e3d39bb
description: Filter approval work item records and summarize them in aggregate, providing per-record details so reviewers can quickly understand the context of each approval.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Summarize Multiple Approval Work Items

Filter approval work item records and summarize them in aggregate, providing per-record details so reviewers can quickly understand the context of each approval.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">SummarizeMultipleApprovalWorkItems</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US" target="_blank">Query Records</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;language=en_US" target="_blank">Get Record Details</a></p>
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
| "Summarize my most recent Approval Work Item and tell me what I need to look at." | Query Records | The agent searches for the latest approval work item assigned to the user, fetches its record details, and generates a summary highlighting key fields and items requiring attention. |
| "Summarize the 10 most recent approval work items of the contracts." | Query Records | The agent searches for the 10 most recent approval work items linked to the records and provides a summarized breakdown of their statuses and key details. |
| "Summarize the most recent 10 approval work items on this record." | Get Record Details | The agent searches for approval work items associated with the record, retrieves the 10 latest entries, and presents a summarized list of their current progress. |
| "Summarize the 10 most recent approval work items assigned to me." | Get Record Details | The agent queries approval work items filtered by the current user's ID as the assignee, orders them by date, and generates a summary of the 10 most recent items. |