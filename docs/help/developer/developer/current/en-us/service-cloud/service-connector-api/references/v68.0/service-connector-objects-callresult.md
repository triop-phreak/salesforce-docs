---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 537d3df2e13fa74ae1686cadcf07cb8e2d6d041e835ff2d7ce72ae93ce08aac6
title: CallResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-callresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-callresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b39c41ae82e853bbae855ce72c31d85f6e6dc4b64eeefb2a4aa66262a9f1e62
products:
  - Service Cloud
---

# CallResult

Represents the result type for call-related functions.

## Constructor

`new CallResult(param)`

## Functions Where Used

- [`acceptCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-acceptcall.md)
- [`addParticipant()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-addparticipant.md)
- [`declineCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-declinecall.md)
- [`dial()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-dial.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.md)

## Parameters

| Field      | Type      | Description                                 |
| ---------- | --------- | ------------------------------------------- |
| param      | object    | Parameters associated with the call result. |
| param.call | PhoneCall | The call associated with this result.       |
