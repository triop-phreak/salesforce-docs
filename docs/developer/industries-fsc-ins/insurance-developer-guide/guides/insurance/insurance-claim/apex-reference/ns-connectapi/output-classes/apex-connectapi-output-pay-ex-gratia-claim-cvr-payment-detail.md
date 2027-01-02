---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf5018dd28a4528f1324f4b386b349671c4925d9c97729dcf9f72ddcbbda6a28
title: ConnectApi.PayExGratiaClaimCvrPaymentDetailRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-pay-ex-gratia-claim-cvr-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-pay-ex-gratia-claim-cvr-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77ef81c58e086bba4df71201dd43ecf337d3d7d057460b79b43e3b3c23dd2d9c
products:
  - Insurance
---

# ConnectApi.PayExGratiaClaimCvrPaymentDetailRep

Output representation for the details of the ex gratia payment that’s made for the claim coverage payment detail.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`claimPaymentSummaryId`|String|ID of the claim payment summary record that’s added or updated. This ID links individual claim coverage payment details to the corresponding summary of payments that are processed for a claim.|66.0|
|`consumedLimitCount`|Integer|Total number of coverage units or limit counts that are utilized by this service or transaction.|66.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|Error details that are shown when the API operation fails.|66.0|
|`exceededAmount`|Double|Excess amount that’s paid above the limits.|66.0|
|`exceededCount`|Integer|Number of coverage units or counts that are paid above the policy limits. This occurs when payments exceed the allowable limits, such as in discretionary ex gratia payments.|66.0|
|`hasFinancialAuthority`|Boolean|Indicates whether the current user has the financial authority to approve payment of the adjusted amount for the claim coverage payment detail record (`true`) or not (`false`).|68.0|
|`insPolicyLimitTrackingIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|IDs of the insurance policy limit tracking records that are created during the ex gratia payment process.|66.0|
|`isFinancialAuthorityConfigured`|Boolean|Indicates whether a User Financial Authority (UFA) record is configured for the current user (`true`) or not (`false`).|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|66.0|
|`paidAmount`|Double|Total amount that’s paid towards ex gratia.|66.0|
|`remainingReserves`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.RemainingReserveRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-remaining-reserve.md)>|List of remaining reserves, including the remaining amount and scope of each reserve after the payment is processed.|68.0|
|`warnings`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|List of warning messages that are generated when the payment exceeds reserve limits, indicating which reserves are exceeded and by how much. The payment is still processed successfully.|68.0|

