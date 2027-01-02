---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0beb2a65bca483aece329268768f89f2b26fa96df8138e364142202aceea84a0
title: AgentStatusInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-agentstatusinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-agentstatusinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: daaa83bad2f9af5dc521d7f6351e554ff38bb6dc45804cc6d7b70fba148e519e
products:
  - Service Cloud
---

# AgentStatusInfo

Represents the rep status.

## Constructor

`new AgentStatusInfo(param)`

## Functions Where Used

- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-base-publishevent.md)

## Parameters

| Field          | Type   | Description                                     |
| -------------- | ------ | ----------------------------------------------- |
| param          | object | Parameters associated with the rep status info. |
| param.statusId | string | The Salesforce status ID.                       |
