---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05645930927c3ea01465f98f44533ec7c20a265c28b29064b789fb7216cef8b1
title: ConnectApi.AppliedCreditResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-credit-memo-line-applied-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-credit-memo-line-applied-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b850df233502f1e89867af6a3eccc53beb134d71d09e4707913161b4f4fa68f7
products:
  - Revenue Cloud
---

# ConnectApi.AppliedCreditResponse

Output representation of the list of applied credit memo line results.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`creditMemoLineInvoiceLineId`|String|ID of the credit memo line invoice line ID.|62.0|
|`errors`|List\<[`ConnectApi.ErrorResponse`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm)>|List of errors encountered during the processing of the API request.|62.0|
|`invoiceLineId`|String|ID of the invoice line record that the credit is applied to.|62.0|
|`success`|Boolean|Indicates whether the credit memo line is successfully applied (`true`) or not (`false`).|62.0|

