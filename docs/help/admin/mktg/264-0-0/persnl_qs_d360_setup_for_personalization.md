---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 639f0e4116cfd86b308c2a7602971d04edc3e297b6692426f1679b024d3bb129
title: "Setup Guide: Data 360 for Salesforce Personalization"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_qs_d360_setup_for_personalization.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_d360_setup_for_personalization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6438059fd8a6eafbea1512bd01bfca0036a621da2e63c67b4be859a735d76142
description: This guide covers the steps to set up Data 360 to support Salesforce Personalization for Marketing Cloud Next. It outlines basic recommendations, so that your team can get up and running. For in-depth information, special features, or customization options, we provide additional resources along the way.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Setup Guide: Data 360 for Salesforce Personalization

This guide covers the steps to set up Data 360 to support Salesforce Personalization for Marketing Cloud Next. It outlines basic recommendations, so that your team can get up and running. For in-depth information, special features, or customization options, we provide additional resources along the way.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Personalization Starter add-on.</td></tr></tbody></table>

1. **[Getting to Know Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_getting_to_know_personalization.htm&release=264.0.0&type=5)**  
    Salesforce Personalization Marketing Cloud Next works with Data 360 to provide personalized experiences across Salesforce clouds. It uses objective-based (using ML), or rules-based content recommenders to deliver personalized experiences to customers across channels. For simple use cases, you can also configure rules to surface specific content assets.
2. **[Assigning Permissions to Admins and Users](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_assigning_permissions.htm&release=264.0.0&type=5)**  
    To set up Salesforce Personalization, you work in Salesforce Setup, Data 360 Setup, and the Data 360 and Salesforce Personalization apps. Before you begin, make sure you and other admins on your team have the necessary roles and permissions.
3. **[Enable Data 360 and Deploy Personalization Data Kits](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_enable_data_360_deploy_persnl_data_kits.htm&release=264.0.0&type=5)**  
    Turn on Data 360 and deploy data kits to provide the unified data and necessary infrastructure to power the core capabilities of Salesforce Personalization.
4. **[Schedule Required Calculated Insights](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_schedule_required_ci.htm&release=264.0.0&type=5)**  
    After the calculated insights from the data kit are available, you must schedule them to run periodically. This data is used to generate the metrics that measures and populates the personalization pipeline intelligence dashboard. A Data 360 Admin can complete this task in the Data 360 app.
5. **[Building a Data 360 Sitemap for Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_sitemap_building.htm&release=264.0.0&type=5)**  
    To assist with building a Data 360 sitemap for Personalization, you can use the Salesforce Data 360 Sitemap Builder. This tool is a low-code to no-code Chrome extension tool that helps to simplify the creation of Data 360 sitemaps and schemas. The purpose of this extension is to help decrease the need for JavaScript programming knowledge, and make personalization implementation more accessible to non-developers.
6. **[Configure a Website Connector](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_configure_website_connector.htm&release=264.0.0&type=5)**  
    To allow data to move between interactions on your website and Salesforce Personalization, you must create a connector, create a sitemap, and install the SDK that sends interaction data back to Salesforce Personalization.
7. **[Upload an Event Schema](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_upload_an_event_schema.htm&release=264.0.0&type=5)**  
    When you set up a website connector to send event data to Data 360, you must upload a schema file in JSON format that outlines the structure of the event data that you’re tracking.
8. **[Configure and Map Data Streams](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_configure_and_map_data_streams.htm&release=264.0.0&type=5)**  
    Installing the data kits add the objects and fields that store marketing data. However, the data kits only deploy datastreams used for analytics and attribution. To bring external data and make it available to your marketing tools and processes, you must deploy data streams and map them to the Data 360 objects.
9. **[Configure Identity Resolution Rules](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_configure_identity_resolution_rules.htm&release=264.0.0&type=5)**  
    Identity resolution is a critical step to organizing and unifying your data. Usually, when your data originates from many systems, it’s modeled and labeled differently in each place. Identity resolution rulesets define the relationships among data model objects (DMOs) and their fields. After you configure these rules, Data 360 can organize related and duplicate data into unified individual records that marketers can use for cross-channel personalization.
10. **[Create Required Data Graphs](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_create_required_data_graphs.htm&release=264.0.0&type=5)**  
    Instead of querying your entire database every time you want to serve personalized content, Data 360 and Salesforce Personalization use data graphs, which organize and store only relevant data. For Salesforce Personalization, you can use two data graphs: a real-time profile data graph for person details, and a standard item data graph for product and content information.
11. **[Create Calculated Insights for Targeting](https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_create_ci_for_targeting.htm&release=264.0.0&type=5)**  
    Calculated Insights can streamline your personalization strategy for rules-based recommenders and recommendation filters. For example, add a calculated insight to your item data graph to identify most viewed or most purchased products or to restrict products for certain recommendations.