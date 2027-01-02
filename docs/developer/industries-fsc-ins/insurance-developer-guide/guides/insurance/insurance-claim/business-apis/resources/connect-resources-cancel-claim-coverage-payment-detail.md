---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39462e975bee6fd4b143b7b2e6ac9b7f796119756befe5087143f77ca7de9d52
title: Cancel Claim Coverage Payment Detail (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-cancel-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-cancel-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39811ed95357e11942f5b6ef9f76445e8f9ee551fc4c8c95ce41ace1837fb79d
products:
  - Insurance
---

# Cancel Claim Coverage Payment Detail (POST)

Cancel payment for a claim coverage payment detail record.

## Resource

`{claimId}`, `{coverageId}`, and `{paymentDetailId}` are placeholders.


```nolang
/connect/insurance/claims/{claimId}/coverages/{coverageId}/payment-details/{paymentDetailId}/cancel
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/claims/0Zkxx000000001dEAA/coverages/0kPxx000000002fEAA/payment-details/0l2xx000000003gEAA/cancel
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim whose coverage payment detail must be canceled.|Required|65.0|
|`coverageId`|String|ID of the coverage that applies to the claim.|Required|65.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail record.|Required|65.0|

## Response Body for POST

[Cancel Claim Coverage Payment Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-cancel-claim-coverage-payment-detail.md)

