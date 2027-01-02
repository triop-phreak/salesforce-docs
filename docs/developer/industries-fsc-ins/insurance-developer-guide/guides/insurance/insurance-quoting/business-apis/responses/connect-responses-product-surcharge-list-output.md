---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f90773a07b7cd9de6766d6713acd486c767891d033a89a6ec594ca2992af33f7
title: Product Surcharge List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-product-surcharge-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-product-surcharge-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c69d23bd9f5359a98832603774c72a59edbc6703f7c37283d75f12d98fd0c894
products:
  - Insurance
---

# Product Surcharge List

Output Representation for List of ProductSurcharge

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|Map\<String, ErrorDetailOutputRepresentation>>|List of errors encountered during the processing of the API request.|Big, 63.0|63.0|
|`isSuccess`|Boolean|Indicates whether the API request is successful ( `true`) or not ( `false`). |Big, 63.0|63.0|
|`records`|String[]|Product surcharge records that are created.|Big, 63.0|63.0|

