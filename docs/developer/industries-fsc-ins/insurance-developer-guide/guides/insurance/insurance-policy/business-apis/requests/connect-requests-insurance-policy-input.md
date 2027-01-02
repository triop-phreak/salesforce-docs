---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70505ff15fc16c4795a072ad632c638cbbda82570bd31f0bb65467ab6fedc691
title: Insurance Policy Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-insurance-policy-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66d41aebabcaaef13affe67cd90b0021729c6d6b34c25335e503cef13d359de2
products:
  - Insurance
---

# Insurance Policy Input

Input representation of insurance policy details.

## JSON Example


```nolang
insurancePolicy": {
  "policyName": "Mr. Bret Lees Policy",
  "policyNumber": "Policy-Bret-OneYear",
  "effectiveFromDate": "2024-01-01",
  "effectiveToDate": "2024-10-31",
  "referencePolicyNumber": "00AXSYH567INS"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`effectiveFromDate`|String|Date that the policy is effective from.<br/>This property isn't applicable to the policy endorsement and reinstatement APIs.|Optional|63.0|
|`effectiveToDate`|String|Expiration date of the policy.<br/>This property isn't applicable to the policy endorsement and reinstatement APIs.|Optional|63.0|
|`policyName`|String|Name of the insurance policy.|Optional|63.0|
|`policyNumber`|String|Number of the policy.|Optional|63.0|
|`referencePolicy​Number`|String|Reference number that's used to link policies across terms.<br/>If not specified, policies are linked by the insurance policy ID.<br/>This property is applicable to the Issue Policy API and supports both single-root and multi-root policies.|Optional|65.0|

