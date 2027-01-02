---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0071e77cece5455172c84dbc2eead758c4c8b7bd8e402bdb52647ee115a94b62
title: ConnectApi.DsarExecuteInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-dsar-execute.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-dsar-execute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a74b397e80e6d115b83445a7cb897a7cf08bb8bd43aabe926bd18571dfcb2a6f
products:
  - Salesforce Platform
---

# ConnectApi.DsarExecuteInput

DSAR execute input representation.

| Property        | Type   | Description                                           | Required or Optional | Available Version |
| --------------- | ------ | ----------------------------------------------------- | -------------------- | ----------------- |
| `dataSubjectId` | String | ID of the data subject whose data is being requested. | Required             | 67.0              |
| `policyName`    | String | DeveloperName of the DSAR policy to execute.          | Required             | 67.0              |
