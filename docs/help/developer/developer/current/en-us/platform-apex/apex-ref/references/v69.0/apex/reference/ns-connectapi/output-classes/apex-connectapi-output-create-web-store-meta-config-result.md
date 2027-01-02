---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74019317622934826d501db0b5e48cd41f76032431acd7cfcb7d732f7aef6dd6
title: ConnectApi.CreateWebStoreMetaConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-create-web-store-meta-config-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-create-web-store-meta-config-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 179001a11b45a513a7c854b1add3740ada40a6bde77059685bcd529e5eaa0270
products:
  - Salesforce Platform
---

# ConnectApi.CreateWebStoreMetaConfiguration

Response for a Webstore Meta Config creation request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`status`|[`ConnectApi.SocialStatusRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-status-response.md)|Specifies whether the Webstore Meta Config entity was successfully created (`true`) or not (`false`).|64.0|
|`webStoreMetaConfig`|[`ConnectApi.WebStoreMetaConfig`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-web-store-meta-config.md)|Details of a webstore Meta configuration.|64.0|

