---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a650b96da2361565ed8b75c02368841154e1772008ec32d138c423c5ce828409
title: Cost Calculation (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-cost-calculation.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-cost-calculation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abc93b35417f672f8b765d060f0fcb3549940e9bd80f5d6f7789d707b2213c76
products:
  - Insurance
---

# Cost Calculation (PATCH)

Calculate the premium, fee, or premium-equivalent amount at InsuranceRatePlanLineItem based on the underlying rate plan. The InsuranceRatePlanLineItem premium, fees, or premium equivalent amount is rolled up to the Insurance Rate Plan, Insurance Coverage, and Insurance Policy Premium Amount.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/brokerage/policies/{policyId}/expected-rates
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/0YTSG0000000o9h4AA/expected-rates?businessSObjectType=InsuranceRatePlan&recordId=1CcSG00000000fx0AA
```

## Available Version

63.0

## HTTP Methods

PATCH

## Path Parameter for PATCH

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`policyId`|String|ID of parent policy for which the expected cost is calculated.|Required|63.0|

## Request Parameters for PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`businessSObjectType`|String|Name of business SObject to calculate the premium for. Possible values are: <ul><li>`InsurancePolicy`</li><li>`InsurancePolicyCoverage`</li><li>`InsuranceRatePlan`</li><li>`InsuranceRatePlanLineItem`</li></ul>|Optional|63.0|
|`recordId`|String|ID of business SObject to calculate the premium for.|Optional|63.0|

## Request Body for PATCH


[Cost Calculation Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-cost-calculation-input.md)

## Response Body for PATCH

[Cost Calculation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-cost-calculation-output.md)

