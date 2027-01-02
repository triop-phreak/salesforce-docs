---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87a7d33ddba77bbc37984ef7ad2685b8daff2ba24fe5639c161e0e8f03005d88
title: ConnectApi.EditClaimCoveragePaymentDetailRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-edit-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-edit-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd725b5bf3bf63869aac7dbd67db86c073431f1fcfee2060d02aa2f609ee6c51
products:
  - Insurance
---

# ConnectApi.EditClaimCoveragePaymentDetailRep

Output representation for editing claim coverage payment detail.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`adjustedAmount`|Double|Final amount after all deductions, such as deductibles or co-pays. This field is returned when a Loss item is created and adjustments are applied.|65.0|
|`adjustedReason`|String|Reason for the claim coverage payment detail adjustment, such as deductible, copay, or coinsurance.|65.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorDetail`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-detail.md)>|List of errors, including detailed information about each error when the API operation fails.|65.0|
|`insurance​PolicyLimit​TrackingIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|Comma-separated IDs of the insurance policy limit tracking records.|65.0|
|`isSuccess`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|65.0|

