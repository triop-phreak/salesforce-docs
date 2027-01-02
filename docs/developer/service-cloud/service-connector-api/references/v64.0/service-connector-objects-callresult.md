---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d331b2a292bf187a8787fa19491412e00a6b4bf678df645bae7dc17ebc579de
title: CallResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-callresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-callresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 573a74e15d23cfdc1b93bfcf7fc7fba9484ff8e76ad397c2bcfff28ffed30eb1
products:
  - Service Cloud
---

# CallResult

Represents the result type for call-related functions.

## Constructor

`new CallResult(param)`

## Functions Where Used

- [`acceptCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-acceptcall.md)
- [`addParticipant()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-addparticipant.md)
- [`declineCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-declinecall.md)
- [`dial()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-dial.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-base-publishevent.md)

## Parameters

| Field      | Type      | Description                                 |
| ---------- | --------- | ------------------------------------------- |
| param      | object    | Parameters associated with the call result. |
| param.call | PhoneCall | The call associated with this result.       |
