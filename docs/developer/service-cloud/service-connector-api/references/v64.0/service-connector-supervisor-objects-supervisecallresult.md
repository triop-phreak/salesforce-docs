---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce3f078cb737f8377f60fd02cd1f3c6ba60696be3c43f16a5b6d124e5de15d94
title: SuperviseCallResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-supervisor-objects-supervisecallresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-supervisor-objects-supervisecallresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e12ae1c2aec9d518cffb0547e875777737693ee0666a9ce69653695552a03e3d
products:
  - Service Cloud
---

# SuperviseCallResult

Represents the result when supervising a call.

## Constructor

`new SuperviseCallResult(param)`

## Functions Where Used

- [`superviseCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-supervisor-api-supervisecall.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-base-publishevent.md)

## Parameters

| Field      | Type      | Description                |
| ---------- | --------- | -------------------------- |
| param      | object    | The supervise call result. |
| param.call | PhoneCall | The call to be supervised. |
