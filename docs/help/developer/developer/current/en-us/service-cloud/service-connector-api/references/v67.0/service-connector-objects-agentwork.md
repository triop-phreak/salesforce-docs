---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4338337cee81ed3e199e074f45964db64346b950a8e8b14849529051815cf57
title: AgentWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-agentwork.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-agentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62d1e09ea5846e9fb872d53ae9ca060d1077d85230a359e3ad7ad527a21d2dda
products:
  - Service Cloud
---

# AgentWork

Represents information about the AgentWork record.

## Constructor

`new AgentWork(param)`

## Functions Where Used

- [`onAgentWork()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-onagentwork.md)

## Parameters

| Field            | Type   | Description                                                                                                                                             |
| ---------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param            | object | The parameters associated with the AgentWork record.                                                                                                    |
| param.workItemId | string | The unique ID of the associated MessagingSession record.                                                                                                |
| param.workId     | string | The unique ID of the AgentWork record.                                                                                                                  |
| param.workEvent  | enum   | The type of AgentWork event. Possible event type values from WORK_EVENT include: ACCEPTED, ASSIGNED, CLOSED, COMPLETED, DECLINED, PAUSED, and UNPAUSED. |
