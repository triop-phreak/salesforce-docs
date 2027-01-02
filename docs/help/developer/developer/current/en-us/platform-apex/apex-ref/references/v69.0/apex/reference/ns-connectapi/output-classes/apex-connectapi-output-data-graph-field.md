---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f5f7969481a986a24445a0741d8cdb401c9ff0654c49d87a20ed64a445cdf96
title: ConnectApi.DataGraphField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-data-graph-field.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-data-graph-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e93c04671abc5a245e8e237c34b3cfbc6332d94daca8b67e890a68e16b7542f2
products:
  - Salesforce Platform
---

# ConnectApi.DataGraphField

Represents a field of a data graph.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`ciFieldType`|[`DaoObjectFieldTypeQueryEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapidaoobjectfieldtypequeryenum)|Type of the calculated insight field. <ul><li>`Dimension`</li><li>`Measure`</li><li>`ObjectTypeUnspecified`</li></ul>|59.0|
|`dataGraphFieldDevName`|String|Developer name of the field.|61.0|
|`dataType`|String|Data type of the field.|59.0|
|`developerName`|String|Developer name of the data graph.|59.0|
|`isProjected`|String|Indicates whether the field needs to be projected in output JSON (`true`) or not (`false`).|59.0|
|`keyCol`|String|Indicates whether the field is a primary key (`true`) or not (`false`).|59.0|
|`keyQualifierName`|String|Qualifier name of the key for the field.|59.0|
|`length`|String|Length of the field.|59.0|
|`lookupCol`|String|Lookup column for the field.|59.0|
|`usageTag`|String|Indicates whether the field represents a key qualifier field (`KEY_QUALIFIER`) or not (`NONE`).|59.0|

