---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4582775338d4e2dcfba68594c1710fc219f33a96a3ed37d9af389ff3c9fb9dce
title: QuestionSuggestionFilter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-search/questionsuggestionfilter/apex-class-search-questionsuggestionfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-search-questionsuggestionfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 204c960f547ec91bc590a376bd3ef7567a38ab3e4739b391a9222f84d62bdc55
products:
  - Salesforce Platform
---

# QuestionSuggestionFilter Class

The `Search.QuestionSuggestionFilter` class filters results from a call to `System.Search.suggest(searchQuery, sObjectType, options)` when the SOSL `searchQuery ` contains a `FeedItem` object.

## Namespace

[Search](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-search.md#search-namespace)

-   **[QuestionSuggestionFilter Methods](#questionsuggestionfilter-methods)**  


## QuestionSuggestionFilter Methods

The following are methods for `QuestionSuggestionFilter`.

-   **[addGroupId(groupId)](#addgroupidgroupid)**  


    Adds a filter to display questions associated with the single specified group whose ID is passed in as an argument. This filter is optional.

-   **[addNetworkId(networkId)](#addnetworkidnetworkid)**  


    Adds a filter to display questions associated with the single specified network whose ID is passed in as an argument. This filter is optional.

-   **[addUserId(userId)](#adduseriduserid)**  


    Adds a filter to display questions belonging to the single specified user whose ID is passed in as an argument. This filter is optional.

-   **[setGroupIds(groupIds)](#setgroupidsgroupids)**  


    Sets a new list of groups to replace the current list of groups where the group IDs are passed in as an argument. This filter is optional.

-   **[setNetworkIds(networkIds)](#setnetworkidsnetworkids)**  


    Sets a new list of networks to replace the current list of networks where the network IDs are passed in as an argument. This filter is optional.

-   **[setTopicId(topicId)](#settopicidtopicid)**  


    Sets a filter to display questions associated with the single specified topic whose ID is passed in as an argument. This filter is optional.

-   **[setUserIds(userIds)](#setuseridsuserids)**  


    Sets a new list of users to replace the current list of users where the users IDs are passed in as an argument. This filter is optional.


### addGroupId(groupId)

Adds a filter to display questions associated with the single specified group whose ID is passed in as an argument. This filter is optional.

#### Signature

`public void addGroupId(String groupId)`



#### Parameters

-   **_groupId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The ID for a group.

#### Return Value

Type: void

#### Usage

To add more than one group, call the method multiple times.

### addNetworkId(networkId)

Adds a filter to display questions associated with the single specified network whose ID is passed in as an argument. This filter is optional.

#### Signature

`public void addNetworkId(String networkId)`



#### Parameters

-   **_networkId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The ID of the Experience Cloud site about which you’re retrieving this information.

#### Return Value

Type: void

#### Usage

To add more than one network, call the method multiple times.

### addUserId(userId)

Adds a filter to display questions belonging to the single specified user whose ID is passed in as an argument. This filter is optional.

#### Signature

`public void addUserId(String userId)`



#### Parameters

-   **_userId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The ID for the user.

#### Return Value

Type: void

#### Usage

To add more than one user, call the method multiple times.

### setGroupIds(groupIds)

Sets a new list of groups to replace the current list of groups where the group IDs are passed in as an argument. This filter is optional.

#### Signature

`public void setGroupIds(List<String> groupIds)`



#### Parameters

-   **_groupIds_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\> A list of group IDs.

#### Return Value

Type: void

### setNetworkIds(networkIds)

Sets a new list of networks to replace the current list of networks where the network IDs are passed in as an argument. This filter is optional.

#### Signature

`public void setNetworkIds(List<String> networkIds)`



#### Parameters

-   **_networkIds_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\> A list of network IDs.

#### Return Value

Type: void

### setTopicId(topicId)

Sets a filter to display questions associated with the single specified topic whose ID is passed in as an argument. This filter is optional.

#### Signature

`public void setTopicId(String topicId)`



#### Parameters

-   **_topicId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The ID for a topic.

#### Return Value

Type: void

### setUserIds(userIds)

Sets a new list of users to replace the current list of users where the users IDs are passed in as an argument. This filter is optional.

#### Signature

`public void setUserIds(List<String> userIds)`



#### Parameters

-   **_userIds_**: Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\> A list of user IDs.

#### Return Value

Type: void

