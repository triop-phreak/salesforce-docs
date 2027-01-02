---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfdeaf524433355d442c2582ac442f60ad328c5b951844af75798303fdfdce62
title: Topics Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-topics-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-topics-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64d6f94acac117ce9739b453331cd2878d183866ade114799b575c54d53f46a9
products:
  - Salesforce Platform
---

# Topics Class

Access information about topics, such as their descriptions, the number of people talking about them, related topics, and information about groups contributing to the topic. Update a topic’s name or description, merge topics, and add and remove topics from records and feed items.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Topics Methods

These methods are for `Topics`. All methods are static.

These methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   [`getGroupsRecentlyTalkingAboutTopic(communityId, topicId)`](#getgroupsrecentlytalkingabouttopiccommunityid-topicid)
-   [`getRecentlyTalkingAboutTopicsForGroup(communityId, groupId)`](#getrecentlytalkingabouttopicsforgroupcommunityid-groupid)
-   [`getRecentlyTalkingAboutTopicsForUser(communityId, userId)`](#getrecentlytalkingabouttopicsforusercommunityid-userid)

All other methods in this class count toward the [Salesforce Platform total API request allocations](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm), which are per org and span a 24-hour period.

-   **[assignTopic(communityId, recordId, topicId)](#assigntopiccommunityid-recordid-topicid)**  


    Assign a topic to a record or feed item.

-   **[assignTopicByName(communityId, recordId, topicName)](#assigntopicbynamecommunityid-recordid-topicname)**  


    Assign a topic to a record or feed item.

-   **[createTopic(communityId, name, description)](#createtopiccommunityid-name-description)**  


    Create a topic.

-   **[createTopicDataCategoryRules(communityId, dataCategoryGroup, dataCategory, topicNames)](#createtopicdatacategoryrulescommunityid-datacategorygroup-datacategory-topicnames)**  


    Create topic and article assignment rules by data category.

-   **[deleteTopic(communityId, topicId)](#deletetopiccommunityid-topicid)**  


    Delete a topic.

-   **[getGroupsRecentlyTalkingAboutTopic(communityId, topicId)](#getgroupsrecentlytalkingabouttopiccommunityid-topicid)**  


    Get information about the five groups that most recently contributed to a topic.

-   **[getRecentlyTalkingAboutTopicsForGroup(communityId, groupId)](#getrecentlytalkingabouttopicsforgroupcommunityid-groupid)**  


    Get up to five topics most recently used in a group.

-   **[getRecentlyTalkingAboutTopicsForUser(communityId, userId)](#getrecentlytalkingabouttopicsforusercommunityid-userid)**  


    Get up to five topics most recently used by a user.

-   **[getRelatedTopics(communityId, topicId)](#getrelatedtopicscommunityid-topicid)**  


    Get up to five topics most closely related to a topic.

-   **[getTopic(communityId, topicId)](#gettopiccommunityid-topicid)**  


    Get a topic.

-   **[getTopicDataCategoryRules(communityId, dataCategoryGroup, dataCategory)](#gettopicdatacategoryrulescommunityid-datacategorygroup-datacategory)**  


    Get topic and article assignment rules by data category.

-   **[getTopics(communityId, recordId)](#gettopicscommunityid-recordid)**  


    Get the first page of topics assigned to a record or feed item.

-   **[getTopics(communityId)](#gettopicscommunityid)**  


    Get the first page of topics for the org or Experience Cloud site.

-   **[getTopics(communityId, sortParam)](#gettopicscommunityid-sortparam)**  


    Get the first page of sorted topics for the org or community.

-   **[getTopics(communityId, pageParam, pageSize)](#gettopicscommunityid-pageparam-pagesize)**  


    Get a page of topics.

-   **[getTopics(communityId, pageParam, pageSize, sortParam)](#gettopicscommunityid-pageparam-pagesize-sortparam)**  


    Get a page of sorted topics.

-   **[getTopics(communityId, q, sortParam)](#gettopicscommunityid-q-sortparam)**  


    Get the sorted topics that match the search criteria.

-   **[getTopics(communityId, q, pageParam, pageSize)](#gettopicscommunityid-q-pageparam-pagesize)**  


    Get a page of topics that match the search criteria.

-   **[getTopics(communityId, q, pageParam, pageSize, sortParam)](#gettopicscommunityid-q-pageparam-pagesize-sortparam)**  


    Get a page of sorted topics that match the search criteria.

-   **[getTopics(communityId, q, exactMatch)](#gettopicscommunityid-q-exactmatch)**  


    Get the topic that matches the exact, case-insensitive name.

-   **[getTopicsOrFallBackToRenamedTopics(communityId, q, exactMatch, fallBackToRenamedTopics)](#gettopicsorfallbacktorenamedtopicscommunityid-q-exactmatch-fallbacktorenamedtopics)**  


    Get the most recent renamed topic match, if there isn’t an exact match.

-   **[getTopicSuggestions(communityId, recordId, maxResults)](#gettopicsuggestionscommunityid-recordid-maxresults)**  


    Get up to a specified number of suggested topics for a record or feed item.

-   **[getTopicSuggestions(communityId, recordId)](#gettopicsuggestionscommunityid-recordid)**  


    Get suggested topics for a record or feed item.

-   **[getTopicSuggestionsForText(communityId, text, maxResults)](#gettopicsuggestionsfortextcommunityid-text-maxresults)**  


    Get up to a specified number of suggested topics for a string of text.

-   **[getTopicSuggestionsForText(communityId, text)](#gettopicsuggestionsfortextcommunityid-text)**  


    Get suggested topics for a string of text.

-   **[getTrendingTopics(communityId)](#gettrendingtopicscommunityid)**  


    Get trending topics for the org or Experience Cloud site.

-   **[getTrendingTopics(communityId, maxResults)](#gettrendingtopicscommunityid-maxresults)**  


    Get up to a specified number of trending topics for the org or Experience Cloud site.

-   **[mergeTopics(communityId, topicId, idsToMerge)](#mergetopicscommunityid-topicid-idstomerge)**  


    Merge up to five secondary topics with a primary topic.

-   **[reassignTopicDataCategoryRules(communityId, dataCategoryGroup, dataCategory, topicNames)](#reassigntopicdatacategoryrulescommunityid-datacategorygroup-datacategory-topicnames)**  


    Reassign topic and article assignment rules by data category by deleting the existing rules and creating new rules.

-   **[reassignTopicsByName(communityId, recordId, topicNames)](#reassigntopicsbynamecommunityid-recordid-topicnames)**  


    Reassign all the topics on a record or feed item, that is, remove all the assigned topics on a record or feed item and add topics. Optionally, provide a list of suggested topics to assign to a record or feed item to improve future topic suggestions.

-   **[unassignTopic(communityId, recordId, topicId)](#unassigntopiccommunityid-recordid-topicid)**  


    Remove a topic from a record or feed item.

-   **[updateTopic(communityId, topicId, topic)](#updatetopiccommunityid-topicid-topic)**  


    Update the description or name of a topic or merge up to five secondary topics with a primary topic.

-   **[updateTopicsForArticlesInDataCategory(communityId, dataCategoryGroup, dataCategory, articleTopicAssignmentJob)](#updatetopicsforarticlesindatacategorycommunityid-datacategorygroup-datacategory-articletopicassignmentjob)**  


    Assign topics to articles and unassign topics from articles in a data category.


### `assignTopic(communityId, recordId, topicId)`

Assign a topic to a record or feed item.

#### API Version

29.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Topic assignTopic(String communityId, String recordId, String topicId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recordId_

    - : Type: String

      ID for a record or feed item.

- _topicId_

    - : Type: String

      ID for a topic.

#### Return Value

Type: [`ConnectApi.​Topic`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topic.md)

#### Usage

Only users with the Assign Topics permission can add existing topics to records or feed items. Administrators must enable topics for objects before users can add topics to records of that object type.

### `assignTopicByName(communityId, recordId, topicName)`

Assign a topic to a record or feed item.

#### API Version

29.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Topic assignTopicByName(String communityId, String recordId, String topicName)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recordId_

    - : Type: String

      The ID of the record or feed item to which to assign the topic.

- _topicName_

    - : Type: String

      The name of a new or existing topic.

#### Return Value

Type: [`ConnectApi.​Topic`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topic.md)

#### Usage

Only users with the Assign Topics permission can add existing topics to records or feed items. Only users with the Create Topics permission can add new topics to records or feed items. Administrators must enable topics for objects before users can add topics to records of that object type.

### `createTopic(communityId, name, description)`

Create a topic.

#### API Version

36.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Topic createTopic(String communityId, String name, String description)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _name_

    - : Type: String

      The name of the topic.

- _description_

    - : Type: String

      The description of the topic.

#### Return Value

Type: [`ConnectApi.​Topic`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topic.md)

#### Usage

Only users with the Create Topics permission can create a topic.

### `createTopicDataCategoryRules(communityId, dataCategoryGroup, dataCategory, topicNames)`

Create topic and article assignment rules by data category.

#### API Version

40.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage createTopicDataCategoryRules(String communityId, String dataCategoryGroup, String dataCategory, ConnectApi.TopicNamesInput topicNames)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _dataCategoryGroup_

    - : Type: String

      The data category group used by articles.

- _dataCategory_

    - : Type: String

      The data category used by articles.

- _topicNames_

    - : Type: [`ConnectApi.TopicNamesInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-topic-name-collection.md)

      A `ConnectApi.TopicNamesInput` object with the names of topics to assign to articles in a data category.

#### Return Value

Type: [`ConnectApi.TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md#connectapitopicpage)

### `deleteTopic(communityId, topicId)`

Delete a topic.

#### API Version

29.0

#### Requires Chatter

No

#### Signature

`public static Void deleteTopic(String communityId, String topicId)`



#### Parameters

- _communityId_

    - : Type: String,

      ID for an Experience Cloud site, `internal`, or `null`.

- _topicId_

    - : Type: String

      ID for a topic.

#### Return Value

Type: Void

#### Usage

Only users with the Delete Topics or Modify All Data permission can delete topics.

Topic deletion is asynchronous. If a topic is requested before the deletion completes, the response is successful and the `isBeingDeleted` property of `ConnectApi.Topic` is `true` in version 33.0 and later. If a topic is requested after the deletion completes, the response is `ConnectApi.NotFoundException`.

### `getGroupsRecentlyTalkingAboutTopic(communityId, topicId)`

Get information about the five groups that most recently contributed to a topic.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterGroupSummaryPage getGroupsRecentlyTalkingAboutTopic(String communityId, String topicId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _topicId_

    - : Type: String

      ID for a topic.

#### Return Value

Type: [`ConnectApi.​Chatter​Group​SummaryPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-groupsummarypage.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetGroupsRecentlyTalkingAboutTopic(communityId, topicId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#settestgetgroupsrecentlytalkingabouttopiccommunityid-topicid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRecentlyTalkingAboutTopicsForGroup(communityId, groupId)`

Get up to five topics most recently used in a group.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.TopicPage getRecentlyTalkingAboutTopicsForGroup(String communityId, String groupId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRecentlyTalkingAboutTopicsForGroup(communityId, groupId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#settestgetrecentlytalkingabouttopicsforgroupcommunityid-groupid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRecentlyTalkingAboutTopicsForUser(communityId, userId)`

Get up to five topics most recently used by a user.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.TopicPage getRecentlyTalkingAboutTopicsForUser(String communityId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRecentlyTalkingAboutTopicsForUser(communityId, userId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#settestgetrecentlytalkingabouttopicsforusercommunityid-userid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getRelatedTopics(communityId, topicId)`

Get up to five topics most closely related to a topic.

Two topics that are assigned to the same feed item at least three times are related.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getRelatedTopics(String communityId, String topicId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _topicId_

    - : Type: String

      ID for a topic.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetRelatedTopics(communityId, topicId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#settestgetrelatedtopicscommunityid-topicid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getTopic(communityId, topicId)`

Get a topic.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Topic getTopic(String communityId, String topicId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _topicId_

    - : Type: String

      ID for a topic.

#### Return Value

Type: [`ConnectApi.​Topic`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topic.md)

### `getTopicDataCategoryRules(communityId, dataCategoryGroup, dataCategory)`

Get topic and article assignment rules by data category.

#### API Version

40.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getTopicDataCategoryRules(String communityId, String dataCategoryGroup, String dataCategory)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _dataCategoryGroup_

    - : Type: String

      The data category group used by articles.

- _dataCategory_

    - : Type: String

      The data category used by articles.

#### Return Value

Type: [`ConnectApi.TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md#connectapitopicpage)

### `getTopics(communityId, recordId)`

Get the first page of topics assigned to a record or feed item.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getTopics(String communityId, String recordId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recordId_

    - : Type: String

      ID for a record or feed item.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

#### Usage

Administrators must enable topics for objects before users can add topics to records of that object type.

### `getTopics(communityId)`

Get the first page of topics for the org or Experience Cloud site.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getTopics(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

### `getTopics(communityId, sortParam)`

Get the first page of sorted topics for the org or community.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getTopics(String communityId, ConnectApi.TopicSort sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_sortParam_**

Type: `ConnectApi.​TopicSort`

Values are:

-   `popularDesc`—Sorts topics by popularity with the most popular first. This value is the default.
-   `alphaAsc`—Sorts topics alphabetically.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

### `getTopics(communityId, pageParam, pageSize)`

Get a page of topics.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getTopics(String communityId, Integer pageParam, Integer pageSize)`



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

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

### `getTopics(communityId, pageParam, pageSize, sortParam)`

Get a page of sorted topics.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getTopics(String communityId, Integer pageParam, Integer pageSize, ConnectApi.TopicSort sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_pageParam_**

Type: Integer

Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: `ConnectApi.​TopicSort`

Values are:

-   `popularDesc`—Sorts topics by popularity with the most popular first. This value is the default.
-   `alphaAsc`—Sorts topics alphabetically.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

### `getTopics(communityId, q, sortParam)`

Get the sorted topics that match the search criteria.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getTopics(String communityId, String q, ConnectApi.TopicSort sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Specifies the string to search. The string must contain at least two characters, not including wildcards.

**_sortParam_**

Type: `ConnectApi.​TopicSort`

Values are:

-   `popularDesc`—Sorts topics by popularity with the most popular first. This value is the default.
-   `alphaAsc`—Sorts topics alphabetically.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

### `getTopics(communityId, q, pageParam, pageSize)`

Get a page of topics that match the search criteria.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getTopics(String communityId, String q, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Specifies the string to search. The string must contain at least two characters, not including wildcards.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

### `getTopics(communityId, q, pageParam, pageSize, sortParam)`

Get a page of sorted topics that match the search criteria.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getTopics(String communityId, String q, Integer pageParam, Integer pageSize, ConnectApi.TopicSort sortParam)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Specifies the string to search. The string must contain at least two characters, not including wildcards.

**_pageParam_**

Type: Integer

Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_sortParam_**

Type: `ConnectApi.​TopicSort`

Values are:

-   `popularDesc`—Sorts topics by popularity with the most popular first. This value is the default.
-   `alphaAsc`—Sorts topics alphabetically.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

### `getTopics(communityId, q, exactMatch)`

Get the topic that matches the exact, case-insensitive name.

#### API Version

33.0

#### Available to Guest Users

33.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getTopics(String communityId, String q, Boolean exactMatch)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Specifies the string to search. The string must contain at least two characters, not including wildcards.

- _exactMatch_

    - : Type: Boolean

      Specify `true` to find a topic by its exact, case-insensitive name.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

### `getTopicsOrFallBackToRenamedTopics(communityId, q, exactMatch, fallBackToRenamedTopics)`

Get the most recent renamed topic match, if there isn’t an exact match.

#### API Version

35.0

#### Available to Guest Users

35.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getTopicsOrFallBackToRenamedTopics(String communityId, String q, Boolean exactMatch, Boolean fallBackToRenamedTopics)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Specifies the string to search. The string must contain at least two characters, not including wildcards.

- _exactMatch_

    - : Type: Boolean

      Specify `true` to find a topic by its exact, case-insensitive name or to find the most recent renamed topic match if there isn’t an exact match.

- _fallBackToRenamedTopics_

    - : Type: Boolean

      Specify `true` and if there isn’t an exact match, the most recent renamed topic match is returned. If there are multiple renamed topic matches, only the most recent is returned. If there are no renamed topic matches, an empty collection is returned.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

### `getTopicSuggestions(communityId, recordId, maxResults)`

Get up to a specified number of suggested topics for a record or feed item.

#### API Version

29.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicSuggestionPage getTopicSuggestions(String communityId, String recordId, Integer maxResults)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recordId_

    - : Type: String

      ID for a record or feed item.

- _maxResults_

    - : Type: Integer

      Maximum number of topic suggestions that get returned. The default is 5. Value must be greater than 0 and less than or equal to 25.

#### Return Value

Type: [`ConnectApi.​TopicSuggestionPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicsuggestionpage.md)

#### Usage

Administrators must enable topics for objects before users can see suggested topics for records of that object type.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetTopicSuggestions(communityId, recordId, maxResults, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#settestgettopicsuggestionscommunityid-recordid-maxresults-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getTopicSuggestions(communityId, recordId)`

Get suggested topics for a record or feed item.

#### API Version

29.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicSuggestionPage getTopicSuggestions(String communityId, String recordId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recordId_

    - : Type: String

      ID for a record or feed item.

#### Return Value

Type: [`ConnectApi.​TopicSuggestionPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicsuggestionpage.md)

#### Usage

Administrators must enable topics for objects before users can see suggested topics for records of that object type.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetTopicSuggestions(communityId, recordId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#settestgettopicsuggestionscommunityid-recordid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getTopicSuggestionsForText(communityId, text, maxResults)`

Get up to a specified number of suggested topics for a string of text.

#### API Version

29.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicSuggestionPage getTopicSuggestionsForText(String communityId, String text, Integer maxResults)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _text_

    - : Type: String

      String of text.

- _maxResults_

    - : Type: Integer

      Maximum number of topic suggestions that get returned. The default is 5. Value must be greater than 0 and less than or equal to 25.

#### Return Value

Type: [`ConnectApi.​TopicSuggestionPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicsuggestionpage.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetTopicSuggestionsForText(communityId, text, maxResults, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#settestgettopicsuggestionsfortextcommunityid-text-maxresults-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getTopicSuggestionsForText(communityId, text)`

Get suggested topics for a string of text.

#### API Version

29.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicSuggestionPage getTopicSuggestionsForText(String communityId, String text)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _text_

    - : Type: String

      String of text.

#### Return Value

Type: [`ConnectApi.​TopicSuggestionPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicsuggestionpage.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetTopicSuggestionsForText(communityId, text, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#settestgettopicsuggestionsfortextcommunityid-text-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getTrendingTopics(communityId)`

Get trending topics for the org or Experience Cloud site.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getTrendingTopics(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

#### Usage

The more frequently people add a specific topic to their posts and comments and comment on or like posts with the same topic over a short period, the more likely it is to become a trending topic. For example, if your coworkers are attending the upcoming Dreamforce conference and have started discussing it in Chatter, you might see a trending topic for Dreamforce. A trending topic is not solely based on popularity and usually relates to a one-time or infrequent event that has a spike in activity, such as a conference or a project deadline.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetTrendingTopics(communityId, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#settestgettrendingtopicscommunityid-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getTrendingTopics(communityId, maxResults)`

Get up to a specified number of trending topics for the org or Experience Cloud site.

#### API Version

29.0

#### Available to Guest Users

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage getTrendingTopics(String communityId, Integer maxResults)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _maxResults_

    - : Type: Integer

      Maximum number of topic suggestions that get returned. The default is 5. Value must be greater than 0 and less than or equal to 25.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

#### Usage

The more frequently people add a specific topic to their posts and comments and comment on or like posts with the same topic over a short period, the more likely it is to become a trending topic. For example, if your coworkers are attending the upcoming Dreamforce conference and have started discussing it in Chatter, you might see a trending topic for Dreamforce. A trending topic is not solely based on popularity and usually relates to a one-time or infrequent event that has a spike in activity, such as a conference or a project deadline.

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetTrendingTopics(communityId, maxResults, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#settestgettrendingtopicscommunityid-maxresults-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `mergeTopics(communityId, topicId, idsToMerge)`

Merge up to five secondary topics with a primary topic.

#### API Version

33.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Topic mergeTopics(String communityId, String topicId, List<String> idsToMerge)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _topicId_

    - : Type: String

      The ID for the primary topic for the merge. If this topic is a managed topic, it retains its topic type, topic images, and children topics.

- _idsToMerge_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      A list of up to five comma-separated secondary topic IDs to merge with the primary topic. If any of the secondary topics are navigational or featured topics, they lose their topic type, topic images, and children topics. Their feed items are reassigned to the primary topic. If you merge a topic with a content topic, the content associations are preserved. If you merge a topic with an inactive endorsee, the endorsement isn’t mapped to the primary topic.

#### Return Value

Type: [`ConnectApi.​Topic`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topic.md)

#### Usage

Only users with the Delete Topics or Modify All Data permission can merge topics.

### `reassignTopicDataCategoryRules(communityId, dataCategoryGroup, dataCategory, topicNames)`

Reassign topic and article assignment rules by data category by deleting the existing rules and creating new rules.

#### API Version

40.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage reassignTopicDataCategoryRules(String communityId, String dataCategoryGroup, String dataCategory, ConnectApi.TopicNamesInput topicNames)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _dataCategoryGroup_

    - : Type: String

      The data category group used by articles.

- _dataCategory_

    - : Type: String

      The data category used by articles.

- _topicNames_

    - : Type: [`ConnectApi.TopicNamesInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-topic-name-collection.md)

      A `ConnectApi.TopicNamesInput` object with the names of topics to reassign to articles in a data category.

#### Return Value

Type: [`ConnectApi.TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md#connectapitopicpage)

### `reassignTopicsByName(communityId, recordId, topicNames)`

Reassign all the topics on a record or feed item, that is, remove all the assigned topics on a record or feed item and add topics. Optionally, provide a list of suggested topics to assign to a record or feed item to improve future topic suggestions.

#### API Version

35.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage reassignTopicsByName(String communityId, String recordId, ConnectApi.TopicNamesInput topicNames)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recordId_

    - : Type: String

      The ID of the record or feed item to which to assign the topic.

- _topicNames_

    - : Type: [`ConnectApi.TopicNamesInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-topic-name-collection.md)

      A list of topics to replace the currently assigned topics. Optionally, a list of suggested topics to assign to improve future topic suggestions.

#### Return Value

Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

#### Usage

Only users with the Assign Topics permission can remove topics from records or feed items and add existing topics to records or feed items. Only users with the Create Topics permission can add new topics to records or feed items. Administrators must enable topics for objects before users can add topics to records of that object type.

### `unassignTopic(communityId, recordId, topicId)`

Remove a topic from a record or feed item.

#### API Version

29.0

#### Requires Chatter

No

#### Signature

`public static Void unassignTopic(String communityId, String recordId, String topicId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recordId_

    - : Type: String

      ID for a record or feed item.

- _topicId_

    - : Type: String

      ID for a topic.

#### Return Value

Type: Void

#### Usage

Only users with the Assign Topics permission can remove topics from feed items or records. Administrators must enable topics for objects before users can add topics to records of that object type.

### `updateTopic(communityId, topicId, topic)`

Update the description or name of a topic or merge up to five secondary topics with a primary topic.

#### API Version

29.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.Topic updateTopic(String communityId, String topicId, ConnectApi.TopicInput topic)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _topicId_

    - : Type: String

      ID for a topic.

- _topic_

    - : Type: [`ConnectApi.TopicInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-topic.md)

      A `ConnectApi.TopicInput` object containing the name and description of the topic or up to five comma-separated secondary topic IDs to merge with the primary topic.

#### Return Value

Type: [`ConnectApi.​Topic`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topic.md)

#### Usage

Only users with the Edit Topics or Modify All Data permission can update topic names and descriptions. Only users with the Delete Topics or Modify All Data permission can merge topics.

### `updateTopicsForArticlesInDataCategory(communityId, dataCategoryGroup, dataCategory, articleTopicAssignmentJob)`

Assign topics to articles and unassign topics from articles in a data category.

#### API Version

40.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.TopicPage updateTopicsForArticlesInDataCategory(String communityId, String dataCategoryGroup, String dataCategory, ConnectApi.ArticleTopicAssignmentJobInput articleTopicAssignmentJob)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _dataCategoryGroup_

    - : Type: String

      The data category group used by articles.

- _dataCategory_

    - : Type: String

      The data category used by articles.

- _articleTopicAssignmentJob_

    - : Type: [`ConnectApi.ArticleTopicAssignmentJobInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-article-topic-assignment-job.md#connectapiarticletopicassignmentjobinput)

      A `ConnectApi.ArticleTopicAssignmentJobInput` object that indicates the operation to take on which topics.

#### Return Value

Type: [`ConnectApi.TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md#connectapitopicpage)

## Topics Test Methods

These test methods are for `Topics`. All methods are static.

For information about using these methods to test your `ConnectApi` code, see [Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html).

### `setTestGetGroupsRecentlyTalkingAboutTopic(communityId, topicId, result)`

Register a `ConnectApi.ChatterGroupSummaryPage` object to be returned when the matching `ConnectApi.getGroupsRecentlyTalkingAboutTopic` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0

#### Signature

`public static Void setTestGetGroupsRecentlyTalkingAboutTopic(String communityId, String topicId, ConnectApi.ChatterGroupSummaryPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _topicId_

    - : Type: String

      ID for a topic.

- _result_

    - : Type: [`ConnectApi.​Chatter​Group​SummaryPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-groupsummarypage.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getGroupsRecentlyTalkingAboutTopic(communityId, topicId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#getgroupsrecentlytalkingabouttopiccommunityid-topicid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRecentlyTalkingAboutTopicsForGroup(communityId, groupId, result)`

Register a `ConnectApi.​TopicPage` object to be returned when the matching `ConnectApi.getRecentlyTalkingAboutTopicsForGroup` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0

#### Signature

`public static Void setTestGetRecentlyTalkingAboutTopicsForGroup(String communityId, String groupId, ConnectApi.​TopicPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

- _result_

    - : Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRecentlyTalkingAboutTopicsForGroup(communityId, groupId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#getrecentlytalkingabouttopicsforgroupcommunityid-groupid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRecentlyTalkingAboutTopicsForUser(communityId, userId, result)`

Register a `ConnectApi.​TopicPage` object to be returned when the matching `ConnectApi.getRecentlyTalkingAboutTopicsForUser` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0

#### Signature

`public static Void setTestGetRecentlyTalkingAboutTopicsForUser(String communityId, String userId, ConnectApi.TopicPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _userId_

    - : Type: String

      ID for a user.

- _result_

    - : Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

      Specify the test topics page.

#### Return Value

Type: Void

**See Also**  


-   [getRecentlyTalkingAboutTopicsForUser(communityId, userId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#getrecentlytalkingabouttopicsforusercommunityid-userid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetRelatedTopics(communityId, topicId, result)`

Register a `ConnectApi.TopicPage` object to be returned when the matching `ConnectApi.getRelatedTopics` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0

#### Signature

`public static Void setTestGetRelatedTopics(String communityId, String topicId, ConnectApi.TopicPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _topicId_

    - : Type: String

      ID for a topic.

- _result_

    - : Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getRelatedTopics(communityId, topicId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#getrelatedtopicscommunityid-topicid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetTopicSuggestions(communityId, recordId, maxResults, result)`

Register a `ConnectApi.TopicSuggestionPage` object to be returned when the matching `ConnectApi.getTopicSuggestions` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0

#### Signature

`public static Void setTestGetTopicSuggestions(String communityId, String recordId, Integer maxResults, ConnectApi.TopicSuggestionPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recordId_

    - : Type: String

      ID for a record or feed item.

- _maxResults_

    - : Type: Integer

      Maximum number of topic suggestions that get returned. The default is 5. Value must be greater than 0 and less than or equal to 25.

- _result_

    - : Type: [`ConnectApi.​TopicSuggestionPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicsuggestionpage.md)

      Specify the test topic suggestions page.

#### Return Value

Type: Void

**See Also**  


-   [getTopicSuggestions(communityId, recordId, maxResults)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#gettopicsuggestionscommunityid-recordid-maxresults)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetTopicSuggestions(communityId, recordId, result)`

Register a `ConnectApi.TopicSuggestionPage` object to be returned when the matching `ConnectApi.getTopicSuggestions` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0

#### Signature

`public static Void setTestGetTopicSuggestions(String communityId, String recordId, ConnectApi.​TopicSuggestionPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _recordId_

    - : Type: String

      ID for a record or feed item.

- _result_

    - : Type: [`ConnectApi.​TopicSuggestionPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicsuggestionpage.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getTopicSuggestions(communityId, recordId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#gettopicsuggestionscommunityid-recordid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetTopicSuggestionsForText(communityId, text, maxResults, result)`

Register a `ConnectApi.TopicSuggestionPage` object to be returned when the matching `ConnectApi.getTopicSuggestionsForText` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0

#### Signature

`public static Void setTestGetTopicSuggestionsForText(String communityId, String text, Integer maxResults, ConnectApi.TopicSuggestionPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _text_

    - : Type: String

      String of text.

- _maxResults_

    - : Type: Integer

      Maximum number of topic suggestions that get returned. The default is 5. Value must be greater than 0 and less than or equal to 25.

- _result_

    - : Type: [`ConnectApi.​TopicSuggestionPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicsuggestionpage.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getTopicSuggestionsForText(communityId, text, maxResults)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#gettopicsuggestionsfortextcommunityid-text-maxresults)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetTopicSuggestionsForText(communityId, text, result)`

Register a `ConnectApi.TopicSuggestionPage` object to be returned when the matching `ConnectApi.getTopicSuggestionsForText` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0

#### Signature

`public static Void setTestGetTopicSuggestionsForText(String communityId, String text, ConnectApi.TopicSuggestionPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _text_

    - : Type: String

      String of text.

- _result_

    - : Type: [`ConnectApi.​TopicSuggestionPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicsuggestionpage.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getTopicSuggestionsForText(communityId, text)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#gettopicsuggestionsfortextcommunityid-text)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetTrendingTopics(communityId, result)`

Register a `ConnectApi.TopicPage` object to be returned when the matching `ConnectApi.getTrendingTopics` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0

#### Signature

`public static Void setTestGetTrendingTopics(String communityId, ConnectApi.TopicPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _result_

    - : Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getTrendingTopics(communityId)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#gettrendingtopicscommunityid)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetTrendingTopics(communityId, maxResults, result)`

Register a `ConnectApi.TopicPage` object to be returned when the matching `ConnectApi.getTrendingTopics` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

29.0

#### Signature

`public static Void setTestGetTrendingTopics(String communityId, Integer maxResults, ConnectApi.TopicPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _maxResults_

    - : Type: Integer

      Maximum number of topic suggestions that get returned. The default is 5. Value must be greater than 0 and less than or equal to 25.

- _result_

    - : Type: [`ConnectApi.​TopicPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-topicpage.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getTrendingTopics(communityId, maxResults)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-topics-static-methods.md#gettrendingtopicscommunityid-maxresults)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

