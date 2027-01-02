---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dbb7a3b464216033288e68e0a1ce6432ebcc1fa7406a1bca6c576db3df63050
title: ConnectApi.CalculateAdjustmentsRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-calculate-adjustments.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-calculate-adjustments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b62c5c4c3f1a6ae3e0ec402d70f3c94a50152fd992d09da0099604c259bfeba
products:
  - Insurance
---

# ConnectApi.CalculateAdjustmentsRepresentation

Output representation of the details for calculating the adjustments for the claim loss item.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adjustedAmount`|Double|Amount after adjustments are made based on the current standings of the policy limits.|65.0|
|`adjustmentReason`|String|Reason for the claim coverage payment detail adjustment, such as deductible, copay, or coinsurance.|65.0|
|`claimCovPaymentAdjustments`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ClaimCovPaymentAdjDetailsRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-claim-cov-payment-adj-details.md)>|List of claim coverage payment adjustment details.|65.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|List of errors that are associated with the API request.|65.0|
|`insPolicyLimitTrackings`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.InsPolicyLimitTrackingDetailsRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-policy-limit-tracking-details.md)>|List of insurance policy limit tracking details.|65.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|65.0|

