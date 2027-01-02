---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d2b400ea947b654b9cd0a86d7485608fbd43c4d5371ffbc6694c567986b4c60
title: ConnectApi.DataGraphRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-data-graph-relationship.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-data-graph-relationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c62d6b0359b541f492ead674b563c81a853bdc02b13dd7c8549ed6958fabfdeb
products:
  - Salesforce Platform
---

# ConnectApi.DataGraphRelationship

Represents the relationship of a field of the object data for the data graph.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`cardinality`|[`RelationshipCardinality`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirelationshipcardinality)|Cardinality of the relationship of a field for object data of the data graph. <ul><li>`CardinalityUnspecified`</li><li>`ManyToOne`</li><li>`OneToMany`</li><li>`OneToOne`</li></ul>|59.0|
|`fieldName`|String|Field name of the object data for the data graph.|59.0|
|`parentFieldName`|String|Parent field name of the object data for the data graph.|59.0|

