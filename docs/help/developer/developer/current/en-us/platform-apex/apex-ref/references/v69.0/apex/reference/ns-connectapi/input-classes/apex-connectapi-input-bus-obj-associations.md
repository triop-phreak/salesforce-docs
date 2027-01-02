---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba2fa514949343ac4cae23a25fad7225077ab381a1a7ff7a58b949537a4665f5
title: ConnectApi.BusObjAssociationsInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-bus-obj-associations.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-bus-obj-associations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f3a9d14d7f49b3bcebd9a2146b689e4f2367c361275ff5cd9a2b18e6737f030
products:
  - Salesforce Platform
---

# ConnectApi.BusObjAssociationsInputRepresentation

Business objective association.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`id`|String|Association ID for the business objective, or goal.|Required|59.0|
|`type`|[`ConnectApi.​GoalDefinition​CategoryEnum`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigoaldefinitioncategoryenum)|Definition category of the business objective, or goal. Values are:<ul><li>`Webstore`</li></ul>|Required|59.0|

