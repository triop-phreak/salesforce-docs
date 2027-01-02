---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d7d9cd851e3c427872a2163da4bcc7661006564f374e4ed9aebf20ff85cd618
title: Account Internal Organization Unit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-account-internal-organization-unit.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-account-internal-organization-unit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6b7b35fa54d6f98a199142d6f648a7a196cc662372ae213ab0e115780bcacfb
products:
  - Consumer Goods
---
# Account Internal Organization Unit

This object contains only new fields. No fields carry over from the Base Data Model.

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`AccountId`|References the customer that this sales organization data belongs to.|Yes|
|`BusinessPartnerMatchCode`|Stores the match code that searches for the customer.||
|`InternalOrganizationUnitId`|References the sales organization that the customer data applies to. Shows only the data of the sales organization of the sales representative.|Yes|
|`IsOutofStockDetected`|Indicates that the system detects an out-of-stock issue at the customer. Appears in the customer overview.||
|`IsProdtAvlCondDetected`|Indicates that the system detects a product availability or distribution issue at the customer. Appears in the customer overview.||
|`IsSalesRelevant`|Indicates whether the customer is relevant for sales.||
|`Priority`|Stores the customer priority, for example A or B. Appears as a gold, silver, or bronze medal and is used in pricing.||
|`TradeClass`|Stores the class of trade of the customer. Appears in customer views and is used in pricing.||
