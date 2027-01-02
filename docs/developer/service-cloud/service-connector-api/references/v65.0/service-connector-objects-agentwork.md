---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ea20c19a7cb45d6dd446ba6a5a97ec991c09b621344f35b8a734df09e19b332
title: AgentWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-agentwork.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-agentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 007125683ddc4cda093a5add5470ab0dfd7c425cc1ae56f82d98580c7cc658cd
products:
  - Service Cloud
---

# AgentWork

Represents information about the AgentWork record.

## Constructor

`new AgentWork(param)`

## Functions Where Used

- [`onAgentWork()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-onagentwork.md)

## Parameters

| Field            | Type   | Description                                                                                                                                             |
| ---------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param            | object | The parameters associated with the AgentWork record.                                                                                                    |
| param.workItemId | string | The unique ID of the associated MessagingSession record.                                                                                                |
| param.workId     | string | The unique ID of the AgentWork record.                                                                                                                  |
| param.workEvent  | enum   | The type of AgentWork event. Possible event type values from WORK_EVENT include: ACCEPTED, ASSIGNED, CLOSED, COMPLETED, DECLINED, PAUSED, and UNPAUSED. |
