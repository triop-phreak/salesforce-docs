---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43675370e512ad825e8ff26ad7a2e19384902fda880cdc79073fd7acc6c6f864
title: SupervisorHangupResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-supervisor-objects-supervisorhangupresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-supervisor-objects-supervisorhangupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84c33fa5918f9a49804732666e3226c41fd2ce7b784b0a74c7dfa5d7cb47b437
products:
  - Service Cloud
---

# SupervisorHangupResult

Represents a result type for an ended supervisor call.

## Constructor

`new SupervisorHangupResult(param)`

## Functions Where Used

- [`supervisorDisconnect()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-supervisor-api-supervisordisconnect.md)

## Parameters

| Field       | Type              | Description                            |
| ----------- | ----------------- | -------------------------------------- |
| param       | object            | Parameters associated with the result. |
| param.calls | Array.<PhoneCall> | One or more phone calls that ended.    |
