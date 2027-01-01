---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6da38c7159f570ae90f663a93c24dd5ff827b1c18568f85643c8c2d31f4dbcd9
title: VoiceManager::launchSpeechToTextAsync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_voicemanager_launchsttasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_voicemanager_launchsttasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4125cf3ff1df48627225974bbe53d566e298d21d583b50d90c53fdcf9aa8e1f0
description: Launches the Speech-to-Text user interface in the mobile app allowing users to start speech recognition manually.
products:
  - Consumer Goods
release: "264"
---
# VoiceManager::launchSpeechToTextAsync

Launches the Speech-to-Text user interface in the mobile app allowing users to start speech recognition manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

## Parameters

This method takes a single object as a parameter. The object can include these optional parameters:

- `titleLabelId`: Optional. The string ID of the title label to display in the speech user interface.
- `infoTextHeaderLabelId`: Optional. The string ID of the info or help text header displayed in the speech interface.
- `infoTextBodyLabelId`: Optional. The string ID of the info or help text body displayed in the speech interface.
- `maxDurationSec`: Integer, optional. Maximum speech duration in seconds. Stops automatically when exceeded. Default is 180 seconds (3 minutes). Allowed range: 1 – 180 seconds.
- `silenceTimeoutSec`: Number, optional. Continuous silence duration (in seconds) after which transcription stops automatically. Default is 15 seconds. Allowed range: 1 – 30 seconds.

## Returns

`Promise`: The method returns a promise that resolves on success and rejects on error or cancellation.

Resolves with: A JSON object containing:

- `status` (enum) = SPEECH\_RECOGNITION\_STATUS.SUCCESS
- `text` (string): The transcribed speech text.

Rejects with: A JSON object containing one of these:

- On error:
    - `status` (enum) = SPEECH\_RECOGNITION\_STATUS.ERROR
    - `error` (object): Error details.
- On cancellation:
    - `status` (enum) = SPEECH\_RECOGNITION\_STATUS.CANCELLED

![Sample Code](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Sample Code

Here are a few sample definitions for using the `launchSpeechToTextAsync` method:

Sample GET request:

```
VoiceManager.launchSpeechToTextAsync({
    titleLabelId: ’Start Recording’,
    infoTextHeaderLabelId: ’Recording Information’,
    infoTextBodyLabelId: ’Click to start recording your speech.’,
    maxDurationSec: 120,
    silenceTimeoutSec: 10
    })
    .then(response => {
    console.log(’Transcription successful:’, response.text);
    })
    .catch(error => {
    console.error(’Transcription failed:’, error);
    });
```

Sample POST request:

```
VoiceManager.launchSpeechToTextAsync({
    titleLabelId: ’Start Recording’,
    infoTextHeaderLabelId: ’Recording Information’,
    infoTextBodyLabelId: ’Click to start recording your speech.’,
    maxDurationSec: 180,
    silenceTimeoutSec: 15
    })
    .then(response => {
    console.log(’Transcription successful:’, response.text);
    })
    .catch(error => {
    console.error(’Transcription failed:’, error);
    });
```