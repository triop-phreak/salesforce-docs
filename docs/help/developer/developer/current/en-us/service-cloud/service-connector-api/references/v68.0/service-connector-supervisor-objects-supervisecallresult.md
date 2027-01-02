---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 797685f86b6bd4ddc64506945d70b05c5a198d53bf21bbd8e35f808f6eacccb0
title: SuperviseCallResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-supervisor-objects-supervisecallresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-supervisor-objects-supervisecallresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95e4d25aee73d03d9f221083cd73f011e8633127bd915d9288c888b885c188b8
products:
  - Service Cloud
---

# SuperviseCallResult

Represents the result when supervising a call.

## Constructor

`new SuperviseCallResult(param)`

## Functions Where Used

- [`superviseCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-supervisor-api-supervisecall.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.md)

## Parameters

| Field      | Type      | Description                |
| ---------- | --------- | -------------------------- |
| param      | object    | The supervise call result. |
| param.call | PhoneCall | The call to be supervised. |
