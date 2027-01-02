---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37702ae6a280a2d187f5d3d3428e929141041a5881bbd136383a2502d93f6aae
title: ConnectApi.CheckFinancialAuthorityRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-check-financial-authority-rep.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-check-financial-authority-rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba3fd876c386806dee4b81dde0b5fef027f81a02b87e3eb893c2a34ca60b13be
products:
  - Insurance
---

# ConnectApi.CheckFinancialAuthorityRep

Contains the result of a financial authority check for a claim coverage payment detail, including whether payment is allowed and the user’s maximum approval amount.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|List of errors, including error codes and messages, that are shown when the user doesn’t have sufficient financial authority to make the payment.|68.0|
|`hasFinancialAuthority`|Boolean|Indicates whether the current user has the financial authority to approve payment of the adjusted amount for the claim coverage payment detail record (`true`) or not (`false`).|68.0|
|`isFinancialAuthorityConfigured`|Boolean|Indicates whether a User Financial Authority (UFA) record is configured for the current user (`true`) or not (`false`).|68.0|
|`isPaymentAllowed`|Boolean|Indicates whether payment is allowed for the evaluated claim coverage payment detail (`true`) or not (`false`), based on the User Financial Authority (UFA) record configuration, the user’s financial authority, and the current payment detail status.|68.0|
|`isSuccess`|Boolean|Indicates whether the API operation is successful (`true`) or not (`false`).|68.0|
|`maximumApprovalAmount`|Double|Maximum approval amount for the current user from the matched User Financial Authority (UFA) record. This value is `null` when no matching UFA record is found.|68.0|
|`requestedBy`|String|ID of the user who initiated the payment request.|68.0|

