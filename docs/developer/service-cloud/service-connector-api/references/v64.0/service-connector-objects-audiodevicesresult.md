---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f73409b9e8cf40f11972f0a91f9d560fcea5cbc0b913839ea9ed06f08a097cce
title: AudioDevicesResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-audiodevicesresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-audiodevicesresult.html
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
