---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 6058ba4544dd674530577646c99d6f203c84906d251e172c038eb83655bee604
title: ConnectApi.RecommendationReactions
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_n_b_a_reaction_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_n_b_a_reaction_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fddb0eeb71906a24b6e015f0ad26c980082dd6492eb0d2b777f0ae28dcfad40
description: A list of recommendation reactions.
---
# ConnectApi.RecommendationReactions

A list of recommendation reactions.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currentPageUrl | String | URL to the current page of reactions in the collection. | 45.0 |
| nextPageUrl | String | URL to the next page of reactions in the collection. | 45.0 |
| reactions | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​Recommendation​Reaction](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_n_b_a_reaction.htm "A reaction to a recommendation produced by a recommendation strategy")\> | Collection of recommendation reactions. | 45.0 |