---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8e23ce9abf89d1c7f5d48f28778e769be440c6efc8f8f9dbe0a99373ee7ebae
title: Text to Speech Action (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-text-to-speech.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-text-to-speech.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93d50f8f2b304529ce156791a228315900d4a1795baff5d6e0816e94f1dfde59
products:
  - Salesforce Platform
---

# Text to Speech Action (Beta)

Converts input text to spoken audio and returns the generated Base64-encoded audio output.

This action is available in API version 66.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v66.0/actions/standard/textToSpeech`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`inputText`|string|Required. The text to convert to voice.|
|`voiceSpeed`|string|Optional. Specifies the speed at which the generated speech is delivered. This parameter increases or decreases the playback speed of the spoken audio output.|
|`voiceStability`|string|Optional. Specifies the stability of the generated speech output. This parameter controls the consistency and variation in speech delivery. Higher values produce more uniform speech, while lower values result in greater expressive variation.|
|`voiceId`|string|Optional. Specifies the identifier of the voice used to generate spoken audio. This parameter controls the tone and characteristics of the generated speech output. To retrieve available voice IDs, send a GET request to the Text to Speech REST endpoint.|
|fileOutput|boolean|Optional. Specifies whether the response returns an audio file output instead of Base64-encoded audio. The default is false.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`convertedAudio`| |The generated audio output returned in Base64-encoded format based on the provided input text and voice settings.|

## Usage

**Sample Input**

This sample converts text input to Base64-encoded audio using the Text to Speech action.

```apex
{
  "inputs": [
    {
      "inputText": "Hello! How are you?",
      "voiceSpeed": "1",
      "voiceStability": "0.5",
      "voiceId": "Jbte7ht1CqapnZvc4KpK"
      "fileOutput": true
    }
  ]
}
```

If fileOutput is set to false or not specified, the response returns Base64-encoded audio output.

**Sample Output**

The response returns generated spoken audio as Base64-encoded audio data.

```apex
{
  "outputs": [
    {
      "audioFile": "<audio file output>",
      "contentType": "audio/mpeg"
    }
  ]
}
```

The response returns generated spoken audio as a file output when fileOutput is set to true.

