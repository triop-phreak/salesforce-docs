---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc52b27b0e79baf6c5524ddbfb471922f5515cbadecf907a238b9465c81ec19b
title: Enrollment Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/promotions/connect-requests-enrollment-details-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-enrollment-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f07320e5270428a909179f83f1adec0c667fda7524eaa33236280260f7b78dda
products:
  - Marketing
---

# Enrollment Details Input

Details required to enroll a customer in a promotion.

## JSON example


```nolang
{
  "account": {
    "id": "001xx000003DHPQAA4"
  },
  "promotion": {
    "id": "0cDxx0000004ABC",
    "code": "PROMO-1001"
  },
  "enrollmentOffer": {
    "id": "0kWxx0000007XYZ",
    "code": "OFFER-101"
  },
  "enrollmentEffectiveDateTime": "2026-05-01T00:00:00Z",
  "enrollmentExpirationDateTime": "2026-05-31T23:59:59Z"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`account`|[Account Identifier Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-account-identifier-input.md)|Details of the account to enroll in the promotion.|Required if `contact` isn't provided|67.0|
|`contact`|[Contact Identifier Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-contact-identifier-input.md)|Contact details for the enrollment request.|Required if `account` isn't provided|67.0|
|`enrollmentEffectiveDateTime`|DateTime|Start date and time of the promotion enrollment.|Optional|67.0|
|`enrollmentExpirationDateTime`|DateTime|Expiration date and time of the promotion enrollment.|Optional|67.0|
|`enrollmentOffer`|[Offer Identifier Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-offer-identifier-input.md)|Offer associated with the promotion enrollment.|Optional|67.0|
|`promotion`|[Promotion Identifier Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-promotion-identifier-input.md)|Details of the promotion the customer is being enrolled in.|Required|67.0|

