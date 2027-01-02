---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85a8a1211e80d42ff5a23a4d981f588de7999a2ae230f90d36953644da622398
title: ConnectApi.RevenueAsyncRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-revenue-async.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-revenue-async.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1a1765858c117be071db547c66b02e63ea7cdd298f3fe97f6172ac2693800cc
products:
  - Revenue Cloud
---

# ConnectApi.RevenueAsyncRepresentation

Output representation of the result of the API request with the request identifier.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm)>|Details of errors, if any.|62.0|
|`request​​Identifier`|String|Unique identifier of the request.|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|62.0|

