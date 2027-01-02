---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58eaae3a57c6051019286c23ced50a289e7c7ce78d1536d782e678cbc5394cdf
title: ConnectApi.PayClaimCvrPymtDtlOutputRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-pay-claim-cvr-pymt-dtl-output-re.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-pay-claim-cvr-pymt-dtl-output-re.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6acb9b92ff70a3b0aff5975cb200b0ac3261beb3959c8d3b8d9d80a85754617
products:
  - Insurance
---

# ConnectApi.PayClaimCvrPymtDtlOutputRep

Output representation for the Pay Claim Coverage Payment Detail action.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`claimPaymentSummaryId`|String|ID of the claim payment summary record that's added or updated. This ID links individual claim coverage payment details to the corresponding summary of payments that are processed for a claim.|66.0|
|`consumedLimitCount`|Integer|Total number of coverage units or limit counts that are utilized by this service or transaction.|66.0|
|`hasFinancialAuthority`|Boolean|Indicates whether the current user has the financial authority to approve payment of the adjusted amount for the claim coverage payment detail record (`true`) or not (`false`).|68.0|
|`insPolicyLimitTrackingIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|IDs of the insurance policy limit tracking records that are created during the payment process.|66.0|
|`isFinancialAuthorityConfigured`|Boolean|Indicates whether a User Financial Authority (UFA) record is configured for the current user (`true`) or not (`false`).|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|65.0|
|`paidAmount`|Double|Total amount that's paid.|66.0|
|`remainingReserves`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.RemainingReserveOutputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-remaining-reserve-output.md)>|List of remaining reserves, including the remaining amount and scope of each reserve after the payment is processed.|68.0|
|`warnings`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|List of warning messages that are generated when the payment exceeds reserve limits, indicating which reserves are exceeded and by how much. The payment is still processed successfully.|68.0|

