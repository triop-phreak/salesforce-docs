---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a41bf62a52eb08badc5d1890e5e403873c326473972c104b96274439081a9e1e
title: Calculate or Recalculate Adjustments (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-calculate-adjustments.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-calculate-adjustments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd51f95b2a5b582d1ab0a5307235a1bf3c5d460380abf3b33e5848d664a50fe9
products:
  - Insurance
---

# Calculate or Recalculate Adjustments (POST, PATCH)

Calculate adjustments for a new loss item (POST) or recalculate adjustments for an existing payment detail record (PATCH) under a claim coverage.

This API uses the default Expression Set Executable Template to perform the calculation and applies the standard policy rules, such as deductibles, co-pays, co-insurance, and limits to an initial claimed amount. You can either extend the executable template to create a custom Expression Set or create an Integration Procedure to include custom calculations.

The API uses the `claimedAmount`, `claimId`, and `claimCoverageId` as input, and returns the final `adjustedAmount` along with the generated data for Claim Coverage Payment Adjustments (CCPAs) and Insurance Policy Limit Tracking (IPLT) records. This API only returns the data; it doesn't save them in database.

## Resource

`{claimId}` and `{coverageId}` are placeholders.


```nolang
/connect/insurance/claims/{claimId}/coverages/{coverageId}/calculate-adjustments
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/claims/0Zkxx000000001dEAA/coverages/0kPxx000000002fEAA/calculate-adjustments
```

## Available Version

65.0PATCH is available in version 66.0 and later.

## HTTP Methods

POST, PATCH

## Path Parameter for POST and PATCH

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim for which the payment adjustments must be calculated.|Required|65.0|
|`coverageId`|String|ID of the claim coverage record.|Required|65.0|

## Request Body for POST


[Calculate Adjustments Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-calculate-adjustments-input.md)

## Response Body for POST

[Calculate Adjustments](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-calculate-adjustments.md)

## Request Body for PATCH


[Recalculate Adjustments Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-recalculate-adjustments-input.md)

## Response Body for PATCH

[Calculate Adjustments](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-calculate-adjustments.md)

