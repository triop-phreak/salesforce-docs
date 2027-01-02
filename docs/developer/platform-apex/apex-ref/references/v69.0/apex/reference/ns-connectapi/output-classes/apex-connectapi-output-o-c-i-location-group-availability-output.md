---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9857936e91cdedc6fae9dc231e93c490ef03a9a13017e4f8ee1872386e531419
title: ConnectApi.OCILocationGroupAvailabilityOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-location-group-availability-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-location-group-availability-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1f00f66b83978fdd17747774de377397ff45ffa2b027f69e3365b54e828c505
products:
  - Salesforce Platform
---

# ConnectApi.OCILocationGroupAvailabilityOutputRepresentation

A set of inventory availability data for one inventory location group.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`inventoryRecords`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCIInventoryRecord​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-inventory-record-output.md)>|A list of availability data for individual products. The data combines the quantities for all locations belonging to this location group.|51.0|
|`locationGroup​Identifier`|String|The identifier of the location group.|51.0|

