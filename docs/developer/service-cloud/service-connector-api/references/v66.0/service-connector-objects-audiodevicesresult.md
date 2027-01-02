---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ca739badea16802e30ae150f6378b946093274dfc390d1a0629fdb566216496
title: AudioDevicesResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-audiodevicesresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-audiodevicesresult.html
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
