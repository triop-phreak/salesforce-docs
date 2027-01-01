---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0b6e5423207432cdff2d066ecbeda0bfd627d18cf13cec66ab2bed2f14a8182
title: Create Required Data Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_qs_create_required_data_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_create_required_data_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94097b56eb2393ee5dd89e86dddb93413ee53413b55110bea31e1d4bd365265b
description: "Instead of querying your entire database every time you want to serve personalized content, Data 360 and Salesforce Personalization use data graphs, which organize and store only relevant data. For Salesforce Personalization, you can use two data graphs: a real-time profile data graph for person details, and a standard item data graph for product and content information."
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create Required Data Graphs

Instead of querying your entire database every time you want to serve personalized content, Data 360 and Salesforce Personalization use data graphs, which organize and store only relevant data. For Salesforce Personalization, you can use two data graphs: a real-time profile data graph for person details, and a standard item data graph for product and content information.

You’re in control of what fields appear in the data graph, and you can even add segments, insights, and related objects for additional context. The mappings in your data graph depend on your organization and your business goals.

1. From the App Launcher, search for and select **Data Graphs**.
2. Click **New**, and click **Start from Scratch**.
    1. Choose a near real-time data graph or a real-time data graph.
    2. Select or enter a value for each property field.
    3. Click **Next**.
3. If you're creating a real-time data graph, set the consumption limits, and click **Next**.
    
    Consumption limits can impact cost and performance. See [Record Caching and User Session Length in Real-Time Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_record_caching_in_rt_data_graphs.htm&type=5&language=en_US).
4. Select fields from the primary DMO to include in the data graph.
    
    The primary key field, related key qualifier field, and applicable foreign key fields are selected by default and added to the data graph for the primary DMO and its related objects.
5. To add related objects, click **+** or search for a DMO, and select fields for each related object.
    
    ![Image that shows a DMO with the plus icon to add related objects.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_create_datagraph.png)
    
    If a DMO has more than one path, choose a path from the list of results. Longer paths add more levels to your data graph.
    
    To apply filter settings, go to the Filters tab. ‌The available filter settings depend on the DMO category.
    
    In real-time data graphs, the relationship join must use the primary key of the parent data model object (DMO). If a relationship requires a non–primary key field from the parent DMO, it isn’t supported for real-time data graph.
6. To view the structure of the JSON blob, click **Preview**.
7. Save your work.
    - To save the data graph without making it active, click **Save Draft**. The data graph is saved in draft status.
    - To create the data graph, click **Save and Build**.
8. Select a 30 minute refresh interval for the data graph.

#### See Also

- [_Salesforce Help:_ Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US)