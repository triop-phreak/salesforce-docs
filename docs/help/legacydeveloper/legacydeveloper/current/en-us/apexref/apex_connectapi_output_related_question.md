---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 682441771f42c7b63fa88ef1f8b081c57bbbfd83abe738cf7e713ea55fc60428
title: ConnectApi.RelatedQuestion
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_related_question.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_related_question.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 011f8bd0ccc049f5186709f53efbfb8a1facbe9243494c9a3baceed63cbcbece
description: A related question.
---
# ConnectApi.RelatedQuestion

A related question.

Subclass of [ConnectApi.RelatedFeedPost](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_related_feed_post.htm "This class is abstract.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| hasBestAnswer | Boolean | Indicates whether the question has a best answer. | 37.0 |
| interactions | [ConnectApi.InteractionsCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_interactions_capability.htm "If a feed element has this capability, it has information about user interactions.") | The number of individual views, likes, and comments on a question. | 38.0 |