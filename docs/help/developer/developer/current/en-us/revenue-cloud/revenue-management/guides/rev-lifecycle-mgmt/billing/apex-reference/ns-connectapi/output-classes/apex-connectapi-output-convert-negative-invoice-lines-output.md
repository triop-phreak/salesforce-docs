---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e928f04a8eeec8c6b884e2ea5c169a8b62791c22b9bfa56daea54e15a72885fb
title: ConnectApi.ConvertNegativeInvoiceLinesResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-convert-negative-invoice-lines-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-convert-negative-invoice-lines-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 355b2886c685733fad705b360b46a9db4306febe39eeab249866ce2f12010b00
products:
  - Revenue Cloud
---

# ConnectApi.ConvertNegativeInvoiceLinesResult

Output representation of the details of the credit memo along with the status of the request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|List\<[ConnectApi.ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm)>|List of errors encountered during the processing of the API request.|62.0|
|`id`|String|ID of the credit memo that’s created after the conversion of the negative invoice lines.|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|62.0|

