---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c712278e302d26a365949731f71fca432ec3329a90b01933a8ee5cb07fe4867c
title: Conversational Intent-Based Recommenders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_dlpr_conversational.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_conversational.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6201a25f59ccd10d82dac2eeb5e33b9473e2488f0fa1ecc2dd54da67d088f749
description: A conversational recommender brings personalization into Agentforce by interpreting a user's intent in real time and feeding it into DLPR alongside engagement history. Live conversation becomes a primary engagement signal.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Conversational Intent-Based Recommenders

A conversational recommender brings personalization into Agentforce by interpreting a user's intent in real time and feeding it into DLPR alongside engagement history. Live conversation becomes a primary engagement signal.

## Why Conversations Need a Different Signal

Web personalization relies on implicit signals, such as clicks, views, and time on page. Conversations work differently.

- Users state what they want in plain language
- Intent can span multiple turns and use informal or ambiguous language
- The user's current ask outweighs historical behavior when the two conflict

For example, a shopper buying a gift doesn't want recommendations based on personal preferences.

To handle this difference, DLPR treats conversational intent as a primary engagement signal and consumes it in real time.

## How a Conversational Recommender Works

A conversational recommender has two distinct flows - a training flow and an inference flow. Training runs offline on a regular cadence and determines whether the recommender serves DLPR-based or semantic-search-based recommendations. Inference runs in real time during each Agentforce conversation.

## Training Flow

Training prepares the recommender and determines whether it operates in cold start. The recommender evaluates whether the engagement data is robust enough to power a DLPR model. When the data meets this standard, the recommender activates DLPR. Otherwise, the recommender uses semantic search to deliver recommendations.

## Inference Flow

Inference runs every time a user interacts with the agent.

1. **Initiate the agent chat:** The Agentforce agent fetches user details using hidden prechat variables.
2. **Classify the utterance:** The agent classifies the user's utterance into the Personalized Recommendations subagent and triggers the subagent's actions in sequence.
3. **Extract user intent:** The Agentforce action Understand User Intent uses an LLM to extract a concise, structured intent from the user's utterances. This action bridges vocabulary gaps between user utterance and your catalog and supports multiple language translations.
4. **Get recommendations:** The agent invokes **Get Recommendations**, which calls the personalization decisioning pipeline. The recommendation engine routes the request based on the recommender's training outcome.
5. **Return recommendations:** If the recommender is in cold start, the agent receives semantic-model-based recommendations. If not, the agent receives DLPR plus text-embedder-based recommendations. The agent presents the recommendations inside the conversation.

## Cold Start in Conversational Recommenders

A conversational recommender determines cold start at training time, not at request time. If DLPR's evaluation metric on the test split doesn't beat the semantic search baseline, the recommender stays in cold start and serves semantic-search-based recommendations. As engagement data accumulates and the next training run produces a stronger DLPR metric, the recommender exits cold start and switches to DLPR plus text-embedder-based recommendations.

## Model Inputs

- **Live conversation:** The user's utterances across the current session.
- **Catalog metadata:** Item titles, descriptions, categories, and attributes, embedded for semantic matching.
- **Engagement history:** Past interactions when available.

## Guidance for Your Catalog

Because intent is matched semantically to catalog items, the richness of your catalog descriptions directly determines recommendation quality.

- Write complete titles and descriptions that reflect the terms users naturally ask for.
- Include category and attribute metadata for every item.
- Keep metadata current as your catalog evolves.

#### See Also

- [Deep Learning for Personalized Recommendations](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr.htm&release=264.0.0&type=5 "Deep Learning for Personalized Recommendations (DLPR) is the core model that powers every objective-based recommender you configure. It analyzes the sequence of engagement actions a user takes, and predicts the item that the user is most likely to engage with next, weighted by the business goal that you've defined.")
- [Cold Start Strategies for Recommendations](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_dlpr_cold_start.htm&release=264.0.0&type=5 "Cold start describes any scenario where a recommender doesn't have enough engagement data to personalize confidently. Cold start is the only automatic switch the recommender makes. Every recommender starts in cold start when engagement is sparse and transitions to full personalization as engagement data accumulates.")