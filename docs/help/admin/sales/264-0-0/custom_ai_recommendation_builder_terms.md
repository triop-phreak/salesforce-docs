---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c83f193dff9223a67506dd1c3d2663983053cd536b6df446c89e5d55cffa8b6
title: Recommendation Data Terminology
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_recommendation_builder_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_builder_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42f60c3a7ccf2b63deaea55e51611b8069080f35c8032eab390c30ea6eee39fb
description: When using Einstein Recommendation Builder, it’s helpful to understand some terms we use for sets of data.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Recommendation Data Terminology

When using Einstein Recommendation Builder, it’s helpful to understand some terms we use for sets of data.

## Objects That Form a Recommendation

Einstein recommendations are based on three types of Salesforce objects:

- The Recommended Items object contains the records that you want to recommend. For example, you can recommend financial products, which are stored on the Product object.
- The Interactions object is where Einstein finds stored interactions between the Recommended Items and Recipient objects. When an account purchases a product, the interaction is stored on the Order History object.
- The Recipient object contains the records that receive the recommendation. Maybe you’re recommending financial products to small businesses, which are stored on the Account object.
    
    To learn more about objects, see [Object Type Examples](https://help.salesforce.com/articleView?id=custom_ai_recommendation_object_examples.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/images/icon_note.png)

Note There’s a one-to-many relationship between the Recommended Item object, Interactions object, and Recipient object. These objects can either have Lookup or Master-Detail relationships. To learn more about relationships between these objects, see [Considerations for Setting up Einstein Recommendation Builder](https://help.salesforce.com/articleView?id=custom_ai_recommendation_builder_considerations.htm&type=5&language=en_US).

## Segment

A segment is a subset of your dataset.

Since Einstein draws its patterns from your data, select records that are relevant to your use case by defining segments.

After selecting an object, you can focus your recommendation on a segment of your data. Use condition logic to filter your dataset, which creates a subset of that data. For example, if your recommended items are bank products, you can focus on credit cards. If your recipient object is contact, you can focus on current customers who are home owners.

![Einstein Recommendation Recipient Segment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_recipient_segment.png)

## Positive and Negative Interactions

Positive interactions are records in your dataset that serve as examples of relevant past successful outcomes between the recipient and recommended items. Einstein learns from these examples to make smarter recommendations over time. A positive interactions example is recommending Bank Products to Contacts using Date Created = Earlier than or equals a date at least 6 months earlier.

![Einstein Recommendation Positive Interactions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_builder_positive_interactions.png)

Similarly, negative interactions are records in your dataset that represent undesirable business outcomes such as when a customer cancels within 90 days to take advantage of or a promotion. Negative interactions examples are optional, and can improve the recommendation quality when they’re available.

![Einstein Recommendation Negative Interactions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_builder_negative_interactons.png)