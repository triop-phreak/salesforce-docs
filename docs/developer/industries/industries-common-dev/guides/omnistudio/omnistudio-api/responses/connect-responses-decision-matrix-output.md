---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5227f81068de7d4864c2b721fc44e165adcd2d644af6f6ecd22ae4651b60db7c
title: Decision Matrix Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-decision-matrix-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-matrix-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4b398d695f769213712e392564bbbded80e63e63b8604758019440abbcdf1fd
products:
  - Industry Solutions
---

# Decision Matrix Output

Output representation the action performed on a decision matrix version.

| Property Name | Type     | Description                                         | Filter Group and Version | Available Version |
| ------------- | -------- | --------------------------------------------------- | ------------------------ | ----------------- |
| `errorFileId` | String   | The ID of the error file containing failed records. | Small, 53.0              | 53.0              |
| `errors`      | String[] | The request response error.                         | Small, 53.0              | 53.0              |
| `message`     | String   | The request response message.                       | Small, 53.0              | 53.0              |
| `success`     | Boolean  | Indicates whether the request is successful.        | Small, 53.0              | 53.0              |
