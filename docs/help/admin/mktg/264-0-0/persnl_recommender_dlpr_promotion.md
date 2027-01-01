---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f932963b51b31f91ee44c0702935b95ae3c52abd701ce0c307b28c69c3ff80a1
title: Promotion and Offer Recommenders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_dlpr_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a770b84fe64b59755177d4593804d719df5555415d0a398a8bfb302d8b28639
description: A promotion recommender recommends the most relevant promotions, offers, or discounts to each user. The underlying model is the same DLPR, but mapping different engagement signals to the recommender, and ranking it against a different catalog.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Promotion and Offer Recommenders

A promotion recommender recommends the most relevant promotions, offers, or discounts to each user. The underlying model is the same DLPR, but mapping different engagement signals to the recommender, and ranking it against a different catalog.

## Why Promotions Need a Different Set of Signals

Promotion catalogs behave differently from product catalogs in several ways.

- **Offers have lifecycles.** Offers launch, run for a specific window of time, and then retire. Engagement history is sparse by nature.
- **User engagement is limited.** Most users engage with far fewer offers than products.
- **Relevance depends on eligibility.** An offer that fits one user doesn't always apply to another.

Because of these differences, you map offer-specific engagement signals and the promotion catalog to the recommender rather than the product catalog.

## How a Promotion Recommender Works

DLPR follows the same recommend-observe-reward-learn feedback loop as item recommenders, but learns from how users interact with promotions and the items those promotions target. The recommender draws on the user's recent activity, the promotion catalog, and the relationships between offers and the items they apply to. The recommender then ranks offers in a way that reflects both relevance to the user and alignment with your business goal.

## Engagement Signals

To get the most out of a promotion recommender, provide signals across two related areas:

- **Offer engagement:** How users interact with promotions themselves, such as views, clicks, redemptions, and custom signals tied to your offer lifecycle.
- **Targeted item engagement:** How users interact with the items each offer applies to, such as product views, add-to-cart actions, and purchases.

Mapping signals for both areas gives the recommender a clearer picture of which offers actually drive the behavior tied to your goal.

You can also provide additional signals that help shape relevance, such as engagement with related content (articles, campaigns, landing pages) and profile metadata (preferences, segments, loyalty status). The richer the signal mix, the better the recommender can tailor offers to each customer.

## Cold Start for Promotions

Promotion engagement is often sparse. For this reason, cold start is often the norm rather than the exception. The recommender uses one or more content-based strategies to surface relevant offers even when engagement data is limited.

Promotion-to-Promotion Similarity

DLPR learns from promotion metadata, including offer name, description, type, category, and terms, to generate semantic embeddings for every promotion in your catalog. At inference, the recommender identifies the user's most recently engaged promotion and returns similar ones.

You can launch offer recommendations with minimal engagement history, provided your promotion catalog has descriptive metadata.

Promotion-to-Product Similarity

The recommender can also recommend promotions based on the products a user has engaged with, bridging product and promotion metadata to surface offers that relate to items the user already cares about.

## Model Inputs

A promotion recommender uses the following inputs to rank offers:

- **Promotion catalog metadata.** Offer names, descriptions, offer types, categories, eligibility, and any attributes you provide.
- **Promotion engagement signals.** Views, clicks, redemptions, and other interactions with offers.
- **Objective configuration.** The business goal that recommendations optimize for.

## Guidance for Your Promotion Catalog

A well-structured promotion catalog is the foundation of cold start quality. Follow these best practices to maximize recommendation relevance from day one.

- Provide complete, descriptive names and descriptions for every offer.
- Provide consistent offer types and categories.
- Provide eligibility attributes where relevant.

#### See Also

- [Deep Learning for Personalized Recommendations](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr.htm&release=264.0.0&type=5 "Deep Learning for Personalized Recommendations (DLPR) is the core model that powers every objective-based recommender you configure. It analyzes the sequence of engagement actions a user takes, and predicts the item that the user is most likely to engage with next, weighted by the business goal that you've defined.")
- [Cold Start Strategies for Recommendations](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_cold_start.htm&release=264.0.0&type=5 "Cold start describes any scenario where a recommender doesn't have enough engagement data to personalize confidently. Cold start is the only automatic switch the recommender makes. Every recommender starts in cold start when engagement is sparse and transitions to full personalization as engagement data accumulates.")