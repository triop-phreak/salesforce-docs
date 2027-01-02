---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76f58a565bf89b35df68dfa0981129e615e51e2b744836318638b0bb658d32ab
title: Speech to Text Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-speech-to-text.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-speech-to-text.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 097dd005988760bf169b6f313d6e446921314013029e944cf4389bfc2fc8e63a
products:
  - Salesforce Platform
---

# Speech to Text Action

Converts speech in an audio file to text using AI-powered speech recognition.

This action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v66.0/actions/standard/speechToText`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`contentDocumentId`|string|Required. The ID of the audio file stored in Salesforce Files. This value is the contentDocumentId from the ContentDocument object that represents the file to be transcribed.|
|`transcriptionModel`|string|Optional. The transcription model used to convert speech to text. Valid values are `whisper-v3-turbo` and `elevenlabs-scribe-v2`. If you don't specify a value, `whisper-v3-turbo` is used.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`convertedText`| |The transcript of the audio file, returned as plain text in the detected language.|

## Usage

**Sample Input**

This sample uses `elevenlabs-scribe-v2`. You can also set `transcriptionModel` to `whisper-v3-turbo`, which is the default if the value isn't specified.

```apex
{
    "inputs": [
        {
            "contentDocumentId": "069xx000004WhFoAAK",
            "transcriptionModel": "elevenlabs-scribe-v2"
        }
    ]
}
```

**Sample Output**

```apex
{
    "outputs": [
         {
             "convertedText": "Thank you for contacting support. How can I help you today?"
         }
    ]
}
```

