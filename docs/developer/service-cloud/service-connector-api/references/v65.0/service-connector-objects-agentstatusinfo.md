---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e683ea36551615ada9357a455b0dde0bb3432b8f7646b172d61b5629d36ac4b3
title: AgentStatusInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-agentstatusinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-agentstatusinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 300606fdb6c1073a0e0762d908553e2cd320ac79f63423033683b18dbf66aad7
products:
  - Service Cloud
---

# AgentStatusInfo

Represents the rep status.

## Constructor

`new AgentStatusInfo(param)`

## Functions Where Used

- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-base-publishevent.md)

## Parameters

| Field          | Type   | Description                                     |
| -------------- | ------ | ----------------------------------------------- |
| param          | object | Parameters associated with the rep status info. |
| param.statusId | string | The Salesforce status ID.                       |
