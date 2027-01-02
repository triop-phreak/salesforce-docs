---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b3338c5bbdc1bce907151ff393d8dabe6b2c19d2685f299de4d74e72fb23c63
title: ACWInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-acwinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-acwinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9e5b807030878d849cadf1c64bd65e6f47cc5c94afd02eb8617d930fa14a1f5
products:
  - Service Cloud
---

# ACWInfo

After-Conversation Work information passed with work-related events.

## Signature

`ACWInfo`

## Fields

| Field       | Type   | Description                                                                                     | Required |
| ----------- | ------ | ----------------------------------------------------------------------------------------------- | -------- |
| agentWorkId | string | The Salesforce AgentWork record ID.                                                             | Yes      |
| workItemId  | string | The work item ID (voice call or messaging session) associated with the after-conversation work. | Yes      |
