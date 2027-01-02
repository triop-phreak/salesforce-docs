---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 370d1e29ba275a3e08bc0a82c35c6641aca58948fb59898a9eaa28a428754a29
title: Out-of-Sequence Endorse Policy Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/requests/connect-requests-out-of-sequence-endorse-policy-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-out-of-sequence-endorse-policy-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bad45ea7cdab242dc8fda85b495f74c5bd745ef559de9baa80a6cc84b9898279
products:
  - Insurance
---

# Out-of-Sequence Endorse Policy Input

Input representation of the details for creating the out-of-sequence endorsement.

## JSON Example


```nolang
{
  "contextId": "0000000i18tq18g00291750179239892137c4250a82940e49987f6d97559b4de",
  "effectiveDate": "2025-03-05",
  "insurancePolicy": {
    "policyName": "Life Insurance",
    "policyNumber": "LI000aax8967245gj"
  },
  "fieldSetIds": {
    "policyFieldSetId": "0IXxx0000004CYqGAM",
    "assetFieldSetId": "0IXxx0000004CaSGAU",
    "participantFieldSetId": "0IXxx0000004CdgGAE",
    "coverageFieldSetId": "0IXxx0000004Cc4GAE"
  },
  "transactionRecord": {
    "name": "Custom OOSE transaction"
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contextId`|String|ID of the context that's used to create an endorsement policy version.|Required|65.0|
|`effectiveDate`|String|Date from which the out-of-sequence endorsement applies. This date must be within the policy term.<br/>For example, if the policy term is 2025-01-01 to 2025-12-31, and you set `effectiveDate` to 2025-03-01, the endorsement applies starting March 1, 2025, and the API re-rates the policy from 2025-03-01 forward.|Required|65.0|
|`fieldSetIds`|[Additional Fields Field Set Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-additional-fields-field-set-input.md)[]|Field set IDs of the additional fields that are associated with the insurance policy.|Optional|65.0|
|`insurancePolicy`|[Insurance Policy Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-input.md)[]|Details of the insurance policy to create the out-of-sequence endorsement for.<br/>It contains fields and values from the Insurance Policy object.|Optional|65.0|
|`transactionRecord`|[Insurance Policy Transaction Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-insurance-policy-transaction-input.md)[]|JSON structure that's used to override transaction information.|Optional|65.0|

