---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50cbcc46ae62e75da2fe4f2afe425bf468ef93b78a9337ca0d3b25819588f289
title: Personalization Point Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_personalization_point_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a0d30378615332453927f0a67c7ff95a6e968742fcc1ecd27ef2783171e3a1f
description: When configuring a personalization point, keep these considerations in mind.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Personalization Point Considerations

When configuring a personalization point, keep these considerations in mind.

- A personalization point requires access to certain data before you configure it. This data resides in Data 360 or is generated using Data 360 functions, such as a data graph or calculated insight. Before configuring a personalization point, set up Data 360 for use with Salesforce Personalization.
- A personalization point is linked to a single data space, but a data space can have multiple personalization points linked to it.
- You associate a personalization point with a profile data graph that resides in the data space that you select.
- The profile data graph you associate with a personalization point impacts the configuration of experiment cohorts and decisions in these ways:
    - Availability of Recommenders: For personalization points that provide recommendations, you can select only recommenders that were built using the same profile data graph as the personalization point. This restriction ensures that necessary profile data is available for the recommender to reference at run time.
    - Availability of Data Points for Targeting: The data points available on the profile data graph are eligible for use in decision or experiment targeting logic. The profile data graph data types available for use in targeting rules include direct attributes, related attributes, calculated insights, and segment memberships.
- For increased security, you can designate a personalization point as requiring authentication. When authentication is required for the personalization point, evaluations can occur only when using Salesforce Personalization's authenticated decisioning API end point.
- When defining a personalization point or personalization decision, you assign a personalization content schema. The personalization content schema defines the format of the personalized content, schema selection options are dependent on the personalization type that you select.
- You can create multiple decisions for each personalization point.
- The order in which you create each decision determines its initial priority, but you can modify a decision’s priority at any time.
- Marketers can add personalization points of type Dynamic Content or Recommendations as a data source in Marketing Cloud Next content. Changes that you make to these personalization points, such as edits to decisions or targeting rules, affect the content that’s sent.
- You can’t delete a personalization point that’s used as a data source in marketing content. When you try to delete it, a message lists the content that uses it. Remove the personalization point from that content, and then delete it.

#### See Also

- [Configure a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_personalization_point_configure.htm&release=264.0.0&type=5 "When you configure a personalization point, you define the data space that the personalization point uses for data and the profile data graph to use for making decisions. You also select a personalization type to define the kind of personalization to provide and a schema to ensure that decision responses appear in a consistent format.")
- [Add a Decision to a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_add.htm&release=264.0.0&type=5 "A decision consists of targeting rules. The personalization point uses the decision to determine whether the individual who is engaging with your website or app is eligible to receive personalization content.")
- [Configure a Personalization Content Schema](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_configure.htm&release=264.0.0&type=5 "To make sure that the requesting app consistently renders your personalization output the same way, you use a personalization content schema (formerly called a response template) to define the shape of the personalization data.")
- [Use Personalization Point Data in Merge Fields](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_ppoint_data_source.htm&language=en_US)