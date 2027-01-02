---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cff5470647041e419afc7a68e82fa809ef422fdf90c65404e74af17b5ebb48e9
title: ConnectApi.InsurancePolicyBillingInfoInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-insurance-policy-billing-info.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-insurance-policy-billing-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3efe8c5c49852b3075e4229bb5013d405590a1b692be1431148d8288efbcdac4
products:
  - Insurance
---

# ConnectApi.InsurancePolicyBillingInfoInputRepresentation

Input representation for insurance policy billing.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`billDayOfMonth`|Integer|Day of the month on which the bill must be generated.|Required|67.0|
|`billToContact`|String|Contact ID to use for billing.|Required|67.0|
|`billingType`|String|Type of billing to use for the insurance policy.|Required|67.0|

