---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ec0d29acd804a48d17efbb450c493df715a4a5ea44294dfcbd54c6177f45ebe
title: Funnel-Based Attribution in Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_funnel_attribution.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_funnel_attribution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66fb6cf51cfeff7c7023d73c71384ea6a0bfb403fcfebbbbeda8df53a545cca5
description: Funnel-based attribution in Marketing Intelligence tracks how prospects progress through defined stages of a conversion funnel, such as Email Send → Click → Add to Cart → Order Placed. Funnel-Based Attribution evaluates engagement signals in a defined sequence, so the order in which prospects reach the stages matters.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Funnel-Based Attribution in Marketing Intelligence

Funnel-based attribution in Marketing Intelligence tracks how prospects progress through defined stages of a conversion funnel, such as Email Send → Click → Add to Cart → Order Placed. Funnel-Based Attribution evaluates engagement signals in a defined sequence, so the order in which prospects reach the stages matters.

Use funnel-based attribution to understand which activities contribute to funnel progression, evaluate transitions between lifecycle stages, and identify where prospects stall or leave the buyer journey.

You can define up to four custom funnel stages and reorder them while the attribution is in draft status. Each stage uses a signal that contains only CampaignName, Channel, and one more metric representing the amount for that stage. The additional stage metric must be unique across all signals in the attribution.

## How Funnel-Based Attribution Tracks the Customer Journey

Funnel stages, signals, and metrics determine which transitions in the buyer journey qualify for attribution and which outcome counts as a conversion.

For example, a prospect receives an email, clicks through to a product page, and completes a purchase. Each event maps to a defined funnel stage: Email Send, Click, and Order Placed. The selected attribution models distribute conversion credit based on how the prospect progresses through the stages in sequence.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note

Funnel-Based Attribution tracks stage transitions only when they occur within the configured lookback window, occur in the defined order, and result in a conversion.

- **[Configure a Funnel-Based Attribution](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_configure_funnel_attribution.htm&release=264.0.0&type=5)**  
    Configure funnel-based attribution to distribute conversion credit across funnel stage transitions and track how prospects progress through the buyer journey.