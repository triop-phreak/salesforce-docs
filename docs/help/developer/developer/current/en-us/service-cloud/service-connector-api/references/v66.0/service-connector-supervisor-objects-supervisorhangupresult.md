---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47ee126f9d93f60cffc1f90ffcc742c5cdbe18d84ade7decb1c7170c88c614f8
title: SupervisorHangupResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-supervisor-objects-supervisorhangupresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-objects-supervisorhangupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 029c2a3e6c7fe816ceffc7791941db7729ff5a44172898ac5863801fca45dc51
products:
  - Service Cloud
---

# SupervisorHangupResult

Represents a result type for an ended supervisor call.

## Constructor

`new SupervisorHangupResult(param)`

## Functions Where Used

- [`supervisorDisconnect()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-supervisor-api-supervisordisconnect.md)

## Parameters

| Field       | Type                    | Description                            |
| ----------- | ----------------------- | -------------------------------------- |
| param       | object                  | Parameters associated with the result. |
| param.calls | Array.&lt;PhoneCall&gt; | One or more phone calls that ended.    |
