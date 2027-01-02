---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1a19ede12d56d6d4efe8227f30e530d21d694dc1bfbd53487b9178a7cfac341
title: ConnectApi.VoidPostedCreditMemoOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-void-posted-credit-memo-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-output-void-posted-credit-memo-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 306a8981f64a146e71dfadd002395b0faf5c0704560fe639cdf33c25e8fd1b1d
products:
  - Revenue Cloud
---

# ConnectApi.VoidPostedCreditMemoOutputRepresentation

Output representation of the request to void a posted credit memo.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`debitMemoId`|String|ID of the created debit memo.|66.0|
|`errors`|List\<[`ConnectApi.ErrorResponse`](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm)>|List of errors specific to this API request that were encountered during voiding the credit memo.|66.0|
|`isSuccess`|Boolean|Indicates whether the API request was successful (`true`) or not (`false`).|66.0|
|`statusURL`|String|Status URL for tracking this operation.|66.0|

