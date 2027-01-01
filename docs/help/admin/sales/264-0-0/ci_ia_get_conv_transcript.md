---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dc5d64128603d10b8864823acca4006b9a5c5ad71270af4895ef3306137b9de
title: Get Conversation Transcript Invocable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ci_ia_get_conv_transcript.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ci_ia_get_conv_transcript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3985e5a9d3ab7355329996d9663ef84ceb46fdc222bb59756c7b5b1432a96869
description: Use the Get Conversation Transcript invocable action to harness conversation data in Flow Builder, Apex, and REST API. Use this information to automate record updates and risk escalation, or generate call recaps based on voice and video call conversations. Get access to the raw transcript to get the vendor transcript earlier, or get the processed transcript that includes more call details provided during processing.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Get Conversation Transcript Invocable Action

Use the Get Conversation Transcript invocable action to harness conversation data in Flow Builder, Apex, and REST API. Use this information to automate record updates and risk escalation, or generate call recaps based on voice and video call conversations. Get access to the raw transcript to get the vendor transcript earlier, or get the processed transcript that includes more call details provided during processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

Use this topic for more information about the Get Conversation Transcript action.

You can also get conversation transcripts faster with the unprocessed vendor transcript. Select between getting the Raw or Processed transcript. The Processed transcript type includes more call details provided during processing. The Raw transcript type is limited to video calls only.

You can use two types of flows related to call transcripts out of the box:

- Get Call Transcripts to Ground Data for Emails
    
    Retrieves the call transcript for a voice or video call and builds a set of grounding data for email prompts.
- Post Call Recap Emails
    
    Sends a recap of a call as an email to internal users who participated in the call. This flow is available as an example template and needs to be customized in order to be used by your sales teams.

You can access these flows from the Flows page in Setup, and modify them in Flow Builder. These flows can be used in places like Prompt Builder. Your reps can then use ECI data to help draft sales emails or post-call recap emails.

To use these flows, enable the feature from the General Settings page under Einstein Conversation Insights in Setup.

## Resources

- Actions Developer Guide reference: [Get Conversation Transcript Action](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_obj_get_conversation_transcript.htm)
- Agentforce Action reference: [Get Conversation Transcript](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_conversation_transcript.htm&language=en_US)
- Flow Core Action reference: [Get Conversation Transcript](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_get_conversation_transcript.htm&language=en_US)
- Metadata API reference: [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm)