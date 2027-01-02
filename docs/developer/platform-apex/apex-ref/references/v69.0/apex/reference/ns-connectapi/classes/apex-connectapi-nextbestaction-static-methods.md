---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 496fb0a6546f746669bd8a73760d97c6fc18560c31d2fbd11a1877cc08e81e99
title: NextBestAction Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-nextbestaction-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-nextbestaction-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffd97ebb1d18beda748360146b86f00806d6ec3e8d857890779aefe1fae7375c
products:
  - Salesforce Platform
---

# NextBestAction Class

Execute recommendation strategies, get recommendations, manage recommendation reactions.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Usage

Community users can't access this class. Portal and guest users can access strategies only through the Suggested Actions component.

## NextBestAction Methods

These methods are for `NextBestAction`. All methods are static.

-   **[deleteRecommendationReaction(reactionId)](#deleterecommendationreactionreactionid)**  


    Delete a recommendation reaction.

-   **[executeStrategy(strategyName, maxResults, contextRecordId)](#executestrategystrategyname-maxresults-contextrecordid)**  


    Execute a strategy.

-   **[executeStrategy(strategyName, maxResults, contextRecordId, debugTrace)](#executestrategystrategyname-maxresults-contextrecordid-debugtrace)**  


    Execute a strategy and request a trace.

-   **[executeStrategy(strategyName, strategyInput)](#executestrategystrategyname-strategyinput)**  


    Execute a strategy using an input class.

-   **[getRecommendation(recommendationId)](#getrecommendationrecommendationid)**  


    Get a recommendation.

-   **[getRecommendationReaction(reactionId)](#getrecommendationreactionreactionid)**  


    Get a recommendation reaction.

-   **[getRecommendationReactions(onBehalfOfId, createdById, targetId, contextRecordId, pageParam, pageSize)](#getrecommendationreactionsonbehalfofid-createdbyid-targetid-contextrecordid-pageparam-pagesize)**  


    Get recommendation reactions.

-   **[setRecommendationReaction(reaction)](#setrecommendationreactionreaction)**  


    Record user reactions to recommendations.


### `deleteRecommendationReaction(reactionId)`

Delete a recommendation reaction.

#### API Version

45.0

#### Requires Chatter

No

#### Signature

`public static Void deleteRecommendationReaction(String reactionId)`



#### Parameters

- _reactionId_

    - : Type: String

      ID of the recommendation reaction or other sObject that caused the user to react.

#### Return Value

Type: Void

#### Usage

Users with the Manage Next Best Action Recommendations or Modify All Data permission can delete recommendation reactions.

### `executeStrategy(strategyName, maxResults, contextRecordId)`

Execute a strategy.

#### API Version

45.0

#### Available to Guest Users

45.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.NBARecommendations executeStrategy(String strategyName, Integer maxResults, String contextRecordId)`



#### Parameters

- _strategyName_

    - : Type: String

      Name of the strategy.

- _maxResults_

    - : Type: Integer

      Maximum number of results. Valid values are from 1 to 25. The default is 3.

- _contextRecordId_

    - : Type: String

      ID of the context record. For example, if the next best action is on a case detail page, the ID of the case.

#### Return Value

Type: [`ConnectApi.NBARecommendations`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-n-b-a-recommendations.md#connectapinbarecommendations)

### `executeStrategy(strategyName, maxResults, contextRecordId, debugTrace)`

Execute a strategy and request a trace.

#### API Version

45.0

#### Available to Guest Users

45.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.NBARecommendations executeStrategy(String strategyName, Integer maxResults, String contextRecordId, Boolean debugTrace)`



#### Parameters

- _strategyName_

    - : Type: String

      Name of the strategy.

- _maxResults_

    - : Type: Integer

      Maximum number of results. Valid values are from 1 to 25. The default is 3.

- _contextRecordId_

    - : Type: String

      ID of the context record. For example, if the next best action is on a case detail page, the ID of the case.

- _debugTrace_

    - : Type: Boolean

      Specifies whether to return trace and debug information in the response (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.NBARecommendations`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-n-b-a-recommendations.md#connectapinbarecommendations)

### `executeStrategy(strategyName, strategyInput)`

Execute a strategy using an input class.

#### API Version

45.0

#### Available to Guest Users

45.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.NBARecommendations executeStrategy(String strategyName, ConnectApi.NBAStrategyInput strategyInput)`



#### Parameters

- _strategyName_

    - : Type: String

      Name of the strategy.

- _strategyInput_

    - : Type: [`ConnectApi.NBAStrategyInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-n-b-a-strategy-execution.md#connectapinbastrategyinput)

      A `ConnectApi.NBAStrategyInput` body.

#### Return Value

Type: [`ConnectApi.NBARecommendations`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-n-b-a-recommendations.md#connectapinbarecommendations)

### `getRecommendation(recommendationId)`

Get a recommendation.

#### API Version

45.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Recommendation getRecommendation(String recommendationId)`



#### Parameters

- _recommendationId_

    - : Type: String

      ID of the recommendation.

#### Return Value

Type: [`ConnectApi.Recommendation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-proposition.md#connectapirecommendation)

### `getRecommendationReaction(reactionId)`

Get a recommendation reaction.

#### API Version

45.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RecommendationReaction getRecommendationReaction(String reactionId)`



#### Parameters

- _reactionId_

    - : Type: String

      ID of the recommendation reaction or other sObject that caused the user to react.

#### Return Value

Type: [`ConnectApi.RecommendationReaction`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-n-b-a-reaction.md#connectapirecommendationreaction)

#### Usage

Users with the Manage Next Best Action Recommendations or Modify All Data permission can get recommendation reactions.

### `getRecommendationReactions(onBehalfOfId, createdById, targetId, contextRecordId, pageParam, pageSize)`

Get recommendation reactions.

#### API Version

45.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RecommendationReactions getRecommendationReactions(String onBehalfOfId, String createdById, String targetId, String contextRecordId, Integer pageParam, Integer pageSize)`



#### Parameters

- _onBehalfOfId_

    - : Type: String

      Use the ID of the user who is indirectly reacting to the recommendation to filter the results.

- _createdById_

    - : Type: String

      Use the ID of the user or record that created the recommendation reaction to filter the results.

- _targetId_

    - : Type: String

      Use the ID of the target to filter the results.

- _contextRecordId_

    - : Type: String

      Use the ID of a context record to filter the results.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.RecommendationReactions`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-n-b-a-reaction-collection.md)

#### Usage

Users with the Manage Next Best Action Recommendations or Modify All Data permission can get recommendation reactions.

### `setRecommendationReaction(reaction)`

Record user reactions to recommendations.

#### API Version

45.0

#### Available to Guest Users

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RecommendationReaction setRecommendationReaction(ConnectApi.RecommendationReactionInput reaction)`



#### Parameters

- _reaction_

    - : Type: [`ConnectApi.RecommendationReactionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-n-b-a-reaction.md#connectapirecommendationreactioninput)

      A `ConnectApi.RecommendationReactionInput` object representing a reaction to a recommendation produced by a recommendation strategy.

#### Return Value

Type: [`ConnectApi.RecommendationReaction`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-n-b-a-reaction.md#connectapirecommendationreaction)

