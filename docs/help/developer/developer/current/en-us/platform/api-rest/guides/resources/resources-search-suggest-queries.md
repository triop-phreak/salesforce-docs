---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0784001d205b766d2254793ce013178c1ad413507b15fa8c1bd6982a4edcc809
title: Search Suggested Queries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-search-suggest-queries.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-search-suggest-queries.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc3b9cf32aa0c0d902b344ae517cc680b06a2496ada366d144dcddc0ab29b866
products:
  - Salesforce Platform
---

# Search Suggested Queries

Returns a list of suggested searches based on the user’s query string text matching searches that other users have performed in Salesforce Knowledge. Provides a way to improve search effectiveness, before the user performs a search. This resource is available in REST API version 30.0 and later.

Salesforce Knowledge must be enabled in your organization.

Queries are suggested if they exactly match the query string text. The text string must be a prefix within the query; it’s not considered a match if it appears within a word. For example, the text string `app` would return suggested queries *apple banana* and *banana apples* but not *pineapple*.

If the number of suggestions returned exceeds the limit specified in the request, the end of the response contains a field called `hasMoreResults`. Its value is `true` if the suggestions returned are only a subset of the suggestions available, and `false` otherwise.

If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI.

## Syntax

**URI:** `/services/data/vXX.X/search/suggestSearchQueries?q=searchString​&language=languageOfQuery`

**Formats:** JSON, XML

**HTTP methods:** GET

**Authentication:** `Authorization: Bearer token`

**Request body:** None required

**Request parameters**

|Parameter|Description|
|---------|-----------|
|`channel`|Optional. Specifies the Salesforce Knowledge channel where the article can be viewed. Valid values are `AllChannels` (visible in all channels the user has access to), `App` (visible in the internal Salesforce Knowledge application), `Pkb` (visible in the public knowledge base), `Csp` (visible in the Customer Portal), or `Prm` (visible in the Partner Portal). See the channel default values and specified-value requirements after this table.|
|`language`|Required. The language of the user’s query.|
|`limit`|Optional. Specifies the maximum number of suggested searches to return. If there are more suggested queries than the limit specified, the response body’s `hasMoreResults` property is `true`.|
|`q`|Required. The user’s search query string, properly URL-encoded. Suggestions are returned only if the user’s query string meets the minimum length requirements: one character for queries in Chinese, Japanese, and Korean, and three characters for all other languages. Query strings exceeding the maximum length of 250 characters return an error.|

If `channel` isn’t specified, the default value is determined by the type of user.

-   `Pkb` for a guest user
-   `Csp` for a Customer Portal user
-   `Prm` for a Partner Portal user
-   `App` for any other type of user

If `channel` is specified, the specified value may not be the actual value requested, because of certain requirements.

-   For guest, Customer Portal, and Partner Portal users, the specified value must match the default value for each user type. If the values don’t match or `AllChannels` is specified, then `App` replaces the specified value.
-   For all users other than guest, Customer Portal, and Partner Portal users, if `Pkb`, `Csp`, `Prm`, or `App` are specified, then the specified value is used. If `AllChannels` is specified, then `App` replaces the specified value.

Valid `channel` values (also referenced by Search Suggested Article Title Matches):

-   `AllChannels`–Visible in all channels the user has access to
-   `App`–Visible in the internal Salesforce Knowledge application
-   `Pkb`–Visible in the public knowledge base
-   `Csp`–Visible in the Customer Portal
-   `Prm`–Visible in the Partner Portal

## Example

**Example Request**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/search/suggestSearchQueries?
q=app&language=en_US -H "Authorization: Bearer token"
```

**Example Response Body**

```nolang
{
  "autoSuggestResults" : [ {
    "0" : "apple",
    "1" : "apple banana",
  } ],
  "hasMoreResults" : false
}

```

