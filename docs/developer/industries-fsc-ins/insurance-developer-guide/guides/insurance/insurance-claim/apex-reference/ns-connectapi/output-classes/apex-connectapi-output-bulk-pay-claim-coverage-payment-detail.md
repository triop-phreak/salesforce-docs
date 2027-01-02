---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 208e77e1cd1346e1bb6e767d6403664d4b2a4d9373df05b59887d0d34dac8552
title: ConnectApi.BulkPayClaimCoveragePaymentDetailRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-bulk-pay-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-bulk-pay-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81a6d68f5d6dfa07f2ccbf2ec44fcac62d0ca05e8788336c12fe988fe8d54d70
products:
  - Insurance
---

# ConnectApi.BulkPayClaimCoveragePaymentDetailRep

Output representation of the payment processing results for a list of claim coverage payment detail records.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|List of errors that are shown when the API operation fails.|67.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|67.0|
|`requestId`|String|System-generated ID that's used to track the asynchronous bulk payment processing job.|67.0|
