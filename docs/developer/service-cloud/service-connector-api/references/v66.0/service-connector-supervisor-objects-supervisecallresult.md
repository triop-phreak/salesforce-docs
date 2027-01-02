---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73d4c6dc625fb08aa7e581eac72bae4265e5e9e705ed2adbaa61a8df7f5fbbdd
title: SuperviseCallResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-supervisor-objects-supervisecallresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-objects-supervisecallresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 120490089f5f180df25db3aac84262502834c54c56b3efe02e387177f6bf0518
products:
  - Service Cloud
---

# SuperviseCallResult

Represents the result when supervising a call.

## Constructor

`new SuperviseCallResult(param)`

## Functions Where Used

- [`superviseCall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-api-supervisecall.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-base-publishevent.md)

## Parameters

| Field      | Type                                                | Description                |
| ---------- | --------------------------------------------------- | -------------------------- |
| param      | object                                              | The supervise call result. |
| param.call | [PhoneCall](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phonecall.md) | The call to be supervised. |
