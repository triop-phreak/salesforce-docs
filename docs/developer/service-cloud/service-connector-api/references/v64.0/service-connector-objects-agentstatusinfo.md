---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 921f2283bd6d1258bcfc569c99c5b2c4adcd1f1ff30d1ff1f75670d345122bfb
title: AgentStatusInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-agentstatusinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-agentstatusinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ffc2353820ddb4153e6c6582db499d8c9e34c52e6660d0566c5de5bca3cd731
products:
  - Service Cloud
---

# AgentStatusInfo

Represents the rep status.

## Constructor

`new AgentStatusInfo(param)`

## Functions Where Used

- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-base-publishevent.md)

## Parameters

| Field          | Type   | Description                                     |
| -------------- | ------ | ----------------------------------------------- |
| param          | object | Parameters associated with the rep status info. |
| param.statusId | string | The Salesforce status ID.                       |
