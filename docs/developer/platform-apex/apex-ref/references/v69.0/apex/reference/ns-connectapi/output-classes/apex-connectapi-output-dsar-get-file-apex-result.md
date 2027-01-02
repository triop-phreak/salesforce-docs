---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e8cdbe738a1245df116611fd79efe12d044b69eb3ae4e88975dd8a07a4664d4
title: ConnectApi.DsarGetFileApexResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-dsar-get-file-apex-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dsar-get-file-apex-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51a96a459ee870a907bc4a28fd46ff6b1b12e31ba78ab7a63da4e26317ff682e
products:
  - Salesforce Platform
---

# ConnectApi.DsarGetFileApexResult

Result of an Apex DSAR getFile request: either the inline JSON content or a download URL.

| Property Name | Type    | Description                                                                                                                                                                                                                         | Available Version |
| ------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `data`        | String  | The policy file's raw JSON text (an array of record objects, or a single error object for a failed file), returned inline when the file is 5 MB or smaller. Parse with JSON.deserializeUntyped(data). Null when isFileLink is true. | 67.0              |
| `downloadUrl` | String  | REST getFile endpoint to stream the file from when the file is larger than 5 MB. Null when isFileLink is false.                                                                                                                     | 67.0              |
| `isFileLink`  | Boolean | True when the file is larger than 5 MB: use downloadUrl instead of data.                                                                                                                                                            | 67.0              |
