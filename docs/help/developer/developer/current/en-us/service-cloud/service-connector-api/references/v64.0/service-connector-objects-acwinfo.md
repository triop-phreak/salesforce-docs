---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1010f744ec572410b018c54a98bfc87623c9c01eca61f041f9d0e1524257a5ef
title: ACWInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-acwinfo.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-acwinfo.html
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
