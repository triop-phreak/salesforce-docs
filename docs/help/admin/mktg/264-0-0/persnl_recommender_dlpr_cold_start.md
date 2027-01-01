---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5eda33624ee0f339fad2c70d3d7ee8a4b8fb433f73688d2df86c724352379a0d
title: Cold Start Strategies for Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_dlpr_cold_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_cold_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a28711e90335047bb03c3c993b181f9825ce1d611f177b7bcb0e4fee530d785
description: Cold start describes any scenario where a recommender doesn't have enough engagement data to personalize confidently. Cold start is the only automatic switch the recommender makes. Every recommender starts in cold start when engagement is sparse and transitions to full personalization as engagement data accumulates.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Cold Start Strategies for Recommendations

Cold start describes any scenario where a recommender doesn't have enough engagement data to personalize confidently. Cold start is the only automatic switch the recommender makes. Every recommender starts in cold start when engagement is sparse and transitions to full personalization as engagement data accumulates.

## Cold Start Scenarios

New Site

A brand-new customer onboards or introduces a new catalog, and no engagement history exists.

To handle this scenario, the recommender builds an understanding of your catalog from its content, including titles, descriptions, categories, and other attributes. These attributes are converted into semantic embeddings that capture the meaning of each item. When a user interacts with any item, the recommender returns semantically similar items.

New Item

An established site adds items that no user has interacted with yet. Traditional recommenders can't surface items without engagement history.

DLPR is trained to use both engagement history and catalog content. For items with engagement, both signals contribute to the item's representation. For new items, catalog content acts as a stand-in until engagement data arrives. New items are eligible for recommendation immediately.

Promotion and Offer Without Engagement History

When you recommend promotions or offers but have limited engagement data on user responses, the recommender uses promotion metadata to recommend semantically similar promotions. For details, see [Promotion and Offer Recommenders](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_promotion.htm&release=264.0.0&type=5 "A promotion recommender recommends the most relevant promotions, offers, or discounts to each user. The underlying model is the same DLPR, but mapping different engagement signals to the recommender, and ranking it against a different catalog.").

## How a Recommender Exits Cold Start

As engagement data accumulates, the recommender continuously evaluates whether it has enough signal to switch from cold start to full personalization. When the threshold is met, future training runs use engagement data, and cold start logic steps back.

The transition is automatic. You don't configure a switch. As your site matures, users see a smooth progression from content-based recommendations to fully personalized recommendations.

## Guidance for Your Catalog

A well-structured catalog makes early recommendations effective.

- Provide complete titles, descriptions, categories, and attributes for every item.
- Keep catalog metadata current as you add new products and offers.
- Don't wait for traction on new items - items with good metadata are eligible to recommend immediately.

#### See Also

- [Deep Learning for Personalized Recommendations](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr.htm&release=264.0.0&type=5 "Deep Learning for Personalized Recommendations (DLPR) is the core model that powers every objective-based recommender you configure. It analyzes the sequence of engagement actions a user takes, and predicts the item that the user is most likely to engage with next, weighted by the business goal that you've defined.")
- [Item Recommenders](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_item.htm&release=264.0.0&type=5 "An item recommender presents items from your catalog based on each user's engagement history. An item can be a product, an article, a property listing, a course, a service, or any other entity you serve to users. The item recommender is the default recommender configuration for personalized recommendations across web, email, Agentforce, and other channels.")
- [Promotion and Offer Recommenders](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_promotion.htm&release=264.0.0&type=5 "A promotion recommender recommends the most relevant promotions, offers, or discounts to each user. The underlying model is the same DLPR, but mapping different engagement signals to the recommender, and ranking it against a different catalog.")
- [Conversational Intent-Based Recommenders](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_conversational.htm&release=264.0.0&type=5 "A conversational recommender brings personalization into Agentforce by interpreting a user's intent in real time and feeding it into DLPR alongside engagement history. Live conversation becomes a primary engagement signal.")