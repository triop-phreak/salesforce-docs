---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caaaa301ce28fe63bb6525bb25e333cb3aab9e9e2f546c53815ea0b98b4f9193
title: AudioStatsElement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-audiostats.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-audiostats.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70e5e05761bd85f533fdc7f6aa9132d9401602a46c30892a9763350717e20e62
products:
  - Service Cloud
---

# AudioStatsElement

Represents audio stats element, which can include audio input channel stats and audio output channel stats.

## Constructor

`new AudioStatsElement(param)`

## Objects Where Used

- [`AudioStats`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-audiostatsgroup.md)

## Parameters

| Field                    | Type      | Description                             |
| ------------------------ | --------- | --------------------------------------- |
| param                    | object    | Parameters associated with this object. |
| param.inputChannelStats  | StatsInfo | The audio input channel stats info.     |
| param.outputChannelStats | StatsInfo | The audio output channel stats info.    |
