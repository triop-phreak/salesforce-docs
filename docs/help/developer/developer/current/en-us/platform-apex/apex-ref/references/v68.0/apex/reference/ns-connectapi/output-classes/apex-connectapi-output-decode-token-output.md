---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbb5a27b313288979e2eb7fb1e6ae48798db87779c19c7994c566104d6ebdc53
title: ConnectApi.DecodeTokenResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-decode-token-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-decode-token-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1440592afbcc01df00e7e383fd7b7e1cda42dfe7e2822e310f411219e5f016a
products:
  - Salesforce Platform
---

# ConnectApi.DecodeTokenResult

Result of decoding a Preference Manager token.

| Property Name          | Type    | Description                                                                                                                                                                            | Available Version |
| ---------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `dataCloudTokenIdType` | String  | The Data Cloud token ID type (only present for DATACLOUDID tokens). Valid values are:<ul><li>`EMAIL`</li><li>`PHONE`</li><li>`ADDRESS`</li><li>`INDIVIDUAL`</li></ul>                  | 67.0              |
| `errorMessage`         | String  | The reason the token could not be decoded (present on failure).                                                                                                                        | 67.0              |
| `success`              | Boolean | Whether the token was decoded successfully.                                                                                                                                            | 67.0              |
| `tokenType`            | String  | The type of token (present on success). Valid values are:<ul><li>`STANDARD`</li><li>`EMAIL`</li><li>`UNIFIEDCONTACTPOINTID`</li><li>`DATACLOUDID`</li><li>`GLOBALPREFERENCE`</li></ul> | 67.0              |
| `tokenValue`           | String  | The original record ID, email, or contact point that was tokenized (present on success).                                                                                               | 67.0              |
