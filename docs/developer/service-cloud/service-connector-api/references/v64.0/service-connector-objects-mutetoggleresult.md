---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b27cf5a0b51ee635bd0bd1a4f2f8297bf15c87755f359cb872d25b629aaf97a3
title: MuteToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-mutetoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-mutetoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bed718fa56a1693c428209e6bbac4c4c8cf6b87c153dda82d77af9c350448952
products:
  - Service Cloud
---

# MuteToggleResult

Represents the result when toggling the mute state for a call.

## Constructor

`new MuteToggleResult(param)`

## Functions Where Used

- [`mute()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-mute.md)
- [`unmute()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-unmute.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-base-publishevent.md)

## Parameters

| Field          | Type    | Description                                                                                                                                                                    |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| param          | object  | The mute toggle result.                                                                                                                                                        |
| param.isGlobal | boolean | Indicates whether a mute action is for a rep to mute a specific call participant, such as themself (`false`) or to mute everyone on the call (`true`). The default is `false`. |
| param.isMuted  | boolean | Indicates whether the call is muted.                                                                                                                                           |
