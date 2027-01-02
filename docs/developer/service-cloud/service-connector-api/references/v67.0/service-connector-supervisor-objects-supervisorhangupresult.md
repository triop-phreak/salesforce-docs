---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e316d6a3a6d9c5274094a0988ea36872cc522dead9e90df8462f683636d5abbb
title: SupervisorHangupResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-supervisor-objects-supervisorhangupresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-supervisor-objects-supervisorhangupresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ac54c4d27364b1aa9ead23115bc338310a60f27f8fa351237a7164ee6d77099
products:
  - Service Cloud
---

# SupervisorHangupResult

Represents a result type for an ended supervisor call.

## Constructor

`new SupervisorHangupResult(param)`

## Functions Where Used

- [`supervisorDisconnect()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-supervisor-api-supervisordisconnect.md)

## Parameters

| Field       | Type   | Description                            |
| ----------- | ------ | -------------------------------------- |
| param       | object | Parameters associated with the result. |
| param.calls | Array  | One or more phone calls that ended.    |
