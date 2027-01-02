---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73e280a9813fd06f2607c0450a559dd55c75305ebf92dd505ee5addeea365144
title: Promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-promotion.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26704faee3d1491000c214c7b3cf5d23fd6ec7da0bf8b4194187a971459914d1
products:
  - Consumer Goods
---
# Promotion

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`EndDate`|Stores the last day of the promotion. Appears to the sales representative and limits offers to promotions that are valid on the visit date.|Yes|
|`IsActive`|Indicates whether the promotion is active. The system offers only active promotions to the sales representative.|Yes|
|`StartDate`|Stores the first day of the promotion. Appears to the sales representative and limits offers to promotions that already started.|Yes|

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`BusinessUnitId`|Limits promotions to the sales organization of the sales representative.|Yes|
|`DisplayName`|Stores the promotion slogan. Appears to the sales representative in visit activities, job lists, and the sales folder.|Yes|
|`Status`|Stores the status of the promotion. The system offers only committed promotions to the sales representative.|Yes|
|`UsageType`|Stores the kind of promotion. The system shows only trade promotions to sales representatives.|Yes|
