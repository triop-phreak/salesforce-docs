---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18dbb1251bb6edec4952ee1cfb9460c5851bbfc9d0173ac6de29298b93f73a2f
title: ChatterFavorites Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-chatterfavorites-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-chatterfavorites-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41009613bb0442ee40f56376aefb2977575b959ea2dc66fb2467f880f22f80e2
products:
  - Salesforce Platform
---

# ChatterFavorites Class

Chatter favorites give you easy access to topics, list views, and feed searches.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Usage

Use Connect in Apex to get and delete topics, list views, and feed searches that have been added as favorites. Add topics and feed searches as favorites, and update the last view date of a feed search or list view feed to the current system time.

In this image of Salesforce, “Build Issues” is a topic, “All Accounts” is a list view, and “United” is a feed search.

![Chatter Favorites in Web UI](https://developer.salesforce.com/media/apex-ref/connectapi_favorites.png)

## ChatterFavorites Methods

These methods are for `ChatterFavorites`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[addFavorite(communityId, subjectId, searchText)](#addfavoritecommunityid-subjectid-searchtext)**  


    Add a feed search favorite for a user.

-   **[addRecordFavorite(communityId, subjectId, targetId)](#addrecordfavoritecommunityid-subjectid-targetid)**  


    Add a topic as a favorite.

-   **[deleteFavorite(communityId, subjectId, favoriteId)](#deletefavoritecommunityid-subjectid-favoriteid)**  


    Delete a favorite.

-   **[getFavorite(communityId, subjectId, favoriteId)](#getfavoritecommunityid-subjectid-favoriteid)**  


    Get information about a favorite.

-   **[getFavorites(communityId, subjectId)](#getfavoritescommunityid-subjectid)**  


    Get a list of favorites for a user.

-   **[getFeedElements(communityId, subjectId, favoriteId)](#getfeedelementscommunityid-subjectid-favoriteid)**  


    Get the first page of feed elements for a favorite.

-   **[getFeedElements(communityId, subjectId, favoriteId, pageParam, pageSize, sortParam)](#getfeedelementscommunityid-subjectid-favoriteid-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed elements for a favorite.

-   **[getFeedElements(communityId, subjectId, favoriteId, recentCommentCount, elementsPerBundle, pageParam, pageSize, sortParam)](#getfeedelementscommunityid-subjectid-favoriteid-recentcommentcount-elementsperbundle-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed elements for a favorite. Include no more than the specified number of comments per feed element.

-   **[updateFavorite(communityId, subjectId, favoriteId, updateLastViewDate)](#updatefavoritecommunityid-subjectid-favoriteid-updatelastviewdate)**  


    Update the last view date of the saved search or list view feed to the current system time.


### `addFavorite(communityId, subjectId, searchText)`

Add a feed search favorite for a user.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedFavorite addFavorite(String communityId, String subjectId, String searchText)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _searchText_

    - : Type: String

      Specify the text of the search to be saved as a favorite. This method can only create a feed search favorite, not a list view favorite or a topic.

#### Return Value

Type: [`ConnectApi.FeedFavorite`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-favorite.md)

### `addRecordFavorite(communityId, subjectId, targetId)`

Add a topic as a favorite.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedFavorite addRecordFavorite(String communityId, String subjectId, String targetId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _targetId_

    - : Type: String

      The ID of the topic to add as a favorite.

#### Return Value

Type: [`ConnectApi.FeedFavorite`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-favorite.md)

### `deleteFavorite(communityId, subjectId, favoriteId)`

Delete a favorite.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static Void deleteFavorite(String communityId, String subjectId, String favoriteId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _favoriteId_

    - : Type: String

      ID of a favorite.

#### Return Value

Type: Void

### `getFavorite(communityId, subjectId, favoriteId)`

Get information about a favorite.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedFavorite getFavorite(String communityId, String subjectId, String favoriteId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _favoriteId_

    - : Type: String

      ID of a favorite.

#### Return Value

Type: [`ConnectApi.FeedFavorite`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-favorite.md)

### `getFavorites(communityId, subjectId)`

Get a list of favorites for a user.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedFavorites getFavorites(String communityId, String subjectId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

#### Return Value

Type: [`ConnectApi.FeedFavorites`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-favorites.md)

### `getFeedElements(communityId, subjectId, favoriteId)`

Get the first page of feed elements for a favorite.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElements(String communityId, String subjectId, String favoriteId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _favoriteId_

    - : Type: String

      ID of a favorite.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElements(communityId, subjectId, favoriteId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfavorites-static-methods.md#settestgetfeedelementscommunityid-subjectid-favoriteid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElements(communityId, subjectId, favoriteId, pageParam, pageSize, sortParam)`

Get a page of sorted feed elements for a favorite.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElements(String communityId, String subjectId, String favoriteId, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_favoriteId_**

Type: String

ID of a favorite.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElements(communityId, subjectId, favoriteId, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfavorites-static-methods.md#settestgetfeedelementscommunityid-subjectid-favoriteid-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedElements(communityId, subjectId, favoriteId, recentCommentCount, elementsPerBundle, pageParam, pageSize, sortParam)`

Get a page of sorted feed elements for a favorite. Include no more than the specified number of comments per feed element.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedElementPage getFeedElements(String communityId, String subjectId, String favoriteId, Integer recentCommentCount, Integer elementsPerBundle, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_favoriteId_**

Type: String

ID of a favorite.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedElements(communityId, subjectId, favoriteId, recentCommentCount, elementsPerBundle, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfavorites-static-methods.md#settestgetfeedelementscommunityid-subjectid-favoriteid-recentcommentcount-elementsperbundle-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `updateFavorite(communityId, subjectId, favoriteId, updateLastViewDate)`

Update the last view date of the saved search or list view feed to the current system time.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedFavorite updateFavorite(String communityId, String subjectId, String favoriteId, Boolean updateLastViewDate)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _favoriteId_

    - : Type: String

      ID of a favorite.

- _updateLastViewDate_

    - : Type: Boolean

      Specify whether to update the last view date of the specified favorite to the current system time (`true`) or not (`false`).

#### Return Value

Type: [`ConnectApi.FeedFavorite`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-favorite.md)

## ChatterFavorites Test Methods

These test methods are for `ChatterFavorites`. All methods are static.

For information about using these methods to test your `ConnectApi` code, see [Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html).

-   **[setTestGetFeedElements(communityId, subjectId, favoriteId, result)](#settestgetfeedelementscommunityid-subjectid-favoriteid-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElements​` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElements(communityId, subjectId, favoriteId, pageParam, pageSize, sortParam, result)](#settestgetfeedelementscommunityid-subjectid-favoriteid-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElements​` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedElements(communityId, subjectId, favoriteId, recentCommentCount, elementsPerBundle, pageParam, pageSize, sortParam, result)](#settestgetfeedelementscommunityid-subjectid-favoriteid-recentcommentcount-elementsperbundle-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElements​` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.


### `setTestGetFeedElements(communityId, subjectId, favoriteId, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElements​` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElements(String communityId, String subjectId, String favoriteId, ConnectApi.FeedElementPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _favoriteId_

    - : Type: String

      ID of a favorite.

- _result_

    - : Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElements(communityId, subjectId, favoriteId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfavorites-static-methods.md#getfeedelementscommunityid-subjectid-favoriteid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElements(communityId, subjectId, favoriteId, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElements​` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElements(String communityId, String subjectId, String favoriteId, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_favoriteId_**

Type: String

ID of a favorite.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElements(communityId, subjectId, favoriteId, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfavorites-static-methods.md#getfeedelementscommunityid-subjectid-favoriteid-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedElements(communityId, subjectId, favoriteId, recentCommentCount, elementsPerBundle, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedElementPage` object to be returned when `getFeedElements​` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

31.0

#### Signature

`public static Void setTestGetFeedElements(String communityId, String subjectId, String favoriteId, Integer recentCommentCount, Integer elementsPerBundle, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam, ConnectApi.FeedElementPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_favoriteId_**

Type: String

ID of a favorite.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed element. The default value is 3.

**_elementsPerBundle_**

Type: Integer

Maximum number of feed elements to include in a bundle. The value must be an integer between 0 and 10. The default value is 3.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of feed elements per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedElementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-element-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedElements(communityId, subjectId, favoriteId, recentCommentCount, elementsPerBundle, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfavorites-static-methods.md#getfeedelementscommunityid-subjectid-favoriteid-recentcommentcount-elementsperbundle-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

## Retired ChatterFavorites Methods

These methods for `ChatterFavorites` are retired.

-   **[getFeedItems(communityId, subjectId, favoriteId)](#getfeeditemscommunityid-subjectid-favoriteid)**  


    Get the first page of feed items for a favorite.

-   **[getFeedItems(communityId, subjectId, favoriteId, pageParam, pageSize, sortParam)](#getfeeditemscommunityid-subjectid-favoriteid-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed items for a favorite.

-   **[getFeedItems(communityId, subjectId, favoriteId, recentCommentCount, pageParam, pageSize, sortParam)](#getfeeditemscommunityid-subjectid-favoriteid-recentcommentcount-pageparam-pagesize-sortparam)**  


    Get a page of sorted feed items for a favorite. Include no more than the specified number of comments per feed item.

-   **[setTestGetFeedItems(communityId, subjectId, favoriteId, result)](#settestgetfeeditemscommunityid-subjectid-favoriteid-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItems(communityId, subjectId, favoriteId, pageParam, pageSize, sortParam, result)](#settestgetfeeditemscommunityid-subjectid-favoriteid-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

-   **[setTestGetFeedItems(communityId, subjectId, favoriteId, recentCommentCount, pageParam, pageSize, sortParam, result)](#settestgetfeeditemscommunityid-subjectid-favoriteid-recentcommentcount-pageparam-pagesize-sortparam-result)**  


    Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.


### `getFeedItems(communityId, subjectId, favoriteId)`

Get the first page of feed items for a favorite.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getFeedElements(communityId, subjectId, favoriteId)](#getfeedelementscommunityid-subjectid-favoriteid).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItems(String communityId, String subjectId, String favoriteId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _favoriteId_

    - : Type: String

      ID of a favorite.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItems(communityId, subjectId, favoriteId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfavorites-static-methods.md#settestgetfeeditemscommunityid-subjectid-favoriteid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItems(communityId, subjectId, favoriteId, pageParam, pageSize, sortParam)`

Get a page of sorted feed items for a favorite.

#### API Version

28.0–31.0

**important:** In version 32.0 and later, use [getFeedElements(communityId, subjectId, favoriteId, pageParam, pageSize, sortParam)](#getfeedelementscommunityid-subjectid-favoriteid-pageparam-pagesize-sortparam).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItems(String communityId, String subjectId, String favoriteId, String pageParam, Integer pageSize, ConnectApi.FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_favoriteId_**

Type: String

ID of a favorite.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItems(communityId, subjectId, favoriteId, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfavorites-static-methods.md#settestgetfeeditemscommunityid-subjectid-favoriteid-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getFeedItems(communityId, subjectId, favoriteId, recentCommentCount, pageParam, pageSize, sortParam)`

Get a page of sorted feed items for a favorite. Include no more than the specified number of comments per feed item.

#### API Version

29.0–31.0

**important:** In version 32.0 and later, use [getFeedElements(communityId, subjectId, favoriteId, recentCommentCount, elementsPerBundle, pageParam, pageSize, sortParam)](#getfeedelementscommunityid-subjectid-favoriteid-recentcommentcount-elementsperbundle-pageparam-pagesize-sortparam).

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.FeedItemPage getFeedItems(String communityId, String subjectId, String favoriteId, Integer recentCommentCount, String pageParam, Integer pageSize, FeedSortOrder sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_favoriteId_**

Type: String

ID of a favorite.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

#### Return Value

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetFeedItems(communityId, subjectId, favoriteId, recentCommentCount, pageParam, pageSize, sortParam, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfavorites-static-methods.md#settestgetfeeditemscommunityid-subjectid-favoriteid-recentcommentcount-pageparam-pagesize-sortparam-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItems(communityId, subjectId, favoriteId, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestGetFeedItems(String communityId, String subjectId, String favoriteId, ConnectApi.FeedItemPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _subjectId_

    - : Type: String

      ID of the context user or the alias `me`.

- _favoriteId_

    - : Type: String

      ID of a favorite.

- _result_

    - : Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItems(communityId, subjectId, favoriteId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfavorites-static-methods.md#getfeeditemscommunityid-subjectid-favoriteid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItems(communityId, subjectId, favoriteId, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

28.0–31.0

#### Signature

`public static Void setTestGetFeedItems(String communityId, String subjectId, String favoriteId, String pageParam, Integer pageSize, FeedSortOrder sortParam, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_favoriteId_**

Type: String

ID of a favorite.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItems(communityId, subjectId, favoriteId, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfavorites-static-methods.md#getfeeditemscommunityid-subjectid-favoriteid-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetFeedItems(communityId, subjectId, favoriteId, recentCommentCount, pageParam, pageSize, sortParam, result)`

Register a `ConnectApi.FeedItemPage` object to be returned when `getFeedItems​` is called with matching parameters in a test context. Use the method with the same parameters or the code throws an exception.

#### API Version

29.0–31.0

#### Signature

`public static Void setTestGetFeedItems(String communityId, String subjectId, String favoriteId, Integer recentCommentCount, String pageParam, Integer pageSize, FeedSortOrder sortParam, ConnectApi.FeedItemPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_subjectId_**

Type: String

ID of the context user or the alias `me`.

**_favoriteId_**

Type: String

ID of a favorite.

**_recentCommentCount_**

Type: Integer

Maximum number of comments to return with each feed item. The default value is 3.

**_pageParam_**

Type: String

Page token to use to view the page. Page tokens are returned as part of the response class, for example, `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Number of feed items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: [`ConnectApi.FeedSortOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapifeedsortorder)

Values are:

-   `CreatedDateAsc`—Sorts by oldest creation date. This sort order is available only for `DirectMessageModeration`, `Draft`, `Isolated`, `Moderation`, and `PendingReview` feeds.
-   `CreatedDateDesc`—Sorts by most recent creation date.
-   `LastModifiedDateDesc`—Sorts by most recent activity.
-   `MostViewed`—Sorts by most viewed content. This sort order is available only for `Home` feeds when the `ConnectApi.FeedFilter` is `UnansweredQuestions`.
-   `Relevance`—Sorts by most relevant content. This sort order is available only for `Company`, `Home`, and `Topics` feeds.

Sorts the returned feed by the most recently created feed item, or by the most recently modified feed item. If you pass in `null`, the default value `CreatedDateDesc` is used.

**_result_**

Type: [`ConnectApi.FeedItemPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-feed-item-page.md)

Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getFeedItems(communityId, subjectId, favoriteId, recentCommentCount, pageParam, pageSize, sortParam)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chatterfavorites-static-methods.md#getfeeditemscommunityid-subjectid-favoriteid-recentcommentcount-pageparam-pagesize-sortparam)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

