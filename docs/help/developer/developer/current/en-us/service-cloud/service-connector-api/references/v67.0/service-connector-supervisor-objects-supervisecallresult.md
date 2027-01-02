---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 475b8ea107121fbdd13784f0a67fc95eafe3a97890f5ee782bcc107fe8c9a28e
title: SuperviseCallResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-supervisor-objects-supervisecallresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-supervisor-objects-supervisecallresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da3baf77e979b286c0f284377b3050be475bd816b7ce0385fc466733f97a6cec
products:
  - Service Cloud
---

# SuperviseCallResult

Represents the result when supervising a call.

## Constructor

`new SuperviseCallResult(param)`

## Functions Where Used

- [`superviseCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-supervisor-api-supervisecall.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-base-publishevent.md)

## Parameters

| Field      | Type      | Description                |
| ---------- | --------- | -------------------------- |
| param      | object    | The supervise call result. |
| param.call | PhoneCall | The call to be supervised. |
