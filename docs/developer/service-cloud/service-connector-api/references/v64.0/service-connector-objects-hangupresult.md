---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7edea11f8a174159dee1787c91772eaf2bbcc68340f3b4f689fa9ef539851bf
title: HangupResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-hangupresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-hangupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ab0b88c046945a3095db0fb6cd23220c785a3df863fc128c3fb60e61277247f
products:
  - Service Cloud
---

# HangupResult

Represents a result type for an ended call.

## Constructor

`new HangupResult(param)`

## Functions Where Used

- [`endcall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-endcall.md)

## Parameters

| Field       | Type              | Description                                                                                               |
| ----------- | ----------------- | --------------------------------------------------------------------------------------------------------- |
| param       | object            | Parameters associated with the result.                                                                    |
| param.calls | Array.<PhoneCall> | One or more phone calls that ended. This value can be more than one when a rep ends the call or hangs up. |
