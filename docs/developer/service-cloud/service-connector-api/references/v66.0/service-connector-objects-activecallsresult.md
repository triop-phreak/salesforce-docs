---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c431c6a42ad7f94aba9c9c4b4ea17368a8a63ab296e3f95eb2b742dc6a29ee0
title: ActiveCallsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-activecallsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-activecallsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f4ad7f94dd4b5754abc2beb8cdc5697fdfb13f0a4853f92056d114af3302bc2
products:
  - Service Cloud
---

# ActiveCallsResult

Represents the result when getting a list of active calls.

## Constructor

`new ActiveCallsResult(param)`

## Functions Where Used

- [`getActiveCalls()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-getactivecalls.md)

## Parameters

| Field             | Type                    | Description                            |
| ----------------- | ----------------------- | -------------------------------------- |
| param             | object                  | The hold toggle result.                |
| param.activeCalls | Array.&lt;PhoneCall&gt; | A list of phone calls that are active. |
