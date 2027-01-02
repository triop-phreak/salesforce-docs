---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b8c2724a05b24c75a89330b9a245abf42d88deaaf9418c5029d39d022f3e341
title: ConnectApi.NewUserAudienceCriteriaInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-new-user-audience-criteria.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-new-user-audience-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b17b350482212d974c808d4f789705875ea3f7e1d7c7f4fc2fb35b378c73fd25
products:
  - Salesforce Platform
---

# ConnectApi.NewUserAudienceCriteriaInput

Criteria for the new members type of custom recommendation audience.

Subclass of [ConnectApi.AudienceCriteriaInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-audience-criteria.md).

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`value`|Double|The maximum number of days since a user became a site member. For example, if you specify `30`, anyone who became a site member in the last 30 days is included in the new members audience.|Required|36.0|

