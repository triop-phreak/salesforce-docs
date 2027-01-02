---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a0561cbb55f24ea979adba834098bf9e0ac9ec86d3788f669aab3100d51f7ae
title: SetAgentStateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-setagentstateresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-setagentstateresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 406ab4ef08473f81eebbbf364594e666f7a6436ec55235ba0c327cfbea296b89
products:
  - Service Cloud
---

# SetAgentStateResult

Return value for setAgentStatus; indicates whether the status update succeeded and whether a follow-up sync is required. Used with Amazon Connect.

## Signature

`SetAgentStateResult`

## Fields

| Field              | Type    | Description                                                                                                                                                     | Required                |
| ------------------ | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| success            | boolean | Indicates whether the status change request succeeded.                                                                                                          | Yes                     |
| isStatusSyncNeeded | boolean | If `true`, Salesforce needs to perform a follow-up sync because the vendor’s agent state couldn’t be changed immediately (for example, the agent is on a call). | No (defaults to `true`) |

This object extends [GenericResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-genericresult.md).
