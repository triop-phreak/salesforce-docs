---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40f40d6770cb07b6dbc30727b862c5e67718eea58a031c432890afda70243e75
title: ConnectApi.BusObjInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-bus-obj.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-bus-obj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 775907a1f5712bd2529c330cc31c0657f304fc3e418f88dd37b0071625b0c80c
products:
  - Salesforce Platform
---

# ConnectApi.BusObjInputRepresentation

A business objective, or goal.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`associations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.BusObjAssociations​InputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-bus-obj-associations.md)>|List of business objective associations.|Optional|59.0|
|`description`|String|Description of the business objective.|Optional|59.0|
|`labelName`|String|Label name of the business objective.|Required|59.0|

