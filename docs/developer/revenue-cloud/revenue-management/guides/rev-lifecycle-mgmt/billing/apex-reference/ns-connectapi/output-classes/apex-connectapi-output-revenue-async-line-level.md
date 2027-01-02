---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c0628d1b2501e18eef05a8827a00a076e38e4897612256df0dbe5b6ceb1ba26
title: ConnectApi.RevenueAsyncLineLevelOutputResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-revenue-async-line-level.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-revenue-async-line-level.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91d1e53ea1a5a5b9a5d86c9397c4765516966a2a2b01fe2d3966b72e318d4bc8
products:
  - Revenue Cloud
---

# ConnectApi.RevenueAsyncLineLevelOutputResponse

Output representation of the result of the API request for the async line level operations.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm)>|Details of errors, if any.|62.0|
|`referenceLineErrorResults`|List\<[ConnectApi.ReferenceLineError](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-reference-line-error.md)>|List of errors grouped by the invoice line IDs if the API request fails.|62.0|
|`referenceLineType`|String|Reference type for the reference line entity in the `referenceLineErrorResults` property.|62.0|
|`requestIdentifier`|String|Unique identifier of the request.|62.0|
|`statusURL`|String|URL to track the status of the operation.|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|62.0|

