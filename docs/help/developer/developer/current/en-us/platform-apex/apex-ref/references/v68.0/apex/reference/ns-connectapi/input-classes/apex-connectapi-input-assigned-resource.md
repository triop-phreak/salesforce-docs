---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4487d7d1156b2e7e6cd6b08c6e06d3270033f5ccf9f877787310886a0248544e
title: ConnectApi.AssignedResourcesInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-assigned-resource.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-assigned-resource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e4c9342ac23b8e04a39f661c47cd5efb13c3f8667bf303dd0449b6b0afbb0fa
products:
  - Salesforce Platform
---

# ConnectApi.AssignedResourcesInput

Contains information about assigned resources for a service appointment.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`extendedFields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.ExtendedFieldInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-extended-field.md)>|Use to add values to any of the fields, including custom fields.|Optional|53.0|
|`isPrimaryResource`|Boolean|Indicates whether an assigned resource is a primary resource. For multi-resource appointments, only one resource can be a primary resource.|Optional|53.0|
|`isRequiredResource`|Boolean|Indicates whether an assigned resource is a required resource.|Optional|53.0|
|`serviceResourceId`|String|The ID of the service resource assigned to the service appointment.|Optional|53.0|

