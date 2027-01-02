---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4eb13cc9840cd909b7c310656ef68151815b274170604626e3a78f74257086b2
title: Enrollment Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/requests/promotions/connect-requests-enrollment-input.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-enrollment-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c0b256cbd4f60c6f2d836bbc7208909bdc9b2d2b1b8b1f1aef49dd38b07d02b
products:
  - Marketing
---

# Enrollment Input

List of customers to enroll in a promotion.

## JSON example


```nolang
{
  "inputParameters": [
    {
      "contact": {
        "id": "003xx000004TmiQAAS",
        "lastName": "Diaz",
        "email": "diaz@example.com"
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
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`inputParameters`|[Enrollment Details Input](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-requests-enrollment-details-input.md)[]|Details of the customer for the promotion enrollment request.|Required|67.0|

