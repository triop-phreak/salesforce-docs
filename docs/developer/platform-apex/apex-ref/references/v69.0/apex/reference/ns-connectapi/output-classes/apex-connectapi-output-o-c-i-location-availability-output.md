---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e34459f0738fb327a61632469de4194e50d5418bbae529bdeecf18ad8a1f97a
title: ConnectApi.OCILocationAvailabilityOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-o-c-i-location-availability-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-location-availability-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfca72c37dd5129ad5e633740213e9de72b29881d9c6db484944fdc83e1e8085
products:
  - Salesforce Platform
---

# ConnectApi.OCILocationAvailabilityOutputRepresentation

A set of inventory availability data for one inventory location.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`inventoryRecords`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​OCIInventoryRecord​OutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-o-c-i-inventory-record-output.md)>|A list of availability data for individual products at this location.|51.0|
|`locationIdentifier`|String|The identifier of the location.|51.0|

