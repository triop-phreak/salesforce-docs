---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 454036bb5a20e0137b82b06110483d29fa9f9117026a1227aca4fe77c6630790
title: SuperviseCallResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-supervisor-objects-supervisecallresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-supervisor-objects-supervisecallresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3486e69717887bfe777649e3fc57bc9c3eda2f0fed711b7462eecb403d93b6b7
products:
  - Service Cloud
---

# SuperviseCallResult

Represents the result when supervising a call.

## Constructor

`new SuperviseCallResult(param)`

## Functions Where Used

- [`superviseCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-supervisor-api-supervisecall.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-base-publishevent.md)

## Parameters

| Field      | Type      | Description                |
| ---------- | --------- | -------------------------- |
| param      | object    | The supervise call result. |
| param.call | PhoneCall | The call to be supervised. |
