---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 686e0a49eeae9edad8312abae12e677bd932880a73410b48af4d0240bfd0d716
title: ConnectApi.TargetLocationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-target-location.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-target-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20537875d0dd1b80a2a64b88b8dddd408ccd5f42beb6bd539c392e503b774281
products:
  - Salesforce Platform
---

# ConnectApi.TargetLocationInputRepresentation

A set of inventory locations that together can fulfill an order.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`locations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​LocationInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-location.md)>|A list of locations with information about their country and postal codes.|Required|51.0|

