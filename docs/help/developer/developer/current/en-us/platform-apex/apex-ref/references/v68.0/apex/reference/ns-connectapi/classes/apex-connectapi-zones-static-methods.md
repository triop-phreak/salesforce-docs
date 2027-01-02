---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88eed286f0ad17bc283f285537d77fb30c99e51367a20d1dae574462cbe0ba8c
title: Zones Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-zones-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-zones-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0040c25de97bc608ccc42cb9422a39d81d3cc5a37d31e966957637c846b848ca
products:
  - Salesforce Platform
---

# Zones Class

Access information about Chatter Answers zones in your organization. Zones organize questions into logical groups, with each zone having its own focus and unique questions.

**note:** With the Spring ’18 release, Salesforce no longer supports Chatter Answers. Users of Chatter Answers can post, answer, comment, or view existing Chatter Answers data, but support and updates are scheduled to end. We recommend transitioning to Chatter Questions. For more information, see [End of Support for Chatter Answers in Spring ’18](https://help.salesforce.com/apex/HTViewSolution?urlname=Chatter-Answers-to-Retire-in-Spring-18).

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Zones Methods

These methods are for `Zones`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[getZone(communityId, zoneId)](#getzonecommunityid-zoneid)**  


    Get a zone.

-   **[getZones(communityId)](#getzonescommunityid)**  


    Get a list of zones.

-   **[getZones(communityId, pageParam, pageSize)](#getzonescommunityid-pageparam-pagesize)**  


    Get a page of zones.

-   **[searchInZone(communityId, zoneId, q, filter)](#searchinzonecommunityid-zoneid-q-filter)**  


    Search articles or questions in a zone.

-   **[searchInZone(communityId, zoneId, q, filter, pageParam, pageSize)](#searchinzonecommunityid-zoneid-q-filter-pageparam-pagesize)**  


    Search a page of articles or questions in a zone.

-   **[searchInZone(communityId, zoneId, q, filter, language)](#searchinzonecommunityid-zoneid-q-filter-language)**  


    Search articles or questions in a zone, and specify the language of the results.


### `getZone(communityId, zoneId)`

Get a zone.

**note:** With the Spring ’18 release, Salesforce no longer supports Chatter Answers. Users of Chatter Answers can post, answer, comment, or view existing Chatter Answers data, but support and updates are scheduled to end. We recommend transitioning to Chatter Questions. For more information, see [End of Support for Chatter Answers in Spring ’18](https://help.salesforce.com/apex/HTViewSolution?urlname=Chatter-Answers-to-Retire-in-Spring-18).

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Zone getZone(String communityId, String zoneId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _zoneId_

    - : Type: String

      The ID of a zone.

#### Return Value

Type: [`ConnectApi.Zone`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-zone.md)

### `getZones(communityId)`

Get a list of zones.

**note:** With the Spring ’18 release, Salesforce no longer supports Chatter Answers. Users of Chatter Answers can post, answer, comment, or view existing Chatter Answers data, but support and updates are scheduled to end. We recommend transitioning to Chatter Questions. For more information, see [End of Support for Chatter Answers in Spring ’18](https://help.salesforce.com/apex/HTViewSolution?urlname=Chatter-Answers-to-Retire-in-Spring-18).

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ZonePage getZones(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.ZonePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-zonepage.md)

### `getZones(communityId, pageParam, pageSize)`

Get a page of zones.

**note:** With the Spring ’18 release, Salesforce no longer supports Chatter Answers. Users of Chatter Answers can post, answer, comment, or view existing Chatter Answers data, but support and updates are scheduled to end. We recommend transitioning to Chatter Questions. For more information, see [End of Support for Chatter Answers in Spring ’18](https://help.salesforce.com/apex/HTViewSolution?urlname=Chatter-Answers-to-Retire-in-Spring-18).

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Zone getZones(String communityId, Integer pageParam, Integer pageSize)`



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

Type: [`ConnectApi.ZonePage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-zonepage.md)

### `searchInZone(communityId, zoneId, q, filter)`

Search articles or questions in a zone.

**note:** With the Spring ’18 release, Salesforce no longer supports Chatter Answers. Users of Chatter Answers can post, answer, comment, or view existing Chatter Answers data, but support and updates are scheduled to end. We recommend transitioning to Chatter Questions. For more information, see [End of Support for Chatter Answers in Spring ’18](https://help.salesforce.com/apex/HTViewSolution?urlname=Chatter-Answers-to-Retire-in-Spring-18).

#### API Version

29.0

#### Available to Guest Users

37.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ZoneSearchPage searchInZone(String communityId, String zoneId, String q, ConnectApi.ZoneSearchResultType filter)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_zoneId_**

Type: String

ID of a zone.

**_q_**

Type: String

Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_filter_**

Type: [`ConnectApi.ZoneSearchResultType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapizonesearchresulttype)

A `ZoneSearchResultType` enum value. One of the following:

-   `Article`—Search results contain only articles.
-   `Question`—Search results contain only questions.

#### Return Value

Type: [`ConnectApi.ZoneSearchPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-zonesearchpage.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchInZone(communityId, zoneId, q, filter, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-zones-static-methods.md#settestsearchinzonecommunityid-zoneid-q-filter-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchInZone(communityId, zoneId, q, filter, pageParam, pageSize)`

Search a page of articles or questions in a zone.

**note:** With the Spring ’18 release, Salesforce no longer supports Chatter Answers. Users of Chatter Answers can post, answer, comment, or view existing Chatter Answers data, but support and updates are scheduled to end. We recommend transitioning to Chatter Questions. For more information, see [End of Support for Chatter Answers in Spring ’18](https://help.salesforce.com/apex/HTViewSolution?urlname=Chatter-Answers-to-Retire-in-Spring-18).

#### API Version

29.0

#### Available to Guest Users

37.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ZoneSearchPage searchInZone(String communityId, String zoneId, String q, ConnectApi.ZoneSearchResultType filter, String pageParam, Integer pageSize)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_zoneId_**

Type: String

ID of a zone.

**_q_**

Type: String

Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_filter_**

Type: [`ConnectApi.ZoneSearchResultType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapizonesearchresulttype)

A `ZoneSearchResultType` enum value. One of the following:

-   `Article`—Search results contain only articles.
-   `Question`—Search results contain only questions.

**_pageParam_**

Type: String

Specifies the page token to use to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.ZoneSearchPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-zonesearchpage.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchInZone(communityId, zoneId, q, filter, pageParam, pageSize, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-zones-static-methods.md#settestsearchinzonecommunityid-zoneid-q-filter-pageparam-pagesize-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchInZone(communityId, zoneId, q, filter, language)`

Search articles or questions in a zone, and specify the language of the results.

**note:** With the Spring ’18 release, Salesforce no longer supports Chatter Answers. Users of Chatter Answers can post, answer, comment, or view existing Chatter Answers data, but support and updates are scheduled to end. We recommend transitioning to Chatter Questions. For more information, see [End of Support for Chatter Answers in Spring ’18](https://help.salesforce.com/apex/HTViewSolution?urlname=Chatter-Answers-to-Retire-in-Spring-18).

#### API Version

36.0

#### Available to Guest Users

37.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ZoneSearchPage searchInZone(String communityId, String zoneId, String q, ConnectApi.ZoneSearchResultType filter, String language)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_zoneId_**

Type: String

ID of a zone.

**_q_**

Type: String

Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_filter_**

Type: [`ConnectApi.ZoneSearchResultType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapizonesearchresulttype)

-   `Article`—Search results contain only articles.
-   `Question`—Search results contain only questions.

**_language_**

Type: String

The language of the articles or questions. The value must be a Salesforce supported locale code.

#### Return Value

Type: [`ConnectApi.ZoneSearchPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-zonesearchpage.md#connectapizonesearchpage)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchInZone(communityId, zoneId, q, filter, language, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-zones-static-methods.md#settestsearchinzonecommunityid-zoneid-q-filter-language-result)

## Zones Test Methods

These test methods are for `Zones`. All methods are static.

For information about using these methods to test your `ConnectApi` code, see [Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html).

### `setTestSearchInZone(communityId, zoneId, q, filter, result)`

Register a `ConnectApi.ZoneSearchPage` object to be returned when `searchInZone(communityId, zoneId, q, filter)` is called in a test context. Use the method with the same parameters or you receive an exception.

**note:** With the Spring ’18 release, Salesforce no longer supports Chatter Answers. Users of Chatter Answers can post, answer, comment, or view existing Chatter Answers data, but support and updates are scheduled to end. We recommend transitioning to Chatter Questions. For more information, see [End of Support for Chatter Answers in Spring ’18](https://help.salesforce.com/apex/HTViewSolution?urlname=Chatter-Answers-to-Retire-in-Spring-18).

#### API Version

29.0

#### Signature

`public static Void setTestSearchInZone(String communityId, String zoneId, String q, ConnectApi.ZoneSearchResultType filter, ConnectApi.ZoneSearchPage result)`



#### Parameters

**_communityId_**

Type: String

Use either the ID for an Experience Cloud site, `internal`, or `null`.

**_zoneId_**

Type: String

The ID of a zone.

**_q_**

Type: String

Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_filter_**

Type: `ConnectApi.ZoneSearchResultType`

A `ZoneSearchResultType` enum value. One of the following:

-   `Article`—Search results contain only articles.
-   `Question`—Search results contain only questions.

**_result_**

Type: `ConnectApi.ZoneSearchPage`

The object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchInZone(communityId, zoneId, q, filter)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-zones-static-methods.md#searchinzonecommunityid-zoneid-q-filter)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchInZone(communityId, zoneId, q, filter, pageParam, pageSize, result)`

Register a `ConnectApi.ZoneSearchPage` object to be returned when `searchInZone(communityId, zoneId, q, filter, pageParam, pageSize)` is called in a test context. Use the method with the same parameters or you receive an exception.

**note:** With the Spring ’18 release, Salesforce no longer supports Chatter Answers. Users of Chatter Answers can post, answer, comment, or view existing Chatter Answers data, but support and updates are scheduled to end. We recommend transitioning to Chatter Questions. For more information, see [End of Support for Chatter Answers in Spring ’18](https://help.salesforce.com/apex/HTViewSolution?urlname=Chatter-Answers-to-Retire-in-Spring-18).

#### API Version

29.0

#### Signature

`public static Void setTestSearchInZone(String communityId, String zoneId, String q, ConnectApi.ZoneSearchResultType filter, String pageParam, Integer pageSize, ConnectApi.ZoneSearchPage result)`



#### Parameters

**_communityId_**

Type: String

Use either the ID for an Experience Cloud site, `internal`, or `null`.

**_zoneId_**

Type: String

The ID of a zone.

**_q_**

Type: String

Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_filter_**

Type: [`ConnectApi.ZoneSearchResultType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapizonesearchresulttype)

A `ZoneSearchResultType` enum value. One of the following:

-   `Article`—Search results contain only articles.
-   `Question`—Search results contain only questions.

**_pageParam_**

Type: String

Specifies the page token to be used to view a page of information. Page tokens are returned as part of the response class, such as `currentPageToken` or `nextPageToken`. If you pass in `null`, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_result_**

Type: [`ConnectApi.ZoneSearchPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-zonesearchpage.md)

The object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchInZone(communityId, zoneId, q, filter, pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-zones-static-methods.md#searchinzonecommunityid-zoneid-q-filter-pageparam-pagesize)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchInZone(communityId, zoneId, q, filter, language, result)`

Register a `ConnectApi.ZoneSearchPage` object to be returned when `searchInZone(communityId, zoneId, q, filter, language)` is called in a test context. Use the method with the same parameters or you receive an exception.

**note:** With the Spring ’18 release, Salesforce no longer supports Chatter Answers. Users of Chatter Answers can post, answer, comment, or view existing Chatter Answers data, but support and updates are scheduled to end. We recommend transitioning to Chatter Questions. For more information, see [End of Support for Chatter Answers in Spring ’18](https://help.salesforce.com/apex/HTViewSolution?urlname=Chatter-Answers-to-Retire-in-Spring-18).

#### API Version

36.0

#### Signature

`public static Void setTestSearchInZone(String communityId, String zoneId, String q, ConnectApi.ZoneSearchResultType filter, String language, ConnectApi.ZoneSearchPage result)`



#### Parameters

**_communityId_**

Type: String

Use either the ID for an Experience Cloud site, `internal`, or `null`.

**_zoneId_**

Type: String

The ID of a zone.

**_q_**

Type: String

Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm).

**_filter_**

Type: [`ConnectApi.ZoneSearchResultType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapizonesearchresulttype)

A `ZoneSearchResultType` enum value. One of the following:

-   `Article`—Search results contain only articles.
-   `Question`—Search results contain only questions.

**_language_**

Type: String

The language of the articles or questions. The value must be a Salesforce supported locale code. In an `<apex:page>`, the default value is the language of the page. Otherwise, the default value is the user's locale.

**_result_**

Type: [`ConnectApi.ZoneSearchPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-zonesearchpage.md#connectapizonesearchpage)

The object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [searchInZone(communityId, zoneId, q, filter, language)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-zones-static-methods.md#searchinzonecommunityid-zoneid-q-filter-language)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

