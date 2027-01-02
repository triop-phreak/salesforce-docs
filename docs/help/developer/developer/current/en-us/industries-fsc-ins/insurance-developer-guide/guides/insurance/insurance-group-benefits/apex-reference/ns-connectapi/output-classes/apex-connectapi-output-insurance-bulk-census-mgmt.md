---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a89619f225d6068859d44ed5f44cad70d6698a1bd5055523bbd9a8e6e174d9b
title: ConnectApi.InsuranceBulkCensusMgmtOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-bulk-census-mgmt.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-bulk-census-mgmt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb405324a80594a67d131f749175c88d0ddd406efd2b1238c2cd567c7a22f4f7
products:
  - Insurance
---

# ConnectApi.InsuranceBulkCensusMgmtOutputRepresentation

Output representation for the bulk employee census management process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<[ConnectApi.ErrorResponseRepresentation](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)>|List of errors that occurred during processing.|65.0|
|`isSuccess`|Boolean|Indicates whether the bulk operation is successfully initiated (`true`) or not (`false`).|65.0|
|`requestId`|String|ID of the asynchronous bulk request.|65.0|

