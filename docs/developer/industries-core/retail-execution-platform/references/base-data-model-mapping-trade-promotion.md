---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af0de2915c92440be4f057046189acf714e52a5b3cc7167ea7ac3a47b366d945
title: Trade Promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-trade-promotion.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-trade-promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96a2ace9da7e2f4fb6c2b20ca6d522de9beafba1a9bfc28a418649d69083a63a
products:
  - Consumer Goods
---
# Trade Promotion

This object contains only new fields. No fields carry over from the Base Data Model.

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`PromotionId`|References the promotion that the trade promotion belongs to. Counts the active promotions per customer.|Yes|
|`TradePromotionSpecId`|References the Trade Promotion Specification, which is the template of the trade promotion. It specifies whether the promotion appears in the visit.|Yes|
|`CommitDate`|Stores the date when the trade promotion is committed.||
|`GroupText`|Stores the text that groups promotions together on the trade calendar.||
|`InstoreStartDate`|Stores the start date of the period when the promotion actively runs in the store and consumers can purchase the products.||
|`InstoreEndDate`|Stores the end date of the period when the promotion actively runs in the store and consumers can purchase the products.||
