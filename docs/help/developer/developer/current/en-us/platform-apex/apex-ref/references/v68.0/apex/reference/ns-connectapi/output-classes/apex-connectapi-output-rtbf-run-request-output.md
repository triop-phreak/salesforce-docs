---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 192c8a27c6617e452eb37e3bc5860b762e1ad265d3d4707cd756a3e4098373ff
title: ConnectApi.RtbfRunRequestResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-rtbf-run-request-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-rtbf-run-request-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3388cc379234ad36ef14005eca247d4e26e7b46e75d8b43a04ca68ae400184ed
products:
  - Salesforce Platform
---

# ConnectApi.RtbfRunRequestResult

Result of executing a Right to Be Forgotten request.

| Property Name  | Type    | Description                                                                                               | Available Version |
| -------------- | ------- | --------------------------------------------------------------------------------------------------------- | ----------------- |
| `errorMessage` | String  | Error message if the request failed.                                                                      | 67.0              |
| `jobId`        | String  | The ID of the job created to process the request.                                                         | 67.0              |
| `requestType`  | String  | The type of RTBF request that was executed. Valid values are:<ul><li>`CRM`</li><li>`DATA_CLOUD`</li></ul> | 67.0              |
| `success`      | Boolean | Whether the request was executed successfully.                                                            | 67.0              |
