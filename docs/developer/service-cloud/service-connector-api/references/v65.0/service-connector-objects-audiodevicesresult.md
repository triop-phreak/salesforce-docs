---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e67bbb692c34b870c42b659e794b5ea65919d77daa7c75e42ffb4c24783fb998
title: AudioDevicesResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-audiodevicesresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-audiodevicesresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c00e56e5e4a13c350f1e9657d6f615d3b41e07a7a3e1c19ddd56c42cfd9b3ce6
products:
  - Service Cloud
---

# AudioDevicesResult

Contains the list of audio devices (speaker and microphone) that are available to the browser.

## Signature

`AudioDevicesResult`

## Fields

| Field        | Type                      | Description                                | Required |
| ------------ | ------------------------- | ------------------------------------------ | -------- |
| audioDevices | Array.&lt;AudioDevice&gt; | The collection of available audio devices. | Yes      |
