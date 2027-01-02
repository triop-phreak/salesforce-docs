---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 455515302af358e8d0037e5ffb28be5e118335c8c68b37734895e7eab173a324
title: Recommendations Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-recommendations-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96925cda6baebd109201a0ffcb8f24935c7730214f043a7791ada5d8369065ff
products:
  - Salesforce Platform
---

# Recommendations Class

Get and reject Chatter, custom, and static recommendations. Create, get, update, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

For Next Best Action recommendations, see [NextBestAction Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-nextbestaction-static-methods.md#nextbestaction-class).

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Recommendations Methods

These methods are for `Recommendations`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[createRecommendationAudience(communityId, recommendationAudience)](#createrecommendationaudiencecommunityid-recommendationaudience)**  


    Create an audience for a custom recommendation.

-   **[createRecommendationAudience(communityId, name)](#createrecommendationaudiencecommunityid-name)**  


    Create an audience for a custom recommendation.

-   **[createRecommendationDefinition(communityId, recommendationDefinition)](#createrecommendationdefinitioncommunityid-recommendationdefinition)**  


    Create a custom recommendation definition.

-   **[createRecommendationDefinition(communityId, name, title, actionUrl, actionUrlName, explanation)](#createrecommendationdefinitioncommunityid-name-title-actionurl-actionurlname-explanation)**  


    Create a custom recommendation definition with the specified parameters.

-   **[createScheduledRecommendation(communityId, scheduledRecommendation)](#createscheduledrecommendationcommunityid-scheduledrecommendation)**  


    Create a scheduled custom recommendation.

-   **[createScheduledRecommendation(communityId, recommendationDefinitionId, rank, enabled, recommendationAudienceId, channel)](#createscheduledrecommendationcommunityid-recommendationdefinitionid-rank-enabled-recommendationaudienceid-channel)**  


    Create a scheduled custom recommendation with the specified parameters.

-   **[deleteRecommendationAudience(communityId, recommendationAudienceId)](#deleterecommendationaudiencecommunityid-recommendationaudienceid)**  


    Delete a custom recommendation audience.

-   **[deleteRecommendationDefinition(communityId, recommendationDefinitionId)](#deleterecommendationdefinitioncommunityid-recommendationdefinitionid)**  


    Delete a custom recommendation definition.

-   **[deleteRecommendationDefinitionPhoto(communityId, recommendationDefinitionId)](#deleterecommendationdefinitionphotocommunityid-recommendationdefinitionid)**  


    Delete a custom recommendation definition photo.

-   **[deleteScheduledRecommendation(communityId, scheduledRecommendationId, deleteDefinitionIfLast)](#deletescheduledrecommendationcommunityid-scheduledrecommendationid-deletedefinitioniflast)**  


    Delete a scheduled custom recommendation.

-   **[getRecommendationAudience(communityId, recommendationAudienceId)](#getrecommendationaudiencecommunityid-recommendationaudienceid)**  


    Get information about a custom recommendation audience.

-   **[getRecommendationAudienceMembership(communityId, recommendationAudienceId)](#getrecommendationaudiencemembershipcommunityid-recommendationaudienceid)**  


    Get the members of a custom recommendation audience.

-   **[getRecommendationAudienceMembership(communityId, recommendationAudienceId, pageParam, pageSize)](#getrecommendationaudiencemembershipcommunityid-recommendationaudienceid-pageparam-pagesize)**  


    Get a page of custom recommendation audience members.

-   **[getRecommendationAudiences(communityId)](#getrecommendationaudiencescommunityid)**  


    Get custom recommendation audiences.

-   **[getRecommendationAudiences(communityId, pageParam, pageSize)](#getrecommendationaudiencescommunityid-pageparam-pagesize)**  


    Get a page of custom recommendation audiences.

-   **[getRecommendationDefinition(communityId, recommendationDefinitionId)](#getrecommendationdefinitioncommunityid-recommendationdefinitionid)**  


    Get a custom recommendation definition.

-   **[getRecommendationDefinitionPhoto(communityId, recommendationDefinitionId)](#getrecommendationdefinitionphotocommunityid-recommendationdefinitionid)**  


    Get a custom recommendation definition photo.

-   **[getRecommendationDefinitions(communityId)](#getrecommendationdefinitionscommunityid)**  


    Get custom recommendation definitions.

-   **[getRecommendationForUser(communityId, userId, action, objectId)](#getrecommendationforusercommunityid-userid-action-objectid)**  


    Get the Chatter, custom, or static recommendation for the context user for the specified action and object ID.

-   **[getRecommendationsForUser(communityId, userId, contextAction, contextObjectId, channel, maxResults)](#getrecommendationsforusercommunityid-userid-contextaction-contextobjectid-channel-maxresults)**  


    Get the Chatter recommendations, such as user, group, file, article, record, and topic recommendations for the context user. Get the custom and static recommendations for the context user.

-   **[getRecommendationsForUser(communityId, userId, action, contextAction, contextObjectId, channel, maxResults)](#getrecommendationsforusercommunityid-userid-action-contextaction-contextobjectid-channel-maxresults)**  


    Get the Chatter, custom, and static recommendations for the context user for the specified action.

-   **[getRecommendationsForUser(communityId, userId, action, objectCategory, contextAction, contextObjectId, channel, maxResults)](#getrecommendationsforusercommunityid-userid-action-objectcategory-contextaction-contextobjectid-channel-maxresults)**  


    Get the Chatter, custom, and static recommendations for the context user for the specified action and object category.

-   **[getScheduledRecommendation(communityId, scheduledRecommendationId)](#getscheduledrecommendationcommunityid-scheduledrecommendationid)**  


    Get a scheduled custom recommendation.

-   **[getScheduledRecommendations(communityId, channel)](#getscheduledrecommendationscommunityid-channel)**  


    Get scheduled custom recommendations.

-   **[rejectRecommendationForUser(communityId, userId, action, objectId)](#rejectrecommendationforusercommunityid-userid-action-objectid)**  


    Reject a Chatter, custom, or static recommendation for the context user for the specified action and object ID.

-   **[rejectRecommendationForUser(communityId, userId, action, objectEnum)](#rejectrecommendationforusercommunityid-userid-action-objectenum)**  


    Reject a static recommendation for the context user.

-   **[updateRecommendationAudience(communityId, recommendationAudienceId, recommendationAudience)](#updaterecommendationaudiencecommunityid-recommendationaudienceid-recommendationaudience)**  


    Update a custom recommendation audience.

-   **[updateRecommendationDefinition(communityId, recommendationDefinitionId, name, title, actionUrl, actionUrlName, explanation)](#updaterecommendationdefinitioncommunityid-recommendationdefinitionid-name-title-actionurl-actionurlname-explanation)**  


    Update a custom recommendation definition with the specified parameters.

-   **[updateRecommendationDefinition(communityId, recommendationDefinitionId, recommendationDefinition)](#updaterecommendationdefinitioncommunityid-recommendationdefinitionid-recommendationdefinition)**  


    Update a custom recommendation definition.

-   **[updateRecommendationDefinitionPhoto(communityId, recommendationDefinitionId, fileUpload)](#updaterecommendationdefinitionphotocommunityid-recommendationdefinitionid-fileupload)**  


    Update a custom recommendation definition photo with a file that hasn’t been uploaded.

-   **[updateRecommendationDefinitionPhoto(communityId, recommendationDefinitionId, fileId, versionNumber)](#updaterecommendationdefinitionphotocommunityid-recommendationdefinitionid-fileid-versionnumber)**  


    Update a custom recommendation definition photo with an uploaded file.

-   **[updateRecommendationDefinitionPhotoWithAttributes(communityId, recommendationDefinitionId, photo)](#updaterecommendationdefinitionphotowithattributescommunityid-recommendationdefinitionid-photo)**  


    Update a custom recommendation definition photo with an uploaded file that requires cropping.

-   **[updateRecommendationDefinitionPhotoWithAttributes(communityId, recommendationDefinitionId, photo, fileUpload)](#updaterecommendationdefinitionphotowithattributescommunityid-recommendationdefinitionid-photo-fileupload)**  


    Update a custom recommendation definition photo with a file that hasn’t been uploaded and requires cropping.

-   **[updateScheduledRecommendation(communityId, scheduledRecommendationId, scheduledRecommendation)](#updatescheduledrecommendationcommunityid-scheduledrecommendationid-scheduledrecommendation)**  


    Update a scheduled custom recommendation.

-   **[updateScheduledRecommendation(communityId, scheduledRecommendationId, rank, enabled, recommendationAudienceId)](#updatescheduledrecommendationcommunityid-scheduledrecommendationid-rank-enabled-recommendationaudienceid)**  


    Update a scheduled custom recommendation with the specified parameters.


### `createRecommendationAudience(communityId, recommendationAudience)`

Create an audience for a custom recommendation.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationAudience createRecommendationAudience(String communityId, ConnectApi.RecommendationAudienceInput recommendationAudience)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationAudience_

    - : Type: [`ConnectApi.RecommendationAudienceInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-recommendation-audience.md)

      A `ConnectApi.RecommendationAudienceInput` object.

#### Return Value

Type: [`ConnectApi.RecommendationAudience`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-audience.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `createRecommendationAudience(communityId, name)`

Create an audience for a custom recommendation.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationAudience createRecommendationAudience(String communityId, String name)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _name_

    - : Type: String

      Name of the audience.

#### Return Value

Type: [`ConnectApi.RecommendationAudience`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-audience.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `createRecommendationDefinition(communityId, recommendationDefinition)`

Create a custom recommendation definition.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationDefinition createRecommendationDefinition(String communityId, ConnectApi.RecommendationDefinitionInput recommendationDefinition)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationDefinition_

    - : Type: [`ConnectApi.RecommendationDefinitionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-recommendation-definition.md#connectapirecommendationdefinitioninput)

      A `ConnectApi.RecommendationDefinitionInput` object.

#### Return Value

Type: [`ConnectApi.RecommendationDefinition`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-definition.md)

#### Usage

Recommendation definitions allow you to create custom recommendations that appear in Experience Cloud sites, encouraging users to watch videos, take training and more.

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

These recommendations appear by default on the Customer Service template. They appear on the home and question detail pages and in the feed in Salesforce mobile web. They also appear anywhere community managers add recommendations using Experience Builder in the Customer Service template.

So that users don’t see the same recommendations all the time, Salesforce periodically removes and brings back custom recommendations that haven’t been accepted or dismissed.

### `createRecommendationDefinition(communityId, name, title, actionUrl, actionUrlName, explanation)`

Create a custom recommendation definition with the specified parameters.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationDefinition createRecommendationDefinition(String communityId, String name, String title, String actionUrl, String actionUrlName, String explanation)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _name_

    - : Type: String

      Name of the custom recommendation definition. The name is displayed in Setup.

- _title_

    - : Type: String

      Title of the custom recommendation definition.

- _actionUrl_

    - : Type: String

      URL for acting on the custom recommendation, for example, the URL to join a group.

- _actionUrlName_

    - : Type: String

      Text label for the action URL in the user interface, for example, “Launch.”

- _explanation_

    - : Type: String

      Explanation, or body, of the custom recommendation.

#### Return Value

Type: [`ConnectApi.RecommendationDefinition`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-definition.md)

#### Usage

Recommendation definitions allow you to create custom recommendations that appear in Experience Cloud sites, encouraging users to watch videos, take training and more.

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

These recommendations appear by default on the Customer Service template. They appear on the home and question detail pages and in the feed in Salesforce mobile web. They also appear anywhere community managers add recommendations using Experience Builder in the Customer Service template.

So that users don’t see the same recommendations all the time, Salesforce periodically removes and brings back custom recommendations that haven’t been accepted or dismissed.

### `createScheduledRecommendation(communityId, scheduledRecommendation)`

Create a scheduled custom recommendation.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ScheduledRecommendation createScheduledRecommendation(String communityId, ConnectApi.ScheduledRecommendationInput scheduledRecommendation)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _scheduledRecommendation_

    - : Type: [`ConnectApi.ScheduledRecommendationInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-scheduled-recommendation.md)

      A `ConnectApi.ScheduledRecommendationInput` object.

#### Return Value

Type: [`ConnectApi.ScheduledRecommendation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-scheduled-recommendation.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `createScheduledRecommendation(communityId, recommendationDefinitionId, rank, enabled, recommendationAudienceId, channel)`

Create a scheduled custom recommendation with the specified parameters.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ScheduledRecommendation createScheduledRecommendation(String communityId, String recommendationDefinitionId, Integer rank, Boolean enabled, String recommendationAudienceId, ConnectApi.RecommendationChannel channel)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationDefinitionId_

    - : Type: String

      ID of the custom recommendation definition.

- _rank_

    - : Type: Integer

      Relative rank of the scheduled custom recommendation indicated by ascending whole numbers starting with 1.

      Setting the rank is comparable to an insertion into an ordered list. The scheduled custom recommendation is inserted into the position specified by the `rank`. The `rank` of all the scheduled custom recommendations after it is pushed down. See [Ranking scheduled custom recommendations example](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-recommendations-static-methods.md#usage).

      If the specified `rank` is larger than the size of the list, the scheduled custom recommendation is put at the end of the list. The `rank` of the scheduled custom recommendation is the size of the list, instead of the one specified.

      If a `rank` is not specified, the scheduled custom recommendation is put at the end of the list.

- _enabled_

    - : Type: Boolean

      Indicates whether scheduling is enabled. If `true`, the custom recommendation is enabled and appears in Experience Cloud sites. If `false`, custom recommendations in feeds in Salesforce mobile web aren’t removed, but no new custom recommendations appear. In Customer Service and Partner Central sites, disabled custom recommendations no longer appear.

- _recommendationAudienceId_

    - : Type: String

      ID of the custom recommendation definition that this scheduled recommendation schedules.

- _channel_

    - : Type: [`ConnectApi.RecommendationChannel`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationchannel)

      A way to tie custom recommendations together. For example, display recommendations in specific places in the UI or show recommendations based on time of day or geographic locations. Values are:

      -   `CustomChannel1`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels. For example, community managers can use Experience Builder to determine where recommendations appear.
      -   `CustomChannel2`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
      -   `CustomChannel3`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
      -   `CustomChannel4`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
      -   `CustomChannel5`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
      -   `DefaultChannel`—Default recommendation channel. Recommendations appear by default on the Home and Question Detail pages of Customer Service and Partner Central Experience Builder templates. They also appear in the feed in the Salesforce mobile web and anywhere community managers add recommendations using Experience Builder.

      Use these channel values; you can’t rename or create other channels.

#### Return Value

Type: [`ConnectApi.ScheduledRecommendation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-scheduled-recommendation.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

**Ranking scheduled custom recommendations example**

If you have these scheduled custom recommendations:

|Scheduled Recommendations|Rank|
|-------------------------|----|
|ScheduledRecommendationA|1|
|ScheduledRecommendationB|2|
|ScheduledRecommendationC|3|

And you include this information in the Scheduled Custom Recommendation Input:

|Scheduled Recommendation|Rank|
|------------------------|----|
|ScheduledRecommendationD|2|

The result is:

|Scheduled Recommendation|Rank|
|------------------------|----|
|ScheduledRecommendationA|1|
|ScheduledRecommendationD|2|
|ScheduledRecommendationB|3|
|ScheduledRecommendationC|4|

### `deleteRecommendationAudience(communityId, recommendationAudienceId)`

Delete a custom recommendation audience.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static Void deleteRecommendationAudience(String communityId, String recommendationAudienceId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationAudienceId_

    - : Type: String

      ID of the custom recommendation audience.

#### Return Value

Type: Void

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `deleteRecommendationDefinition(communityId, recommendationDefinitionId)`

Delete a custom recommendation definition.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static Void deleteRecommendationDefinition(String communityId, String recommendationDefinitionId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationDefinitionId_

    - : Type: String

      ID of the custom recommendation definition.

#### Return Value

Type: Void

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `deleteRecommendationDefinitionPhoto(communityId, recommendationDefinitionId)`

Delete a custom recommendation definition photo.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static Void deleteRecommendationDefinitionPhoto(String communityId, String recommendationDefinitionId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationDefinitionId_

    - : Type: String

      ID of the custom recommendation definition.

#### Return Value

Type: Void

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `deleteScheduledRecommendation(communityId, scheduledRecommendationId, deleteDefinitionIfLast)`

Delete a scheduled custom recommendation.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static Void deleteScheduledRecommendation(String communityId, String scheduledRecommendationId, Boolean deleteDefinitionIfLast)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _scheduledRecommendationId_

    - : Type: String

      ID of the scheduled custom recommendation.

- _deleteDefinitionIfLast_

    - : Type: Boolean

      If `true` and if this is the last scheduled custom recommendation of a custom recommendation definition, deletes the custom recommendation definition. Default is `false`.

#### Return Value

Type: Void

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

Deleting a scheduled custom recommendation is comparable to a deletion in an ordered list. All scheduled custom recommendations after the deleted scheduled custom recommendation receive a new, higher rank automatically.

### `getRecommendationAudience(communityId, recommendationAudienceId)`

Get information about a custom recommendation audience.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationAudience getRecommendationAudience(String communityId, String recommendationAudienceId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationAudienceId_

    - : Type: String

      ID of the custom recommendation audience.

#### Return Value

Type: [`ConnectApi.RecommendationAudience`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-audience.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `getRecommendationAudienceMembership(communityId, recommendationAudienceId)`

Get the members of a custom recommendation audience.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserReferencePage getRecommendationAudienceMembership(String communityId, String recommendationAudienceId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationAudienceId_

    - : Type: String

      ID of the custom recommendation audience.

#### Return Value

Type: [`ConnectApi.UserReferencePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-reference-collection.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `getRecommendationAudienceMembership(communityId, recommendationAudienceId, pageParam, pageSize)`

Get a page of custom recommendation audience members.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserReferencePage getRecommendationAudienceMembership(String communityId, String recommendationAudienceId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationAudienceId_

    - : Type: String

      ID of the custom recommendation audience.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of members per page.

#### Return Value

Type: [`ConnectApi.UserReferencePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-reference-collection.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `getRecommendationAudiences(communityId)`

Get custom recommendation audiences.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationAudiencePage getRecommendationAudiences(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.RecommendationAudiencePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-audience-collection.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `getRecommendationAudiences(communityId, pageParam, pageSize)`

Get a page of custom recommendation audiences.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationAudiencePage getRecommendationAudiences(String communityId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of audiences per page.

#### Return Value

Type: [`ConnectApi.RecommendationAudiencePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-audience-collection.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `getRecommendationDefinition(communityId, recommendationDefinitionId)`

Get a custom recommendation definition.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationDefinition getRecommendationDefinition(String communityId, String recommendationDefinitionId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationDefinitionId_

    - : Type: String

      ID of the custom recommendation definition.

#### Return Value

Type: [`ConnectApi.RecommendationDefinition`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-definition.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `getRecommendationDefinitionPhoto(communityId, recommendationDefinitionId)`

Get a custom recommendation definition photo.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo getRecommendationDefinitionPhoto(String communityId, String recommendationDefinitionId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationDefinitionId_

    - : Type: String

      ID of the custom recommendation definition.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md#connectapiphoto)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `getRecommendationDefinitions(communityId)`

Get custom recommendation definitions.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationDefinitionPage getRecommendationDefinitions(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.RecommendationDefinitionPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-definition-collection.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `getRecommendationForUser(communityId, userId, action, objectId)`

Get the Chatter, custom, or static recommendation for the context user for the specified action and object ID.

#### API Version

33.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationCollection getRecommendationForUser(String communityId, String userId, ConnectApi.RecommendationActionType action, String objectId)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_action_**

Type: `ConnectApi.​RecommendationActionType`

Specifies the action to take on a recommendation.

-   `follow`—Follow a file, record, topic, or user.
-   `join`—Join a group.
-   `view`—View a file, group, article, record, user, custom, or static recommendation.

**_objectId_**

Type: String

Specifies the object to act on.

-   If _action_ is `follow`, _objectId_ is a user ID, file ID, record ID, or topic ID (version 36.0 and later).
-   If _action_ is `join`, _objectId_ is a group ID.
-   If _action_ is `view`, _objectId_ is a user ID, file ID, group ID, record ID, custom recommendation ID (version 34.0 and later), the enum `Today` for static recommendations (version 35.0 and later), or an article ID (version 37.0 and later).

#### Return Value

Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRecommendationForUser(communityId, userId, action, objectId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#settestgetrecommendationforusercommunityid-userid-action-objectid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRecommendationsForUser(communityId, userId, contextAction, contextObjectId, channel, maxResults)`

Get the Chatter recommendations, such as user, group, file, article, record, and topic recommendations for the context user. Get the custom and static recommendations for the context user.

#### API Version

36.0

#### Available to Guest Users

38.0

**note:** Only article and file recommendations are available to guest users.

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationCollection getRecommendationsForUser(String communityId, String userId, ConnectApi.RecommendationActionType contextAction, String contextObjectId, ConnectApi.RecommendationChannel channel, Integer maxResults)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_contextAction_**

Type: `ConnectApi.​RecommendationActionType`

Action that the context user just performed. Supported values are:

-   `follow`
-   `view`

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_contextObjectId_**

Type: String

ID of the object that the context user just performed an action on.

-   If _contextAction_ is `follow`, _contextObjectId_ is a user ID, file ID, record ID, or topic ID.
-   If _contextAction_ is `view`, _contextObjectId_ is a user ID, file ID, group ID, record ID, or article ID (version 37.0 and later).

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_channel_**

Type: [`ConnectApi.RecommendationChannel`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationchannel)

A way to tie custom recommendations together. For example, display recommendations in specific places in the UI or show recommendations based on time of day or geographic locations. Values are:

-   `CustomChannel1`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels. For example, community managers can use Experience Builder to determine where recommendations appear.
-   `CustomChannel2`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel3`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel4`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel5`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `DefaultChannel`—Default recommendation channel. Recommendations appear by default on the Home and Question Detail pages of Customer Service and Partner Central Experience Builder templates. They also appear in the feed in the Salesforce mobile web and anywhere community managers add recommendations using Experience Builder.

**_maxResults_**

Type: Integer

Maximum number of recommendation results; default is 10. Values must be from 1 to 99.

#### Return Value

Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

#### Usage

If you want to get recommendations based on a recent action performed, such as following a user, use _contextAction_ and _contextObjectId_ together. For example, if you just followed Pam, you specify `follow` for _contextAction_ and Pam’s user ID for _contextObjectId_.

This method only recommends users who are followed by people who follow Pam. In this example, John follows Pam so the method returns a recommendation for you to follow Suzanne since John also follows Suzanne.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRecommendationsForUser(communityId, userId, contextAction, contextObjectId, channel, maxResults, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#settestgetrecommendationsforusercommunityid-userid-contextaction-contextobjectid-channel-maxresults-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRecommendationsForUser(communityId, userId, action, contextAction, contextObjectId, channel, maxResults)`

Get the Chatter, custom, and static recommendations for the context user for the specified action.

#### API Version

36.0

#### Available to Guest Users

38.0

**note:** Only article and file recommendations are available to guest users.

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationCollection getRecommendationsForUser(String communityId, String userId, ConnectApi.RecommendationActionType action, ConnectApi.RecommendationActionType contextAction, String contextObjectId, ConnectApi.RecommendationChannel channel, Integer maxResults)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_action_**

Type: `ConnectApi.​RecommendationActionType`

Specifies the action to take on a recommendation.

-   `follow`—Follow a file, record, topic, or user.
-   `join`—Join a group.
-   `view`—View a file, group, article, record, user, custom, or static recommendation.

**_contextAction_**

Type: `ConnectApi.​RecommendationActionType`

Action that the context user just performed. Supported values are:

-   `follow`
-   `view`

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_contextObjectId_**

Type: String

ID of the object that the context user just performed an action on.

-   If _contextAction_ is `follow`, _contextObjectId_ is a user ID, file ID, record ID, or topic ID.
-   If _contextAction_ is `view`, _contextObjectId_ is a user ID, file ID, group ID, record ID, or article ID (version 37.0 and later).

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_channel_**

Type: [`ConnectApi.RecommendationChannel`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationchannel)

A way to tie custom recommendations together. For example, display recommendations in specific places in the UI or show recommendations based on time of day or geographic locations. Values are:

-   `CustomChannel1`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels. For example, community managers can use Experience Builder to determine where recommendations appear.
-   `CustomChannel2`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel3`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel4`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel5`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `DefaultChannel`—Default recommendation channel. Recommendations appear by default on the Home and Question Detail pages of Customer Service and Partner Central Experience Builder templates. They also appear in the feed in the Salesforce mobile web and anywhere community managers add recommendations using Experience Builder.

**_maxResults_**

Type: Integer

Maximum number of recommendation results; default is 10. Values must be from 1 to 99.

#### Return Value

Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

#### Usage

If you want to get recommendations based on a recent action performed, such as following a user, use _contextAction_ and _contextObjectId_ together. For example, if you just followed Pam, you specify `follow` for _contextAction_ and Pam’s user ID for _contextObjectId_.

This method only recommends users who are followed by people who follow Pam. In this example, John follows Pam so the method returns a recommendation for you to follow Suzanne since John also follows Suzanne.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRecommendationsForUser(communityId, userId, action, contextAction, contextObjectId, channel, maxResults, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#settestgetrecommendationsforusercommunityid-userid-action-contextaction-contextobjectid-channel-maxresults-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRecommendationsForUser(communityId, userId, action, objectCategory, contextAction, contextObjectId, channel, maxResults)`

Get the Chatter, custom, and static recommendations for the context user for the specified action and object category.

#### API Version

36.0

#### Available to Guest Users

38.0

**note:** Only article and file recommendations are available to guest users.

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationCollection getRecommendationsForUser(String communityId, String userId, ConnectApi.RecommendationActionType action, String objectCategory, ConnectApi.RecommendationActionType contextAction, String contextObjectId, ConnectApi.RecommendationChannel channel, Integer maxResults)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_action_**

Type: `ConnectApi.​RecommendationActionType`

Specifies the action to take on a recommendation.

-   `follow`—Follow a file, record, topic, or user.
-   `join`—Join a group.
-   `view`—View a file, group, article, record, user, custom, or static recommendation.

**_objectCategory_**

Type: String

-   If _action_ is `follow`, _objectCategory_ is `users`, `files`, `topics`, or `records`.
-   If _action_ is `join`, _objectCategory_ is `groups`.
-   If _action_ is `view`, _objectCategory_ is `users`, `files`, `groups`, `records`, `custom`, `apps`, or `articles` (version 37.0 and later).

You can also specify a key prefix, the first three characters of the object ID, as the _objectCategory_. Valid values are:

-   If _action_ is `follow`, _objectCategory_ is `005` (users), `069` (files), `0TO` (topics), or `001` (accounts), for example.
-   If _action_ is `join`, _objectCategory_ is `0F9` (groups).
-   If _action_ is `view`, _objectCategory_ is `005` (users), `069` (files), `0F9` (groups), `0RD` (custom recommendations), `T` (static recommendations), `001` (accounts), or `kA0` (articles), for example, (version 370 and later).

**_contextAction_**

Type: `ConnectApi.​RecommendationActionType`

Action that the context user just performed. Supported values are:

-   `follow`
-   `view`

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_contextObjectId_**

Type: String

ID of the object that the context user just performed an action on.

-   If _contextAction_ is `follow`, _contextObjectId_ is a user ID, file ID, record ID, or topic ID.
-   If _contextAction_ is `view`, _contextObjectId_ is a user ID, file ID, group ID, record ID, or article ID (version 37.0 and later).

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_channel_**

Type: [`ConnectApi.RecommendationChannel`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationchannel)

A way to tie custom recommendations together. For example, display recommendations in specific places in the UI or show recommendations based on time of day or geographic locations. Values are:

-   `CustomChannel1`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels. For example, community managers can use Experience Builder to determine where recommendations appear.
-   `CustomChannel2`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel3`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel4`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel5`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `DefaultChannel`—Default recommendation channel. Recommendations appear by default on the Home and Question Detail pages of Customer Service and Partner Central Experience Builder templates. They also appear in the feed in the Salesforce mobile web and anywhere community managers add recommendations using Experience Builder.

**_maxResults_**

Type: Integer

Maximum number of recommendation results; default is 10. Values must be from 1 to 99.

#### Return Value

Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

#### Usage

If you want to get recommendations based on a recent action performed, such as following a user, use _contextAction_ and _contextObjectId_ together. For example, if you just followed Pam, you specify `follow` for _contextAction_ and Pam’s user ID for _contextObjectId_.

This method only recommends users who are followed by people who follow Pam. In this example, John follows Pam so the method returns a recommendation for you to follow Suzanne since John also follows Suzanne.

![Your new recommendation to follow Suzanne.](https://developer.salesforce.com/media/apex-ref/new_recom.png)

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRecommendationsForUser(communityId, userId, action, objectCategory, contextAction, contextObjectId, channel, maxResults, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#settestgetrecommendationsforusercommunityid-userid-action-objectcategory-contextaction-contextobjectid-channel-maxresults-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getScheduledRecommendation(communityId, scheduledRecommendationId)`

Get a scheduled custom recommendation.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ScheduledRecommendation getScheduledRecommendation(String communityId, String scheduledRecommendationId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _scheduledRecommendationId_

    - : Type: String

      ID of the scheduled custom recommendation.

#### Return Value

Type: [`ConnectApi.ScheduledRecommendation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-scheduled-recommendation.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `getScheduledRecommendations(communityId, channel)`

Get scheduled custom recommendations.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ScheduledRecommendationPage getScheduledRecommendations(String communityId, ConnectApi.RecommendationChannel channel)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_channel_**

Type: [`ConnectApi.RecommendationChannel`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationchannel)

A way to tie custom recommendations together. For example, display recommendations in specific places in the UI or show recommendations based on time of day or geographic locations. Values are:

-   `CustomChannel1`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels. For example, community managers can use Experience Builder to determine where recommendations appear.
-   `CustomChannel2`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel3`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel4`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel5`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `DefaultChannel`—Default recommendation channel. Recommendations appear by default on the Home and Question Detail pages of Customer Service and Partner Central Experience Builder templates. They also appear in the feed in the Salesforce mobile web and anywhere community managers add recommendations using Experience Builder.

#### Return Value

Type: [`ConnectApi.ScheduledRecommendationPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-scheduled-recommendation-collection.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `rejectRecommendationForUser(communityId, userId, action, objectId)`

Reject a Chatter, custom, or static recommendation for the context user for the specified action and object ID.

#### API Version

33.0

#### Requires Chatter

Yes

#### Signature

`public static rejectRecommendationForUser(String communityId, String userId, ConnectApi.RecommendationActionType action, String objectId)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_action_**

Type: `ConnectApi.​RecommendationActionType`

Specifies the action to take on a recommendation. Supported values are:

-   `follow`—Follow a file, record, topic, or user.
-   `join`—Join a group.
-   `view`—View a file, group, article, record, user, custom, or static recommendation.

**_objectId_**

Type: String

Specifies the object to take action on.

-   If _action_ is `follow`, _objectId_ is a user ID, file ID, record ID, or topic ID (version 36.0 and later).
-   If _action_ is `join`, _objectId_ is a group ID.
-   If _action_ is `view`, _objectId_ is a custom recommendation ID, the enum `Today` for static recommendations, or an article ID (version 37.0 and later).

#### Return Value

Type: Void

### `rejectRecommendationForUser(communityId, userId, action, objectEnum)`

Reject a static recommendation for the context user.

#### API Version

34.0

#### Requires Chatter

Yes

#### Signature

`public static rejectRecommendationForUser(String communityId, String userId, ConnectApi.RecommendationActionType action, ConnectApi.RecommendedObjectType objectEnum)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_action_**

Type: `ConnectApi.​RecommendationActionType`

Specifies the action to take on a recommendation. Supported values are:

-   `view`—View a static recommendation.

**_objectEnum_**

Type: [`ConnectApi.​RecommendedObjectType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendedobjecttype)

Specifies the object type to take action on.

-   `Today`—Static recommendations that don’t have an ID, for example, the Today app recommendation.

#### Return Value

Type: Void

### `updateRecommendationAudience(communityId, recommendationAudienceId, recommendationAudience)`

Update a custom recommendation audience.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationAudience updateRecommendationAudience(String communityId, String recommendationAudienceId, ConnectApi.RecommendationAudienceInput recommendationAudience)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationAudienceId_

    - : Type: String

      ID of the custom recommendation audience.

- _recommendationAudience_

    - : Type: [`ConnectApi.RecommendationAudienceInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-recommendation-audience.md#connectapirecommendationaudienceinput)

      A `ConnectApi.RecommendationAudienceInput` object.

#### Return Value

Type: [`ConnectApi.RecommendationAudience`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-audience.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `updateRecommendationDefinition(communityId, recommendationDefinitionId, name, title, actionUrl, actionUrlName, explanation)`

Update a custom recommendation definition with the specified parameters.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationDefinition updateRecommendationDefinition(String communityId, String recommendationDefinitionId, String name, String title, String actionUrl, String actionUrlName, String explanation recommendationDefinition)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationDefinitionId_

    - : Type: String

      ID of the custom recommendation definition.

- _name_

    - : Type: String

      Name of the custom recommendation definition. The name is displayed in Setup.

- _title_

    - : Type: String

      Title of the custom recommendation definition.

- _actionUrl_

    - : Type: String

      URL for acting on the custom recommendation, for example, the URL to join a group.

- _actionUrlName_

    - : Type: String

      Text label for the action URL in the user interface, for example, “Launch.”

- _explanation_

    - : Type: String

      Explanation, or body, of the custom recommendation.

#### Return Value

Type: [`ConnectApi.RecommendationDefinition`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-definition.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `updateRecommendationDefinition(communityId, recommendationDefinitionId, recommendationDefinition)`

Update a custom recommendation definition.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationDefinition updateRecommendationDefinition(String communityId, String recommendationDefinitionId, ConnectApi.RecommendationDefinitionInput recommendationDefinition)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationDefinitionId_

    - : Type: String

      ID of the custom recommendation definition.

- _recommendationDefinition_

    - : Type: [`ConnectApi.RecommendationDefinitionInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-recommendation-definition.md#connectapirecommendationdefinitioninput)

      A `ConnectApi.RecommendationDefinitionInput` object containing the properties to update.

#### Return Value

Type: [`ConnectApi.RecommendationDefinition`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-definition.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `updateRecommendationDefinitionPhoto(communityId, recommendationDefinitionId, fileUpload)`

Update a custom recommendation definition photo with a file that hasn’t been uploaded.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo updateRecommendationDefinitionPhoto(String communityId, String recommendationDefinitionId, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationDefinitionId_

    - : Type: String

      ID of the custom recommendation definition.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md#connectapiphoto)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `updateRecommendationDefinitionPhoto(communityId, recommendationDefinitionId, fileId, versionNumber)`

Update a custom recommendation definition photo with an uploaded file.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo updateRecommendationDefinitionPhoto(String communityId, String recommendationDefinitionId, String fileId, Integer versionNumber)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationDefinitionId_

    - : Type: String

      ID of the custom recommendation definition.

- _fileId_

    - : Type: String

      ID of a file already uploaded. The file must be an image, and be smaller than 2 GB.

- _versionNumber_

    - : Type: Integer

      Version number of the existing file. Specify either an existing version number, or `null` to get the latest version.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md#connectapiphoto)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `updateRecommendationDefinitionPhotoWithAttributes(communityId, recommendationDefinitionId, photo)`

Update a custom recommendation definition photo with an uploaded file that requires cropping.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo updateRecommendationDefinitionPhotoWithAttributes(String communityId, String recommendationDefinitionId, ConnectApi.PhotoInput photo)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationDefinitionId_

    - : Type: String

      ID of the custom recommendation definition.

- _photo_

    - : Type: [`ConnectApi.PhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-photoinput.md#connectapiphotoinput)

      A `ConnectApi.PhotoInput` object specifying the file ID, version number, and cropping parameters.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md#connectapiphoto)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `updateRecommendationDefinitionPhotoWithAttributes(communityId, recommendationDefinitionId, photo, fileUpload)`

Update a custom recommendation definition photo with a file that hasn’t been uploaded and requires cropping.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo updateRecommendationDefinitionPhotoWithAttributes(String communityId, String recommendationDefinitionId, ConnectApi.PhotoInput photo, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationDefinitionId_

    - : Type: String

      ID of the custom recommendation definition.

- _photo_

    - : Type: [`ConnectApi.PhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-photoinput.md#connectapiphotoinput)

      A `ConnectApi.PhotoInput` object specifying the cropping parameters.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md#connectapiphoto)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `updateScheduledRecommendation(communityId, scheduledRecommendationId, scheduledRecommendation)`

Update a scheduled custom recommendation.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ScheduledRecommendation updateScheduledRecommendation(String communityId, String scheduledRecommendationId, ConnectApi.ScheduledRecommendationInput scheduledRecommendation)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _scheduledRecommendationId_

    - : Type: String

      ID of the scheduled custom recommendation.

- _scheduledRecommendation_

    - : Type: [`ConnectApi.ScheduledRecommendationInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-scheduled-recommendation.md)

      A `ConnectApi.ScheduledRecommendationInput` object containing the properties to update.

#### Return Value

Type: [`ConnectApi.ScheduledRecommendation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-scheduled-recommendation.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

**Ranking scheduled custom recommendations example**

If you have these scheduled custom recommendations:

|Scheduled Recommendations|Rank|
|-------------------------|----|
|ScheduledRecommendationA|1|
|ScheduledRecommendationB|2|
|ScheduledRecommendationC|3|

And you include this information in the Scheduled Custom Recommendation Input:

|Scheduled Recommendation|Rank|
|------------------------|----|
|ScheduledRecommendationD|2|

The result is:

|Scheduled Recommendation|Rank|
|------------------------|----|
|ScheduledRecommendationA|1|
|ScheduledRecommendationD|2|
|ScheduledRecommendationB|3|
|ScheduledRecommendationC|4|

### `updateScheduledRecommendation(communityId, scheduledRecommendationId, rank, enabled, recommendationAudienceId)`

Update a scheduled custom recommendation with the specified parameters.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ScheduledRecommendation updateScheduledRecommendation(String communityId, String scheduledRecommendationId, Integer rank, Boolean enabled, String recommendationAudienceId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _scheduledRecommendationId_

    - : Type: String

      ID of the scheduled custom recommendation.

- _rank_

    - : Type: Integer

      Relative rank of the scheduled custom recommendation indicated by ascending whole numbers starting with 1.

      Setting the rank is comparable to an insertion into an ordered list. The scheduled custom recommendation is inserted into the position specified by the `rank`. The `rank` of all the scheduled custom recommendations after it is pushed down. See [Ranking scheduled custom recommendations example](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-recommendations-static-methods.md#usage).

      If the specified `rank` is larger than the size of the list, the scheduled custom recommendation is put at the end of the list. The `rank` of the scheduled custom recommendation is the size of the list, instead of the one specified.

      If a `rank` is not specified, the scheduled custom recommendation is put at the end of the list.

- _enabled_

    - : Type: Boolean

      Indicates whether scheduling is enabled. If `true`, the custom recommendation is enabled and appears in Experience Cloud sites. If `false`, custom recommendations in feeds in Salesforce mobile web aren’t removed, but no new custom recommendations appear. In Customer Service and Partner Central sites, disabled custom recommendations no longer appear.

- _recommendationAudienceId_

    - : Type: String

      ID of the custom recommendation definition that this scheduled recommendation schedules.

#### Return Value

Type: [`ConnectApi.ScheduledRecommendation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-scheduled-recommendation.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

**Ranking scheduled custom recommendations example**

If you have these scheduled custom recommendations:

|Scheduled Recommendations|Rank|
|-------------------------|----|
|ScheduledRecommendationA|1|
|ScheduledRecommendationB|2|
|ScheduledRecommendationC|3|

And you include this information in the Scheduled Custom Recommendation Input:

|Scheduled Recommendation|Rank|
|------------------------|----|
|ScheduledRecommendationD|2|

The result is:

|Scheduled Recommendation|Rank|
|------------------------|----|
|ScheduledRecommendationA|1|
|ScheduledRecommendationD|2|
|ScheduledRecommendationB|3|
|ScheduledRecommendationC|4|

## Recommendations Test Methods

These test methods are for `Recommendations`. All methods are static.

For information about using these methods to test your `ConnectApi` code, see [Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html).

-   **[setTestGetRecommendationForUser(communityId, userId, action, objectId, result)](#settestgetrecommendationforusercommunityid-userid-action-objectid-result)**  


    Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetRecommendationsForUser(communityId, userId, contextAction, contextObjectId, channel, maxResults, result)](#settestgetrecommendationsforusercommunityid-userid-contextaction-contextobjectid-channel-maxresults-result)**  


    Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationsForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetRecommendationsForUser(communityId, userId, action, contextAction, contextObjectId, channel, maxResults, result)](#settestgetrecommendationsforusercommunityid-userid-action-contextaction-contextobjectid-channel-maxresults-result)**  


    Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationsForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetRecommendationsForUser(communityId, userId, action, objectCategory, contextAction, contextObjectId, channel, maxResults, result)](#settestgetrecommendationsforusercommunityid-userid-action-objectcategory-contextaction-contextobjectid-channel-maxresults-result)**  


    Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationsForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.


### `setTestGetRecommendationForUser(communityId, userId, action, objectId, result)`

Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

33.0

#### Requires Chatter

Yes

#### Signature

`public static Void setTestGetRecommendationForUser(String communityId, String userId, ConnectApi.RecommendationActionType action, String objectId, ConnectApi.RecommendationCollection result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_action_**

Type: `ConnectApi.​RecommendationActionType`

Specifies the action to take on a recommendation.

-   `follow`—Follow a file, record, topic, or user.
-   `join`—Join a group.
-   `view`—View a file, group, article, record, user, custom, or static recommendation.

**_objectId_**

Type: String

Specifies the object to take action on.

-   If _action_ is `follow`, _objectId_ is a user ID, file ID, record ID, or topic ID (version 36.0 and later).
-   If _action_ is `join`, _objectId_ is a group ID.
-   If _action_ is `view`, _objectId_ is a user ID, file ID, group ID, record ID, custom recommendation ID, the enum `Today` for static recommendations, or an article ID (version 37.0 and later).

**_result_**

Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRecommendationForUser(communityId, userId, action, objectId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#getrecommendationforusercommunityid-userid-action-objectid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRecommendationsForUser(communityId, userId, contextAction, contextObjectId, channel, maxResults, result)`

Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationsForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static Void setTestGetRecommendationsForUser(String communityId, String userId, ConnectApi.RecommendationActionType contextAction, String contextObjectId, ConnectApi.RecommendationChannel channel, Integer maxResults, ConnectApi.RecommendationCollection result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_contextAction_**

Type: `ConnectApi.​RecommendationActionType`

Action that the context user just performed. Supported values are:

-   `follow`
-   `view`

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_contextObjectId_**

Type: String

ID of the object that the context user just performed an action on.

-   If _contextAction_ is `follow`, _contextObjectId_ is a user ID, file ID, record ID, or topic ID.
-   If _contextAction_ is `view`, _contextObjectId_ is a user ID, file ID, group ID, record ID, or article ID (version 37.0 and later).

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_channel_**

Type: [`ConnectApi.RecommendationChannel`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationchannel)

A way to tie custom recommendations together. For example, display recommendations in specific places in the UI or show recommendations based on time of day or geographic locations. Values are:

-   `CustomChannel1`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels. For example, community managers can use Experience Builder to determine where recommendations appear.
-   `CustomChannel2`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel3`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel4`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel5`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `DefaultChannel`—Default recommendation channel. Recommendations appear by default on the Home and Question Detail pages of Customer Service and Partner Central Experience Builder templates. They also appear in the feed in the Salesforce mobile web and anywhere community managers add recommendations using Experience Builder.

**_maxResults_**

Type: Integer

Maximum number of recommendation results; default is 10. Values must be from 1 to 99.

**_result_**

Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRecommendationsForUser(communityId, userId, contextAction, contextObjectId, channel, maxResults)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#getrecommendationsforusercommunityid-userid-contextaction-contextobjectid-channel-maxresults)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRecommendationsForUser(communityId, userId, action, contextAction, contextObjectId, channel, maxResults, result)`

Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationsForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static Void setTestGetRecommendationsForUser(String communityId, String userId, ConnectApi.RecommendationActionType action, ConnectApi.RecommendationActionType contextAction, String contextObjectId, ConnectApi.RecommendationChannel channel, Integer maxResults, ConnectApi.RecommendationCollection result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_action_**

Type: `ConnectApi.​RecommendationActionType`

Specifies the action to take on a recommendation.

-   `follow`—Follow a file, record, topic, or user.
-   `join`—Join a group.
-   `view`—View a file, group, article, record, user, custom, or static recommendation.

**_contextAction_**

Type: `ConnectApi.​RecommendationActionType`

Action that the context user just performed. Supported values are:

-   `follow`
-   `view`

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_contextObjectId_**

Type: String

ID of the object that the context user just performed an action on.

-   If _contextAction_ is `follow`, _contextObjectId_ is a user ID, file ID, record ID, or topic ID.
-   If _contextAction_ is `view`, _contextObjectId_ is a user ID, file ID, group ID, record ID, or article ID (version 37.0 and later).

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_channel_**

Type: [`ConnectApi.RecommendationChannel`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationchannel)

A way to tie custom recommendations together. For example, display recommendations in specific places in the UI or show recommendations based on time of day or geographic locations. Values are:

-   `CustomChannel1`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels. For example, community managers can use Experience Builder to determine where recommendations appear.
-   `CustomChannel2`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel3`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel4`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel5`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `DefaultChannel`—Default recommendation channel. Recommendations appear by default on the Home and Question Detail pages of Customer Service and Partner Central Experience Builder templates. They also appear in the feed in the Salesforce mobile web and anywhere community managers add recommendations using Experience Builder.

**_maxResults_**

Type: Integer

Maximum number of recommendation results; default is 10. Values must be from 1 to 99.

**_result_**

Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRecommendationsForUser(communityId, userId, action, contextAction, contextObjectId, channel, maxResults)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#getrecommendationsforusercommunityid-userid-action-contextaction-contextobjectid-channel-maxresults)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRecommendationsForUser(communityId, userId, action, objectCategory, contextAction, contextObjectId, channel, maxResults, result)`

Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationsForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static Void setTestGetRecommendationsForUser(String communityId, String userId, ConnectApi.RecommendationActionType action, String objectCategory, ConnectApi.RecommendationActionType contextAction, String contextObjectId, ConnectApi.RecommendationChannel channel, Integer maxResults, ConnectApi.RecommendationCollection result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_action_**

Type: `ConnectApi.​RecommendationActionType`

Specifies the action to take on a recommendation.

-   `follow`—Follow a file, record, topic, or user.
-   `join`—Join a group.
-   `view`—View a file, group, article, record, user, custom, or static recommendation.

**_objectCategory_**

Type: String

-   If _action_ is `follow`, _objectCategory_ is `users`, `files`, `records`, or `topics`.
-   If _action_ is `join`, _objectCategory_ is `groups`.
-   If _action_ is `view`, _objectCategory_ is `users`, `files`, `groups`, `records`,`custom`, `apps`, or `articles` (version 37.0 and later).

You can also specify a key prefix, the first three characters of the object ID, as the _objectCategory_. Valid values are:

-   If _action_ is `follow`, _objectCategory_ is `005` (users), `069` (files), `0TO` (topics), or `001` (accounts), for example.
-   If _action_ is `join`, _objectCategory_ is `0F9` (groups).
-   If _action_ is `view`, _objectCategory_ is `005` (users), `069` (files), `0F9` (groups), `0RD` (custom recommendations), `T` (static recommendations), `001` (accounts), or `kA0` (articles), for example, (version 370 and later).

**_contextAction_**

Type: `ConnectApi.​RecommendationActionType`

Action that the context user just performed. Supported values are:

-   `follow`
-   `view`

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_contextObjectId_**

Type: String

ID of the object that the context user just performed an action on.

-   If _contextAction_ is `follow`, _contextObjectId_ is a user ID, file ID, record ID, or topic ID.
-   If _contextAction_ is `view`, _contextObjectId_ is a user ID, file ID, group ID, record ID, or article ID (version 37.0 and later).

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_channel_**

Type: [`ConnectApi.RecommendationChannel`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapirecommendationchannel)

A way to tie custom recommendations together. For example, display recommendations in specific places in the UI or show recommendations based on time of day or geographic locations. Values are:

-   `CustomChannel1`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels. For example, community managers can use Experience Builder to determine where recommendations appear.
-   `CustomChannel2`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel3`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel4`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `CustomChannel5`—Custom recommendation channel. Not used by default. Work with your community manager to define custom channels.
-   `DefaultChannel`—Default recommendation channel. Recommendations appear by default on the Home and Question Detail pages of Customer Service and Partner Central Experience Builder templates. They also appear in the feed in the Salesforce mobile web and anywhere community managers add recommendations using Experience Builder.

**_maxResults_**

Type: Integer

Maximum number of recommendation results; default is 10. Values must be from 1 to 99.

**_result_**

Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRecommendationsForUser(communityId, userId, action, objectCategory, contextAction, contextObjectId, channel, maxResults)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#getrecommendationsforusercommunityid-userid-action-objectcategory-contextaction-contextobjectid-channel-maxresults)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

## Retired Recommendations Methods

These methods for `Recommendations` are retired.

-   **[createScheduledRecommendation(communityId, recommendationDefinitionId, rank, enabled, recommendationAudienceId)](#createscheduledrecommendationcommunityid-recommendationdefinitionid-rank-enabled-recommendationaudienceid)**  


    Create a scheduled custom recommendation with the specified parameters.

-   **[getRecommendationsForUser(communityId, userId, contextAction, contextObjectId, maxResults)](#getrecommendationsforusercommunityid-userid-contextaction-contextobjectid-maxresults)**  


    Get the Chatter recommendations, such as user, group, file, and record recommendations for the context user. Get the custom and static recommendations for the context user.

-   **[getRecommendationsForUser(communityId, userId, action, contextAction, contextObjectId, maxResults)](#getrecommendationsforusercommunityid-userid-action-contextaction-contextobjectid-maxresults)**  


    Get the Chatter, custom, and static recommendations for the context user for the specified action.

-   **[getRecommendationsForUser(communityId, userId, action, objectCategory, contextAction, contextObjectId, maxResults)](#getrecommendationsforusercommunityid-userid-action-objectcategory-contextaction-contextobjectid-maxresults)**  


    Get the Chatter, custom, and static recommendations for the context user for the specified action and object category.

-   **[getScheduledRecommendations(communityId)](#getscheduledrecommendationscommunityid)**  


    Get scheduled custom recommendations.

-   **[setTestGetRecommendationsForUser(communityId, userId, contextAction, contextObjectId, maxResults, result)](#settestgetrecommendationsforusercommunityid-userid-contextaction-contextobjectid-maxresults-result)**  


    Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationsForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetRecommendationsForUser(communityId, userId, action, contextAction, contextObjectId, maxResults, result)](#settestgetrecommendationsforusercommunityid-userid-action-contextaction-contextobjectid-maxresults-result)**  


    Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationsForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetRecommendationsForUser(communityId, userId, action, objectCategory, contextAction, contextObjectId, maxResults, result)](#settestgetrecommendationsforusercommunityid-userid-action-objectcategory-contextaction-contextobjectid-maxresults-result)**  


    Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationsForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.


### `createScheduledRecommendation(communityId, recommendationDefinitionId, rank, enabled, recommendationAudienceId)`

Create a scheduled custom recommendation with the specified parameters.

#### API Version

35.0 only

**important:** In version 36.0 and later, use [`createScheduledRecommendation(communityId, recommendationDefinitionId, rank, enabled, recommendationAudienceId, channel)`](#createscheduledrecommendationcommunityid-recommendationdefinitionid-rank-enabled-recommendationaudienceid-channel).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ScheduledRecommendation createScheduledRecommendation(String communityId, String recommendationDefinitionId, Integer rank, Boolean enabled, String recommendationAudienceId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recommendationDefinitionId_

    - : Type: String

      ID of the custom recommendation definition.

- _rank_

    - : Type: Integer

      Relative rank of the scheduled custom recommendation indicated by ascending whole numbers starting with 1.

      Setting the rank is comparable to an insertion into an ordered list. The scheduled custom recommendation is inserted into the position specified by the `rank`. The `rank` of all the scheduled custom recommendations after it is pushed down. See [Ranking scheduled custom recommendations example](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-recommendations-static-methods.md#usage).

      If the specified `rank` is larger than the size of the list, the scheduled custom recommendation is put at the end of the list. The `rank` of the scheduled custom recommendation is the size of the list, instead of the one specified.

      If a `rank` is not specified, the scheduled custom recommendation is put at the end of the list.

- _enabled_

    - : Type: Boolean

      Indicates whether scheduling is enabled. If `true`, the custom recommendation is enabled and appears in Experience Cloud sites. If `false`, custom recommendations in feeds in Salesforce mobile web aren’t removed, but no new custom recommendations appear. In Customer Service and Partner Central sites, disabled custom recommendations no longer appear.

- _recommendationAudienceId_

    - : Type: String

      ID of the custom recommendation definition that this scheduled recommendation schedules.

#### Return Value

Type: [ConnectApi.ScheduledRecommendation](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-scheduled-recommendation.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

**Ranking scheduled custom recommendations example**

If you have these scheduled custom recommendations:

|Scheduled Recommendations|Rank|
|-------------------------|----|
|ScheduledRecommendationA|1|
|ScheduledRecommendationB|2|
|ScheduledRecommendationC|3|

And you include this information in the Scheduled Custom Recommendation Input:

|Scheduled Recommendation|Rank|
|------------------------|----|
|ScheduledRecommendationD|2|

The result is:

|Scheduled Recommendation|Rank|
|------------------------|----|
|ScheduledRecommendationA|1|
|ScheduledRecommendationD|2|
|ScheduledRecommendationB|3|
|ScheduledRecommendationC|4|

### `getRecommendationsForUser(communityId, userId, contextAction, contextObjectId, maxResults)`

Get the Chatter recommendations, such as user, group, file, and record recommendations for the context user. Get the custom and static recommendations for the context user.

#### API Version

33.0–35.0

**important:** In version 36.0 and later, use [`getRecommendationsForUser(communityId, userId, contextAction, contextObjectId, channel, maxResults)`](#getrecommendationsforusercommunityid-userid-contextaction-contextobjectid-channel-maxresults).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationCollection getRecommendationsForUser(String communityId, String userId, ConnectApi.RecommendationActionType contextAction, String contextObjectId, Integer maxResults)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

- _contextAction_

    - : Type: `ConnectApi.​RecommendationActionType`

      Action that the context user just performed. Supported values are:

      -   `follow`
      -   `view`

      Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

- _contextObjectId_

    - : Type: String

      ID of the object that the context user just performed an action on.

      -   If _contextAction_ is `follow`, _contextObjectId_ is a user ID, file ID, or record ID.
      -   If _contextAction_ is `view`, _contextObjectId_ is a user ID, file ID, group ID, or record ID.

      Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

- _maxResults_

    - : Type: Integer

      Maximum number of recommendation results; default is 10. Values must be from 1 to 99.

#### Return Value

Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

#### Usage

If you want to get recommendations based on a recent action performed, such as following a user, use _contextAction_ and _contextObjectId_ together. For example, if you just followed Pam, you specify `follow` for _contextAction_ and Pam’s user ID for _contextObjectId_.

This method only recommends users who are followed by people who follow Pam. In this example, John follows Pam so the method returns a recommendation for you to follow Suzanne since John also follows Suzanne.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRecommendationsForUser(communityId, userId, contextAction, contextObjectId, maxResults, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#settestgetrecommendationsforusercommunityid-userid-contextaction-contextobjectid-maxresults-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRecommendationsForUser(communityId, userId, action, contextAction, contextObjectId, maxResults)`

Get the Chatter, custom, and static recommendations for the context user for the specified action.

#### API Version

33.0–35.0

**important:** In version 36.0 and later, use [`getRecommendationsForUser(communityId, userId, action, contextAction, contextObjectId, channel, maxResults)`](#getrecommendationsforusercommunityid-userid-action-contextaction-contextobjectid-channel-maxresults).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationCollection getRecommendationsForUser(String communityId, String userId, ConnectApi.RecommendationActionType action, ConnectApi.RecommendationActionType contextAction, String contextObjectId, Integer maxResults)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_action_**

Type: `ConnectApi.​RecommendationActionType`

Specifies the action to take on a recommendation.

-   `follow`—Follow a file, record, topic, or user.
-   `join`—Join a group.
-   `view`—View a file, group, article, record, user, custom, or static recommendation.

**_contextAction_**

Type: `ConnectApi.​RecommendationActionType`

Action that the context user just performed. Supported values are:

-   `follow`
-   `view`

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_contextObjectId_**

Type: String

ID of the object that the context user just performed an action on.

-   If _contextAction_ is `follow`, _contextObjectId_ is a user ID, file ID, or record ID.
-   If _contextAction_ is `view`, _contextObjectId_ is a user ID, file ID, group ID, or record ID.

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_maxResults_**

Type: Integer

Maximum number of recommendation results; default is 10. Values must be from 1 to 99.

#### Return Value

Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

#### Usage

If you want to get recommendations based on a recent action performed, such as following a user, use _contextAction_ and _contextObjectId_ together. For example, if you just followed Pam, you specify `follow` for _contextAction_ and Pam’s user ID for _contextObjectId_.

This method only recommends users who are followed by people who follow Pam. In this example, John follows Pam so the method returns a recommendation for you to follow Suzanne since John also follows Suzanne.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRecommendationsForUser(communityId, userId, action, contextAction, contextObjectId, maxResults, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#settestgetrecommendationsforusercommunityid-userid-action-contextaction-contextobjectid-maxresults-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRecommendationsForUser(communityId, userId, action, objectCategory, contextAction, contextObjectId, maxResults)`

Get the Chatter, custom, and static recommendations for the context user for the specified action and object category.

#### API Version

33.0–35.0

**important:** In version 36.0 and later, use [`getRecommendationsForUser(communityId, userId, action, objectCategory, contextAction, contextObjectId, channel, maxResults)`](#getrecommendationsforusercommunityid-userid-action-objectcategory-contextaction-contextobjectid-channel-maxresults).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.RecommendationCollection getRecommendationsForUser(String communityId, String userId, ConnectApi.RecommendationActionType action, String objectCategory, ConnectApi.RecommendationActionType contextAction, String contextObjectId, Integer maxResults)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_action_**

Type: `ConnectApi.​RecommendationActionType`

Specifies the action to take on a recommendation.

-   `follow`—Follow a file, record, topic, or user.
-   `join`—Join a group.
-   `view`—View a file, group, article, record, user, custom, or static recommendation.

**_objectCategory_**

Type: String

-   If _action_ is `follow`, _objectCategory_ is `users`, `files`, or `records`.
-   If _action_ is `join`, _objectCategory_ is `groups`.
-   If _action_ is `view`, _objectCategory_ is `users`, `files`, `groups`, `records`, `custom`, or `apps`.

You can also specify a key prefix, the first three characters of the object ID, as the _objectCategory_. Valid values are:

-   If _action_ is `follow`, _objectCategory_ is `005` (users), `069` (files), or `001` (accounts), for example.
-   If _action_ is `join`, _objectCategory_ is `0F9` (groups).
-   If _action_ is `view`, _objectCategory_ is `005` (users), `069` (files), `0F9` (groups), `0RD` (custom recommendations), `T` (static recommendations), or `001` (accounts), for example.

**_contextAction_**

Type: `ConnectApi.​RecommendationActionType`

Action that the context user just performed. Supported values are:

-   `follow`
-   `view`

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_contextObjectId_**

Type: String

ID of the object that the context user just performed an action on.

-   If _contextAction_ is `follow`, _contextObjectId_ is a user ID, file ID, or record ID.
-   If _contextAction_ is `view`, _contextObjectId_ is a user ID, file ID, group ID, or record ID.

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_maxResults_**

Type: Integer

Maximum number of recommendation results; default is 10. Values must be from 1 to 99.

#### Return Value

Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

#### Usage

If you want to get recommendations based on a recent action performed, such as following a user, use _contextAction_ and _contextObjectId_ together. For example, if you just followed Pam, you specify `follow` for _contextAction_ and Pam’s user ID for _contextObjectId_.

This method only recommends users who are followed by people who follow Pam. In this example, John follows Pam so the method returns a recommendation for you to follow Suzanne since John also follows Suzanne.

![Your new recommendation to follow Suzanne.](https://developer.salesforce.com/media/apex-ref/new_recom.png)

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRecommendationsForUser(communityId, userId, action, objectCategory, contextAction, contextObjectId, maxResults, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#settestgetrecommendationsforusercommunityid-userid-action-objectcategory-contextaction-contextobjectid-maxresults-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getScheduledRecommendations(communityId)`

Get scheduled custom recommendations.

#### API Version

35.0 only

**important:** In version 36.0 and later, use [`getScheduledRecommendations(communityId, channel)`](#getscheduledrecommendationscommunityid-channel).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ScheduledRecommendationPage getScheduledRecommendations(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.ScheduledRecommendationPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-scheduled-recommendation-collection.md)

#### Usage

Community managers can access, create, and delete audiences, definitions, and schedules for custom recommendations. (Community managers are users with the Create and Set Up Experiences or Manage Experiences permission.) Users with the Modify All Data permission can also access, create, and delete custom recommendation audiences, custom recommendation definitions, and scheduled custom recommendations.

### `setTestGetRecommendationsForUser(communityId, userId, contextAction, contextObjectId, maxResults, result)`

Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationsForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

33.0–35.0

#### Requires Chatter

Yes

#### Signature

`public static Void setTestGetRecommendationsForUser(String communityId, String userId, ConnectApi.RecommendationActionType contextAction, String contextObjectId, Integer maxResults, ConnectApi.RecommendationCollection result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

- _contextAction_

    - : Type: `ConnectApi.​RecommendationActionType`

      Action that the context user just performed. Supported values are:

      -   `follow`
      -   `view`

      Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

- _contextObjectId_

    - : Type: String

      ID of the object that the context user just performed an action on.

      -   If _contextAction_ is `follow`, _contextObjectId_ is a user ID, file ID, or record ID.
      -   If _contextAction_ is `view`, _contextObjectId_ is a user ID, file ID, group ID, or record ID.

      Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

- _maxResults_

    - : Type: Integer

      Maximum number of recommendation results; default is 10. Values must be from 1 to 99.

- _result_

    - : Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRecommendationsForUser(communityId, userId, contextAction, contextObjectId, maxResults)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#getrecommendationsforusercommunityid-userid-contextaction-contextobjectid-maxresults)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRecommendationsForUser(communityId, userId, action, contextAction, contextObjectId, maxResults, result)`

Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationsForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

33.0–35.0

#### Requires Chatter

Yes

#### Signature

`public static Void setTestGetRecommendationsForUser(String communityId, String userId, ConnectApi.RecommendationActionType action, ConnectApi.RecommendationActionType contextAction, String contextObjectId, Integer maxResults, ConnectApi.RecommendationCollection result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_action_**

Type: `ConnectApi.​RecommendationActionType`

Specifies the action to take on a recommendation.

-   `follow`—Follow a file, record, topic, or user.
-   `join`—Join a group.
-   `view`—View a file, group, article, record, user, custom, or static recommendation.

**_contextAction_**

Type: `ConnectApi.​RecommendationActionType`

Action that the context user just performed. Supported values are:

-   `follow`
-   `view`

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_contextObjectId_**

Type: String

ID of the object that the context user just performed an action on.

-   If _contextAction_ is `follow`, _contextObjectId_ is a user ID, file ID, or record ID.
-   If _contextAction_ is `view`, _contextObjectId_ is a user ID, file ID, group ID, or record ID.

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_maxResults_**

Type: Integer

Maximum number of recommendation results; default is 10. Values must be from 1 to 99.

**_result_**

Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRecommendationsForUser(communityId, userId, action, contextAction, contextObjectId, maxResults)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#getrecommendationsforusercommunityid-userid-action-contextaction-contextobjectid-maxresults)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRecommendationsForUser(communityId, userId, action, objectCategory, contextAction, contextObjectId, maxResults, result)`

Register a `ConnectApi.RecommendationCollection` object to be returned when `getRecommendationsForUser` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

33.0–35.0

#### Requires Chatter

Yes

#### Signature

`public static Void setTestGetRecommendationsForUser(String communityId, String userId, ConnectApi.RecommendationActionType action, String objectCategory, ConnectApi.RecommendationActionType contextAction, String contextObjectId, Integer maxResults, ConnectApi.RecommendationCollection result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_action_**

Type: `ConnectApi.​RecommendationActionType`

Specifies the action to take on a recommendation.

-   `follow`—Follow a file, record, topic, or user.
-   `join`—Join a group.
-   `view`—View a file, group, article, record, user, custom, or static recommendation.

**_objectCategory_**

Type: String

-   If _action_ is `follow`, _objectCategory_ is `users`, `files`, or `records`.
-   If _action_ is `join`, _objectCategory_ is `groups`.
-   If _action_ is `view`, _objectCategory_ is `users`, `files`, `groups`, `records`,`custom`, or `apps`.

You can also specify a key prefix, the first three characters of the object ID, as the _objectCategory_. Valid values are:

-   If _action_ is `follow`, _objectCategory_ is `005` (users), `069` (files), or `001` (accounts), for example.
-   If _action_ is `join`, _objectCategory_ is `0F9` (groups).
-   If _action_ is `view`, _objectCategory_ is `005` (users), `069` (files), `0F9` (groups), `0RD` (custom recommendations), `T` (static recommendations), or `001` (accounts), for example.

**_contextAction_**

Type: `ConnectApi.​RecommendationActionType`

Action that the context user just performed. Supported values are:

-   `follow`
-   `view`

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_contextObjectId_**

Type: String

ID of the object that the context user just performed an action on.

-   If _contextAction_ is `follow`, _contextObjectId_ is a user ID, file ID, or record ID.
-   If _contextAction_ is `view`, _contextObjectId_ is a user ID, file ID, group ID, or record ID.

Use _contextAction_ and _contextObjectId_ together to get new recommendations based on the action just performed. If you don’t want recommendations based on a recent action, specify `null`.

**_maxResults_**

Type: Integer

Maximum number of recommendation results; default is 10. Values must be from 1 to 99.

**_result_**

Type: [`ConnectApi.RecommendationCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recommendation-collection.md#connectapirecommendationcollection)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRecommendationsForUser(communityId, userId, action, objectCategory, contextAction, contextObjectId, maxResults)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-recommendations-static-methods.md#getrecommendationsforusercommunityid-userid-action-objectcategory-contextaction-contextobjectid-maxresults)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

