---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 852c512b95ba7ae5353bd3fb2ac516febaa46794df243c85c822127ee7e13df6
title: Reinstate Policy Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-reinstate-policy-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-reinstate-policy-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d659ed09f7623272a9f62a7d9697394ee9a1c99c26c2151742f7c58a2da0d9e
products:
  - Insurance
---

# Reinstate Policy Input

Input representation for reinstating an insurance policy.

## JSON Example


```nolang
{
  "effectiveDate": "2025-09-15",
  "insurancePolicy": {
    "policyName": "Reinstate Auto Policy"
  },
  "transactionRecord": {
    "name": "Reinstatement Transaction"
  },
"billingRecord": {
    "billDayOfMonth": 15,
    "billToContact": "003xx000000001aEAA"
  },
  "additionalFields": {
    "additionalFieldsList": [
      {
        "additionalFieldsMapValue": {
          "ReinstatementReason": "Payment Received"
        }
      }
    ]
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalFields`|[Additional Fields Map Value[]](connect-requests-additional-fields-map-value.md)|JSON structure that’s used to add custom or standard fields to the `InsurancePolicy`, `InsurancePolicyAsset`, `InsurancePolicyCoverage`, and `InsurancePolicyParticipant` objects. The values for `additionalFields` take precedence over the context or the `insurancePolicy` parameter. Address and Geolocation field types are not supported as additional fields.|Optional|65.0|
|`billingRecord`|[Insurance Policy Billing Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-billing-info-input.md)|Billing details to calculate billing when reinstating the policy.|Optional|67.0|
|`effectiveDate`|String|Date from the policy reinstatement becomes effective. This date must be within the policy term.<br/>For example, if the policy term is 2025-01-01 to 2025-12-31, and you set `effectiveDate` to 2025-03-01, the reinstatement applies starting March 1, 2025.|Optional|65.0|
|`insurancePolicy`|[Insurance Policy Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-input.md)|Details of the insurance policy. It contains fields and values from the Insurance Policy object.|Optional|65.0|
|`transactionRecord`|[Insurance Policy Transaction Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-transaction-input.md)|JSON structure that's used to override transaction information.|Optional|65.0|

