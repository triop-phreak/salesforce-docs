---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 412f33476d363018f9bb1b9d5b79b9efd226eac23eaab6aa9ac029c82b9818fa
title: Merchandising Section
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-merchandising-section.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-merchandising-section.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: edd474d1a542f57e5563d391cf015b5e620a7872a41379af7add70c79ce3d627
products:
  - Consumer Goods
---
# Merchandising Section

This object contains only new fields. No fields carry over from the Base Data Model.

## New fields

|Field|Usage|Required for Functionality|Base Data Model Object|Base Data Model Field|
|---|---|---|---|---|
|`Name`|Stores the name of the merchandising section.|Yes|In-Store Location|`Name`|
|`Account`|References the account where the merchandising section is located.|Yes|In-Store Location|Retail Store|
|`Description`|Stores the detailed description of the merchandising section.|Yes|In-Store Location|`Description`|
|`Start Date`|Specifies the start date of the merchandising section.|Yes||``|
|`End Date`|Specifies the end date of the merchandising section.|Yes||``|
|`Category`|Defines the category of the merchandising section.|Yes|In-Store Location|`Category`|
|`Subcategory`|Specifies the subcategory within the category of the merchandising section.||In-Store Location|`InStoreLocationType`|
|`Internal Organization Unit`|References the Internal Organization Unit that manages the merchandising section.|Yes||``|
|`Usage Type`|Specifies the usage type of the merchandising section.|Yes||``|
