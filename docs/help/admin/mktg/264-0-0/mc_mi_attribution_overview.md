---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4543acbf14dd6bedde10cc61721b241c52a72568e0808c2b153511ebe50bf758
title: Attribution in Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_attribution_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_attribution_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 186dde3e31eb21d6675e067341e96b7553f54e5cd9c4df471590357e99ff44ed
description: Attribution in Marketing Intelligence is the practice of identifying which marketing activities, channels, and touchpoints contribute to a desired business outcome—such as a lead conversion, pipeline creation, or closed deal. By understanding attribution, marketing teams can make smarter investment decisions, optimize campaign performance, and demonstrate the business impact of their work.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Attribution in Marketing Intelligence

Attribution in Marketing Intelligence is the practice of identifying which marketing activities, channels, and touchpoints contribute to a desired business outcome—such as a lead conversion, pipeline creation, or closed deal. By understanding attribution, marketing teams can make smarter investment decisions, optimize campaign performance, and demonstrate the business impact of their work.

Marketing attribution sits at the intersection of data, buyer behavior, and business strategy. It answers the fundamental question: What is driving results, and how much credit should each effort receive?

## Key Attribution Concepts

Before diving into specific attribution models, it's important to understand the foundational concepts that apply across all approaches:

**Engagement Signal / Touchpoint**

A tracked interaction such as an email open, SMS reply, website visit, or ad click, that a user has with your brand before you convert them.

**Conversion Event**

The single, defined outcome in the customer journey that attribution evaluates. For example, completing a checkout, submitting a contact form, or subscribing to a newsletter.

**Conversion Metric**

The metric that represents or quantifies the conversion event for reporting and analysis. For example, total purchases, leads generated, or newsletter sign-ups.

**Lookback Window**

The time period in which touchpoints are considered eligible for credit. For example, a 90-day window means touchpoints expire after 3 months. If a lead attends a webinar in January but converts in April, that webinar receives zero credit and won't appear in your revenue reporting.

**Revenue Attribution**

Connecting marketing activity directly to pipeline or bookings. For example, proving a LinkedIn campaign generated $2.4M in pipeline and 12 closed deals allows a team to justify their budget with a clear ROI figure.

**Multi-touch vs. Single-touch**

Whether credit is distributed across multiple interactions or assigned to one. For example, a lead clicks an ad, attends a webinar, and then responds to a sales email before converting. Single-touch gives 100% of the credit to just one of those interactions. Multi-touch splits credit across all three interactions.

**First-party Data**

Data that your organization owns and collects directly. For example, CRM records, form submissions, and email engagement. Unlike third-party data, it reflects your actual customer interactions, making it a more accurate and reliable foundation for attribution reporting.

## Supported Attribution Types in Marketing Intelligence

Marketing Intelligence supports two primary attribution model families, each designed for different analytical needs.

**Touch-Based Attribution**

Assign credit based on the individual interactions (touches) a prospect has with marketing content and campaigns across their buyer journey. Best for understanding which campaigns and channels influence pipeline.

**Key Characteristic**: Touch-Based Attribution distributes credit across individual marketing interactions without requiring predefined funnel stages. Use the **Path Exploration** tab in the attribution dashboards to visualize the order of touchpoints across channels and identify common paths and drop-off points.

**Focus:** Breadth—the "What".

**Funnel-Based Attribution**

Assign credit based on the stage transitions a prospect moves through in the revenue funnel. For example, Lead → Marketing Qualified Lead (MQL) → Opportunity. Best suited for understanding which activities accelerate progression through the buyer journey.

**Key Characteristic:** The order of engagement signals matters. Users are tracked through predefined checkpoints in a sequence, whereas Touch-Based Attribution evaluates interactions globally without requiring a specific progression.

**Focus:** Momentum—the "When".

## Choosing the Right Attribution Model

  
|   | Touch-Based Attribution | Funnel-Based Attribution |
| --- | --- | --- |
| **Primary Goal** | Measure touchpoint influence | Track pipeline progression and conversion |
| **Focus** | Marketing interactions across the journey | Lifecycle stage transitions |
| **Best Use Case** | Budget allocation and media mix optimization | Sales and marketing velocity and alignment |
| **Supported Models** | First Touch, Last Touch, Linear, Time decay, U shape | First touch , Last touch |
| **Salesforce Object** | Campaign Members, Leads, Custom Touch Objects | Opportunities, Lead History, Account Stages |

- **[Multi-Touch Attribution in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_multi_touch_attribution.htm&release=264.0.0&type=5)**  
    Multi-Touch Attribution (MTA) in Marketing Intelligence shows how each engagement contributes to conversions across your marketing efforts. MTA connects first-party and third-party interactions across email, SMS, social, search, and other channels to help you understand the true impact of your campaigns.
- **[Funnel-Based Attribution in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_funnel_attribution.htm&release=264.0.0&type=5)**  
    Funnel-based attribution in Marketing Intelligence tracks how prospects progress through defined stages of a conversion funnel, such as Email Send → Click → Add to Cart → Order Placed. Funnel-Based Attribution evaluates engagement signals in a defined sequence, so the order in which prospects reach the stages matters.