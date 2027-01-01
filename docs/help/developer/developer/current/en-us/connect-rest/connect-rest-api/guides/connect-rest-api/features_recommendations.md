---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46772c890c30e91f7fded65f89cb7c3d7b7523296bb89cd7d1cc93fc61c4e0d8
title: Recommendations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/features_recommendations.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_recommendations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ba39d3172324fe789bdc2e9957ffc2b8304c2ca37669e6d76078c8fe8c142b8
products:
  - Salesforce Platform
---
# Recommendations

Salesforce provides several types of recommendations, and Connect REST API supports Einstein Next Best Action, custom recommendations for Experience Cloud sites, and Chatter recommendations.

## Einstein Next Best Action

Einstein Next Best Action lets you use strategies to recommend actions and offers. You can deliver the right recommendation at the right moment to the right person. Integrate business rules, predictive models, and data—both inside and outside of Salesforce—to create unique strategies for all your use cases.

Available resources for Einstein Next Best Action recommendations:

| Resource                                                            | HTTP Method                                                                                                                                      | Task                                        |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| `/connect/recommendations/{recommendationId}`                       | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Next-Best-Action-Resources/operation/getRecommendation)               | Get a recommendation.                       |
| `/connect/recommendation-strategies/{strategyName}/recommendations` | [POST](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Next-Best-Action-Resources/operation/executeStrategy)                | Execute a strategy.                         |
| `/connect/recommendation-strategies/reactions`                      | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Next-Best-Action-Resources/operation/getRecommendationReactions)      | Get user reactions to recommendations.      |
| `/connect/recommendation-strategies/reactions`                      | [POST](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Next-Best-Action-Resources/operation/setRecommendationReaction)      | Record a user reaction to a recommendation. |
| `/connect/recommendation-strategies/reactions/{reactionId}`         | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Next-Best-Action-Resources/operation/getRecommendationReaction)       | Get a recommendation reaction.              |
| `/connect/recommendation-strategies/reactions/{reactionId}`         | [DELETE](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-core#tag/Next-Best-Action-Resources/operation/deleteRecommendationReaction) | Delete a recommendation reaction.           |

## Custom Recommendations for Experience Cloud Sites

Create custom recommendations that appear in Experience Cloud sites, encouraging users to watch videos, take training, and more. Target specific audiences and use channels to specify locations for the recommendations.

These recommendations appear by default on the Customer Service template. They appear on the home and question detail pages and in the feed in Salesforce mobile web. They also appear anywhere community managers add recommendations using Experience Builder in the Customer Service template.

So that users don’t see the same recommendations all the time, Salesforce periodically removes and brings back custom recommendations that haven’t been accepted or dismissed.

Available resources for custom recommendations in Experience Cloud sites:

| Resource                                                                 | HTTP Method                                                                                                                                                                  | Task                                                                    |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `/connect/recommendation-definitions`                                    | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Definition-Resources/operation/getRecommendationDefinitionCollection)    | Get a list of custom recommendation definitions.                        |
| `/connect/recommendation-definitions`                                    | [POST](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Definition-Resources/operation/postRecommendationDefinitionCollection)  | Create a custom recommendation definition.                              |
| `/connect/recommendation-definitions/{recommendationDefinitionId}`       | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Definition-Resources/operation/getRecommendationDefinition)              | Get information about a custom recommendation definition.               |
| `/connect/recommendation-definitions/{recommendationDefinitionId}`       | [PATCH](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Definition-Resources/operation/patchRecommendationDefinition)          | Modify a custom recommendation definition.                              |
| `/connect/recommendation-definitions/{recommendationDefinitionId}`       | [DELETE](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Definition-Resources/operation/deleteRecommendationDefinition)        | Delete a custom recommendation definition.                              |
| `/connect/recommendation-definitions/{recommendationDefinitionId}/photo` | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Definition-Resources/operation/getRecommendationDefinitionPicture)       | Get information about the photo for a custom recommendation definition. |
| `/connect/recommendation-definitions/{recommendationDefinitionId}/photo` | [PUT](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Definition-Resources/operation/putRecommendationDefinitionPicture)       | Upload or modify the photo for a custom recommendation definition.      |
| `/connect/recommendation-definitions/{recommendationDefinitionId}/photo` | [DELETE](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Definition-Resources/operation/deleteRecommendationDefinitionPicture) | Delete the photo for a custom recommendation definition.                |
| `/connect/recommendation-audiences`                                      | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Audience-Resources/operation/getRecommendationAudienceCollection)        | Get a list of custom recommendation audiences.                          |
| `/connect/recommendation-audiences`                                      | [POST](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Audience-Resources/operation/postRecommendationAudienceCollection)      | Create a custom recommendation audience.                                |
| `/connect/recommendation-audiences/{recommendationAudienceId}`           | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Audience-Resources/operation/getRecommendationAudience)                  | Get information about a custom recommendation audience.                 |
| `/connect/recommendation-audiences/{recommendationAudienceId}`           | [PATCH](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Audience-Resources/operation/patchRecommendationAudience)              | Update a custom recommendation audience.                                |
| `/connect/recommendation-audiences/{recommendationAudienceId}`           | [DELETE](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Audience-Resources/operation/deleteRecommendationAudience)            | Delete a custom recommendation audience.                                |
| `/connect/recommendation-audiences/{recommendationAudienceId}/members`   | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Custom-Recommendation-Audience-Resources/operation/getAudienceMembership)                      | Get the members of a custom recommendation audience.                    |
| `/connect/scheduled-recommendations`                                     | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Scheduled-Custom-Recommendations-Resources/operation/getScheduledRecommendationCollection)     | Get a list of scheduled custom recommendations.                         |
| `/connect/scheduled-recommendations`                                     | [POST](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Scheduled-Custom-Recommendations-Resources/operation/postScheduledRecommendationCollection)   | Create a scheduled custom recommendation.                               |
| `/connect/scheduled-recommendations/{scheduledRecommendationId}`         | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Scheduled-Custom-Recommendations-Resources/operation/getScheduledRecommendation)               | Get information about a scheduled custom recommendation.                |
| `/connect/scheduled-recommendations/{scheduledRecommendationId}`         | [PATCH](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Scheduled-Custom-Recommendations-Resources/operation/patchScheduledRecommendation)           | Update a scheduled custom recommendation.                               |
| `/connect/scheduled-recommendations/{scheduledRecommendationId}`         | [DELETE](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Scheduled-Custom-Recommendations-Resources/operation/deleteScheduledRecommendation)         | Delete a scheduled custom recommendation.                               |

