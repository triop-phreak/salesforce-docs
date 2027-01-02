---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92800c997b191b8e6b6b701a091b435590d094c303b0b06edc255cd071fe16d9
title: AgentWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-agentwork.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-agentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee5f82f0c81564997a36d0f8f6da811de2f906d65912e42bfaa3200d350dad8e
products:
  - Service Cloud
---

# AgentWork

Represents information about the AgentWork record.

## Constructor

`new AgentWork(param)`

## Functions Where Used

- [`onAgentWork()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-onagentwork.md)

## Parameters

| Field            | Type   | Description                                                                                                                                             |
| ---------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param            | object | The parameters associated with the AgentWork record.                                                                                                    |
| param.workItemId | string | The unique ID of the associated MessagingSession record.                                                                                                |
| param.workId     | string | The unique ID of the AgentWork record.                                                                                                                  |
| param.workEvent  | enum   | The type of AgentWork event. Possible event type values from WORK_EVENT include: ACCEPTED, ASSIGNED, CLOSED, COMPLETED, DECLINED, PAUSED, and UNPAUSED. |
