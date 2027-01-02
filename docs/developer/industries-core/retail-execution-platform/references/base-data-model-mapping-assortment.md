---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9373dddfaa0961718eed071176f2de00defd672aa29b75ffad55e92351008b90
title: Assortment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-assortment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-assortment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4aea1a346c11a2709ccaadeebf7aae6a220a9ed6fb0e1ddbf5d10339f204030e
products:
  - Consumer Goods
---
# Assortment

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`Name`|Stores the name of the assortment.|Yes|
|`Description`|Stores the description of the assortment.|Yes|

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AssortmentSpecId`|Links the product list to its Assortment Specification.|Yes|
|`EndDate`|Stores the end of the period in which the product list is valid.|Yes|
|`IsClosedAssortment`|Limits the products that the customer can order to the products on the list. This setting is called a closed listing.||
|`StartDate`|Stores the start of the period in which the product list is valid.|Yes|
|`Type`|Distinguishes authorization lists from product lists that are tied to a visit type, which contain historic survey products.|Yes|
|`VisitSpecId`|Links the product list to a visit type, so that its historic products appear in surveys for that visit.||
