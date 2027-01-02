---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90e14d434f79090290e25883915646ecb2bfab6b439d7ed73b7af4ce764d0648
title: Check Financial Authority (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-check-financial-authority.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-check-financial-authority.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d89bd85c8e78a298f4f2e096a1d98696839059f377fad37e6e3a429a5b33be3
products:
  - Insurance
---

# Check Financial Authority (POST)

Check whether the current user has sufficient financial authority to approve a claim coverage payment detail. The API matches a User Financial Authority (UFA) record to the payment detail’s product and financial type, compares the adjusted amount to the user’s maximum approval amount, and sets the payment detail status to Pending Authority when the limit is exceeded and a manager is available.

## Resource

`{paymentDetailId}` is a placeholder.


```nolang
/connect/insurance/claims/payment-details/{paymentDetailId}/check-financial-authority
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/claims/payment-details/0l2xx000000003gEAA/check-financial-authority
```

## Available Version

68.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`paymentDetailId`|String|ID of the claim coverage payment detail record to evaluate for financial authority. The ID must start with `0l2`. The API resolves its product and financial type (claim loss or claim expense), and compares the adjusted amount with the current user’s matching UFA record.|Required|68.0|

## Response Body for POST

[Check Financial Authority](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-check-financial-authority.md)

