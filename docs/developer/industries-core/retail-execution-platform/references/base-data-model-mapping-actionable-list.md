---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59380f46f9ced7f96ff6c7d3b92b93458b55d6e3b7b56ada71b236f29b62ef6f
title: Actionable List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-actionable-list.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-actionable-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b954abd1d2f213ca2c29407c52d7e0aee2972fcb2577bdd5fb0080ffc040631e
products:
  - Consumer Goods
---
# Actionable List

## Existing fields

|Field|Usage|Required for Functionality|Base Data Model Object|Base Data Model Field|
|---|---|---|---|---|
|`Name`|Stores the name of the actionable list.|Yes|Retail Store Group|`Name`|
|`Description`|Stores the description of the actionable list.||Retail Store Group|`Description`|

## New fields

|Field|Usage|Required for Functionality|Notes|
|---|---|---|---|
|`ObjectName`|Specifies the object that the actionable list is created for.|Yes|For retail, the object is Account.|
|`Status`|Stores the status of the actionable list.||
|`ListStatus`|Stores the list status. The solution uses an actionable list in activity execution only when the value is Active.|Yes|Set the value to Active.|
