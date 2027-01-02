---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24f8b8e065449c6fd7e1c749015489095f71042ba4ff0b4791fd1ce0921198d0
title: ConnectApi.RankAverageDistanceInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-rank-average-distance.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-rank-average-distance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 837f22da02bf0ed88ba17db25a5fceda89519c90cab98b8b710d0db8daeb6638
products:
  - Salesforce Platform
---

# ConnectApi.RankAverageDistanceInputRepresentation

An order recipient’s geographic location and information about sets of inventory locations that can fulfill the order.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`deliveryCountryCode`|String|The country code of the order recipient.|Required|51.0|
|`deliveryPostalCode`|String|The postal code of the order recipient.|Required|51.0|
|`distanceUnit`|String|Specify `mi` or `km` to return average distances in miles or kilometers, respectively.| |51.0|
|`sortResult`|String|Specify `ASC` or `DESC` to rank the results by average shipping distance in ascending or descending order, respectively.| |51.0|
|`targetLocations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​TargetLocation​InputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-target-location.md)>|Each element is a set of inventory locations that can combine to fulfill the order.|At least one element is required|51.0|

