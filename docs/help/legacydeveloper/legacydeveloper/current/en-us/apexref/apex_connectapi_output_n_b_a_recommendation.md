---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 74b4a4ce9ba8f567027f4e723d8d30fb9f031e6cdf977692a298a094a1d844fc
title: ConnectApi.NBARecommendation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_n_b_a_recommendation.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_n_b_a_recommendation.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28e90310ee421df6722e5a9eb6282dd04503a0029d6494e857b9ded1c5645abc
description: A recommendation returned by a recommendation strategy.
---
# ConnectApi.NBARecommendation

A recommendation returned by a recommendation strategy.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| aiModel | String | Reserved for future use. | 47.0 |
| acceptanceLabel | String | Text indicating user acceptance of the recommendation. | 45.0 |
| description | String | Description of the recommendation. | 45.0 |
| externalId | String | External ID of the recommendation. This ID doesn’t need to be a Salesforce 18-character ID. For example, it can be a product number from an external system. | 46.0 |
| imageUrl | String | URL to the asset file to display. | 45.0 |
| recommendation​Mode | String | Reserved for future use.Mode of recommendation, if you’re using Einstein Intelligent Offers, an AppExchange package. | 46.0 |
| recommendation​Score | Double | Reserved for future use. | 46.0 |
| rejectionLabel | String | Text indicating user rejection of the recommendation. | 45.0 |
| target | [ConnectApi.​AbstractNBATarget](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_n_b_a_target.htm "A recommendation target of a recommendation strategy.") | Target to act on. | 45.0 |
| targetAction | [ConnectApi.​AbstractNBAAction](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_n_b_a_action.htm "A recommended action of recommendation strategy.") | Action to recommend. | 45.0 |

#### See Also

- [ConnectApi.NBARecommendations](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_n_b_a_recommendations.htm "Recommendations returned by a recommendation strategy.")