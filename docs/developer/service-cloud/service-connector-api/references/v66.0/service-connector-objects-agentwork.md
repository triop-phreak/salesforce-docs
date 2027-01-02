---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdf2838d806ba4b1d4dad6f219f36a9ea06d6e5acc8f427c2b7824ad9940fa46
title: AgentWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-agentwork.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-agentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92a6195c4b4322ef0c8dcb9da3a70dab8c5de061eeb20b399c69085351fa06b5
products:
  - Service Cloud
---

# AgentWork

Represents information about the AgentWork record.

## Constructor

`new AgentWork(param)`

## Functions Where Used

- [`onAgentWork()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-onagentwork.md)

## Parameters

| Field            | Type   | Description                                                                                                                                             |
| ---------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param            | object | The parameters associated with the AgentWork record.                                                                                                    |
| param.workItemId | string | The unique ID of the associated MessagingSession record.                                                                                                |
| param.workId     | string | The unique ID of the AgentWork record.                                                                                                                  |
| param.workEvent  | enum   | The type of AgentWork event. Possible event type values from WORK_EVENT include: ACCEPTED, ASSIGNED, CLOSED, COMPLETED, DECLINED, PAUSED, and UNPAUSED. |
