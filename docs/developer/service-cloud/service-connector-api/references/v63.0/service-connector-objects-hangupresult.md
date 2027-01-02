---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 987e003fc333c9f5cbde39d78f54ab6171d24eb8e01d32c019990c5cc73be92c
title: HangupResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-hangupresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-hangupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4ac8bbe8451495c2bf11ac7c3e02fd1a344f673c5f1e3f87ae4f2353aec06b3
products:
  - Service Cloud
---

# HangupResult

Represents a result type for an ended call.

## Constructor

`new HangupResult(param)`

## Functions Where Used

- [`endcall()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-endcall.md)

## Parameters

| Field       | Type                    | Description                                                                                                  |
| ----------- | ----------------------- | ------------------------------------------------------------------------------------------------------------ |
| param       | object                  | Parameters associated with the result.                                                                       |
| param.calls | Array.&lt;PhoneCall&gt; | One or more phone calls that ended. This value can be more than one when an agent ends the call or hangs up. |
