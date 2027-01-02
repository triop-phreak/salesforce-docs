---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2fab24aaf051099160469af1d6acd13bade95f529607c655ad9d6682ed5ec38
title: Eligible Offers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/offer-management/business-apis/responses/connect-responses-eligible-offers-output.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-eligible-offers-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6edab0b85cd542cbe9b60bfabef8734afe41aed705fd3644fa4e1a5b1ff02558
products:
  - Marketing
---

# Eligible Offers

List of the offers eligible for the channels and members. If channels aren't set, only the offers eligible for the members are returned.

## JSON Example

This example shows a sample response.


```nolang
{
  "activeOffers": [
    {
      "offerId": "0fxxx000000001AAA",
      "name": "Summer Sale 2024",
      "description": "Get 20% off on all products",
      "startDate": "2024-01-01T00:00:00Z",
      "endDate": "2024-12-31T23:59:59Z",
      "promotionId": "0c8xx000000001AAA",
      "priority": 1,
      "campaignId": "701xx000000001AAA",
      "couponCode": "SUMMER20",
      "offerCode": "OFFER-2024-001",
      "offerTreatments": [
        {
          "treatmentId": "0ftxx000000001AAA",
          "communicationChannelType": "Email",
          "name": "Email Treatment",
          "offerHeading": "Exclusive Summer Offer!",
          "imageUrl": "https://example.com/images/summer-sale.jpg",
          "offerBody": "Don't miss out on our biggest sale of the year!",
          "callToActionText": "Shop Now",
          "callToActionUrl": "https://example.com/shop"
        }
      ]
    }
  ],
  "upcomingOffers": [
    {
      "offerId": "0fxxx000000002AAA",
      "name": "Fall Collection Launch",
      "description": "New arrivals coming soon",
      "startDate": "2024-02-01T00:00:00Z",
      "endDate": "2024-02-28T23:59:59Z",
      "offerTreatments": []
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`activeOffers`|[Offer Details](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-offer-details.md)[]|List of offers that are currently active based on the activity date.|Big, 66.0|66.0|
|`totalOffersCount`|Integer|Total count of eligible offers returned. Only applicable when channels are set.|Big, 66.0|66.0|
|`upcomingOffers`|[Offer Details](https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/connect-responses-offer-details.md)[]|List of offers that are active within the lookup window (only present when lookupWindow is specified).|Big, 66.0|66.0|

