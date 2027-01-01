---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73b81c62cde52fcea60610f92244af2a16cfe27d8b8cebb0472d3e615d918eab
title: Content Personalization in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8939b510baf8ce05f0eeb31389998d8ac38f41dc7a43645e584bdbb9d57e18db
description: To increase customer engagement and improve conversations, personalize your marketing content. Create one email with dynamic content variations that appear for different recipients based on targeting rules. Get timely and accurate results for merge fields in marketing messages, landing pages, and reusable content blocks by referencing personalized data. For example, include a name attribute from a customer’s unified individual profile, include product purchase or subscription event data, or reference attributes from across related data objects, such as a contact from an account.
products:
  - Marketing
release: "264"
---
# Content Personalization in Marketing Cloud Next

To increase customer engagement and improve conversations, personalize your marketing content. Create one email with dynamic content variations that appear for different recipients based on targeting rules. Get timely and accurate results for merge fields in marketing messages, landing pages, and reusable content blocks by referencing personalized data. For example, include a name attribute from a customer’s unified individual profile, include product purchase or subscription event data, or reference attributes from across related data objects, such as a contact from an account.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

Before marketers can use merge fields or create dynamic content, [Set up Personalization Features](https://help.salesforce.com/s/articleView?id=mktg.mktg_data_graph_setup.htm&type=5&language=en_US).

- **[Manage Data Sources for Personalizing Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_data_sources.htm&release=264.0.0&type=5)**  
    To embed personalized data in your marketing content, add a data source. A data source represents an object or element from your org that contains fields and data. After you select a data source, its fields and attributes are available to use in merge fields, expressions, repeater components, and dynamic content.
- **[Personalize Content with Merge Fields in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_merge_fields.htm&release=264.0.0&type=5)**  
    Use merge fields to personalize your marketing content with customer data. For example, personalize an email with your customer's name or customize a landing page with products you know they're interested in.
- **[Create an Expression for a Personalized Merge Field in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_expression_create.htm&release=264.0.0&type=5)**  
    Get more consistency and control over how data is referenced in your marketing content by saving personalized merge field criteria in an expression. Define filter and sort options across related data objects to select the right attribute for the merge field. Save the expression, including the references to those data objects, in Salesforce CMS. You can reuse the expression in email, SMS, MMS, RCS, WhatsApp, In-App, and Push messages.
- **[Create and Manage Variations in Marketing Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_create_variations.htm&release=264.0.0&type=5)**  
    Personalize emails or landing pages with dynamic content. Create a single variation and configure a targeting rule to determine when that variation appears. Or create variations that use existing personalization settings and targeting rules by cloning a personalization point. Prioritize the most relevant content if someone qualifies for more than one variation.
- **[Link Components to an Existing Personalization Point in Dynamic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_ppoint_link.htm&release=264.0.0&type=5)**  
    To control multiple dynamic components with the same personalization settings and rules, link multiple components or fields to one personalization point. When you add or delete variations, edit targeting rules, or reorder priorities, your changes apply to all the components or fields linked to that personalization point.
- **[How Dynamic Content and Salesforce Personalization Work Together](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_ep.htm&release=264.0.0&type=5)**  
    Dynamic content in Marketing Cloud Next improves conversations and relationships with customers, and it can lead to more effective campaigns. Personalization points, decisions, and targeting rules from Salesforce Personalization power dynamic content. Dynamic components and fields are associated with personalization points, and variations are associated with decisions and targeting rules.
- **[Linked Personalization Points in Dynamic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_ppoint_reuse.htm&release=264.0.0&type=5)**  
    To control variations in an email or landing page with the same personalization settings, link multiple components to a personalization point. Any changes that you make to the personalization settings apply to all the linked components. You can also personalize more components in an email without going over the limit of 25 personalization points per content item.
- **[Add a Repeater to a Marketing Email](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_repeater.htm&release=264.0.0&type=5)**  
    Show a series of items such as new or best-selling products, recent order updates, upcoming events or promotions, and more with a repeater component. Connect the repeater to a data source, such as an event, default data graph attribute, Personalization recommender, or personalization point. Customize the repeater layout, and add merge fields to the nested components to show data from the repeater source.
- **[Show Personalization Recommendations by Using Repeaters](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_repeater_recommendation.htm&release=264.0.0&type=5)**  
    To show a series of recommendations to customers, such as suggested products or services, connect a repeater to a Salesforce Personalization recommender or use a personalization point of type Recommendations. To show attributes from related objects, such as offer treatments, use a personalization point data provider.
- **[Add an ML-Based Recommender to a Marketing Email](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_objective_recommenders_emails.htm&release=264.0.0&type=5)**  
    Instead of writing rules to decide which content each contact sees, let a recommender choose the best content for each contact at send time. The recommender is powered by Salesforce Personalization and improves over time as it learns from engagement.
- **[Use Personalization Point Data in Merge Fields](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_ppoint_data_source.htm&release=264.0.0&type=5)**  
    Show content that Salesforce Personalization selects for each recipient by adding a personalization point as a data source. Then use its attributes in merge fields.