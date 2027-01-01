---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49e0a483de1f69409bc82f73c29128126e70898bd9714a9f61fe5ba206dc55fc
title: Standard Profile Data Graphs in Personalization Points
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_personalization_point_standard_profile_data_graphs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_standard_profile_data_graphs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bd91e89e61364d027da1fe8e45156e358b2ba9d6e8c9604a0f73f5ec36122f2
description: Real-time data graphs work across all personalization scenarios, however some use cases don’t necessarily require a real-time understanding of an individual. Use a standard profile data graph in such scenarios.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Standard Profile Data Graphs in Personalization Points

Real-time data graphs work across all personalization scenarios, however some use cases don’t necessarily require a real-time understanding of an individual. Use a standard profile data graph in such scenarios.

These are some scenarios where you can use a standards profile data graph:

- Outbound Messaging: For many messaging scenarios, recipients aren’t necessarily active when a message is sent. Therefore, unlike the mobile or web scenarios, there is no session level context or interaction data that can improve personalization decisions. In this case, a standard data graph provides all necessary context to make a relevant personalization decision.
- Batch Personalization: Batch personalization decisions don’t need real-time data as they aren’t shown to an end customer in real-time. They are often included as part of an outbound message.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_important.png)

Important Personalization points available for selection in the Web Personalization Manager (WPM) are restricted to only display personalization points that are built against a real-time profile data graph.

When a personalization request contains a personalization point that uses a standard data graph, the calling and evaluation pattern differs from requests made using real-time profile data graphs. The difference primarily includes omitting profile lookup. By omitting this step, Salesforce Personalization maintains decisioning times in milliseconds, as standard data graphs are not optimized for real-time retrieval.

To avoid improper decision evaluation and ensure necessary access to data for decision evaluation, include the individual’s profile data graph JSON in the context object of the request. Unless an individuals profile data graph is passed as part of the personalization request, Salesforce Personalization uses a blank, anonymous profile for evaluating a decision configured against a standard data graph. As a result, the targeting rules evaluate to false when written against profile data or against recommender filter logic that references profile data.

When Salesforce Personalization receives a request for a personalization point configured using a standard profile data graph, it performs these steps.

**Salesforce Personalization Pipeline for Standard Profile Data Graph**

![An image depicting the steps followed by Salesforce Personalization to process a personalization request when a personalization point is configured using a standard profile data graph.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_points_std_profile_data.png)

1. Makes a request, including the individual’s full profile data graph JSON and personalization point, to Salesforce Personalization’s decision API.
2. Omits the call to Data 360 profile API as the personalization point uses a standard data graph.
3. Evaluates decisions using the profile data graph JSON included in the context object of the request.
4. Runs the selected decision or cohort.
5. Returns a decision to the requesting application for rendering.
6. Logs the decision in the personalization log in Data 360.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)

Note For batch personalization and messages sent using Marketing Cloud Growth or Marketing Cloud Advanced, a calling pattern where the profile data graph is included as part of the personalization request is automatically in place.