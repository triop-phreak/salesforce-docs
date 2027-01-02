---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb72395b59dd469486ea047a00326d8cd85e6e070d7900a9ba43f58833a1c2d7
title: ActiveCallsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-activecallsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-activecallsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83120dd53fc9c03d7faf271bf4c387abb8794874aa8c9bf109170d76f8ce1903
products:
  - Service Cloud
---

# ActiveCallsResult

Represents the result when getting a list of active calls.

## Constructor

`new ActiveCallsResult(param)`

## Functions Where Used

- [`getActiveCalls()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-getactivecalls.md)

## Parameters

| Field             | Type                    | Description                            |
| ----------------- | ----------------------- | -------------------------------------- |
| param             | object                  | The active calls result.               |
| param.activeCalls | Array.&lt;PhoneCall&gt; | A list of phone calls that are active. |
