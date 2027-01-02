---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7de34e3d5d30ea4031aa2a7661e3446fe84e7a3d6a5062395d2e35466a22a437
title: SupervisorHangupResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-supervisor-objects-supervisorhangupresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-supervisor-objects-supervisorhangupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7daec7eb66899d1ce708e911eb1eae09c97c3cfce2bd10e6f077648173740f63
products:
  - Service Cloud
---

# SupervisorHangupResult

Represents a result type for an ended supervisor call.

## Constructor

`new SupervisorHangupResult(param)`

## Functions Where Used

- [`supervisorDisconnect()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-supervisor-api-supervisordisconnect.md)

## Parameters

| Field       | Type   | Description                            |
| ----------- | ------ | -------------------------------------- |
| param       | object | Parameters associated with the result. |
| param.calls | Array  | One or more phone calls that ended.    |
