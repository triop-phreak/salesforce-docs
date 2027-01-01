---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c23e65a331871abba8590c8075a8534e494d8d360be80ad0cb4c73bee39669dc
title: Example Engagement Signal Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_es_metrics_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_es_metrics_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd0385ea79dd543d0bc8db334fa0f44c2487f64d415592e5e854b804252c099d
description: Use these examples to create engagement signal metrics. You can use count metrics to define compound engagement signal rate metrics.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Example Engagement Signal Metrics

Use these examples to create engagement signal metrics. You can use count metrics to define compound engagement signal rate metrics.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)

Note The count metrics in this table are created automatically if you configure the engagement signals described in [Example Engagement Signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples.htm&release=264.0.0&type=5 "Salesforce Personalization provides several standard engagement DMOs that you can use when creating engagement signals. Use these examples to recreate engagement signals to track individual and account-level engagement with your personalizations, or use them to familiarize yourself with how to construct your own engagement signals.").

   
| Engagement Signal | Engagement Signal Metric Name | Aggregation Function | Field Selection |
| --- | --- | --- | --- |
| [Product View](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples_prod_view_engmt.htm&release=264.0.0&type=5 "This engagement signal monitors for and tracks catalog product (object) views by individuals. Configuring this engagement signal creates a default view count metric.") | Count ProductView | Count | Product Browse Engagement > Product Browse Engagement Id |
| [Product View](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples_prod_click_engmt.htm&release=264.0.0&type=5 "This engagement signal monitors for and tracks catalog product (object) click engagement by individuals. Configuring this engagement signal creates a default click count metric.") | Count ProductClick | Count | Product Browse Engagement > Product Browse Engagement Id |
| [Add to Cart](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples_add_to_cart_engmt.htm&release=264.0.0&type=5 "This engagement signal monitors for and tracks when items are added to the cart by individuals. Configuring this engagement signal creates a default add-to-cart count metric.") | Add to Cart Count | Count | Shopping Cart Product Engagement > Shopping Cart Product Engagement Id |
| [Product Order](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples_product_order_engmt.htm&release=264.0.0&type=5 "This engagement signal monitors for and tracks catalog product (object) order engagement by individuals. Configuring this engagement signal creates a default product order count metric.") | Revenue | Sum | Product Order Engagement > Adjusted Total Product Order Amount |
| [Article Click](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_examples_article_click_engmt.htm&release=264.0.0&type=5 "This engagement signal monitors for and tracks knowledge article click engagement by individuals. Configuring this engagement signal creates a default article click count metric.") | Click Count | Count | Knowledge Article Engagement > Knowledge Article Engagement Id |

#### See Also

- [Configure an Engagement Signal Metric](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_metrics_configure.htm&release=264.0.0&type=5 "Engagement signal metrics enable you to track and view user engagement with your personalized content. Use these metrics when creating custom objectives for objective-based recommenders and when creating attribution configurations.")
- [Configure an Engagement Signal Compound Metric](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_compound_metrics_configure.htm&release=264.0.0&type=5 "Engagement signal compound metrics are rate metrics. You create them by combining two single metrics, a numerator and a denominator, using a Divide By function to create a ratio.")