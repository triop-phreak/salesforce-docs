---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0228d9729905439d6b7a4f5b6a1597496286f3850ab5a41ccae5d921bef81937
title: ConnectApi.RelatedFeedPost
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_abstract_related_feed_post.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_related_feed_post.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4c6fad1057a0c7ab4731d160969d1dda20713508d97c379414592d1dd47fcda
description: This class is abstract.
---
# ConnectApi.RelatedFeedPost

This class is abstract.

Subclass of [ConnectApi.ActorWithId](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_actorWithIdOutput.htm "Actor with ID.").

Superclass of: [ConnectApi.RelatedQuestion](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_related_question.htm "A related question.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| score | Double | Score of the related feed post that indicates how closely related it is to the context feed post. | 37.0 |
| title | String | Title of the related feed post. | 37.0 |

#### See Also

- [ConnectApi.RelatedFeedPosts](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_related_feed_post_collection.htm "A collection of related feed posts.")