---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cbaca5d3f0ea1d4002aef5dc1a4a5297aa5efc10f3292d98b6843a56a56b977
title: Deep Learning for Personalized Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_dlpr.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a46c2283eccad8323ea3975ad06496622767a40287c5808110a0664a2131c81f
description: Deep Learning for Personalized Recommendations (DLPR) is the core model that powers every objective-based recommender you configure. It analyzes the sequence of engagement actions a user takes, and predicts the item that the user is most likely to engage with next, weighted by the business goal that you've defined.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Deep Learning for Personalized Recommendations

Deep Learning for Personalized Recommendations (DLPR) is the core model that powers every objective-based recommender you configure. It analyzes the sequence of engagement actions a user takes, and predicts the item that the user is most likely to engage with next, weighted by the business goal that you've defined.

## How DLPR Learns

DLPR learns from the full sequence of user actions, not isolated clicks, using collective behavior patterns to predict engagement.

From User Journeys, Not Single Clicks

User behavior is sequential. Viewing a category leads to clicking an item, which leads to an action such as adding to cart or redeeming an offer. DLPR treats the full journey as a single unit of learning.

This approach is similar to how large language models (LLMs) predict the next word in a sentence. Given a user's engagement history, DLPR calculates the probability that the user will engage with each candidate item. It learns these probabilities from the browsing and purchasing patterns of all users on a site, not just an individual user.

From Collective Behavior

DLPR doesn't learn from only a single user's path. It analyzes the journeys of all users on a site and identifies which sequences of actions tend to lead to which outcomes. Every new user benefits from patterns learned across your entire user base.

Aligned to Your Business Goal

DLPR factors in both how likely a user is to engage with an item, and how much that item contributes to your business objective. For a maximize-revenue goal, items that drive higher order value carry more weight. The result is recommendations that are both personally relevant and aligned with your goal.

## Model Inputs

DLPR learns from several sources.

Engagement signals

Interactions tied to your objective, such as product views and purchases for an item recommender, or offer clicks and redemptions for a promotion recommender. Engagement signals also include user intent indicators such as category browsing, search queries, and what was shown versus what was clicked. Each recommender feeds DLPR a different set of engagement signals.

Catalog metadata

Item attributes such as title, description, category, and brand. Catalog metadata helps DLPR understand items that don't yet have a rich engagement history.

## Model Output

For every user, DLPR computes a representation that summarizes the user's journey. It scores every item in the relevant catalog against that representation and returns the top candidates, ordered by a combined likelihood and reward calculation.

DLPR generates recommendations in real time during inference, and retrains regularly to remain up to date with shifts in user behavior and catalog changes.

## Considerations for DLPR Recommendations

Recommendation quality from DLPR depends on the engagement data it has learned from and how often the model retrains. Understand these dynamics so you can set expectations and plan around retraining cycles.

- DLPR learns from historical engagement data to identify what drives the behavior tied to your goal, such as purchases triggered by promotions. When the underlying data changes, such as a catalog overhaul, a major campaign shift, or new buying patterns, the model takes time to realign to what now drives the desired behavior. Recommendation quality improves with each retraining cycle as the model adjusts to the new patterns.
- DLPR retrains on a scheduled cadence. The specific frequency varies based on data volume and business unit configuration. To find your refresh schedule, contact your Salesforce representative.

#### See Also

- [Engagement Signals and Metrics](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals_and_metrics.htm&release=264.0.0&type=5 "Create engagement signals and metrics to track interactions across channels as individuals engage with your brand. You can then use these engagement signals when creating objective-based recommenders to deliver personalized recommendations with Salesforce Personalization in Marketing Cloud Next.")
- [Engagement Signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals.htm&language=en_US)
- [Cold Start Strategies for Recommendations](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_cold_start.htm&release=264.0.0&type=5 "Cold start describes any scenario where a recommender doesn't have enough engagement data to personalize confidently. Cold start is the only automatic switch the recommender makes. Every recommender starts in cold start when engagement is sparse and transitions to full personalization as engagement data accumulates.")