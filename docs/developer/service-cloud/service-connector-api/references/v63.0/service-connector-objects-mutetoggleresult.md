---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7c01901a3229409e1d288c8f5906ba507df20ae67ae7899e3f277b3755c967f
title: MuteToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-mutetoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-mutetoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49b64d734cebe8f5c4ba962af56a81754a96d2788d9160f2abce8750740d28bc
products:
  - Service Cloud
---

# MuteToggleResult

Represents the result when toggling the mute state for a call.

## Constructor

`new MuteToggleResult(param)`

## Functions Where Used

- [`mute()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-mute.md)
- [`unmute()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-unmute.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-base-publishevent.md)

## Parameters

| Field          | Type    | Description                                                                                                                                                                    |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| param          | object  | The mute toggle result.                                                                                                                                                        |
| param.isGlobal | boolean | Indicates whether a mute action is for a rep to mute a specific call participant, such as themself (`false`) or to mute everyone on the call (`true`). The default is `false`. |
| param.isMuted  | boolean | Indicates whether the call is muted.                                                                                                                                           |
