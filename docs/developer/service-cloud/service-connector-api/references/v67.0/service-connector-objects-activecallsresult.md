---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c5e273f1eaa6952c2da5ca23fde36291624722ab11ca5bb16798271a8a30d46
title: ActiveCallsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-activecallsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-activecallsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9daa30c3eacc7eea4052feebddaa75b7de83a5f3840f04253a85fdb7877100da
products:
  - Service Cloud
---

# ActiveCallsResult

Represents the result when getting a list of active calls.

## Constructor

`new ActiveCallsResult(param)`

## Functions Where Used

- [`getActiveCalls()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-getactivecalls.md)

## Parameters

| Field             | Type   | Description                            |
| ----------------- | ------ | -------------------------------------- |
| param             | object | The hold toggle result.                |
| param.activeCalls | Array  | A list of phone calls that are active. |
