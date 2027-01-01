---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e4191b64e6d4e6fbe1f53e4984c9465c70e7094e2020554ded20cc69e116fba
title: Considerations and Limitations for Speech to Text in Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_speech_to_text_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_speech_to_text_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1a3d93a46fd9ecb45c2c70838fcd7c307c701e10b830941bd3328aa2390fa69
description: Before using the Speech to Text action, review the considerations and limitations.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Considerations and Limitations for Speech to Text in Agentforce

Before using the Speech to Text action, review the considerations and limitations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/checkmark.png" alt="green checkmark"></div>
            <p style="margin-bottom:0;"><strong>This article applies to:</strong></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Employee Agent, Agentforce Builder, Flow, REST API, Apex</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <div><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/resources/images/crossmark.png" alt="red crossmark"></div>
            <p style="margin-bottom:0;"><strong>This article doesn’t apply to:</strong></p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Legacy Chat, Standard Messaging Channels</td>

        </tr>
      </tbody>
    </table>

## General Considerations

- The Speech to Text agent action isn’t supported in the Government Cloud.
- The Speech to Text action converts supported audio files into text and returns the transcript as output.
- The Speech to Text action can be added to any subagent and any agent.
- This action is exposed through the invocable actions API and is available through agent actions, REST, Flow, and Apex.
- The Speech to Text action processes audio differently depending on the selected transcription model. Whisper V3 Turbo is hosted internally by Salesforce in your org's region, which can be relevant for compliance, and ElevenLabs Scribe V2 uses a third-party public API.
- Audio in unsupported or mixed languages might not be fully recognized.
- This action can be used in Flow and automation scenarios.
- This action is subject to invocation limits based on available memory in your organization. Requests that exceed the limit may fail.
- Processing time may vary based on audio length, file size, audio quality, and content complexity, as well as the transcription model selected. Whisper V3 Turbo is generally faster, while ElevenLabs Scribe V2 may have less predictable processing times.
- Error handling can be managed using Flow fault paths.
- Files larger than 5 MB aren't supported.
- Translation isn't supported.
- Real-time microphone capture isn't supported.
- Speaker identification, timestamps, and confidence scores aren't available.
- When adding the Speech to Text action to a subagent, ensure that the subagent instructions prompt for either a valid audio file ID or a file name. If a file name is provided, the subagent must include the Query Records action to resolve the file name to an audio file ID before invoking Speech to Text action.

## Supported Audio Formats and File Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Item</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Supported Value</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">File Formats</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">MP3, WAV, FLAC, OGG, OGA, AMR, MPEG, MPGA</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Maximum File Size</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">5 MB</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Input Type</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Audio File ID</td></tr><tr class=""><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Output</td><td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Converted Text</td></tr></tbody></table>

## Language Support

- The Speech to Text action automatically detects the language of the audio.
- Language detection of the audio is automatic and can’t be configured.
- Mixed-language or unsupported-language audio may work, but transcription accuracy may vary.
- Transcription quality may vary depending on the detected language. If you plan to use the transcript in Agentforce downstream features, verify that the detected language is supported. See [Generative AI Supported Languages](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_platform_languages.htm&type=5).
- This action transcribes audio to text only and doesn’t perform translation. If the transcript will be used in Agentforce conversations or actions, verify that the transcript language is supported. See [Generative AI Supported Languages](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_platform_languages.htm&type=5).

## Usage Types for Speech to Text

   
| Digital Wallet Card | usage type | Description | notes |
| --- | --- | --- | --- |
| Flex Credits | Speech to Text | Speech to Text converts audio input into text using Automatic Speech Recognition (ASR) models. Flex credit usage is metered based on the duration of audio processed, measured in seconds. | Refer to [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5&language=en_US) |

## Error Handling

If the Speech to Text action can't process a request, it returns an error code and a message.

  
| Error code | Description | Recommended action |
| --- | --- | --- |
| INVALID\_TRANSCRIPTION\_MODEL | The transcription model isn't supported. | Enter or select a supported model and try again. |
| REQUIRED\_FIELD\_MISSING | A required parameter is missing. | Specify a value for the required parameter and try again. |
| INVALID\_INPUT | The request contains invalid input. | Verify that the input values, including the audio file ID and format, are valid and try again. |
| LIMIT\_EXCEEDED | The audio file exceeds the supported size or the request limit was exceeded. | Use a smaller audio file or retry the request later. |
| RECORD\_NOT\_FOUND | No audio file was found for the provided ContentDocument ID. | Verify that the ContentDocument ID is correct and accessible. |
| INSUFFICIENT\_ACCESS\_OR\_READONLY | Access to the feature or audio file isn’t available. | Contact your Salesforce admin to get the required access. |
| UNKNOWN\_EXCEPTION | The audio file couldn’t be transcribed or an unexpected error occurred. | Retry the action. If the issue persists, contact your Salesforce admin. |
| INVALID\_INPUT\_FORMAT | The audio file format isn’t supported. | Use a supported audio format such as MP3, WAV, FLAC, OGG, OGA, AMR, MPEG, or MPGA. |

Use these errors to configure fault handling in Flow or error handling in Apex.