---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22d9cda792a0132b5906c9def5d7de38fc15ed48936d186b695fcabb539af832
title: ConnectApi.NonEntityRecommendation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-non-entity-recommendation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-non-entity-recommendation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a2e0341ce0302a77b13b9f66beacc4097f7ed2936b7a2da2421ba2f0fde140f
products:
  - Salesforce Platform
---

# ConnectApi.NonEntityRecommendation

A recommendation for a non-Salesforce entity, such as an application.

Subclass of [ConnectApi.AbstractRecommendation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-recommendation.md).

**important:** ConnectApi.NonEntityRecommendation isn’t used in version 34.0 and later. In version 34.0 and later, [ConnectApi.EntityRecommendation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-entity-recommendation.md) is used for all recommendations.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`displayLabel`|String|Localized label of the non-entity object.|32.0|
|`motif`|[`ConnectApi.Motif`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-motif.md)|Motif for the non-entity object.|32.0|

