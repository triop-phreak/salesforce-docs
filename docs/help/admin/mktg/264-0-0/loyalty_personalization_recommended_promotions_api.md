---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a547d6043416eb08a9d3817e4c5e87704fe4e2b5208c55aeba02184dda0ca4a
title: Promotion Recommendations API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/loyalty_personalization_recommended_promotions_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.loyalty_personalization_recommended_promotions_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddb4f5929e6c3ad83b6ea91e8988fef5b66d13c4686b4b0f4cc72d5d22a6d2e7
description: Use the Promotion Recommendations API to provide customers personalized promotions based on their product preferences. This API can retrieve recommended promotions for loyalty program members, individuals, and anonymous users. System integrators can integrate the API with external systems to show recommended promotions on their websites.
products:
  - Marketing
release: "264"
---
# Promotion Recommendations API

Use the Promotion Recommendations API to provide customers personalized promotions based on their product preferences. This API can retrieve recommended promotions for loyalty program members, individuals, and anonymous users. System integrators can integrate the API with external systems to show recommended promotions on their websites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Real-Time Offer Management. Additionally, you need Data Cloud and Salesforce Personalization.</td></tr></tbody></table>

Use the Promotion Recommendations API to retrieve relevant promotions for customers based on their product preferences. To use the API, provide these details.

- The name of the personalization point for which to retrieve recommended promotions
- Details of the individual, loyalty program member, or anonymous user for whom to retrieve recommended promotions

You can also specify the total number of promotions you want to retrieve and the maximum number of promotions you want to retrieve for each product. To learn more, see [Promotion Recommendations API](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/connect_resources_recommended_promotion.htm).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_note.png)

Note The total number of promotions to retrieve takes priority over the maximum promotions per product. If you request 10 promotions and set a maximum limit of 2 promotions per product, then up to 10 recommended promotions are retrieved. If you request 5 promotions and set a maximum limit of 7 promotions per product, then also 5 recommended promotions are retrieved.

You can define the boundaries of the personalization context by specifying a data space. To tailor promotions based on where they are displayed, you can specify the channel for which to retrieve promotions.

The Promotion Recommendations API calls Salesforce Personalization to get the list of recommended promotions. The API response includes a list of recommended promotions and a personalization ID from Salesforce Personalization. You can use the ID for tracking and analysis.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_example.png)

Example Cloud Kicks, a popular footwear retailer, wants to personalize promotions for its customers visiting their website. To make sure that the customers receive a variety of promotions tailored to their preferences, they aim to show 10 promotions for a specific customer, with a maximum limit of 2 promotions per product.

Here's how the Promotion Recommendations API's request looks like when the API is executed.

```

[
 {
  "personalizationPoint": "homepage_recommendations",
  "dataspace": "cloudkicks_dataspace",
  "membershipNumber": "CLK123",
  "loyaltyProgramId": "CKLoyaltyProgram",
  "eligibleChannel": {
   "channel": {
    "id": "web",
    "name": "Website"
  },
  "retailStore": {
   "id": "store_001",
   "name": "Cloud Kicks Main Store"
 }
 }, 
 "count": 10,
 "promotionsPerProductLimiy": 2
 }
}
```