---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b769febc4cfe7de7886a93f2b60af144135b8355e7f32380bce38e9146a2673
title: ConnectApi.ReferenceLineError
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-reference-line-error.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-reference-line-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a6a0d3f2068a8aa2414b684a4c7afce99b6bfbd0397bcecbac65b57c331e738
products:
  - Revenue Cloud
---

# ConnectApi.ReferenceLineError

Output representation of the details of the line level errors.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm)>|List of errors with error code and error message for the specified invoice line ID.|62.0|
|`reference​LineId`|String|ID of the invoice line specified in the API request that has an issue, causing the API request to fail.|62.0|

