---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9448ac485dc3cb5313ce17943c8fb0cdbc774d3b7b95fceb24637128f1a0cb9
title: HangupResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-hangupresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-hangupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b92660f4c6a27e603408017049c0f20cc123579a1b6c719a0ebe68dbdc634143
products:
  - Service Cloud
---

# HangupResult

Represents a result type for an ended call.

## Constructor

`new HangupResult(param)`

## Functions Where Used

- [`endcall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-endcall.md)

## Parameters

| Field       | Type   | Description                                                                                               |
| ----------- | ------ | --------------------------------------------------------------------------------------------------------- |
| param       | object | Parameters associated with the result.                                                                    |
| param.calls | Array  | One or more phone calls that ended. This value can be more than one when a rep ends the call or hangs up. |
