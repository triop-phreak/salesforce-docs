---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0315467f14631b0b9c6266e86fde5c7f2187962a0bf0039a10928739f01778e
title: Invocable Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_api_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_invocable_actions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f80a1a3ae4ade2e68f55a0f95f1085453a9d7c017ae57b1964a90cc7c6c1a03c
description: ​Invocable Actions represent the actions that can be accomplished on Salesforce with APIs.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Invocable Actions

​Invocable Actions represent the actions that can be accomplished on Salesforce with APIs.

Invocable actions are available through REST API. The following actions are new or changed:

Transcribe audio using the Convert Base64 Speech To Text invocable action

Use the new `ConvertBase64SpeechToText` invocable action to convert Base64-encoded audio input into text through the REST API. The action returns the generated transcription as output, making it easier to use speech input in custom integrations and automations.

Synthesize speech using the TextToSpeech invocable action (Beta)

Use the new `TextToSpeech` invocable action to convert text to spoken audio. By default, the action returns Base64-encoded audio output that can be used for playback or downstream automation. You can optionally return audio as a file output by specifying the file output parameter.

Convert audio files to text using the SpeechToText invocable action

Use the new `SpeechToText` invocable action to convert audio files to text through the REST API and return the transcription as output.

Control payment capture sequence

Use the new `isAllowPartial` field and `SequenceOrderPaymentSummaryInputList` representation with the existing `InvocableEnsureFundsOrderSummaryAsync` action.

Remove individuals from a single segment-triggered, automation event-triggered, or on-demand flow

Use the new `exitIndividualsFromFlow` action.

For more information on invocable actions, see the [Actions Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/).