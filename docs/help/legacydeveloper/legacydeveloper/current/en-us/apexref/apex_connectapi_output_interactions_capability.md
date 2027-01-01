---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 210bace8d6729736d792ade0de4023fa1b40ea82e32ca50184d769fad49a2518
title: ConnectApi.InteractionsCapability
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_interactions_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_interactions_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 191ca347217e50dc80001777b94a8bac73d9753dd5ce932b2e00b6a7906e630b
description: If a feed element has this capability, it has information about user interactions.
---
# ConnectApi.InteractionsCapability

If a feed element has this capability, it has information about user interactions.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capability.htm "A feed element capability, which defines the characteristics of a feed element.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| count | Long | The number of individual views, likes, and comments on a feed post.This count appears in the UI under the feed post as the number of views, for example, “5 views.” | 37.0 |

#### See Also

- [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm "A container for all capabilities that can be included with a feed element.")
- [ConnectApi.RelatedQuestion](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_related_question.htm "A related question.")