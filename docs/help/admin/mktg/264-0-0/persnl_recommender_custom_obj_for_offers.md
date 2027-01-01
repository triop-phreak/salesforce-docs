---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05cab2d881a65638aaf0a87657a5458e52581000f23eda17186025e8f982a2a9
title: Custom Objective for Offers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_custom_obj_for_offers.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_custom_obj_for_offers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f23c61134399e47e89900f939356d1548c0f4ba32166d9a5c6bef93d43e6ff2
description: Custom objectives use deep learning models to predict the offers that are most likely to drive your business outcomes, even when customers don't directly interact with the offer itself.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Custom Objective for Offers

Custom objectives use deep learning models to predict the offers that are most likely to drive your business outcomes, even when customers don't directly interact with the offer itself.

## How Offer Recommendations Learn from Indirect Signals

When you create a custom objective for an offer, the system uses machine learning to predict which recommendations are most likely to drive a desired goal, such as a purchase or a form submission.

To make these predictions, the model evaluates engagement signals such as clicks, product browses, referrals, and cart additions. It learns from these behaviors to identify which offers are most effective.

You can configure custom objectives for offers in two ways.

Direct attribution:

Optimize a direct action. For example, the system recommends a specific product and tracks whether the customer buys that same product.

Indirect attribution:

Optimize a downstream action tied to an offer. For example, the system recommends a "10% off" offer and tracks a product purchase where that offer is applied.

- **[Create a Custom Objective for Offers](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_create_custom_obj_for_offers.htm&release=264.0.0&type=5)**  
    Using indirect engagement signals, create custom objectives for offers in objective-based recommenders. This objective trains the machine learning model to deliver relevant, personalized offers that drive your business goals. To do this, the model links promotional offers to downstream conversions, such as product purchases.

#### See Also

- [Product Order Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-product-order-engagement-dmo.html)
- [Promotion Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionofferdmo-dmo.html)
- [Promotion Offer Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionofferproductdmo-dmo.html)
- [Sales Order Product Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductengagementdmo-dmo.html)
- [Offer Sales Order Product Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offersalesorderproductengagementdmo-dmo.html)
- [_Salesforce Help:_ Configure an Engagement Signalrecommender\_configure\_objective\_basedrecommender\_configure\_objective\_based](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals_configure.htm&language=en_US)