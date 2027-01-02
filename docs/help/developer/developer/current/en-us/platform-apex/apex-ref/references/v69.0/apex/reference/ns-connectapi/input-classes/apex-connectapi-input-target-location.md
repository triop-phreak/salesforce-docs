---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4322e01e14f5e658eadbf637cbc6e6a4f8bc7012cd349eadf702cfa7aba57e62
title: ConnectApi.TargetLocationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-target-location.md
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

