---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c8cc4043dad6e97d74d8b6abf31b7275d7edcf7bddb25c5bf5c2e6e9edabb0f
title: SuperviseCallResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-supervisor-objects-supervisecallresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-objects-supervisecallresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e5248509e7e6669a95c95f20efb8c7377184a13c9e74681a17cb21f5c30ac04
products:
  - Service Cloud
---

# SuperviseCallResult

Represents the result when supervising a call.

## Constructor

`new SuperviseCallResult(param)`

## Functions Where Used

- [`superviseCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-api-supervisecall.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-base-publishevent.md)

## Parameters

| Field      | Type      | Description                |
| ---------- | --------- | -------------------------- |
| param      | object    | The supervise call result. |
| param.call | PhoneCall | The call to be supervised. |
