---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 599ce89eaa15c6fbc13cf921231b715652e294f0e0f478569b5e1b6301ec8ffb
title: HangupResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-hangupresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-hangupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1ea8080d21f6182173db9177ec531dc657f850aefe0f60347bbf04c61948e1b
products:
  - Service Cloud
---

# HangupResult

Represents a result type for an ended call.

## Constructor

`new HangupResult(param)`

## Functions Where Used

- [`endcall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-endcall.md)

## Parameters

| Field       | Type                    | Description                                                                                               |
| ----------- | ----------------------- | --------------------------------------------------------------------------------------------------------- |
| param       | object                  | Parameters associated with the result.                                                                    |
| param.calls | Array.&lt;PhoneCall&gt; | One or more phone calls that ended. This value can be more than one when a rep ends the call or hangs up. |
