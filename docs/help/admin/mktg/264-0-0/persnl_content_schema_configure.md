---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43dc284607623b9ecf81d0239d1d4b2eb5be1d4da1daef7e3c624b137a5bffc8
title: Configure a Personalization Content Schema
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_content_schema_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 500a8ab6d3a427741997dbf121ccea089b242227fb39bfca45d5b44adab7d33a
description: To make sure that the requesting app consistently renders your personalization output the same way, you use a personalization content schema (formerly called a response template) to define the shape of the personalization data.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure a Personalization Content Schema

To make sure that the requesting app consistently renders your personalization output the same way, you use a personalization content schema (formerly called a response template) to define the shape of the personalization data.

Personalization content schemas are required when configuring personalization points and personalization decisions. A content schema defines the configuration options available to marketers when they’re building a personalization decision. The content schema also makes sure that all decision responses for a given personalization point return data in the same format.

1. From the App Launcher, search for and select **Personalization Content Schema**.
2. Click **New**.
3. Select how you want to get started.
    - To create the personalization content schema from scratch, select **Manual Setup** and click **Next**.
    - To import a personalization content schema from an installed data kit, select **Use a Data Kit** and click **Next**.
4. For the Manual Setup configuration method:
    1. Select the data space that you want the personalization content schema to use.
    2. Select a personalization type for the content schema.
        
         
        | Personalization Type | Description |
        | --- | --- |
        | Recommendations | Content schemas with a recommendations personalization type are available for use on personalization points configured using a recommendations personalization type. |
        | Dynamic Content | Content schemas with a dynamic content personalization type are available for use on personalization points configured using a dynamic content personalization type. |
        | Profile Data | Profile data content schemas are available for use with profile data personalization points. |
    3. Enter a name for the personalization content schema and an optional description.
        
        The API name is auto-generated.
    4. Click **Next**.
5. For the Use a Data Kit configuration method:
    
    1. Select a data space.
    2. Search for or select a data kit to view its contents.
    3. Select the personalization content schema to import and click **Next**.
    4. (Optional) Change the name and description.
    5. Click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note Only unmanaged data kits are available for this configuration method. If no unmanaged data kits contain the object, create it manually.
6. Add any personalization attributes.
    
    Each personalization attribute specifies a text entry field that appears when configuring associated personalization decisions. Using the text entry field, a marketer or business user can provide additional information that they want to return to whomever qualifies for the decision. For example, you can add an attribute for providing header text to a set of recommendations, call to action text, and a URL when providing dynamic content.
    
    For profile data content schemas, you can use only merge fields to set personalization attribute values in personalization decisions. Free-form text entry isn’t supported.
7. When configuring a content schema for dynamic content, click **Save**.
8. When configuring a content schema for recommendations, click **Next** and define the information that you want to return in a decision response.
    1. Select the data model object (DMO) to use as a data source.
        
        An item data graph is required to configure a recommender. When configuring a content schema for recommendations personalization types, only DMOs that are used as the root object of an item data graph are provided for selection. After you select a DMO, you can define what information about that DMO you want to return in a decision response.
        
        By default, the primary key of the DMO is selected. Using only the primary key provides the option of rendering recommendation results using a third-party system. For example, when configuring a product recommendations strategy, you can use the primary key to return only item product IDs in a response for rendering by the receiving system.
    2. (Optional) Select DMO fields that you want the recommender to use when providing recommendations.
        
        You select fields by moving them from the Available DMO Fields list to the Selected DMO Fields list. All available DMO fields appear as selection options. You can use the up and down arrows to the right of the selected fields list to change the order in which fields are returned in the decision response.
    3. (Optional) Click **Add Related Object Attributes** and select the DMO to use as an additional data source.
        
        Use this option when your content has variants for the recommended items. For example, an offer with different content for each channel or a product with multiple image variants stored in a related DMO.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
        
        Note By default, Personalization selects a content variant at random when a related DMO contains multiple content variants for a recommended item. Offer Treatment Selection is available only for objective-based recommenders whose item data graph uses the Offer DMO as its root object. To use engagement data and machine learning to select a content variant, configure Offer Treatment Selection in an objective-based recommender. See [Configure an Objective-Based Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_configure_objective_based.htm&release=264.0.0&type=5 "Using a deep learning model, an objective-based recommender generates personalized, targeted recommendations for individuals to advance a specific business-related goal. Select a predefined objective or create a custom objective. Predefined objectives require the related Data 360 entities in your profile and item data graphs.").
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
        
        Note You can add up to 5 related objects in a content schema.
    4. (Optional) Select DMO fields from the related DMO that you want the recommender to use when providing recommendations.
    5. Save your work.

#### See Also

- [Content Schemas](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema.htm&release=264.0.0&type=5 "Salesforce content schemas define the structure and configuration of data returned by a personalization decision. They act as a bridge between the underlying data structure and a business user's configuration experience, ensuring that personalized content—such as AI-driven recommendations or dynamic content—is delivered in a consistent, uniform format across various channels.")
- [Using Content Schemas](https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_using.htm&release=264.0.0&type=5 "Personalization content schemas (previously called response templates) are required when configuring personalization points, personalization campaigns, and personalization decisions. A content schema defines the configuration options available to marketers when they’re building a personalization decision. The content schema also ensures that all decision responses for a given personalization point or campaign return data in the same format.")
- [Configure a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_personalization_point_configure.htm&release=264.0.0&type=5 "When you configure a personalization point, you define the data space that the personalization point uses for data and the profile data graph to use for making decisions. You also select a personalization type to define the kind of personalization to provide and a schema to ensure that decision responses appear in a consistent format.")
- [Personalization Point Considerations](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_considerations.htm&release=264.0.0&type=5 "When configuring a personalization point, keep these considerations in mind.")
- [Create a Personalization Campaign](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_create.htm&release=264.0.0&type=5 "Configure a personalization campaign using a guided configuration process that steps you through creating, mapping, and deploying a personalized experience.")