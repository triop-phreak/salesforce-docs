---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff7633b9d5fba11d4c65b8ef0d7b64322a12165c400bfdf3be1a398969615f88
title: Missions Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-missions-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-missions-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b482a1505c3dccb6a5f5b38b38cd9ef17f26a08adcf5e32997142ee4d3b975e7
products:
  - Salesforce Platform
---

# Missions Class

Export and purge mission activity for users. Get a user’s mission progress. Update mission activity counts for users.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Missions Methods

These methods are for `Missions`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[exportUserMissionsActivities(communityId, userId)](#exportusermissionsactivitiescommunityid-userid)**  


    Export mission activity for a user.

-   **[getUserMissionsProgress(communityId, userId)](#getusermissionsprogresscommunityid-userid)**  


    Get mission activity progress for a user.

-   **[purgeUserMissionsActivities(communityId, userId)](#purgeusermissionsactivitiescommunityid-userid)**  


    Start a job to purge mission activity for a user.

-   **[purgeUserMissionsActivities(communityId)](#purgeusermissionsactivitiescommunityid)**  


    Start a job to purge mission activity for all users.

-   **[updateUserMissionActivityCount(activityType, activityCount, communityId, userId)](#updateusermissionactivitycountactivitytype-activitycount-communityid-userid)**  


    Update the mission activity count for a user.


### `exportUserMissionsActivities(communityId, userId)`

Export mission activity for a user.

#### API Version

45.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserMissionActivitiesJob exportUserMissionsActivities(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID of the user.

#### Return Value

Type: [`ConnectApi.UserMissionActivitiesJob`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-mission-activities-job.md)

#### Usage

You can export these activities with this method.

-   `FeedItemAnswerAQuestion`—User answered a question.
-   `FeedItemLikeSomething`—User liked a post or comment.
-   `FeedItemMarkAnswerAsBest`—User marked an answer as the best answer.
-   `FeedItemPostQuestion`—User posted a question.
-   `FeedItemReceiveAComment`—User received a comment on a post.
-   `FeedItemReceiveALike`—User received a like on a post or comment.
-   `FeedItemReceiveAnAnswer`—User received an answer to a question.
-   `FeedItemWriteAComment`—User commented on a post.
-   `FeedItemWriteAPost`—User made a post.
-   `FeedItemYourAnswerMarkedBest`—​User’s answer was marked as the best answer.

### `getUserMissionsProgress(communityId, userId)`

Get mission activity progress for a user.

#### API Version

46.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserMissionActivityCollection getUserMissionsProgress(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID of the user.

#### Return Value

Type: [`ConnectApi.UserMissionActivityCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-mission-activity-collection.md)

### `purgeUserMissionsActivities(communityId, userId)`

Start a job to purge mission activity for a user.

#### API Version

45.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserMissionActivitiesJob purgeUserMissionsActivities(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID of the user.

#### Return Value

Type: [`ConnectApi.UserMissionActivitiesJob`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-mission-activities-job.md)

#### Usage

This method purges these activities.

-   `FeedItemAnswerAQuestion`—User answered a question.
-   `FeedItemLikeSomething`—User liked a post or comment.
-   `FeedItemMarkAnswerAsBest`—User marked an answer as the best answer.
-   `FeedItemPostQuestion`—User posted a question.
-   `FeedItemReceiveAComment`—User received a comment on a post.
-   `FeedItemReceiveALike`—User received a like on a post or comment.
-   `FeedItemReceiveAnAnswer`—User received an answer to a question.
-   `FeedItemWriteAComment`—User commented on a post.
-   `FeedItemWriteAPost`—User made a post.
-   `FeedItemYourAnswerMarkedBest`—​User’s answer was marked as the best answer.

### `purgeUserMissionsActivities(communityId)`

Start a job to purge mission activity for all users.

#### API Version

49.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserMissionActivitiesJob purgeUserMissionsActivities(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.UserMissionActivitiesJob`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-mission-activities-job.md)

#### Usage

This method purges these activities.

-   `FeedItemAnswerAQuestion`—User answered a question.
-   `FeedItemLikeSomething`—User liked a post or comment.
-   `FeedItemMarkAnswerAsBest`—User marked an answer as the best answer.
-   `FeedItemPostQuestion`—User posted a question.
-   `FeedItemReceiveAComment`—User received a comment on a post.
-   `FeedItemReceiveALike`—User received a like on a post or comment.
-   `FeedItemReceiveAnAnswer`—User received an answer to a question.
-   `FeedItemWriteAComment`—User commented on a post.
-   `FeedItemWriteAPost`—User made a post.
-   `FeedItemYourAnswerMarkedBest`—​User’s answer was marked as the best answer.

### `updateUserMissionActivityCount(activityType, activityCount, communityId, userId)`

Update the mission activity count for a user.

#### API Version

45.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserMissionActivityStatus updateUserMissionActivityCount(ConnectApi.UserMissionActivityType activityType, Integer activityCount, String communityId, String userId)`



#### Parameters

**_activityType_**

Type: [`ConnectApi.UserMissionActivityType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiusermissionactivitytype)

Type of mission activity for a user. Values are:

-   `FeedItemAnswerAQuestion`—User answered a question.
-   `FeedItemLikeSomething`—User liked a post or comment.
-   `FeedItemMarkAnswerAsBest`—User marked an answer as the best answer.
-   `FeedItemPostQuestion`—User posted a question.
-   `FeedItemReceiveAComment`—User received a comment on a post.
-   `FeedItemReceiveALike`—User received a like on a post or comment.
-   `FeedItemReceiveAnAnswer`—User received an answer to a question.
-   `FeedItemWriteAComment`—User commented on a post.
-   `FeedItemWriteAPost`—User made a post.
-   `FeedItemYourAnswerMarkedBest`—​User’s answer was marked as the best answer.

**_activityCount_**

Type: Integer

Number of mission activities of the specified type for the user.

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID of the user.

#### Return Value

Type: [`ConnectApi.UserMissionActivityStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-mission-activity-output.md)

