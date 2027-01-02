---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9526518137c59fab9e91d26ad5f6dd5db99cb3e3e27ed17f8d21f5a3b1158489
title: SetAgentStateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-setagentstateresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-setagentstateresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a8aa550d698b7fc8cd56338e1a2120794108a9cb78e678831e6c3a0f5e62f67
products:
  - Service Cloud
---

# SetAgentStateResult

Return value for setAgentStatus; indicates whether the status update succeeded and whether a follow-up sync is required. Used with Amazon Connect.

## Signature

`SetAgentStateResult`

## Fields

| Field              | Type    | Description                                                                                                                                                     |
| ------------------ | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| success            | boolean | Indicates whether the status change request succeeded.                                                                                                          |
| isStatusSyncNeeded | boolean | If `true`, Salesforce needs to perform a follow-up sync because the vendor’s agent state couldn’t be changed immediately (for example, the agent is on a call). |

This object extends [GenericResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-genericresult.md).
