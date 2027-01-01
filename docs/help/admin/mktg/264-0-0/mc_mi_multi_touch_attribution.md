---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72518ebe363b0f9b8f7f995bfe814ba542b85f9b06037ef1154be0f0d4bf9e28
title: Multi-Touch Attribution in Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_multi_touch_attribution.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_multi_touch_attribution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 913e5dc70e0a0c6afa44afa61d3eba29d6bbcdcf8dd6753e51913cd2d0915d89
description: Multi-Touch Attribution (MTA) in Marketing Intelligence shows how each engagement contributes to conversions across your marketing efforts. MTA connects first-party and third-party interactions across email, SMS, social, search, and other channels to help you understand the true impact of your campaigns.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Multi-Touch Attribution in Marketing Intelligence

Multi-Touch Attribution (MTA) in Marketing Intelligence shows how each engagement contributes to conversions across your marketing efforts. MTA connects first-party and third-party interactions across email, SMS, social, search, and other channels to help you understand the true impact of your campaigns.

Unlike single-touch models that assign all credit to one interaction, MTA evaluates the entire customer journey by using a global attribution approach. You define a single conversion event, and MTA distributes credit across a wide range of engagement signals without requiring a strict or sequential funnel. Use attribution dashboards to identify high-impact paths, compare channel performance, and make informed budget decisions.

## Attribution Terms and Definitions in Marketing Intelligence

**Engagement Signal**

A tracked interaction such as an email open, SMS reply, website visit, or ad click, that a user has with your brand before you convert them.

Conversion Metric

The metric that represents or quantifies the conversion event for reporting and analysis. For example, total purchases, leads generated, or newsletter sign-ups.

Conversion Event

The single, defined outcome in the customer journey that attribution evaluates. For example, completing a checkout, submitting a contact form, or subscribing to a newsletter.

Attribution Model

The logic used to distribute conversion credit across engagement signals. For example, Linear or Time decay.

Lookback Window

The period before a conversion that counts toward attribution. For example, with a 30-day sales cycle, only interactions from the prior 30 days count.

Anchor Campaign

A parent campaign that aggregates engagement signals across channels for campaign-level attribution analysis.

## How Touch-based Attribution Tracks the Customer Journey

Signals and metrics determine which interactions along the customer journey qualify for attribution and which of those events counts as a successful outcome.

For example, a user clicks a Meta ad, visits your website, and then buys a product. The ad click and website visit are engagement signals. The purchase event is the conversion signal, and associated values such as revenue are conversion metrics.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note

MTA only tracks engagement signals when they occur within your configured lookback window and resulted in a conversion.

- **[Supported Multi-Touch Attribution Models](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_mta_models.htm&release=264.0.0&type=5)**  
    Multi-Touch Attribution (MTA) offers several default models that analyze channel contribution. Select a model based on your specific business strategy.
- **[Configure a Multi-Touch Attribution](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_mta_configure.htm&release=264.0.0&type=5)**  
    Configure how engagement signals distribute conversion credit to evaluate the customer journey.