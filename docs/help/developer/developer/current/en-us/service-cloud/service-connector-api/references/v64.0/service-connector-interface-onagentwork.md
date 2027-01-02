---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c44b48d33f1c3ca77f6e7f89eb237958d94e2079739d668a84890ec6ad4f6ca8
title: onAgentWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-onagentwork.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-onagentwork.html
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
