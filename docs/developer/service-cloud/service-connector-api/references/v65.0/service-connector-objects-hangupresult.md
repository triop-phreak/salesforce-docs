---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0ed9cd37ea515ffdcf30634bd15d28ed71cc71ca2c3d5bab3aecdbe1d309913
title: HangupResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-hangupresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-hangupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fd3e015bf44730f967cccaf60275ec608ec55319b78058d1da854821028730b
products:
  - Service Cloud
---

# HangupResult

Represents a result type for an ended call.

## Constructor

`new HangupResult(param)`

## Functions Where Used

- [`endcall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-endcall.md)

## Parameters

| Field       | Type                    | Description                                                                                               |
| ----------- | ----------------------- | --------------------------------------------------------------------------------------------------------- |
| param       | object                  | Parameters associated with the result.                                                                    |
| param.calls | Array.&lt;PhoneCall&gt; | One or more phone calls that ended. This value can be more than one when a rep ends the call or hangs up. |
