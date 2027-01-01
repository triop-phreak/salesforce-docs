---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbbd480382446a3acb29347d8120d15c5000dff7898d6a5d073c253c1275d6fa
title: Field Service | Refine Post-Work Summary for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_refine_postwork_summary_for_field_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_refine_postwork_summary_for_field_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20beb4c0912e273406efac08650794a1a72d845e51ce4dffb5526fa7bf381205
description: Refines and adds information to a summary of a Salesforce work order record, based on user utterance.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Field Service | Refine Post-Work Summary for Field Service

Refines and adds information to a summary of a Salesforce work order record, based on user utterance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce or Einstein for Field Service or Industry add-on or included in Einstein 1 Edition or Agentforce 1 Edition for Field Service. Requires each user to have the Agentforce or Einstein for Field Service or Industry add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d59502e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59502e72 ">To use agent actions for Field Service: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59502e72 ">Access Subagents and Actions for Field Service </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d59502e72 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
                Actions</a>.</td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">RefinePostWorkSummary</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.fs_einstein_setup_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein for Field Service</a></td></tr></tbody></table>

## Refine Post-Work Summary for Field Service and Prompt Templates

The Refine Post-Work Summary for Field Service agent action uses an internal-only prompt template.