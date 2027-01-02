---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 221859d13924f992523babb2efeee156caf4433dbdcd3eb738c21293021ad642
title: onAgentWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-onagentwork.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-onagentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cefca546288358ace23e2016721b5fbeb60821507bee06431898e05a785050c2
products:
  - Service Cloud
---

# onAgentWork

Send non-Voice related AgentWork events to the partner contact center.

## Signature

`onAgentWorkEvent(agentWork) → void`

## Parameters

| Field     | Type      | Description                                                                            |
| --------- | --------- | -------------------------------------------------------------------------------------- |
| agentWork | AgentWork | Information about the AgentWork record, including the work event type and work item ID |
