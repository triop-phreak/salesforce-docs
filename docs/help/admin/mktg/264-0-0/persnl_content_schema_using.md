---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a6b8324bea326d48f82dd0b379561aa18c33aeb33493249a4bd5bf68c8d7162
title: Using Content Schemas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_content_schema_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23b7cf05a410f0e260075265c47c508464fd8011db803ccea2aa9c7466f6b38d
description: Personalization content schemas (previously called response templates) are required when configuring personalization points, personalization campaigns, and personalization decisions. A content schema defines the configuration options available to marketers when they’re building a personalization decision. The content schema also ensures that all decision responses for a given personalization point or campaign return data in the same format.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Using Content Schemas

Personalization content schemas (previously called response templates) are required when configuring personalization points, personalization campaigns, and personalization decisions. A content schema defines the configuration options available to marketers when they’re building a personalization decision. The content schema also ensures that all decision responses for a given personalization point or campaign return data in the same format.

The primary functions of a content schema include:

- **Configuration Definition:** The content schema specifies the personalization attributes and configuration options available when creating personalization decisions or experiment cohorts.
- **Data Shape:** A schema defines the "shape" or format of the data returned in a decision response, such as which specific item attributes (IDs, URLs, prices, sizes, colors, and so on) to include. The schema ensures a consistent user experience within a specific channel and across different channels.
- **Channel Reuse:** Unlike models requiring channel-specific assignments, content schemas are channel-independent, enabling use of the same personalization point logic across web, mobile, or server-side applications.

When using content schemas keep these considerations in mind:

- Content schemas are defined using a personalization type. The personalization type defines the personalization category the schema can support.
- Content schemas support three personalization types: Recommendations, Dynamic Content (formerly called Manual Content), and Profile Data.
    - **Recommendations:** Dynamic and highly personalized, recommendations often leverage machine learning to deliver individualized 1:1 experiences using a defined recommender that's built against both a profile and item data graph. Recommenders rely on Data 360 data graphs to determine who is eligible to receive personalized content and what content is available to recommend.
    - **Dynamic Content:** Using a rules-based form of personalization, dynamic content uses specifically configured content, such as CTA text or image URLs, directly into configuration fields defined by the associated content schema. This content is stored on the personalization decision itself rather than in Data 360, and it is typically used for elements like banners, infobars, or pop-ups.
    - **Profile Data:** Profile data personalization points return only merge-field data. You can use this personalization type if you have Data 360 real-time capabilities; Salesforce Personalization isn’t required. Profile data decisions don’t count toward Salesforce Personalization credit consumption.
- Personalization points support all three content schema types; personalization campaigns support only dynamic content and recommendation schemas.

#### See Also

- [Content Schemas](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema.htm&release=264.0.0&type=5 "Salesforce content schemas define the structure and configuration of data returned by a personalization decision. They act as a bridge between the underlying data structure and a business user's configuration experience, ensuring that personalized content—such as AI-driven recommendations or dynamic content—is delivered in a consistent, uniform format across various channels.")
- [Configure a Personalization Content Schema](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_configure.htm&release=264.0.0&type=5 "To make sure that the requesting app consistently renders your personalization output the same way, you use a personalization content schema (formerly called a response template) to define the shape of the personalization data.")
- [Personalization Points in Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point.htm&release=264.0.0&type=5 "Use Salesforce Personalization in Marketing Cloud Next to create a personalization point. This object delivers personalized content by tying together a data space, profile data graph, personalization type, and response template. After you define these entities, you can add decisions and targeting rules to the personalization point.")
- [Configure a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_personalization_point_configure.htm&release=264.0.0&type=5 "When you configure a personalization point, you define the data space that the personalization point uses for data and the profile data graph to use for making decisions. You also select a personalization type to define the kind of personalization to provide and a schema to ensure that decision responses appear in a consistent format.")
- [Personalization Campaigns](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign.htm&release=264.0.0&type=5 "Use a guided configuration workflow to create a personalization campaign.")
- [Create a Personalization Campaign](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_create.htm&release=264.0.0&type=5 "Configure a personalization campaign using a guided configuration process that steps you through creating, mapping, and deploying a personalized experience.")