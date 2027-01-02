---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 101c64e2e087e8d445da291278b94bd5e01bdfb857d43f7977a60adac4b36a6e
title: KnowledgeSuggestionFilter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-search/knowledgesuggestionfilter/apex-class-search-knowledgesuggestionfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-search-knowledgesuggestionfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2048f7d47385bceb3af0d9e1da7c31f4226d5d3f02bba00e13eefbe22e32c617
products:
  - Salesforce Platform
---

# KnowledgeSuggestionFilter Class

Filter settings that narrow the results from a call to `System.Search.suggest(searchQuery, sObjectType, options)` when the SOSL search query contains a KnowledgeArticleVersion object.

## Namespace

[Search](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-search.md#search-namespace)

## KnowledgeSuggestionFilter Methods

The following are methods for `KnowledgeSuggestionFilter`.

-   **[addArticleType(articleType)](#addarticletypearticletype)**  


    Adds a filter that narrows suggestion results to display the specified article type. This filter is optional.

-   **[addDataCategory(dataCategoryGroupName, dataCategoryName)](#adddatacategorydatacategorygroupname-datacategoryname)**  


    Adds a filter that narrows suggestion results to display articles in the specified data category. This filter is optional.

-   **[addTopic(topic)](#addtopictopic)**  


    Specifies the article topic to return. This filter is optional.

-   **[setChannel(channelName)](#setchannelchannelname)**  


    Sets a channel to narrow the suggestion results to articles in the specified channel. This filter is optional.

-   **[setDataCategories(dataCategoryFilters)](#setdatacategoriesdatacategoryfilters)**  


    Adds filters that narrow suggestion results to display articles in the specified data categories. Use this method to set multiple data category group and name pairs in one call. This filter is optional.

-   **[setLanguage(localeCode)](#setlanguagelocalecode)**  


    Sets a language to narrow the suggestion results to display articles in that language. This filter value is required in calls to `System.Search.suggest(String, String, Search.SuggestionOption)`.

-   **[setPublishStatus(publishStatus)](#setpublishstatuspublishstatus)**  


    Sets a publish status to narrow the suggestion results to display articles with that status. This filter value is required in calls to `System.Search.suggest(String, String, Search.SuggestionOption)`.

-   **[setValidationStatus(validationStatus)](#setvalidationstatusvalidationstatus)**  


    Sets a validation status to narrow the suggestion results to display articles with that status. This filter is optional.


### addArticleType(articleType)

Adds a filter that narrows suggestion results to display the specified article type. This filter is optional.

#### Signature

`public void addArticleType(String articleType)`



#### Parameters

-   **_articleType_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) A three-character ID prefix indicating the desired article type.

#### Return Value

Type: void

#### Usage

To add more than 1 article type, call the method multiple times.

### addDataCategory(dataCategoryGroupName, dataCategoryName)

Adds a filter that narrows suggestion results to display articles in the specified data category. This filter is optional.

#### Signature

`public void addDataCategory(String dataCategoryGroupName, String dataCategoryName)`



#### Parameters

-   **_dataCategoryGroupName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The name of the data category group
-   **_dataCategoryName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The name of the data category.

#### Return Value

Type: void

#### Usage

To set multiple data categories, call the method multiple times. The name of the data category group and name of the data category for desired articles, expressed as a mapping, for example, `Search.KnowledgeSuggestionFilter.addDataCategory('Regions', 'Asia')`.

### addTopic(topic)

Specifies the article topic to return. This filter is optional.

#### Signature

`public void addTopic(String topic)`



#### Parameters

-   **_addTopic_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The name of the article topic.

#### Return Value

Type: void

#### Usage

To add more than 1 article topic, call the method multiple times.

### setChannel(channelName)

Sets a channel to narrow the suggestion results to articles in the specified channel. This filter is optional.

#### Signature

`public void setChannel(String channelName)`



#### Parameters

-   **_channelName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The name of a channel. Valid values are:


    -   `AllChannels`–Visible in all channels the user has access to
    -   `App`–Visible in the internal Salesforce Knowledge application
    -   `Pkb`–Visible in the public knowledge base
    -   `Csp`–Visible in the Customer Portal
    -   `Prm`–Visible in the Partner Portal
    If `channel` isn’t specified, the default value is determined by the type of user.

    If `channel` is specified, the specified value may not be the actual value requested, because of certain requirements.


#### Return Value

Type: void

### setDataCategories(dataCategoryFilters)

Adds filters that narrow suggestion results to display articles in the specified data categories. Use this method to set multiple data category group and name pairs in one call. This filter is optional.

#### Signature

`public void setDataCategories(Map dataCategoryFilters)`



#### Parameters

-   **_dataCategoryFilters_**: Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class) A map of data category group and data category name pairs.

#### Return Value

Type: void

### setLanguage(localeCode)

Sets a language to narrow the suggestion results to display articles in that language. This filter value is required in calls to `System.Search.suggest(String, String, Search.SuggestionOption)`.

#### Signature

`public void setLanguage(String localeCode)`



#### Parameters

-   **_localeCode_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) A locale code. For example, `'en_US'` (English–United States), or `'es'` (Spanish).

#### Return Value

Type: void

**See Also**  


-   [Supported Locales](https://help.salesforce.com/HTViewHelpDoc?id=admin_supported_locales.htm)

### setPublishStatus(publishStatus)

Sets a publish status to narrow the suggestion results to display articles with that status. This filter value is required in calls to `System.Search.suggest(String, String, Search.SuggestionOption)`.

#### Signature

`public void setPublishStatus(String publishStatus)`



#### Parameters

-   **_publishStatus_**: Type: String A publish status. Valid values are:

-   `Draft`–Articles aren’t published in Salesforce Knowledge.
-   `Online`–Articles are published in Salesforce Knowledge.
-   `Archived`–Articles aren’t published and are available in Archived Articles view.

### setValidationStatus(validationStatus)

Sets a validation status to narrow the suggestion results to display articles with that status. This filter is optional.

#### Signature

`public void setValidationStatus(String validationStatus)`



#### Parameters

-   **_validationStatus_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) An article validation status. These values are available in the `ValidationStatus` field on the KnowledgeArticleVersion object.

#### Return Value

Type: void

