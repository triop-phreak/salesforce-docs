---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d17371e57e2b49e2723ba8084bc1d17b3f6fbbb12e98435795717c06bbea54a3
title: Promotion Channel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-promotion-channel.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-promotion-channel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c3b473c3625e465f8fe0295bd88046d09ec28ff5377e54b4e569cfe98127824
products:
  - Consumer Goods
---
# Promotion Channel

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AccountId`|References the customer that the promotion is assigned to. Flags customers that have a promotion.|Yes|
|`PromotionId`|References the assigned promotion. Only active, committed trade promotions make a customer count as having a promotion.|Yes|
|`StartDate`|Stores the first day of the promotion assignment.|Yes|
|`EndDate`|Stores the last day of the promotion assignment.|Yes|

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`ActionableListId`|References a list of accounts that the promotion is assigned to, so that customers in the list also have the promotion.|Yes|
|`AssignmentType`|Stores the type of the promotion assignment.|Yes|
