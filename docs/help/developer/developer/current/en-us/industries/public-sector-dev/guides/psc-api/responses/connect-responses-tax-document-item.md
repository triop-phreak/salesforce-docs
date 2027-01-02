---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dec9fd506925f22bcda772b8fbf5eddda0f2314976d3d38ebaaf663ffde2f400
title: Tax Document Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-tax-document-item.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-document-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f42828ff9172307e58f4c8660d558284c18cc600c168e3f57084286e32ce7a0
products:
  - Public Sector
---

# Tax Document Item

A line-level detail row on a tax document.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`category`|String|Item category.|Big, 68.0|68.0|
|`description`|String|Human-readable description of the item.|Big, 68.0|68.0|
|`id`|String|Unique identifier of the document item.|Big, 68.0|68.0|
|`lineReference`|String|Line or box reference on the source document.|Big, 68.0|68.0|
|`parentLineItemId`|String|Self-reference to a parent item for nested line items.|Big, 68.0|68.0|
|`reportedAmt`|Double|Amount reported on this line.|Big, 68.0|68.0|
|`subCategory`|String|Item subcategory.|Big, 68.0|68.0|

