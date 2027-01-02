---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77c247e8a63f42c2ef79739a8dbf731fde796d3ff79b561020c9323df45b26c4
title: Promotion Enrollment (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/resources/promotions/connect-resources-promotion-enrollment.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-resources-promotion-enrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65e90d154159e519d21233ebf17ff421f94e2d853b0aa293035158a955847f35
products:
  - Marketing
---

# Promotion Enrollment (POST)

Enrolls a customer in an enrollment-eligible promotion.

## Resource


```nolang
/global-promotions-management/promotion-enrollments
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/global-promotions-management/promotion-enrollments
```

## Available Version

67.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`inputParameters`|[Enrollment Details Input](https://developer.salesforce.com/docs/marketing/requests/promotions/connect-requests-enrollment-details-input.md)[]|Details of the customer for the promotion enrollment request.|Required|67.0|

## Response Body for POST

[Promotion Enrollment](https://developer.salesforce.com/docs/marketing/responses/promotions/connect-responses-promotion-enrollment.md)

