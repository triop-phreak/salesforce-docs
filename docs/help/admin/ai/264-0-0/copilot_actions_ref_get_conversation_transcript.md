---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c472399c075170970d9bf69adf37a25ae541efa6a7643e6dc5c91bbae9509a16
title: Sales | Get Conversation Transcript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_get_conversation_transcript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_conversation_transcript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3919bd1ca63b4a8a60e5f5f35b1d175b2dd100108370c9d0c62704033ad544d4
description: Gets a transcript for a voice or video call. This can be used to automate updates to records based on conversation data.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Sales | Get Conversation Transcript

Gets a transcript for a voice or video call. This can be used to automate updates to records based on conversation data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with an Agentforce or Einstein for Sales, Service, Platform, or Industry add-on and Einstein Conversation Insights. Requires each user to have the Agentforce or Einstein add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d226483e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226483e72 ">To use Einstein Conversation Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226483e72 ">Sales Engagement Conversation Insights, Sales Cloud Bundle Included, Einstein
              Conversation Insights Included, OR Conversation Insights for Sales permission set</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d226483e72 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
                Actions</a>.</td>

          </tr>
        </tbody>
      </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetConversationTranscript</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr></tbody></table>

## Considerations

- The transcript must be available in order to retrieve it.
- The user calling the action must have Read access to the voice or video call.
- Video calls can retrieve the raw vendor transcript, but voice calls can retrieve the processed transcript only.