---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa4c1c49958b2df4c95830108e68f90c22b934b6192973bfc49553ee15167510
title: Convert Base64 Speech to Text Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-convert-base64-speech-to-text.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-convert-base64-speech-to-text.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26566c04e90fa0dd56fe0ad5f3de47faed9ec2b4a616186fabb31c71bebd04df
products:
  - Salesforce Platform
---

# Convert Base64 Speech to Text Action

Converts Base64-encoded audio captured from a microphone to text using AI-powered speech recognition.

This action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v66.0/actions/standard/voiceToText`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|**voiceContent**|string|Required. Base64-encoded audio content captured from a microphone.|
|**transcriptionModel**|string|Optional. The transcription model used to convert speech to text. Valid values are `whisper-v3-turbo` and `elevenlabs-scribe-v2`. If you don't specify a value, `whisper-v3-turbo` is used.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|**convertedText**| |The transcribed text generated from the provided audio input.|

## Usage

**Sample Input**

This sample converts Base64-encoded microphone audio to text using the Convert Base64 Speech to Text action. It sets **transcriptionModel** to `elevenlabs-scribe-v2`. You can also use `whisper-v3-turbo`, which is the default if the value isn't specified.

```apex
{
  "inputs": [
    {
      "voiceContent": "UklGRiQAAABXQVZFZm10IBAAAAABAAEA...",
      "transcriptionModel": "elevenlabs-scribe-v2"
    }
  ]
}

```

**Sample Output**

This sample shows the transcribed text returned by the Speech to Text microphone capture action for the provided Base64-encoded audio input.

```apex
{
  "outputs": [
    {
      "convertedText": "Please create a support case for my login issue."
    }
  ]
}


```

