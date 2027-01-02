---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54f33538e52718e977ee0f7c3778ccb8004085bd45340fc767422595c7363237
title: ConnectApi.PayExGratiaClaimCvrPymtDtlRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-pay-ex-gratia-claim-cvr-pymt-dtl-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-pay-ex-gratia-claim-cvr-pymt-dtl-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf8dff02199ef33b363947f08604c27f9b6fa67d39379365fc46bfbf5d760627
products:
  - Insurance
---

# ConnectApi.PayExGratiaClaimCvrPymtDtlRep

Output representation for the Pay Ex Gratia Claim Coverage Payment Detail action.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`claimPaymentSummaryId`|String|ID of the claim payment summary record that's added or updated.|66.0|
|`consumedLimitCount`|Integer|Total number of coverage units or limit counts that are utilized by this service or transaction.|66.0|
|`exceededAmount`|Double|Excess amount that's paid above the limits.|66.0|
|`exceededCount`|Integer|Number of coverage units or counts that are paid above the policy limits.|66.0|
|`hasFinancialAuthority`|Boolean|Indicates whether the current user has the financial authority to approve payment of the adjusted amount for the claim coverage payment detail record (`true`) or not (`false`).|68.0|
|`insPolicyLimitTrackingIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|IDs of the insurance policy limit tracking records that are created during the ex gratia payment process.|66.0|
|`isFinancialAuthorityConfigured`|Boolean|Indicates whether a User Financial Authority (UFA) record is configured for the current user (`true`) or not (`false`).|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|66.0|
|`paidAmount`|Double|Total amount that's paid towards ex gratia.|66.0|
|`remainingReserves`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.RemainingReserveOutputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-remaining-reserve-output.md)>|List of remaining reserves, including the remaining amount and scope of each reserve after the payment is processed.|68.0|
|`warnings`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|Warning messages that are generated when the payment exceeds reserve limits, indicating which reserves are exceeded and by how much. The payment is still processed successfully.|68.0|

