---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8f2d53656a1736c181c63458298d1fb5da5bd5620509659abe82a150f853394
title: Expected Revenue (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/resources/connect-resources-expected-revenue.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-expected-revenue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61ae7ba87b23bf31424e72ad1e1a73bb4d8cc5a22a7953be5aa5bd83f6c4ce9f
products:
  - Insurance
---

# Expected Revenue (PATCH)

Calculate the expected revenue, derived both from an Insurance Rate Plan Commission object, such as a flat fee and percentage premium, and the premium, fee, or premium equivalent amount on Insurance Rate Plan. The expected revenue amount is rolled up from Insurance Rate Plan to Insurance Coverage and Insurance Policy expected revenue amount.

## Resource

`{policyId}` is a placeholder.


```nolang
/connect/insurance/brokerage/policies/{policyId}/expected-revenue
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/brokerage/policies/0YTSG0000000o9h4AA/expected-revenue?businessSObjectType=InsuranceRatePlan&recordId=1CcSG00000000fx0AA
```

## Available Version

63.0

## HTTP Methods

PATCH

## Path Parameter for PATCH

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`policyId`|String|ID of parent policy for which the expected revenue is calculated.|Required|63.0|

## Request Parameters for PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`businessSObjectType`|String|Name of the business sObject to calculate expected revenue. Possible values are: <ul><li>` InsurancePolicy`</li><li>` InsurancePolicyCoverage`</li><li>` InsuranceRatePlan`</li></ul>|Optional|63.0|
|`recordId`|String|ID of the business sObject for which expected revenue must be calculated.|Optional|63.0|

## Request Body for PATCH


[Expected Revenue Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-expected-revenue-input.md)

## Response Body for PATCH

[Expected Revenue](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-expected-revenue-output.md)

