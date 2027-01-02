---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bac57c0d550710b9a45207803961193632bcef8708b57e15933d425c63482ea3
title: ConnectApi.RecommendedObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-recommended-object.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recommended-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c69dc0678d1b33011a5eece198fd4537f01cdf545f994996cd942fcd9bb6ffa0
products:
  - Salesforce Platform
---

# ConnectApi.RecommendedObject

A recommended object, such as a custom or static recommendation.

Subclass of [ConnectApi.Actor](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actor.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`idOrEnum`|String|ID of a recommendation definition for a custom recommendation or the enum value `Today` for static recommendations that don’t have an ID (version 35.0 and later).|34.0|
|`motif`|[`ConnectApi.Motif`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-motif.md#connectapimotif)|Motif of the recommended object.|34.0|

