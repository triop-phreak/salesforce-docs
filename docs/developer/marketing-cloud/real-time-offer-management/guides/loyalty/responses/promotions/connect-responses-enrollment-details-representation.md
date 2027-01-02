---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c5495b558660b77f195242ddb5979b623a48348a1b1c703c8acb7c8ac325353
title: Enrollment Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/loyalty/responses/promotions/connect-responses-enrollment-details-representation.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-enrollment-details-representation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8209e32db5a880ae72acda59fec12cc7e7d7c0cb21312e16a4a4d116f6ae79a
products:
  - Marketing
---

# Enrollment Details

Details of the enrolled customer, including the promotion party usage ID associated with the account.

JSON example


```nolang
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
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`account`|[Account Identifier](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-account-identifier.md)|Details of the account that's enrolled in a promotion.|Big, 67.0|67.0|
|`contact`|[Contact Identifier](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-contact-identifier.md)|Contact details of the account that's enrolled in a promotion.|Big, 67.0|67.0|
|`enrollmentEffectiveDateTime`|DateTime|Start date and time of the promotion enrollment.|Big, 67.0|67.0|
|`enrollmentExpirationDateTime`|DateTime|Expiration date and time of the promotion enrollment.|Big, 67.0|67.0|
|`enrollmentOffer`|[Offer Identifier](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-offer-identifier.md)|Details of the offer associated with the promotion enrollment.|Big, 67.0|67.0|
|`promotion`|[Promotion Identifier](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-promotion-identifier.md)|Details of the promotion in which the customer is enrolled.|Big, 67.0|67.0|
|`promotionPartyUsageId`|String|Unique identifier assigned to the customer. Use `promotionPartyUsageId` to track promotion usage for that customer.|Big, 67.0|67.0|

