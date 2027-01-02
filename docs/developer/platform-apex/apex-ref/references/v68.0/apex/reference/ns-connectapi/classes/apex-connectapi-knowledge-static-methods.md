---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfddf417e3a4050b0428d36f90851e618195728b49f6cf58fd2e476d2e799545
title: Knowledge Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-knowledge-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-knowledge-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80db8aa785da891f8312132e7a72d2e2104f12c58ba9db3ed40796049ac4dd7b
products:
  - Salesforce Platform
---

# Knowledge Class

Get information about trending articles in Experience Cloud sites.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Knowledge Methods

These methods are for `Knowledge`. All methods are static.

-   **[getTopViewedArticlesForTopic(communityId, topicId, maxResults)](#gettopviewedarticlesfortopiccommunityid-topicid-maxresults)**  


    Get the top viewed articles for a topic.

-   **[getTrendingArticles(communityId, maxResults)](#gettrendingarticlescommunityid-maxresults)**  


    Get trending articles for an Experience Cloud site.

-   **[getTrendingArticlesForTopic(communityId, topicId, maxResults)](#gettrendingarticlesfortopiccommunityid-topicid-maxresults)**  


    Get the trending articles for a topic in an Experience Cloud site.


### `getTopViewedArticlesForTopic(communityId, topicId, maxResults)`

Get the top viewed articles for a topic.

#### API Version

41.0

#### Available to Guest Users

41.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.KnowledgeArticleVersionCollection getTopViewedArticlesForTopic(String communityId, String topicId, Integer maxResults)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _topicId_

    - : Type: String

      ID of the topic.

- _maxResults_

    - : Type: Integer

      The maximum number of articles returned for each topic ID. Values can be from 1 to 25. The default value is 5.

#### Return Value

Type: [`ConnectApi.KnowledgeArticleVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-knowledge-article-version-collection.md#connectapiknowledgearticleversioncollection)

### `getTrendingArticles(communityId, maxResults)`

Get trending articles for an Experience Cloud site.

#### API Version

36.0

#### Available to Guest Users

36.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.KnowledgeArticleVersionCollection getTrendingArticles(String communityId, Integer maxResults)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _maxResults_

    - : Type: Integer

      The maximum number of articles returned. Values can be from 0 to 25. Default is 5.

#### Return Value

Type: [`ConnectApi.KnowledgeArticleVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-knowledge-article-version-collection.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetTrendingArticles(communityId, maxResults, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-knowledge-static-methods.md#settestgettrendingarticlescommunityid-maxresults-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `getTrendingArticlesForTopic(communityId, topicId, maxResults)`

Get the trending articles for a topic in an Experience Cloud site.

#### API Version

36.0

#### Available to Guest Users

36.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.KnowledgeArticleVersionCollection getTrendingArticlesForTopic(String communityId, String topicId, Integer maxResults)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _topicId_

    - : Type: String

      ID of the topic.

- _maxResults_

    - : Type: Integer

      The maximum number of articles returned. Values can be from 0 to 25. Default is 5.

#### Return Value

Type: [`ConnectApi.KnowledgeArticleVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-knowledge-article-version-collection.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestGetTrendingArticlesForTopic(communityId, topicId, maxResults, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-knowledge-static-methods.md#settestgettrendingarticlesfortopiccommunityid-topicid-maxresults-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

## Knowledge Test Methods

These test methods are for `Knowledge`. All methods are static.

For information about using these methods to test your `ConnectApi` code, see [Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html).

### `setTestGetTrendingArticles(communityId, maxResults, result)`

Register a `ConnectApi.KnowledgeVersionArticleCollection` object to be returned when the matching `ConnectApi.getTrendingArticles` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

36.0

#### Signature

`public static Void setTestGetTrendingArticles(String communityId, Integer maxResults, ConnectApi.KnowledgeArticleVersionCollection result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _maxResults_

    - : Type: Integer

      The maximum number of articles returned. Values can be from 0 to 25. Default is 5.

- _result_

    - : Type: [`ConnectApi.KnowledgeArticleVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-knowledge-article-version-collection.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getTrendingArticles(communityId, maxResults)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-knowledge-static-methods.md#gettrendingarticlescommunityid-maxresults)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestGetTrendingArticlesForTopic(communityId, topicId, maxResults, result)`

Register a `ConnectApi.KnowledgeVersionArticleCollection` object to be returned when the matching `ConnectApi.getTrendingArticlesForTopic` method is called in a test context. Use the method with the same parameters or you receive an exception.

#### API Version

36.0

#### Signature

`public static Void setTestGetTrendingArticlesForTopic(String communityId, String topicId, Integer maxResults, ConnectApi.KnowledgeArticleVersionCollection result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _topicId_

    - : Type: String

      ID of the topic.

- _maxResults_

    - : Type: Integer

      The maximum number of articles returned. Values can be from 0 to 25. Default is 5.

- _result_

    - : Type: [`ConnectApi.KnowledgeArticleVersionCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-knowledge-article-version-collection.md)

      Object containing test data.

#### Return Value

Type: Void

**See Also**  


-   [getTrendingArticlesForTopic(communityId, topicId, maxResults)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-knowledge-static-methods.md#gettrendingarticlesfortopiccommunityid-topicid-maxresults)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

