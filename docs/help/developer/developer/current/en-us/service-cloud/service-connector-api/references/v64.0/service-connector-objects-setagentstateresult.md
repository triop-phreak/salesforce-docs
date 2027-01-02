---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 242b0f91a23ee6a30a50bc9509388010767ac95ae3b761203a13ed2445440d4b
title: SetAgentStateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-setagentstateresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-setagentstateresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11fc0ab97453ca66924cc03da30a59ec3c412e7369e2fe0328576bf28fd1999d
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

This object extends [GenericResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-genericresult.md).
