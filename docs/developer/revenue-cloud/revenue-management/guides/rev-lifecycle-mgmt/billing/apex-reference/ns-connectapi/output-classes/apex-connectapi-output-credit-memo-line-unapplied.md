---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c65db1dff5fd35796d28c19fc72e2e9e79b4b775a464a1a4d80f8b376d6813ea
title: ConnectApi.CreditMemoLineUnappliedResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-credit-memo-line-unapplied.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-credit-memo-line-unapplied.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25ece475c2231f1b9055e82dfe94aa2d8b52bf80d13f693ec91ce8d382409d8d
products:
  - Revenue Cloud
---

# ConnectApi.CreditMemoLineUnappliedResponse

Output representation of the details of the credit memo line invoice line record with the status of the request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`creditMemoLineInvoiceLineId`|String|ID of the credit memo line invoice line record.|62.0|
|`errors`|List\<[`ConnectApi.ErrorResponse`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm)>|List of errors encountered during the processing of the API request.|62.0|
|`success`|Boolean|Indicates whether the credit memo line is successfully unapplied (`true`) or not (`false`).|62.0|

