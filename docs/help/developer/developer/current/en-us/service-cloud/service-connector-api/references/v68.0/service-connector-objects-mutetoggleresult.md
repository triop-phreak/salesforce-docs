---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81152b031de3f449e195193db42226942e2ba02fb0c375190514deaa145715c2
title: MuteToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-mutetoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-mutetoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf84b66aa9b8ae2731f08637b4180a68af7ebfa1e58933de4c21609e2d71c14b
products:
  - Service Cloud
---

# MuteToggleResult

Represents the result when toggling the mute state for a call.

## Constructor

`new MuteToggleResult(param)`

## Functions Where Used

- [`mute()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-mute.md)
- [`unmute()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-unmute.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.md)

## Parameters

| Field          | Type    | Description                                                                                                                                                                    |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| param          | object  | The mute toggle result.                                                                                                                                                        |
| param.isGlobal | boolean | Indicates whether a mute action is for a rep to mute a specific call participant, such as themself (`false`) or to mute everyone on the call (`true`). The default is `false`. |
| param.isMuted  | boolean | Indicates whether the call is muted.                                                                                                                                           |
