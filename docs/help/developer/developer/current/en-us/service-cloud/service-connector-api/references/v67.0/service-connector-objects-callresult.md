---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43c5ca8148853807c19938098c1ccfe947f0c8c11af8ef0a7d071d035cfb9b47
title: CallResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-callresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-callresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d56810aebeb97264bf409880f97430f33a14e1c5be2027244bd71d5056de7531
products:
  - Service Cloud
---

# CallResult

Represents the result type for call-related functions.

## Constructor

`new CallResult(param)`

## Functions Where Used

- [`acceptCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-acceptcall.md)
- [`addParticipant()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-addparticipant.md)
- [`declineCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-declinecall.md)
- [`dial()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-dial.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-base-publishevent.md)

## Parameters

| Field      | Type      | Description                                 |
| ---------- | --------- | ------------------------------------------- |
| param      | object    | Parameters associated with the call result. |
| param.call | PhoneCall | The call associated with this result.       |
