---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5a745ad1f66d730512e2441ccb83f1d30f509dbbe72c299563fbbebd4f2e75c
title: Pay Claim Coverage Payment Detail (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-pay-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-pay-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81274d2c20e4fad66d36e9a9aa34d0ee8094fe4299e76a68d6e60231ab645ef3
products:
  - Insurance
---

# Pay Claim Coverage Payment Detail (POST)

Process the payment for a claim coverage payment detail record.

## Resource

`{claimId}`, `{coverageId}`, and `{paymentDetailId}` are placeholders.


```nolang
/connect/insurance/claims/{claimId}/coverages/{coverageId}/payment-details/{paymentDetailId}/pay
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/claims/0Zkxx000000001dEAA/coverages/0kPxx000000002fEAA/payment-details/0l2xx000000003gEAA/pay
```

## Available Version

65.0

## HTTP Methods

POST

## Path Parameter for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim under which the payment is made.|Required|65.0|
|`coverageId`|String|ID of the claim coverage record that the payment detail is associated with.|Required|65.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail record that you want to pay.|Required|65.0|

## Request Body for POST


[Pay Claim Coverage Payment Detail Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-pay-claim-coverage-payment-detail-input.md)

## Response Body for POST

[Pay Claim Coverage Payment Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-pay-claim-coverage-payment-detail.md)

