---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 757b8f3fbf92216b3a61eef8e01267fc20060c1956e30773b7c5517febaa82c6
title: Search Knowledge Articles
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-search-knowledge-articles.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-search-knowledge-articles.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0be3225a2d6f8c9d6a50b3c2098ef67090dcbf7ea9782a4b033bae4c9a7b085c
products:
  - Salesforce Platform
---

# Search Knowledge Articles

Searches for knowledge articles with specified search terms, language, data category group, and data category.

This object is available in API version 56.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/v56.0/actions/standard/searchKnowledgeArticles`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`searchText`|string|Search terms to be used in the knowledge article search.|
|`languageCode`|string|The language code to be used in a knowledge article search. Valid values are language codes for fully supported languages.|
|`dataCategoryGroupName`|string|The API name of the data category group to be used in the knowledge article search.|
|`dataCategoryName`|string|The API name of the data category to be used in the knowledge article search.|
|`resultsLimit`|integer|Optional. The maximum number of knowledge articles to return. Valid values are from 1 through 2000. By default, the maximum is 2000.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`knoweldgeArticlesList`|Apex|An Apex knowledge_bot__ArticlesList record that contains information about the knowledge articles that were returned.|

