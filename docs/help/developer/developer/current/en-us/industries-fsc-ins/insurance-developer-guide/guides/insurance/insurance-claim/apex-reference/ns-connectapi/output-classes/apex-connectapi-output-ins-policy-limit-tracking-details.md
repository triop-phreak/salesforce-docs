---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 489c41e5515590727c1d85b79dbeca0a19614a84266d38182855b3bd727e8f89
title: ConnectApi.InsPolicyLimitTrackingDetailsRep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-policy-limit-tracking-details.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-policy-limit-tracking-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03fd111705de55b38585aa4a72d15d1793c7961860b70dd700f4829ee110ec8b
products:
  - Insurance
---

# ConnectApi.InsPolicyLimitTrackingDetailsRep

Output representation for the insurance policy limit tracking details.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`benefitName`|String|Name of the benefit that's associated with the policy limit tracking.|65.0|
|`calcInitial​Amount`|Double|Calculated currency amount that's used as the base value for tracking policy attribute consumption.|65.0|
|`calcInitialValue`|Integer|Count that's used as the base for tracking policy attribute consumption.|65.0|
|`category`|String|Category of the associated attribute.|65.0|
|`policyLimitId`|String|ID of the insurance policy limit record.|65.0|
|`postedAmount`|Double|Amount that's requested by the claimant when submitting the loss.|65.0|
|`postedValue`|Integer|Count that's populated when submitting the loss.|65.0|
|`remainingAmount`|Double|Remaining amount to carry forward for the next loss processing.|65.0|
|`remainingValue`|Integer|Remaining value to carry forward for the next loss processing.|65.0|
|`scope`|String|Scope for tracking the associated attribute.|65.0|
|`totalUsedAmount`|Double|Total amount that's used to date.|65.0|
|`totalUsedValue`|Integer|Total value that's used to date.|65.0|

