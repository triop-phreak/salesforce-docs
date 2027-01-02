---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 605f79bcbe453a4c2007adff5ff5030db41096090515bbf5e090e874515adbd7
title: Search Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/search/apex-methods-system-search.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96668cece957cad814a32de0516f6945fec0d2c4b0ed07c4306f8c1d1c5e369c
products:
  - Salesforce Platform
---

# Search Class

Use the methods of the Search class to perform dynamic SOSL queries.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Search Methods

The following are static methods for `Search`.

-   **[find(searchQuery)](#findsearchquery)**  


    Performs a dynamic SOSL query that can include the SOSL `WITH SNIPPET` clause. Snippets provide more context for users in Salesforce Knowledge article search results.

-   **[find(searchQuery, accessLevel)](#findsearchquery-accesslevel)**  


    Performs a dynamic SOSL query that can include the SOSL `WITH SNIPPET` clause. Snippets provide more context for users in Salesforce Knowledge article search results.

-   **[query(query)](#queryquery)**  


    Performs a dynamic SOSL query.

-   **[query(query, accessLevel)](#queryquery-accesslevel)**  


    Performs a dynamic SOSL query.

-   **[suggest(searchQuery, sObjectType, suggestions)](#suggestsearchquery-sobjecttype-suggestions)**  


    Returns a list of records or Salesforce Knowledge articles whose names or titles match the user’s search query string. Use this method to provide users with shortcuts to navigate to relevant records or articles before they perform a search.

-   **[suggest(searchQuery, sObjectType, suggestions, accessLevel)](#suggestsearchquery-sobjecttype-suggestions-accesslevel)**  


    Returns a list of records or Salesforce Knowledge articles whose names or titles match the user’s search query string. Use this method to provide users with shortcuts to navigate to relevant records or articles before they perform a search.


### find(searchQuery)

Performs a dynamic SOSL query that can include the SOSL `WITH SNIPPET` clause. Snippets provide more context for users in Salesforce Knowledge article search results.

#### Signature

`public static Search.SearchResults find(String searchQuery)`



#### Parameters

-   **_searchQuery_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) A SOSL query string.

#### Return Value

Type: [Search.SearchResults](https://developer.salesforce.com/docs/platform/apex-ref/ns-search/searchresults/apex-class-search-searchresults.md#searchresults-class)

#### Usage

Use this method wherever a static SOSL query can be used, such as in regular assignment statements and `for` loops.

See [Use Dynamic SOSL to Return Snippets](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-sosl.html#snippet_title).

**See Also**  


-   [get(sObjectType)](https://developer.salesforce.com/docs/platform/apex-ref/ns-search/searchresults/apex-class-search-searchresults.md#getsobjecttype)

-   [*Apex Developer Guide*: Dynamic SOSL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-sosl.html)

### `find(searchQuery, accessLevel)`

Performs a dynamic SOSL query that can include the SOSL `WITH SNIPPET` clause. Snippets provide more context for users in Salesforce Knowledge article search results.

#### Signature

`public static Search.SearchResults find(String searchQuery, System.AccessLevel accessLevel)`



#### Parameters

-   **_searchQuery_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) A SOSL query string.
-   **_accessLevel_**: Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class) (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.

#### Return Value

Type: [Search.SearchResults](https://developer.salesforce.com/docs/platform/apex-ref/ns-search/searchresults/apex-class-search-searchresults.md#searchresults-class)

#### Usage

Use this method wherever a static SOSL query can be used, such as in regular assignment statements and `for` loops.

See [Use Dynamic SOSL to Return Snippets](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-sosl.html#snippet_title).

**See Also**  


-   [*Apex Developer Guide*: Dynamic SOSL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-sosl.html)

### query(query)

Performs a dynamic SOSL query.

#### Signature

`public static sObject[sObject[]] query(String query)`



#### Parameters

-   **_query_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) A SOSL query string. To create a SOSL query that includes the `WITH SNIPPET` clause, use the [Search.find(String searchQuery)](#findsearchquery) method instead.

#### Return Value

Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)[[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)[]]

#### Usage

This method can be used wherever a static SOSL query can be used, such as in regular assignment statements and `for` loops.

For more information, see [Dynamic SOSL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-sosl.html).

### `query(query, accessLevel)`

Performs a dynamic SOSL query.

#### Signature

`public static List<List<SObject>> query(String query, System.AccessLevel accessLevel)`



#### Parameters

-   **_query_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) A SOSL query string. To create a SOSL query that includes the `WITH SNIPPET` clause, use the [Search.find(String searchQuery)](#findsearchquery) method instead.
-   **_accessLevel_**: Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class) (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.

#### Return Value

Type: [sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)[[sObject](https://developer.salesforce.com/docs/platform/apex-ref/references/sobject/apex-methods-system-sobject.md#sobject-class)[]]

#### Usage

This method can be used wherever a static SOSL query can be used, such as in regular assignment statements and `for` loops.

For more information, see [Dynamic SOSL](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-sosl.html).

### suggest(searchQuery, sObjectType, suggestions)

Returns a list of records or Salesforce Knowledge articles whose names or titles match the user’s search query string. Use this method to provide users with shortcuts to navigate to relevant records or articles before they perform a search.

#### Signature

`public static Search.SuggestionResults suggest(String searchQuery, String sObjectType, Search.SuggestionOption suggestions)`



#### Parameters

-   **_searchQuery_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) A SOSL query string.
-   **_sObjectType_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) An sObject type.
-   **_options_**: Type: [Search.SuggestionOption](https://developer.salesforce.com/docs/platform/apex-ref/ns-search/suggestionoption/apex-class-search-suggestionoption.md#suggestionoption-class) This object contains options that change the suggestion results. If the _searchQuery_ returns KnowledgeArticleVersion objects, pass an _options_ parameter with a Search.SuggestionOption object that contains a language KnowledgeSuggestionFilter and a publish status KnowledgeSuggestionFilter. For suggestions for all other record types, the only supported option is a limit, which sets the maximum number of suggestions returned.

#### Return Value

Type: [SuggestionResults](https://developer.salesforce.com/docs/platform/apex-ref/ns-search/suggestionresults/apex-class-search-suggestionresults.md#suggestionresults-class)

#### Usage

Use this method to return:

-   **Suggestions for Salesforce Knowledge articles (KnowledgeArticleVersion)**: Salesforce Knowledge must be enabled in your organization. The user must have the “View Articles” permission enabled. The articles suggested include only the articles the user can access, based on the data categories and article types the user has permissions to view.
-   **Suggestions for other record types**: The records suggested include only the records the user can access. This method returns a record if its name field starts with the text in the search string. This method automatically appends an asterisk wildcard (\*) at the end of the search string. Records that contain the search string within a word aren’t considered a match. Records are suggested if the entire search string is found in the record name, in the same order as specified in the search string. For example, the text string `national u` is treated as `national u*` and returns “National Utility” and “National Urban Company” but not “National Company Utility” or “Urban National Company”.

**note:** If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI.

**See Also**  


-   [*Apex Developer Guide*: Suggest Salesforce Knowledge Articles](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-forcecom-kb-suggestions.html)

### `suggest(searchQuery, sObjectType, suggestions, accessLevel)`

Returns a list of records or Salesforce Knowledge articles whose names or titles match the user’s search query string. Use this method to provide users with shortcuts to navigate to relevant records or articles before they perform a search.

#### Signature

`public static Search.SuggestionResults suggest(String searchQuery, String sObjectType, Search.SuggestionOption suggestions, System.AccessLevel accessLevel)`



#### Parameters

-   **_searchQuery_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) A SOSL query string.
-   **_sObjectType_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) An sObject type.
-   **_suggestions_**: Type: [Search.SuggestionOption](https://developer.salesforce.com/docs/platform/apex-ref/ns-search/suggestionoption/apex-class-search-suggestionoption.md#suggestionoption-class) This object contains options that change the suggestion results. If the _searchQuery_ returns KnowledgeArticleVersion objects, pass an _options_ parameter with a Search.SuggestionOption object that contains a language KnowledgeSuggestionFilter and a publish status KnowledgeSuggestionFilter. For suggestions for all other record types, the only supported option is a limit, which sets the maximum number of suggestions returned.
-   **_accessLevel_**: Type: [System.AccessLevel](https://developer.salesforce.com/docs/platform/apex-ref/references/accesslevel/apex-class-system-accesslevel.md#accesslevel-class) (Optional) The _accessLevel_ parameter specifies whether the method runs in system mode (`AccessLevel.SYSTEM_MODE`) or user mode (`AccessLevel.USER_MODE`). In system mode, the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html). In user mode, the object permissions, field-level security, and sharing rules of the current user are enforced. User mode is the default.

#### Return Value

Type: [SuggestionResults](https://developer.salesforce.com/docs/platform/apex-ref/ns-search/suggestionresults/apex-class-search-suggestionresults.md#suggestionresults-class)

#### Usage

Use this method to return:

-   **Suggestions for Salesforce Knowledge articles (KnowledgeArticleVersion)**: Salesforce Knowledge must be enabled in your organization. The user must have the “View Articles” permission enabled. The articles suggested include only the articles the user can access, based on the data categories and article types the user has permissions to view.
-   **Suggestions for other record types**: The records suggested include only the records the user can access. This method returns a record if its name field starts with the text in the search string. This method automatically appends an asterisk wildcard (\*) at the end of the search string. Records that contain the search string within a word aren’t considered a match. Records are suggested if the entire search string is found in the record name, in the same order as specified in the search string. For example, the text string `national u` is treated as `national u*` and returns “National Utility” and “National Urban Company” but not “National Company Utility” or “Urban National Company”.

**note:** If the user’s search query contains quotation marks or wildcards, those symbols are automatically removed from the query string in the URI.

