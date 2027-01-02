---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d1f592a63efa446e83ce5b163b3c28633ed54bc8b7bdb02f3b73afca8e56cc3
title: SupervisorHangupResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-supervisor-objects-supervisorhangupresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-supervisor-objects-supervisorhangupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a97061406189e5520557f51d8f5f4e34437bdb59e01ec507fd8a15e6fef86202
products:
  - Service Cloud
---

# SupervisorHangupResult

Represents a result type for an ended supervisor call.

## Constructor

`new SupervisorHangupResult(param)`

## Functions Where Used

- [`supervisorDisconnect()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-supervisor-api-supervisordisconnect.md)

## Parameters

| Field       | Type                    | Description                            |
| ----------- | ----------------------- | -------------------------------------- |
| param       | object                  | Parameters associated with the result. |
| param.calls | Array.&lt;PhoneCall&gt; | One or more phone calls that ended.    |
