---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe5ea8b2d50728cfad943f8d38f9842bf4be4e9f87644025adf7971d253568da
title: MuteToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-mutetoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-mutetoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7377332558ca7f2def0ff4d48d82a6c266297875cb832030e9a23fbdafbeb09c
products:
  - Service Cloud
---

# MuteToggleResult

Represents the result when toggling the mute state for a call.

## Constructor

`new MuteToggleResult(param)`

## Functions Where Used

- [`mute()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-mute.md)
- [`unmute()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-unmute.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-base-publishevent.md)

## Parameters

| Field          | Type    | Description                                                                                                                                                                    |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| param          | object  | The mute toggle result.                                                                                                                                                        |
| param.isGlobal | boolean | Indicates whether a mute action is for a rep to mute a specific call participant, such as themself (`false`) or to mute everyone on the call (`true`). The default is `false`. |
| param.isMuted  | boolean | Indicates whether the call is muted.                                                                                                                                           |
