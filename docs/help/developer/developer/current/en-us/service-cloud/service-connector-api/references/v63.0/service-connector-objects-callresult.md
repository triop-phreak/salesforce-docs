---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2678ec53b1858fe4b03ad9e2cb191371ae1322e18ba5ded4af32eab1ff8fd84f
title: CallResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-callresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-callresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0dd8538f9667488975e963093872e7c70b599e28321d1ef537ceeb497849f13
products:
  - Service Cloud
---

# CallResult

Represents the result type for call-related functions.

## Constructor

`new CallResult(param)`

## Functions Where Used

- [`acceptCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-acceptcall.md)
- [`addParticipant()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-addparticipant.md)
- [`declineCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-declinecall.md)
- [`dial()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-dial.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-base-publishevent.md)

## Parameters

| Field      | Type      | Description                                 |
| ---------- | --------- | ------------------------------------------- |
| param      | object    | Parameters associated with the call result. |
| param.call | PhoneCall | The call associated with this result.       |
