---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc4129a7b74ac4888072da7af7bca2a7fc9b96bcb26bdb36faf6d5b7d9624f75
title: ConnectApi.FormInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-form.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-form.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67c604ebb60bdf9c703991e06cc3bc5be6fdb14b60abad8dba7c79121bb65d13
products:
  - Salesforce Platform
---

# ConnectApi.FormInput

Marketing integration form.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`formFieldsList`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​FormFieldInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-form-field.md)>|Fields for the marketing integration form.|Required|53.0|
|`formName`|String|Name of the marketing integration form.|Required|53.0|
|`member​Identification​Code`|String|The member identification code (MID) of the Marketing Cloud Engagement account associated with the form.|Required|53.0|

