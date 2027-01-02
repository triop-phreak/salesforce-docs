---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 330c53ec335dfae0a450a03406a8c963a639dda1471edd588d62c88c18ffc9ef
title: SetAgentStateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-setagentstateresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-setagentstateresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63f6bb61924e228a9e1e39759c173768b34e3fc0ff99c8647f56dbcbeac3d4ed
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

This object extends [GenericResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-genericresult.md).
