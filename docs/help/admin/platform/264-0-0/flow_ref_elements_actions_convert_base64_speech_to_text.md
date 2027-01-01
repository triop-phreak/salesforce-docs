---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4361403f58e72c7a3eff08ffe9b32fdcf0c7e434978cd2d7a08fc97d9dcd1ace
title: Convert Base64 Speech to Text Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_convert_base64_speech_to_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_convert_base64_speech_to_text.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81fb8047742dfd2e09b411f6f421a8a59699d882fc28a4c576c6968138af92c7
description: To convert Base64-encoded audio to text, add the Convert Base64 speech to text action to a flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Convert Base64 Speech to Text Action

To convert Base64-encoded audio to text, add the Convert Base64 speech to text action to a flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, search for convert base64, and select **Convert Base64 speech to text**.

## Set Input Values

 
| Field | Description |
| --- | --- |
| **Voice Content** | Required. The Base64-encoded string provided for speech to text conversion. |
| **Transcription Model** | Optional. The transcription model used to convert speech to text. Select **Whisper V3 Turbo** or **ElevenLabs Scribe V2**. If you don't select a model, Whisper V3 Turbo is used. |

## Store Output Values

 
| Field | Description |
| --- | --- |
| **Converted Text** | The converted text based on the base64 audio string. |

Use this action in a Flow to convert Base64-encoded audio captured from a microphone to text, and then use the generated transcription in subsequent Flow elements.