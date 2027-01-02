---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a96b3a8fb61092d4bf0c9a982fd2b9ece5d1d15f9aeb61057d0717555d33939f
title: Insurance Policy Billing Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-insurance-policy-billing-info-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-billing-info-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60c17919c069b653c10beaf104ff7df46ad636abe0ca6dfb904c84a68e69d5a6
products:
  - Insurance
---

# Insurance Policy Billing Details

Input representation for insurance policy billing.

## JSON Example


```nolang
{
  "billDayOfMonth": 12,
  "billToContact": "003xx000000001aEAA",
  "billingType": "Agency"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billDayOfMonth`|Integer|Day of the month on which the bill must be generated.|Required|67.0|
|`billToContact`|String|Contact ID to use for billing.|Required|67.0|
|`billingType`|String|Billing type to use for the insurance policy.|Required|67.0|

