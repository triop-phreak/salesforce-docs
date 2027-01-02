---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8008cb4e86690c1a0444199e658dfebbc946979eec28879b3f925dacc4b98ad4
title: ConnectApi.DeleteClaimCoveragePaymentDetailRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-delete-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-delete-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29e57310d0d0f9f77a8cd26ffa0e53103b762d6b58535c4df10b9ad1781a5742
products:
  - Insurance
---

# ConnectApi.DeleteClaimCoveragePaymentDetailRep

Output representation for the Delete Claim Coverage Payment Detail resource.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|Details of the errors that are associated with the API request.|65.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|65.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail record.|65.0|

