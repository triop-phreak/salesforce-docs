---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e993e1e229f669a180d472222fe390be5197fef6ede41a02ceb0e51b0d97090
title: Store Assortment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-store-assortment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-store-assortment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aaf3926dd347bce5d959dc3bbc30d49d202b3687ccac11c00617cafcf4f7eeb
products:
  - Consumer Goods
---
# Store Assortment

## Existing fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AccountId`|References the store or customer that the assortment is assigned to, so that the system uses only the assortments of that customer.|Yes|
|`AssortmentId`|References the assortment that is assigned to the store. Authorized products come only from the assortments that are assigned to the store.|Yes|
|`EndDate`|Stores the last day when the assignment is valid. The visit product list uses only assortments that are still valid on the visit date.|Yes|
|`StartDate`|Stores the first day when the assignment is valid. The visit product list uses only assortments that already started on the visit date.|Yes|

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AssignmentType`|Stores the type of the assignment between the store and the assortment.|Yes|
