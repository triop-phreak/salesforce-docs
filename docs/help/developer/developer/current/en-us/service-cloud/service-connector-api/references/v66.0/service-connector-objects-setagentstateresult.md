---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8911aabe01b38f01e660a6c07bd21aed45f4565b1adfd7c05d6f4aeb1d59351
title: SetAgentStateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-setagentstateresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-setagentstateresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf0ce2b7c5f4a2d62fb3a71ac14e08b0e8ff4477e3570053fb6782ad3bb7adf9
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

This object extends [GenericResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-genericresult.md).