## Chatter Recommendations

Chatter provides recommendations to help your users identify the people, groups, files, and records that closely relate to their job and interests.

Available resources for Chatter recommendations:

| Resource                                                        | HTTP Method                                                                                                                                  | Task                                                                                                                                                                                           |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/chatter/users/me/recommendations`                             | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Users-Resources/operation/getRecommendations)                  | Get the Chatter recommendations, such as user, group, file, record, topic, and article recommendations, for the context user. Also get custom and static recommendations for the context user. |
| `/chatter/users/me/recommendations/{action}`                    | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Users-Resources/operation/getRecommendationsWithAction)        | Get the Chatter, custom, and static recommendations for the specified action for the context user.                                                                                             |
| `/chatter/users/me/recommendations/{action}/{objectCategory}`   | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Users-Resources/operation/getRecommendationByObjectCategory)   | Get the Chatter, custom, and static recommendations for the specified action and object category for the context user.                                                                         |
| `/chatter/users/me/recommendations/{action}/{idPrefix}`         | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Users-Resources/operation/getRecommendationByKeyPrefix)        | Get the Chatter, custom, and static recommendations for the specified action and key prefix for the context user.                                                                              |
| `/chatter/users/me/recommendations/{action}/{objectId}`         | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Users-Resources/operation/getRecommendation)                   | Get the Chatter, custom, and static recommendations for the specified action and object ID for the context user.                                                                               |
| `/chatter/users/me/recommendations/{action}/{objectId}`         | [DELETE](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Users-Resources/operation/deleteRecommendation)             | Delete a recommendation for the specified action and object ID for the context user.                                                                                                           |
| `/chatter/users/{userId}/recommendations/{action}/{objectEnum}` | [GET](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Users-Resources/operation/getRecommendationByObjectType)       | Get the static Chatter recommendation for the specified action and object type for the context user.                                                                                           |
| `/chatter/users/{userId}/recommendations/{action}/{objectEnum}` | [DELETE](https://developer.salesforce.com/docs/platform/connect-rest-api/references/connect-rest-api-chatter#tag/Users-Resources/operation/deleteRecommendationByObjectType) | Delete a static recommendation for the specified action and object type for the context user.                                                                                                  |
