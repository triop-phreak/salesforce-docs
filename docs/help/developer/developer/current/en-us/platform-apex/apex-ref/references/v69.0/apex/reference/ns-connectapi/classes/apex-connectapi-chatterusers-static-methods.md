---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6ccb11de4b04aa69fdf220a65914092038c7e9c6a0119306ba488279b833f62
title: ChatterUsers Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-chatterusers-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-chatterusers-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90b40b07237afdd9a97e580376763a4718f598fe389d0a2dc98299cd5adba4d8
products:
  - Salesforce Platform
---

# ChatterUsers Class

Access information about users, such as activity, followers, subscriptions, files, and groups.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## ChatterUsers Methods

These methods are for `ChatterUsers`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[exportUserActivities(communityId, userId)](#exportuseractivitiescommunityid-userid)**  


    Export Chatter-related user activity, such as bookmarks, topic endorsements, and votes.

-   **[follow(communityId, userId, subjectId)](#followcommunityid-userid-subjectid)**  


    Follow a user or record.

-   **[getChatterSettings(communityId, userId)](#getchattersettingscommunityid-userid)**  


    Get the default Chatter settings for a user.

-   **[getFollowers(communityId, userId)](#getfollowerscommunityid-userid)**  


    Get the first page of followers for a user.

-   **[getFollowers(communityId, userId, pageParam, pageSize)](#getfollowerscommunityid-userid-pageparam-pagesize)**  


    Get a page of followers for a user.

-   **[getFollowings(communityId, userId)](#getfollowingscommunityid-userid)**  


    Get the first page of users and records that a user follows.

-   **[getFollowings(communityId, userId, pageParam)](#getfollowingscommunityid-userid-pageparam)**  


    Get a page of users and records that a user follows.

-   **[getFollowings(communityId, userId, pageParam, pageSize)](#getfollowingscommunityid-userid-pageparam-pagesize)**  


    Get a page with the specified number of users and records that a user follows.

-   **[getFollowings(communityId, userId, filterType)](#getfollowingscommunityid-userid-filtertype)**  


    Get the first page of records, filtered by key prefix, that a user follows.

-   **[getFollowings(communityId, userId, filterType, pageParam)](#getfollowingscommunityid-userid-filtertype-pageparam)**  


    Get a page of records, filtered by key prefix, that a user follows.

-   **[getFollowings(communityId, userId, filterType, pageParam, pageSize)](#getfollowingscommunityid-userid-filtertype-pageparam-pagesize)**  


    Get a page with the specified number of records, filtered by key prefix, that a user follows.

-   **[getReputation(communityId, userId)](#getreputationcommunityid-userid)**  


    Get a user’s reputation.

-   **[getUser(communityId, userId)](#getusercommunityid-userid)**  


    Get information about a user.

-   **[getUserBatch(communityId, userIds)](#getuserbatchcommunityid-userids)**  


    Get information about a list of users.

-   **[getUserGroups(communityId, userId)](#getusergroupscommunityid-userid)**  


    Get a user’s groups.

-   **[getUserGroups(communityId, userId, pageParam, pageSize)](#getusergroupscommunityid-userid-pageparam-pagesize)**  


    Get a page of a user’s groups.

-   **[getUsers(communityId)](#getuserscommunityid)**  


    Get the first page of users.

-   **[getUsers(communityId, pageParam, pageSize)](#getuserscommunityid-pageparam-pagesize)**  


    Get a page of users.

-   **[purgeUserActivities(communityId, userId)](#purgeuseractivitiescommunityid-userid)**  


    Start a job to purge Chatter-related user activity, such as bookmarks, topic endorsements, and votes.

-   **[searchUserGroupDetails(communityId, userId, q)](#searchusergroupdetailscommunityid-userid-q)**  


    Get the user’s groups that match the search criteria.

-   **[searchUserGroupDetails(communityId, userId, q, pageParam, pageSize)](#searchusergroupdetailscommunityid-userid-q-pageparam-pagesize)**  


    Get a page of a user’s groups that match the search criteria.

-   **[searchUsers(communityId, q)](#searchuserscommunityid-q)**  


    Get the first page of users that match the search criteria.

-   **[searchUsers(communityId, q, pageParam, pageSize)](#searchuserscommunityid-q-pageparam-pagesize)**  


    Get a page of users that match the search criteria.

-   **[searchUsers(communityId, q, searchContextId, pageParam, pageSize)](#searchuserscommunityid-q-searchcontextid-pageparam-pagesize)**  


    Get a page of users that match the search criteria.

-   **[updateChatterSettings(communityId, userId, defaultGroupEmailFrequency)](#updatechattersettingscommunityid-userid-defaultgroupemailfrequency)**  


    Update the default Chatter settings for a user.

-   **[updateUser(communityId, userId, userInput)](#updateusercommunityid-userid-userinput)**  


    Update the About Me section for a user.


### `exportUserActivities(communityId, userId)`

Export Chatter-related user activity, such as bookmarks, topic endorsements, and votes.

#### API Version

42.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserActivitiesJob exportUserActivities(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID of the user.

#### Return Value

Type: [`ConnectApi.UserActivitiesJob`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-activities-job.md#connectapiuseractivitiesjob)

#### Usage

The following activities can be exported.

-   `Bookmark`—User bookmarked a post.
-   `ChatterActivity`—Total counts of posts and comments made and likes and comments received for a user.
-   `ChatterLike`—User liked a post or comment.
-   `Comment`—User commented on a post.
-   `CompanyVerify`—User verified comment.
-   `DownVote`—User downvoted a post or comment.
-   `FeedEntityRead`—User read a post.
-   `FeedRead`—User read a feed.
-   `Mute`—User muted a post.
-   `Post`—User made a post.
-   `TopicEndorsement`—User endorsed another user on a topic or received endorsement on a topic.
-   `UpVote`—User upvoted a post or comment.

### `follow(communityId, userId, subjectId)`

Follow a user or record.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Subscription follow(String communityId, String userId, String subjectId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

- _subjectId_

    - : Type: String

      ID of the user or record to follow.

#### Return Value

Type: [`ConnectApi.​Subscription`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-subscription.md)

#### Example


```apex
ChatterUsers.ConnectApi.Subscription subscriptionToRecord = ConnectApi.ChatterUsers.follow(null, 'me', '001RR000002G4Y0');
```

#### Usage

This method creates an EntitySubscription record, which requires certain permissions. See the Usage section of the [EntitySubscription](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_entitysubscription.htm) object for more information.

**See Also**  


-   [*Apex Developer Guide*: Unfollow a Record](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-unfollow-record.html)

### `getChatterSettings(communityId, userId)`

Get the default Chatter settings for a user.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserChatterSettings getChatterSettings(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

#### Return Value

Type: [`ConnectApi.​User​​ChatterSettings`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-chatter-settings.md)

### `getFollowers(communityId, userId)`

Get the first page of followers for a user.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FollowerPage getFollowers(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

#### Return Value

Type: [`ConnectApi.​FollowerPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-follower-page.md)

### `getFollowers(communityId, userId, pageParam, pageSize)`

Get a page of followers for a user.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FollowerPage getFollowers(String communityId, String userId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​FollowerPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-follower-page.md)

### `getFollowings(communityId, userId)`

Get the first page of users and records that a user follows.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FollowingPage getFollowings(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

#### Return Value

Type: [`ConnectApi.​FollowingPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-following-page.md)

### `getFollowings(communityId, userId, pageParam)`

Get a page of users and records that a user follows.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FollowingPage getFollowings(String communityId, String userId, Integer pageParam)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

#### Return Value

Type: [`ConnectApi.​FollowingPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-following-page.md)

### `getFollowings(communityId, userId, pageParam, pageSize)`

Get a page with the specified number of users and records that a user follows.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FollowingPage getFollowings(String communityId, String userId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​FollowingPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-following-page.md)

### `getFollowings(communityId, userId, filterType)`

Get the first page of records, filtered by key prefix, that a user follows.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FollowingPage getFollowings(String communityId, String userId, String filterType)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

- _filterType_

    - : Type: String

      Specifies the key prefix to filter the type of objects returned. A key prefix is the first three characters of the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

#### Return Value

Type: [`ConnectApi.​FollowingPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-following-page.md)

### `getFollowings(communityId, userId, filterType, pageParam)`

Get a page of records, filtered by key prefix, that a user follows.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FollowingPage getFollowings(String communityId, String userId, String filterType, Integer pageParam)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

- _filterType_

    - : Type: String

      Specifies the key prefix to filter the type of objects returned. A key prefix is the first three characters of the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

#### Return Value

Type: [`ConnectApi.​FollowingPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-following-page.md)

### `getFollowings(communityId, userId, filterType, pageParam, pageSize)`

Get a page with the specified number of records, filtered by key prefix, that a user follows.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FollowingPage getFollowings(String communityId, String userId, String filterType, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

- _filterType_

    - : Type: String

      Specifies the key prefix to filter the type of objects returned. A key prefix is the first three characters of the object ID, which specifies the object type. For example, User objects have a prefix of 005 and Group objects have a prefix of 0F9.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​FollowingPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-following-page.md)

### `getReputation(communityId, userId)`

Get a user’s reputation.

#### API Version

32.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Reputation getReputation(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID of the user.

#### Return Value

Type: [`ConnectApi.Reputation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-reputation.md#connectapireputation)

### `getUser(communityId, userId)`

Get information about a user.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserSummary getUser(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

#### Return Value

Type: [`ConnectApi.UserDetail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-detail.md#connectapiuserdetail)

#### Usage

If the user is external, the properties that the `ConnectApi.UserDetail` output class shares with the [`ConnectApi.UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-summary.md#connectapiusersummary) output class can have non-null values. Other properties are always `null`.

### `getUserBatch(communityId, userIds)`

Get information about a list of users.

#### API Version

31.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BatchResult[] getUserBatch(String communityId, List<String> userIds)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      A list of up to 500 user IDs.

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)[]

The `ConnectApi.BatchResult.getResult()` method returns a `ConnectApi.User` object and errors for users that didn’t load.

#### Example


```apex
// Get users in an organization.
ConnectApi.UserPage userPage = ConnectApi.ChatterUsers.getUsers(null);

// Create a list of user IDs.
List<String> userList = new List<String>();
for (ConnectApi.User user : userPage.users){
    userList.add(user.id); 
}

// Get info about all users in the list.
ConnectApi.BatchResult[] batchResults = ConnectApi.ChatterUsers.getUserBatch(null, userList);

for (ConnectApi.BatchResult batchResult : batchResults) {
    if (batchResult.isSuccess()) {
        // Operation was successful. 
        // Print each user's username.
        ConnectApi.UserDetail user;
        if(batchResult.getResult() instanceof ConnectApi.UserDetail) {
            user = (ConnectApi.UserDetail) batchResult.getResult();
        }
        System.debug('SUCCESS');
        System.debug(user.username);
    }
    else {
        // Operation failed. Print errors.
        System.debug('FAILURE');
        System.debug(batchResult.getErrorMessage());
    }
}
```

### `getUserGroups(communityId, userId)`

Get a user’s groups.

#### API Version

45.0

#### Available to Guest Users

45.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserGroupDetailPage getUserGroups(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

#### Return Value

Type: [`ConnectApi.UserGroupDetailPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-group-detail-collection.md)

### `getUserGroups(communityId, userId, pageParam, pageSize)`

Get a page of a user’s groups.

#### API Version

45.0

#### Available to Guest Users

45.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserGroupDetailPage getUserGroups(String communityId, String userId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.UserGroupDetailPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-group-detail-collection.md)

### `getUsers(communityId)`

Get the first page of users.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserPage getUsers(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.UserPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-page.md)

### `getUsers(communityId, pageParam, pageSize)`

Get a page of users.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserPage getUsers(String communityId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.UserPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-page.md)

### `purgeUserActivities(communityId, userId)`

Start a job to purge Chatter-related user activity, such as bookmarks, topic endorsements, and votes.

#### API Version

42.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserActivitiesJob purgeUserActivities(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID of the user.

#### Return Value

Type: [`ConnectApi.UserActivitiesJob`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-activities-job.md#connectapiuseractivitiesjob)

#### Usage

The following activities can be purged with this method.

-   `Bookmark`—User bookmarked a post.
-   `ChatterActivity`—Total counts of posts and comments made and likes and comments received for a user.
-   `ChatterLike`—User liked a post or comment.
-   `CompanyVerify`—User verified comment.
-   `DownVote`—User downvoted a post or comment.
-   `FeedEntityRead`—User read a post.
-   `FeedRead`—User read a feed.
-   `Mute`—User muted a post.
-   `TopicEndorsement`—User endorsed another user on a topic or received endorsement on a topic.
-   `UpVote`—User upvoted a post or comment.

To delete a user’s posts and comments, use these methods, respectively.

-   [`deleteFeedElement(communityId, feedElementId)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-chatterfeeds-static-methods.md#deletefeedelementcommunityid-feedelementid)
-   [`deleteComment(communityId, commentId)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-chatterfeeds-static-methods.md#deletecommentcommunityid-commentid)

### `searchUserGroupDetails(communityId, userId, q)`

Get the user’s groups that match the search criteria.

#### API Version

45.0

#### Available to Guest Users

45.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserGroupDetailPage searchUserGroupDetails(String communityId, String userId, String q)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.UserGroupDetailPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-group-detail-collection.md)

### `searchUserGroupDetails(communityId, userId, q, pageParam, pageSize)`

Get a page of a user’s groups that match the search criteria.

#### API Version

45.0

#### Available to Guest Users

45.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserGroupDetailPage searchUserGroupDetails(String communityId, String userId, String q, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.UserGroupDetailPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-group-detail-collection.md)

### `searchUsers(communityId, q)`

Get the first page of users that match the search criteria.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserPage searchUsers(String communityId, String q)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.UserPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchUsers(communityId, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterusers-static-methods.md#settestsearchuserscommunityid-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchUsers(communityId, q, pageParam, pageSize)`

Get a page of users that match the search criteria.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserPage searchUsers(String communityId, String q, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.UserPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchUsers(communityId, q, pageParam, pageSize, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterusers-static-methods.md#settestsearchuserscommunityid-q-pageparam-pagesize-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchUsers(communityId, q, searchContextId, pageParam, pageSize)`

Get a page of users that match the search criteria.

#### API Version

28.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserPage searchUsers(String communityId, String q, String searchContextId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _searchContextId_

    - : Type: String

      A feed item ID that filters search results for feed @mentions. More useful results are listed first. When you specify this argument, you cannot query more than 500 results and you cannot use wildcards in the search term.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.UserPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchUsers(communityId, q, searchContextId, pageParam, pageSize, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterusers-static-methods.md#settestsearchuserscommunityid-q-searchcontextid-pageparam-pagesize-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `updateChatterSettings(communityId, userId, defaultGroupEmailFrequency)`

Update the default Chatter settings for a user.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserChatterSettings updateChatterSettings(String communityId, String userId, ConnectApi.GroupEmailFrequency defaultGroupEmailFrequency)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_userId_**

Type: String

ID for the context user or the keyword `me`.

**_defaultGroupEmailFrequency_**

Type: [`ConnectApi.​GroupEmail​Frequency`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigroupemailfrequency)

Frequency with which a user receives email. Values are:

-   `EachPost`
-   `DailyDigest`
-   `WeeklyDigest`
-   `Never`
-   `UseDefault`

Don’t pass the value `UseDefault` for the _defaultGroupEmailFrequency_ parameter because calling `updateChatterSettings` sets the default value.

#### Return Value

Type: [`ConnectApi.​User​​ChatterSettings`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-chatter-settings.md)

### `updateUser(communityId, userId, userInput)`

Update the About Me section for a user.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserDetail updateUser(String communityId, String userId, ConnectApi.UserInput userInput)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

- _userInput_

    - : Type: [`ConnectApi.UserInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-userinput.md)

      Specifies the updated information.

#### Return Value

Type: [`ConnectApi.​User​Detail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-detail.md)

## ChatterUsers Test Methods

These test methods are for `ChatterUsers`. All methods are static.

For information about using these methods to test your `ConnectApi` code, see [Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html).

-   **[setTestSearchUsers(communityId, q, result)](#settestsearchuserscommunityid-q-result)**  


    Register a `ConnectApi.UserPage` object to be returned when the matching `ConnectApi.searchUsers` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchUsers(communityId, q, pageParam, pageSize, result)](#settestsearchuserscommunityid-q-pageparam-pagesize-result)**  


    Register a `ConnectApi.UserPage` object to be returned when the matching `ConnectApi.searchUsers` method is called in a test context. Use the method with the same parameters or you receive an exception.

-   **[setTestSearchUsers(communityId, q, searchContextId, pageParam, pageSize, result)](#settestsearchuserscommunityid-q-searchcontextid-pageparam-pagesize-result)**  


    Register a `ConnectApi.UserPage` object to be returned when the matching `ConnectApi.searchUsers` method is called in a test context. Use the method with the same parameters or you receive an exception.


### `setTestSearchUsers(communityId, q, result)`

Register a `ConnectApi.UserPage` object to be returned when the matching `ConnectApi.searchUsers` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

28.0

#### Signature

`public static Void setTestSearchUsers(String communityId, String q, ConnectApi.UserPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _result_

    - : Type: [`ConnectApi.UserPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchUsers(communityId, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterusers-static-methods.md#searchuserscommunityid-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchUsers(communityId, q, pageParam, pageSize, result)`

Register a `ConnectApi.UserPage` object to be returned when the matching `ConnectApi.searchUsers` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

28.0

#### Signature

`public static Void setTestSearchUsers(String communityId, String q, Integer pageParam, Integer pageSize, ConnectApi.UserPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _result_

    - : Type: [`ConnectApi.UserPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchUsers(communityId, q, pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterusers-static-methods.md#searchuserscommunityid-q-pageparam-pagesize)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchUsers(communityId, q, searchContextId, pageParam, pageSize, result)`

Register a `ConnectApi.UserPage` object to be returned when the matching `ConnectApi.searchUsers` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

28.0

#### Signature

`public static Void setTestSearchUsers(String communityId, String q, String searchContextId, Integer pageParam, Integer pageSize, ConnectApi.UserPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _searchContextId_

    - : Type: String

      A feed item ID that filters search results for feed @mentions. More useful results are listed first. When you specify this argument, you cannot query more than 500 results and you cannot use wildcards in the search term.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _result_

    - : Type: [`ConnectApi.UserPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchUsers(communityId, q, searchContextId, pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterusers-static-methods.md#searchuserscommunityid-q-searchcontextid-pageparam-pagesize)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

## Retired ChatterUsers Methods

These methods for `ChatterUsers` are retired.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[deletePhoto(communityId, userId)](#deletephotocommunityid-userid)**  


    Delete a user’s photo.

-   **[getGroups(communityId, userId)](#getgroupscommunityid-userid)**  


    Get the groups that a user is a member of.

-   **[getGroups(communityId, userId, pageParam, pageSize)](#getgroupscommunityid-userid-pageparam-pagesize)**  


    Get a page of groups that a user is a member of.

-   **[getPhoto(communityId, userId)](#getphotocommunityid-userid)**  


    Get a user’s photo.

-   **[searchUserGroups(communityId, userId, q)](#searchusergroupscommunityid-userid-q)**  


    Get the user’s groups that match the search criteria.

-   **[searchUserGroups(communityId, userId, q, pageParam, pageSize)](#searchusergroupscommunityid-userid-q-pageparam-pagesize)**  


    Get a page of a user’s groups that match the search criteria.

-   **[setPhoto(communityId, userId, fileId, versionNumber)](#setphotocommunityid-userid-fileid-versionnumber)**  


    Set an uploaded file as a user’s photo.

-   **[setPhoto(communityId, userId, fileUpload)](#setphotocommunityid-userid-fileupload)**  


    Set a file that hasn’t been uploaded as the user’s photo.

-   **[setPhotoWithAttributes(communityId, userId, photo)](#setphotowithattributescommunityid-userid-photo)**  


    Set and crop an uploaded file as a user’s photo.

-   **[setPhotoWithAttributes(communityId, userId, photo, fileUpload)](#setphotowithattributescommunityid-userid-photo-fileupload)**  


    Set and crop a file that hasn’t been uploaded as a user’s photo.


### `deletePhoto(communityId, userId)`

Delete a user’s photo.

#### API Version

28.0–34.0

**important:** In version 35.0 and later, use [`ConnectApi.UserProfiles.deletePhoto(communityId, userId)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-userprofiles-static-methods.md#deletephotocommunityid-userid)

#### Signature

`public static Void deletePhoto(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

#### Return Value

Type: Void

### `getGroups(communityId, userId)`

Get the groups that a user is a member of.

#### API Version

28.0–44.0

**important:** In version 45.0 and later, use [`getUserGroups(communityId, userId)`](#getusergroupscommunityid-userid).

#### Available to Guest Users

32.0–44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserGroupPage getGroups(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

#### Return Value

Type: [`ConnectApi.User​​GroupPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-group-page.md)

### `getGroups(communityId, userId, pageParam, pageSize)`

Get a page of groups that a user is a member of.

#### API Version

28.0–44.0

**important:** In version 45.0 and later, use [`getUserGroups(communityId, userId, pageParam, pageSize)`](#getusergroupscommunityid-userid-pageparam-pagesize).

#### Available to Guest Users

32.0–44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserGroupPage getGroups(String communityId, String userId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.User​​GroupPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-group-page.md)

### `getPhoto(communityId, userId)`

Get a user’s photo.

#### API Version

28.0–34.0

**important:** In version 35.0 and later, use [`ConnectApi.UserProfiles.getPhoto(communityId, userId)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-userprofiles-static-methods.md#getphotocommunityid-userid).

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo getPhoto(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

### `searchUserGroups(communityId, userId, q)`

Get the user’s groups that match the search criteria.

#### API Version

30.0–44.0

**important:** In version 45.0 and later, use [`searchUserGroupDetails(communityId, userId, q)`](#searchusergroupdetailscommunityid-userid-q).

#### Available to Guest Users

32.0–44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserGroupPage searchUserGroups(String communityId, String userId, String q)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

#### Return Value

Type: [`ConnectApi.User​​GroupPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-group-page.md)

### `searchUserGroups(communityId, userId, q, pageParam, pageSize)`

Get a page of a user’s groups that match the search criteria.

#### API Version

30.0–44.0

**important:** In version 45.0 and later, use [`searchUserGroupDetails(communityId, userId, q, pageParam, pageSize)`](#searchusergroupdetailscommunityid-userid-q-pageparam-pagesize).

#### Available to Guest Users

32.0–44.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.UserGroupPage searchUserGroups(String communityId, String userId, String q, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

- _q_

    - : Type: String

      Required and can’t be `null`. Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.User​​GroupPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-user-group-page.md)

### `setPhoto(communityId, userId, fileId, versionNumber)`

Set an uploaded file as a user’s photo.

#### API Version

28.0–34.0

**important:** In version 35.0 and later, use [`ConnectApi.UserProfiles.setPhoto(communityId, userId, fileId, versionNumber)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-userprofiles-static-methods.md#setphotocommunityid-userid-fileid-versionnumber)

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo setPhoto(String communityId, String userId, String fileId, Integer versionNumber)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

- _fileId_

    - : Type: String

      ID of a file already uploaded. The file must be an image, and be smaller than 2 GB.

- _versionNumber_

    - : Type: Integer

      Version number of the existing file. Specify either an existing version number, or `null` to get the latest version.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setPhoto(communityId, userId, fileUpload)`

Set a file that hasn’t been uploaded as the user’s photo.

#### API Version

28.0–34.0

**important:** In version 35.0 and later, use [`ConnectApi.UserProfiles.setPhoto(communityId, userId, fileUpload)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-userprofiles-static-methods.md#setphotocommunityid-userid-fileupload)

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo setPhoto(String communityId, String userId, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setPhotoWithAttributes(communityId, userId, photo)`

Set and crop an uploaded file as a user’s photo.

#### API Version

29.0–34.0

**important:** In version 35.0 and later, use [`ConnectApi.UserProfiles.setPhotoWithAttributes(communityId, userId, photo)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-userprofiles-static-methods.md#setphotowithattributescommunityid-userid-photo)

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo setPhotoWithAttributes(String communityId, String userId, ConnectApi.PhotoInput photo)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

- _photo_

    - : Type: [`ConnectApi.PhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-photoinput.md)

      A `ConnectApi.PhotoInput` object specifying the file ID, version number, and cropping parameters.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

Photos are processed asynchronously and might not be visible right away.

### `setPhotoWithAttributes(communityId, userId, photo, fileUpload)`

Set and crop a file that hasn’t been uploaded as a user’s photo.

#### API Version

29.0–34.0

**important:** In version 35.0 and later, use [`ConnectApi.UserProfiles.setPhotoWithAttributes(communityId, userId, photo, fileUpload)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-userprofiles-static-methods.md#setphotowithattributescommunityid-userid-photo-fileupload)

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo setPhotoWithAttributes(String communityId, String userId, ConnectApi.PhotoInput photo, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for the context user or the keyword `me`.

- _photo_

    - : Type: [`ConnectApi.PhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-photoinput.md)

      A `ConnectApi.PhotoInput` object specifying the cropping parameters.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

Photos are processed asynchronously and might not be visible right away.

