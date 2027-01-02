---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b8656dee01854c4d50cc6c2387ffe9e7d95b85ec3cfbaeec9e60bbcb542c212
title: Tax Filing Line Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-tax-filing-line-item.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-filing-line-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9250284b7e06aab53556c3c34daaa18234401d4d5d90d10fb0b5b3fddaed5033
products:
  - Public Sector
---

# Tax Filing Line Item

A line item on a tax return (income, deduction, or credit).

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`amt`|Double|Line item amount.|Big, 68.0|68.0|
|`category`|String|Line item category (Income, Deduction, Credit, Tax).|Big, 68.0|68.0|
|`description`|String|Human-readable description.|Big, 68.0|68.0|
|`id`|String|Stable unique record identifier (DMO record id).|Big, 68.0|68.0|
|`lineReference`|String|Form line reference (e.g., 1040_Line_1a).|Big, 68.0|68.0|
|`subCategory`|String|Subcategory (Employment, Interest, Standard, Child_Tax, etc.).|Big, 68.0|68.0|

