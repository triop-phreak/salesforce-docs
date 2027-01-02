---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbb77d5d5bf63a8e57db504576a19abfebce3c1ca1fb79b7f8e5b76ecb1646b9
title: ConnectApi.DsarExecuteOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-dsar-execute-output.md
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
