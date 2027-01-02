---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae993c82991fb1794e80f01d825c9e7d22cbac6b569606869e1b8713b6a7c8ff
title: CallResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-callresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-callresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac50120b8fe4937f8eff5f51def6b5225a8150d3675d2b3786de4fe8045414f4
products:
  - Service Cloud
---

# CallResult

Represents the result type for call-related functions.

## Constructor

`new CallResult(param)`

## Functions Where Used

- [`acceptCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-acceptcall.md)
- [`addParticipant()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-addparticipant.md)
- [`declineCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-declinecall.md)
- [`dial()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-dial.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-base-publishevent.md)

## Parameters

| Field      | Type      | Description                                 |
| ---------- | --------- | ------------------------------------------- |
| param      | object    | Parameters associated with the call result. |
| param.call | PhoneCall | The call associated with this result.       |
