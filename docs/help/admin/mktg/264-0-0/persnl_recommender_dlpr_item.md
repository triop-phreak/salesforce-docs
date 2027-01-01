---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72151c0ac1bdd9acdc9eea083807b854eaa05cf2856b83ef9a1f3e19da76c8df
title: Item Recommenders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_dlpr_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f501620e56be29a947a9f8cb04214aba9359715b4e537868039635066cb3558b
description: An item recommender presents items from your catalog based on each user's engagement history. An item can be a product, an article, a property listing, a course, a service, or any other entity you serve to users. The item recommender is the default recommender configuration for personalized recommendations across web, email, Agentforce, and other channels.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Item Recommenders

An item recommender presents items from your catalog based on each user's engagement history. An item can be a product, an article, a property listing, a course, a service, or any other entity you serve to users. The item recommender is the default recommender configuration for personalized recommendations across web, email, Agentforce, and other channels.

## How Item Recommenders Work

An item recommender uses DLPR with the engagement signals you collect for your items and your item catalog. As users discover, evaluate, and convert items, DLPR builds a journey-level understanding of each user, and ranks items in a way that reflects both relevance to the user and alignment with your business goal.

## Engagement Signals

An item recommender learns from all interactions associated with an item. The specific signals depend on your industry and the type of item you're recommending. In general, signals fall into three categories:

- **Discovery interactions:** How users find and view items, such as item views, impressions, and category browsing.
- **Consideration interactions:** How users evaluate items, such as clicks, add-to-cart, save-for-later, time-on-page, and shares.
- **Conversion interactions:** How users commit to items, such as purchases, redemptions, subscriptions, bookings, applications, or inquiries.
- **Custom signals:** Any signal tied to your business objective that isn't covered above.

The signals you map to the recommender are the most important input decision you make. They define what DLPR treats as a positive engagement.

## Model Inputs

In addition to engagement signals, an item recommender uses these inputs.

- **Item catalog metadata:** Titles, descriptions, categories, and any attributes that describe your items. For a product catalog, this includes brand, price, and SKU. For an article catalog, this includes author, topic, and publication date. For a property catalog, this includes location, bedrooms, and amenities.
- **Objective configuration:** The business goal that a recommendation optimizes for.

## Guidance for Your Catalog

A rich, well-structured catalog improves recommendation quality, especially for new items. Following these guidelines can help improve recommendation quality in personalized output.

- Provide complete titles, descriptions, categories, and attributes for every item.
- Keep catalog metadata current as you add new items.
- Configure engagement signals that reflect your objective and the nature of your items.

#### See Also

- [Deep Learning for Personalized Recommendations](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr.htm&release=264.0.0&type=5 "Deep Learning for Personalized Recommendations (DLPR) is the core model that powers every objective-based recommender you configure. It analyzes the sequence of engagement actions a user takes, and predicts the item that the user is most likely to engage with next, weighted by the business goal that you've defined.")
- [Cold Start Strategies for Recommendations](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_cold_start.htm&release=264.0.0&type=5 "Cold start describes any scenario where a recommender doesn't have enough engagement data to personalize confidently. Cold start is the only automatic switch the recommender makes. Every recommender starts in cold start when engagement is sparse and transitions to full personalization as engagement data accumulates.")