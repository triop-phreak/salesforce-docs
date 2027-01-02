---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cebb57dc87ec1af2ba0243d7ac4e20a72c8ef43cdf946cd57e3f6bf84a67a992
title: ConnectApi.RecencyCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-recency-criteria.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-recency-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d715dee0778294eb1318b3ed937a44906e744dec29cef42c6a202cafcdbafb55
products:
  - Salesforce Platform
---

# ConnectApi.RecencyCriteria

Represents recency criteria of the object data for a data graph.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`fieldName`|String|API name of the field to which recency criteria is applied.|59.0|
|`value`|String|Value of the recency criteria.|59.0|
|`valueType`|String|Type of value for the recency criteria. Valid values are `time` and `record`.|59.0|
|`valueUnit`|String|Unit of measure for the recency criteria. For a value of type `time`, the valid value is `DAY`. For a value of type `record`, the valid value is `RECORD`.|59.0|

