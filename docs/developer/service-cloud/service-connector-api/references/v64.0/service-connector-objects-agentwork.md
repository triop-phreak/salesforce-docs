---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fd1a5133abfa1af62ac10e3166b9a78645e4179b9ef070bffa2fdbb6d332237
title: AgentWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-agentwork.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-agentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2859b67dc18300e99cf7f63aa58972ba19fc49297ff8e742445f792487017f9c
products:
  - Service Cloud
---

# AgentWork

Represents information about the AgentWork record.

## Constructor

`new AgentWork(param)`

## Functions Where Used

- [`onAgentWork()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-onagentwork.md)

## Parameters

| Field            | Type   | Description                                                                                                                                             |
| ---------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| param            | object | The parameters associated with the AgentWork record.                                                                                                    |
| param.workItemId | string | The unique ID of the associated MessagingSession record.                                                                                                |
| param.workId     | string | The unique ID of the AgentWork record.                                                                                                                  |
| param.workEvent  | enum   | The type of AgentWork event. Possible event type values from WORK_EVENT include: ACCEPTED, ASSIGNED, CLOSED, COMPLETED, DECLINED, PAUSED, and UNPAUSED. |
