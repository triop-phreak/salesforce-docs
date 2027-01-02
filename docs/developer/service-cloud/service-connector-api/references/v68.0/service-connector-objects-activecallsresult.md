---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccde18b57f4c148baf35f57f767a7f5670ba062713dea8f14f920af8570aa660
title: ActiveCallsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-activecallsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-activecallsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d72dca746eb1deaf52b45fae9e88418147214851bef379fa5a41dafabe038b50
products:
  - Service Cloud
---

# ActiveCallsResult

Represents the result when getting a list of active calls.

## Constructor

`new ActiveCallsResult(param)`

## Functions Where Used

- [`getActiveCalls()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getactivecalls.md)

## Parameters

| Field             | Type   | Description                            |
| ----------------- | ------ | -------------------------------------- |
| param             | object | The hold toggle result.                |
| param.activeCalls | Array  | A list of phone calls that are active. |
