---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c4b7347d366df6b25070493b4e0274f7fec7391fada506f6ed4f41dab1da103c
title: CallResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-callresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-callresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 648125a17ceba5d265cb7748d1c4046e9bb11a5d1269fe3f69c44e735e5cf90f
products:
  - Service Cloud
---

# CallResult

Represents the result type for call-related functions.

## Constructor

`new CallResult(param)`

## Functions Where Used

- [`acceptCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-acceptcall.md)
- [`addParticipant()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-addparticipant.md)
- [`declineCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-declinecall.md)
- [`dial()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-dial.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-base-publishevent.md)

## Parameters

| Field      | Type                                                | Description                                 |
| ---------- | --------------------------------------------------- | ------------------------------------------- |
| param      | object                                              | Parameters associated with the call result. |
| param.call | [PhoneCall](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phonecall.md) | The call associated with this result.       |
