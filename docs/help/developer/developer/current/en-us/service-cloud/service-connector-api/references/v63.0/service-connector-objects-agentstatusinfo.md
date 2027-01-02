---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acaf3b0ef9da9780c8b4ad6a017a42c2e3affc6bd73707b57fe32153a23d3a52
title: AgentStatusInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-agentstatusinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-agentstatusinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1564ac47392450ba4bc406f8ddd9a9c50db4251d8127e9c5b985b75b536c699f
products:
  - Service Cloud
---

# AgentStatusInfo

Represents the agent status.

## Constructor

`new AgentStatusInfo(param)`

## Functions Where Used

- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-base-publishevent.md)

## Parameters

| Field          | Type   | Description                                       |
| -------------- | ------ | ------------------------------------------------- |
| param          | object | Parameters associated with the agent status info. |
| param.statusId | string | The Salesforce status ID.                         |
