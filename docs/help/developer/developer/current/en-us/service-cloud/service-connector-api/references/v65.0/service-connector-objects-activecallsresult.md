---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b488673280c87895eea7c523593f33c24865d2121a8d0b92b411decd92a32f7
title: ActiveCallsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-activecallsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-activecallsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9271a7df4f7093ce156db85697156c58507a967e187cbd69b527942ea58f7dac
products:
  - Service Cloud
---

# ActiveCallsResult

Represents the result when getting a list of active calls.

## Constructor

`new ActiveCallsResult(param)`

## Functions Where Used

- [`getActiveCalls()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-getactivecalls.md)

## Parameters

| Field             | Type                    | Description                            |
| ----------------- | ----------------------- | -------------------------------------- |
| param             | object                  | The hold toggle result.                |
| param.activeCalls | Array.&lt;PhoneCall&gt; | A list of phone calls that are active. |
