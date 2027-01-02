---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 837806642c49b62387e40215f0c4925ce49016ebfb0ff4ba9594d926a27b678e
title: HangupResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-hangupresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-hangupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4f847ba6fa8c792bfb0d1283d527333658928d24e9ba8b7baaf73b4712b0b3a
products:
  - Service Cloud
---

# HangupResult

Represents a result type for an ended call.

## Constructor

`new HangupResult(param)`

## Functions Where Used

- [`endcall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-endcall.md)

## Parameters

| Field       | Type   | Description                                                                                               |
| ----------- | ------ | --------------------------------------------------------------------------------------------------------- |
| param       | object | Parameters associated with the result.                                                                    |
| param.calls | Array  | One or more phone calls that ended. This value can be more than one when a rep ends the call or hangs up. |
