---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d923cf2714bf07cc8c11d8f57734cf7bde12ee36e1c79a81ebe8e39da3c8d2e5
title: ConnectApi.DsarExecuteInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-dsar-execute.md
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
