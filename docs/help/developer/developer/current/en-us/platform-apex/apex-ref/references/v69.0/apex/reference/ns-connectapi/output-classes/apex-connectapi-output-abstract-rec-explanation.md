---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87510fea77bf128428af9152fcf3ca63ed965363650b409d5f67579bc0ea8f6c
title: ConnectApi.AbstractRecommendationExplanation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-rec-explanation.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-rec-explanation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d91b5cf2764876b37aa66a6f2fac01a9aa55675ba48eec530087fda5f9c5307
products:
  - Salesforce Platform
---

# ConnectApi.AbstractRecommendationExplanation

Explanation for a Chatter recommendation.

This class is abstract.

Superclass of [ConnectApi.RecommendationExplanation](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-rec-explanation-summary.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`summary`|String|Summary explanation for the Chatter recommendation.|32.0|
|`type`|[`ConnectApi.​Recommendation​ExplanationType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationexplanationtype)|Indicates the reason for the Chatter recommendation.<ul><li>`ArticleHasRelatedContent`—Articles with related content to a context article.</li><li>`ArticleViewedTogether`—Articles often viewed together with the article that the context user just viewed.</li><li>`ArticleViewedTogetherWithViewers`—Articles often viewed together with other records that the context user views.</li><li>`Custom`—Custom recommendations.</li><li>`FilePopular`—Files with many followers or views.</li><li>`FileViewedTogether`—Files often viewed at the same time as other files that the context user views.</li><li>`FollowedTogetherWithFollowees`—Users often followed together with other records that the context user follows.</li><li>`GroupMembersFollowed`—Groups with members that the context user follows.</li><li>`GroupNew`—Recently created groups.</li><li>`GroupPopular`—Groups with many active members.</li><li>`ItemViewedTogether`—Records often viewed at the same time as other records that the context user views.</li><li>`PopularApp`—Applications that are popular.</li><li>`RecordOwned`—Records that the context user owns.</li><li>`RecordParentOfFollowed`—Parent records of records that the context user follows.</li><li>`RecordViewed`—Records that the context user recently viewed.</li><li>`TopicFollowedTogether`—Topics often followed together with the record that the context user just followed.</li><li>`TopicFollowedTogetherWithFollowees`—Topics often followed together with other records that the context user follows.</li><li>`TopicPopularFollowed`—Topics with many followers.</li><li>`TopicPopularLiked`—Topics on posts that have many likes.</li><li>`UserDirectReport`—Users who report to the context user.</li><li>`UserFollowedTogether`—Users often followed together with the record that the context user followed .</li><li>`UserFollowsSameUsers`—Users who follow the same users as the context user.</li><li>`UserManager`—The context user’s manager.</li><li>`UserNew`—Recently created users.</li><li>`UserPeer`—Users who report to the same manager as the context user.</li><li>`UserPopular`—Users with many followers.</li><li>`UserViewingSameRecords`—Users who view the same records as the context user.</li></ul>|32.0|

