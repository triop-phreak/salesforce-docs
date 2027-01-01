---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b01126fc4f873f37ff50fc16302bdec924d18bc7640edcf674d9ea0ca1aa9a1c
title: Service | Create Case with Enhanced Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_create_case_with_enhanced_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_case_with_enhanced_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28f5304efe761455c06b55bbfcbbbb324242b4dd27315a6e41fc34179b9c4991
description: Creates a detailed support case with a structured summary, relevant conversation history, and a linked chat transcript when triggered from supported messaging channels. This context helps agents resolve issues efficiently and avoid repeated interactions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Service | Create Case with Enhanced Data

Creates a detailed support case with a structured summary, relevant conversation history, and a linked chat transcript when triggered from supported messaging channels. This context helps agents resolve issues efficiently and avoid repeated interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d110778e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110778e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d110778e77 d110778e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

To use this action, customize it according to your business’s security standards. We recommend configuring your agent to confirm the requester's identity before completing this action on their behalf. See [Maintain Trust with Agentforce Actions](https://help.salesforce.com/s/articleView?id=service.service_agentforce_trusted_private_actions.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateCaseEnhancedData</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Create Case Enhanced Data</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Considerations

This action creates enhanced support cases with detailed context and linked transcripts when specific conditions are met. If these conditions are not met, the action falls back to basic case creation, which includes only a subject and description. When multiple cases are created in a single messaging session, only the most recent case includes the full transcript.

- A valid messaging session ID must be available for enhanced case creation. The session ID is used to retrieve the chat transcript and provide context for the prompt templates that generate the structured subject and description fields.
- An enhanced case is created when the action is triggered from a supported messaging channel that supports session IDs, such as Enhanced Chat, or a third-party app, such as WhatsApp and Facebook Messenger. These channels automatically generate the required messaging context for enhanced case creation.
- The action works when triggered from an external website or unauthenticated Experience Cloud site, where messaging sessions can be linked and transcript data captured at run time.
- If the action runs in an authenticated Experience Cloud site or in an environment such as Agentforce Builder where a session ID is unavailable, it falls back to basic case creation. In fallback mode, the case includes only a simplified subject and description, and the transcript isn’t attached.
- Messaging sessions aren’t created automatically in Agentforce Builder. To test enhanced case creation, include a valid session ID in the user utterance, such as “Create a case for this messaging session 123456.” In production, the messaging session ID is automatically passed, so you don’t need to provide it manually.
- If multiple cases are created in a single messaging session, only the most recent case includes the full transcript. Earlier cases include structured descriptions, but transcripts aren’t attached due to one-to-one mapping. To view the transcript on a created case, add the Messaging Session object to the Case Page Layout as a Related List in Object Manager.
- When a case is created from a messaging session that discusses multiple issues, only the most recent issue is summarized.
- The created case is linked to the customer’s contact record. Attachments shared during the conversation, such as files, screenshots, or logs, aren’t included. The Case Origin field is set to Web, and the Created By field is set to the Agentforce Service agent to help support teams identify automated cases.
- This action doesn’t extract or summarize the contents of uploaded attachments. If an attachment is shared during the conversation, the enhanced case description might indicate that an attachment was provided.
- The generated case description summarizes the issue, outlines attempted troubleshooting steps, and highlights relevant context from the conversation. Because this action uses two prompt templates to analyze the chat and generate case fields, the response can take 10 to 12 seconds to complete.
- You can clone the action to customize prompts, data mappings, or output format as needed for your workflow.