---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5b193d11cbbf9fd3197013fc8ae8837a8b9fcd1ace9b2e4b370227d90e7d862
title: Pay Ex Gratia Claim Coverage Payment Detail (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/resources/connect-resources-pay-ex-gratia-claim-coverage-payment-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-resources-pay-ex-gratia-claim-coverage-payment-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35aa9460079a1b7ac9a1f8f3ad7853823f178468ffa3843ee27937489b7c2777
products:
  - Insurance
---

# Pay Ex Gratia Claim Coverage Payment Detail (POST)

Process a discretionary ex gratia payment for a claim coverage payment detail, enabling payment even when coverage or policy limits are exceeded.

Use this resource to pay the full adjusted amount for a loss type payment detail, regardless of whether policy limits are reached. The system records limit consumption only up to the remaining available limit and tracks the excess as an ex gratia amount.

## Resource

`{claimId}`, `{coverageId}`, and `{paymentDetailId}` are placeholders.


```nolang
/connect/insurance/claims/{claimId}/coverages/{coverageId}/payment-details/{paymentDetailId}/pay-ex-gratia
```

## Resource Example

Replace `{yourInstance}` with the My Domain name of your Salesforce org.


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/insurance/claims/0Zkxx000000001dEAA/coverages/0kPxx000000002fEAA/payment-details/0l2xx000000003gEAA/pay-ex-gratia
```

## Available Version

66.0

## HTTP Methods

POST

## Path Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`claimId`|String|ID of the claim.|Required|66.0|
|`coverageId`|String|ID of the coverage that applies to the claim.|Required|66.0|
|`paymentDetailId`|String|ID of the claim coverage payment detail record.|Required|66.0|

## Request Body for POST


[Pay Ex Gratia Claim Coverage Payment Detail Input](https://developer.salesforce.com/docs/industries/insurance-developer-guide/requests/connect-requests-pay-ex-gratia-claim-cvr-payment-detail-input.md)

## Response Body for POST

[Pay Ex Gratia Claim Coverage Payment Detail](https://developer.salesforce.com/docs/industries/insurance-developer-guide/responses/connect-responses-pay-ex-gratia-claim-cvr-payment-detail.md)

