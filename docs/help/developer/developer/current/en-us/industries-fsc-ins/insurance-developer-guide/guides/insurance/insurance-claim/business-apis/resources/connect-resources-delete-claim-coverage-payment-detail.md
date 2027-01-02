---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ca92d6faa0ca47962195e0b8a76ecf180548be44ce19f73d2a2e51b53454b30
title: Delete Claim Coverage Payment Detail (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-delete-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-delete-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27a88bad61428f351e6ef4fdd79bc072e7d251427dbdfa51f8fb5b9f616afeaf
products:
  - Insurance
---

# Delete Claim Coverage Payment Detail (POST)

Remove unpaid claim coverage payment details by updating the status to Deleted. The API reverses the insurance policy limit tracking data to roll back consumption for the type Loss.

## Resource

`{claimId}`, `{coverageId}`, and `{paymentDetailId}` are placeholders.


```nolang
/connect/insurance/claims/{claimId}/coverages/{coverageId}/payment-details/{paymentDetailId}/delete
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/claims/0Zkxx000000001dEAA/coverages/0kPxx000000002fEAA/payment-details/0l2xx000000003gEAA/delete
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim whose coverage payment detail must be deleted.|Required|65.0|
|`coverageId`|String|ID of the claim coverage record.|Required|65.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail record.|Required|65.0|

## Response Body for POST

[Delete Claim Coverage Payment Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-delete-claim-coverage-payment-detail.md)

