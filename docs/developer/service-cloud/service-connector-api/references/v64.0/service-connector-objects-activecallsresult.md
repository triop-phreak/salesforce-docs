---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e4882a80fd173caa5fdf36410b1f991fe69ba5487e7aeb2b46b5f22c500f98e
title: ActiveCallsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-activecallsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-activecallsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5fa56db2f1f831a38880b2df317ef7b13695de48e23260890df1657168ef2051
products:
  - Service Cloud
---

# ActiveCallsResult

Represents the result when getting a list of active calls.

## Constructor

`new ActiveCallsResult(param)`

## Functions Where Used

- [`getActiveCalls()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-getactivecalls.md)

## Parameters

| Field             | Type              | Description                            |
| ----------------- | ----------------- | -------------------------------------- |
| param             | object            | The active calls result.               |
| param.activeCalls | Array.<PhoneCall> | A list of phone calls that are active. |
