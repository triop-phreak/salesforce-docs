---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 831468899cd435595b458b442a41b94d17923985fca9fabffaf0b172cb4225b1
title: Set Up Offer Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/offers_set_up_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.offers_set_up_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c67209ca1db716695b049bc5af6a6dcbb80fcebe58f8c694a520afbe90429b0
description: Configure Data Cloud and Salesforce Personalization to set up the data required to show personalized offers. For example, show offers based on a customer's browsing and purchase history.
products:
  - Marketing
release: "264"
---
# Set Up Offer Personalization

Configure Data Cloud and Salesforce Personalization to set up the data required to show personalized offers. For example, show offers based on a customer's browsing and purchase history.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management and Salesforce Personalization</td></tr></tbody></table>

Before you set up offer personalization, [set up Data 360 for Offer Management](https://help.salesforce.com/s/articleView?id=mktg.offers_setup_data_kit.htm&release=264.0.0&type=5 "Install the Global Promotions Management data stream bundle to send data from Offer Management objects to Data 360.").

## Set Up Data 360 for Personalization

Configure a permission set to provide access to Personalization and offers data. Then deploy Salesforce Personalization foundational data to install objects and preconfigured insights required for Personalization to work with Data 360.

1. [Create a permission set with the appropriate personalization permissions](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_permission_set_create.htm&type=5&language=en_US).
2. To provide Data 360 access to Personalization objects, [configure the Data Cloud permission set with the personalization permissions](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_permission_set_update_data_cloud_connector_permissions.htm&type=5&language=en_US).
3. For Personalization to work with Data 360, [deploy Salesforce Personalization foundational data to install objects and preconfigured insights required](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_deploy_foundational_data.htm&type=5&language=en_US).

## Capture Data from Your Website in Data 360

Connect your website with Data 360 and install the Interactions SDK that sends data from your website to Data 360. Then, create a data stream to capture the website data to data lake objects (DLOs). Finally, map the data in DLOs to data model objects (DMOs).

1. [Create a Website Connector](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#create-a-website-connector).
2. [Upload the event schema of your website](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#upload-your-event-schema).
3. [Install the Interactions SDK on your website](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#install-the-interactions-sdk-on-your-website).
4. [Create and upload a sitemap of your website](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#create-and-upload-a-sitemap).
5. [Create a website data stream](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html?q=data%20streams#create-a-website-data-stream)
6. [Map website connector object fields to Data Model Objects.](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html?q=data%20streams#map-website-connector-object-fields)

## Create Calculated Insights and Data Graphs

Before configuring a profile data graph for use with the Maximize Revenue Recommender, complete these tasks.

- Create and map SalesOrderProductEngagement.ProductOrderEngagementId field and ProductOrderEngagement.Id field to their respective DMOs.
- For the Sales Order Product Engagement object relationships, create a N:1 (ManyToOne) active relationship between its Product Order Engagement Id field and the Product Order Engagement Id field of the Product Order Engagement object.

Create Data Graphs for Offers and Profiles to bring together structured data, including insights, from your Data Model Objects (DMOs) in Data 360.

1. To match information about active users to a unified profile object consolidating profile data from different sources, [configure real-time identity resolution for personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_real_time_identity_resolution_for_einstein_personalization.htm&language=en_US&type=5).
2. [Create calculated insights](https://help.salesforce.com/s/articleView?id=data.c360_a_authoring_methods_for_insights.htm&type=5&language=en_US). For example, [create a calculated insight using SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_get_started_with_calculated_insights.htm&type=5&language=en_US) that identifies unique offers and calculates their average priority level.`SELECT ssot__Offer__dlm.ssot__Id__c as offer_id__c, AVG(ssot__Offer__dlm.ssot__PriorityNumber__c) as offer_priority__c FROM ssot__Offer__dlm GROUP BY offer_id__c`
3. [Create these Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&type=5&language=en_US).
    - Real-Time Profile
    - Offer

After your marketing managers personalize offers, use the [Decisioning API](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/decisioning-api-reference.html) to show relevant content to users.