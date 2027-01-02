---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74019b5aae0bdf7ece23d20f08630b5fa3d55cbb8e5612a35eb54546d52f5d35
title: Download Provider Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-download-provider-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-download-provider-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 958de070d417f71e1428c961ffe30adeed32af37c5fe87ee3a407a8e64a8d189
products:
  - Life Sciences
---

# Download Provider Input

The request representation to download provider data using an external identifier.

## Properties

|Property Name|Type|Description|Required|Available Version|
|-------------|----|-----------|--------|-----------------|
|`country​Code`|String|The country code where the search was performed.|Required|66.0|
|`data​source`|String|The external data source, such as One Key.|Optional|66.0|
|`entity​Type`|String|The type of entity, such as individual or workplace.|Required|66.0|
|`external​Id`|String|The unique external ID from the search response.|Required|66.0|
|`in​Contract`|Boolean|Indicates whether the record is currently in contract.|Optional|66.0|

