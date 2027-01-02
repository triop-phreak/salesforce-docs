---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14de1182f163985771a0a6980be6ce3182bf12199afec4c030b40db87868ba06
title: ConnectApi.CreateClaimCoveragePaymentDetailRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-create-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-create-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78caaa1ebf8934e559c5527aecd857b885982518b0cdca0662f496e71a6a9b96
products:
  - Insurance
---

# ConnectApi.CreateClaimCoveragePaymentDetailRep

Output representation for the details of the create claim coverage payment detail record.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adjustedAmount`|Double|Adjusted amount of the claim coverage payment detail.|65.0|
|`adjustedReason`|String|Reason for the adjustment.|65.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|List of errors, including detailed information about each error.|65.0|
|`insurancePolicyLimitTrackingIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|IDs of the insurance policy limit tracking records.|65.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or (`not`).|65.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail record that's created.|65.0|

