---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a082e4d3a47158f895717d316df72a2bc64002eed6b91ee2f65f540a7cfcdbe
title: Promotion Enrollment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-promotion-enrollment.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-enrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c449dacc384415af46e496a4f88d14e6cbedf586a38704633fcf85cde163a9a0
products:
  - Marketing
---

# Promotion Enrollment

Output representation of the request to enroll a customer in a promotion.

JSON example


```nolang
{
  "results": [
    {
      "account": {
        "id": "001xx000003DHPQAA4"
      },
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
      "promotionPartyUsageId": "1lpRM0000004CEmYAM",
      "enrollmentEffectiveDateTime": "2026-05-01T00:00:00Z",
      "enrollmentExpirationDateTime": "2026-05-31T23:59:59Z"
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`results`|[Enrollment Details](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-enrollment-details-representation.md)[]|List of customer enrollment details.|Big, 67.0|67.0|

