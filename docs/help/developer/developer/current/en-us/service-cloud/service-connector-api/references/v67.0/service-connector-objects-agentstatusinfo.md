---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4f290d2b3238412c70a986a5a7aeb175a8f4d1770d095e1135c5840e8488fe5
title: AgentStatusInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-agentstatusinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-agentstatusinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9025d1eec0593ec00189e102cd2e1403b3a9d4eef876fca3d9c2da84b97c4668
products:
  - Service Cloud
---

# AgentStatusInfo

Represents the rep status.

## Constructor

`new AgentStatusInfo(param)`

## Functions Where Used

- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-base-publishevent.md)

## Parameters

| Field          | Type   | Description                                     |
| -------------- | ------ | ----------------------------------------------- |
| param          | object | Parameters associated with the rep status info. |
| param.statusId | string | The Salesforce status ID.                       |
