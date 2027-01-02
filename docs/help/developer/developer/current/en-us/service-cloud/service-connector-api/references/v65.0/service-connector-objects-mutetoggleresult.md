---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4319391c24cea0ee14cf9f2616e809e43e05417420bfae2bfd9392bc3c10287f
title: MuteToggleResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-mutetoggleresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-mutetoggleresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b46016dba8c23ea80bb6355d14bf4a6b47ae550a9955712727487e3fc153b85
products:
  - Service Cloud
---

# MuteToggleResult

Represents the result when toggling the mute state for a call.

## Constructor

`new MuteToggleResult(param)`

## Functions Where Used

- [`mute()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-mute.md)
- [`unmute()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-unmute.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-base-publishevent.md)

## Parameters

| Field          | Type    | Description                                                                                                                                                                    |
| -------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| param          | object  | The mute toggle result.                                                                                                                                                        |
| param.isGlobal | boolean | Indicates whether a mute action is for a rep to mute a specific call participant, such as themself (`false`) or to mute everyone on the call (`true`). The default is `false`. |
| param.isMuted  | boolean | Indicates whether the call is muted.                                                                                                                                           |
