---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5891bb6b39f9d3345e3a675d8f63179d26d90eabe0c9e17f32909a95f3d3c31
title: SupervisorHangupResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-supervisor-objects-supervisorhangupresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-objects-supervisorhangupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb0465855ff1cb0fb6f24bc9bff056f6f25e703091cc936cabe67c466a48ac70
products:
  - Service Cloud
---

# SupervisorHangupResult

Represents a result type for an ended supervisor call.

## Constructor

`new SupervisorHangupResult(param)`

## Functions Where Used

- [`supervisorDisconnect()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-supervisor-api-supervisordisconnect.md)

## Parameters

| Field       | Type                    | Description                            |
| ----------- | ----------------------- | -------------------------------------- |
| param       | object                  | Parameters associated with the result. |
| param.calls | Array.&lt;PhoneCall&gt; | One or more phone calls that ended.    |
