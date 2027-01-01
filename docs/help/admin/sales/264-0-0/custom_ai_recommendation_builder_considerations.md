---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45a3594976a6dfc7cef94fd883ba0358fb18bba2b498d70040f96746df363bde
title: Considerations for Setting Up Einstein Recommendation Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_recommendation_builder_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_builder_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5efab9a12aacf7dc4419e665b023ae230bfc73c35517a554f81cb3c20ed71804
description: Before you start building recommendations, here are a few things to keep in mind.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Setting Up Einstein Recommendation Builder

Before you start building recommendations, here are a few things to keep in mind.

Einstein Recommendation Builder generates recommendations based on data in Salesforce objects with the following relationships:

![Einstein Recommendation Objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_builder_Rec_Int_Recipient.png)

The Interactions object can have either Lookup or Master-Detail relationships with the Recipient and Recommended Items objects.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_tip.png)

Tip Before you start creating a recommendation, go to **Setup** | **Schema Builder** and select the objects that represent **Recommended Items**, **Interactions**, and **Recipient** for your use case. Validate that the relationships look similar to the data model shown here.

## Supported Objects

Einstein Recommendation Builder works with all custom objects and supports the following standard objects.

- Account
- Asset
- Campaign
- Case
- CaseArticle
- Contact
- ContractLineItem
- Entitlement
- Lead
- LiveChatTranscript
- Opportunity
- Order
- OrderItem
- Product2
- ProductConsumed
- Quote
- QuoteLineItem
- ServiceContract
- WorkOrder
- WorkType
    
    For examples, see [Object Type Examples.](https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_object_examples.htm&release=264.0.0&type=5 "You use three types of recommendation objects to build recommendations.")

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)

Note Einstein can’t build a recommendation with a deployment status of In Development. To build a recommendation, first deploy the object.

## Limits

The Predictors tab on the recommendation scorecard shows a list of predictors for your recommendation. It shows impact information about each predictor. The scorecard shows you the top 100 predictors ranked by impact. If your recommendation has at least 100 predictors, the number displayed in the scorecard is likely to be between 100 and 200.

Make sure that your dataset has the minimum records to build a successful recommendation.

  
| Type of Dataset | Minimum Records | Maximum Records |
| --- | --- | --- |
| Recipient Records | 100 | N/A |
| Recommended Items Records | 10 | 300,000 |
| Positive Interaction Examples | 400 | N/A |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)

Note By default, Einstein Recommendation Builder includes records that were created or modified in the last 2 years.

If your recommendation objects have segments, Einstein checks to see if each segment has enough records.

## Recommendations in Sandbox

Recommendations created in production aren't copied to sandbox orgs. To use a recommendation in sandbox, copy your licenses from production, and build a new recommendation. For best results, use a recently refreshed sandbox with the minimum count of required records on each object.