---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f923f08b4dfad3868a612ca919c6357e243af1dd7b53745eba2a697e5913cf7d
title: ACWInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-acwinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-acwinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06f6149dcaea0882cf3a6cba4f5eeb0496471dd5534fbba4b75ca61fdb23dfe7
products:
  - Service Cloud
---

# ACWInfo

After-Conversation Work information passed with work-related events.

## Signature

`ACWInfo`

## Fields

| Field       | Type   | Description                                                                                     |
| ----------- | ------ | ----------------------------------------------------------------------------------------------- |
| agentWorkId | string | The Salesforce AgentWork record ID.                                                             |
| workItemId  | string | The work item ID (voice call or messaging session) associated with the after-conversation work. |
