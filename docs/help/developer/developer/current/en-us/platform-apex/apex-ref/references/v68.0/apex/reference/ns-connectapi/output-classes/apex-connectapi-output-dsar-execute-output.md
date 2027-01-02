---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d18cee66803f0896ed808f0de3641cf7fa1d4af38af9338af2910d6978788029
title: ConnectApi.DsarExecuteOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-dsar-execute-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dsar-execute-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6bbb55b1b4934f12c40325b8107d07f6a6cbf6ed96412178d8f8d5855ed7b71
products:
  - Salesforce Platform
---

# ConnectApi.DsarExecuteOutput

Result of a DSAR execute request.

| Property Name  | Type                                                                                   | Description                                                | Available Version |
| -------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ----------------- |
| `errorMessage` | String                                                                                 | Error message when the execute request failed.             | 67.0              |
| `result`       | [`ConnectApi.DsarPolicyFileResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-dsar-policy-file-result.md) | Generated policy file handle for polling the async export. | 67.0              |
| `success`      | Boolean                                                                                | Whether the execute request succeeded.                     | 67.0              |
| `warnings`     | List\<String>                                                                          | Non-fatal warnings produced while processing the request.  | 67.0              |
