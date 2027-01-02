---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44654c6689e810b56916c5a21104de2ad64a102c376af64b7794b8aa4646e278
title: ConnectApi.CancelClaimCoveragePaymentDetailRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-cancel-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-cancel-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c5356ba0e3e706c7b882385e5234932d75666b55cd7afdb95c81d383169c9c6
products:
  - Insurance
---

# ConnectApi.CancelClaimCoveragePaymentDetailRep

Output representation for the details of the cancel claim coverage payment detail record.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|Details of the errors that are associated with the API request.|65.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|65.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail for which the payment is canceled.|65.0|

