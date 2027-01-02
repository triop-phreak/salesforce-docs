---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ab3dc5988f3a918aee8ca6e67a335805a3c1a20598900b5d411e93f487448c4
title: AudioDevicesResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-audiodevicesresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-audiodevicesresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b58cc3fcd425f255f226016f21daf2e59dbb0f42259aee2e7d48364ed7494bc
products:
  - Service Cloud
---

# AudioDevicesResult

Contains the list of audio devices (speaker and microphone) that are available to the browser.

## Signature

`AudioDevicesResult`

## Fields

| Field        | Type                | Description                                | Required |
| ------------ | ------------------- | ------------------------------------------ | -------- |
| audioDevices | Array.<AudioDevice> | The collection of available audio devices. | Yes      |
