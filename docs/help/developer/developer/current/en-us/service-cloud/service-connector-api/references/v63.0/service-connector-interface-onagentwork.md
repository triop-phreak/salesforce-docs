---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 501452da1b43db57dd512371098fc982956e1246b8903c11500a01a7be0c4325
title: onAgentWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-interface-onagentwork.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-onagentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6942db2e56afd57a9382cbaa7b28ca32d67bbedad8ca3de4ec3bebf4a9da6c7
products:
  - Service Cloud
---

# onAgentWork

Send non-Voice related AgentWork events to the partner contact center.

## Signature

`onAgentWorkEvent(agentWork) → void`

## Parameters

| Field     | Type      | Description                                                                             |
| --------- | --------- | --------------------------------------------------------------------------------------- |
| agentWork | AgentWork | Information about the AgentWork record, including the work event type and work item ID. |
