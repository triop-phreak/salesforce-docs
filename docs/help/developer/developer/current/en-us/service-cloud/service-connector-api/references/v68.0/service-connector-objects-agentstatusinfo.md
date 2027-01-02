---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e41cdc7e4298d2f045378121a301a147d8a1dbb66bb1eaf2dd81118c52c2c8df
title: AgentStatusInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-agentstatusinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-agentstatusinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b53ec9fcfae73642e74629e61350c0135eaae82e0dfa6c7a213fc0e66f360e1
products:
  - Service Cloud
---

# AgentStatusInfo

Represents the rep status.

## Constructor

`new AgentStatusInfo(param)`

## Functions Where Used

- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.md)

## Parameters

| Field          | Type   | Description                                     |
| -------------- | ------ | ----------------------------------------------- |
| param          | object | Parameters associated with the rep status info. |
| param.statusId | string | The Salesforce status ID.                       |
