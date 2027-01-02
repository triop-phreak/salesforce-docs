---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19be8350d0a3c6b83e43da1492328f744a0d899ed3c700b5c2de7dd05233064b
title: KnowledgeArticleEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-knowledgearticleeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticleeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c3331bad57715686a862983323d247f49b03d25d93348b40596a6e59c9c821e
products:
  - Salesforce Platform
---
# KnowledgeArticleEventLog

Knowledge Article View event logs contain user activity with your knowledge base.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### ArticleIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The id of the article. For example: `00Dxx0000001gEb`.

### ArticleStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The status of the article.

Possible values are:

- `D`—Draft
- `O`—Online
- `A`—Archived

### ArticleVersion

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The article version number. For example: `2`.

### ArticleVersionIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the article version. For example: `ka0R00000005rt6`.

### Context

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Context of the request.

### IsLargeLanguageModel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Whether the article was written with an LLM.

### IsLastVersion

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** True if it is the last version of the article.

The default value is `false`.
- **Default value:** false

### Language

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ISO code of the language. For example: `en_US`/

### ObjectType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The object requested. For example: `Knowledge__kav`.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `RequestIdentifier`. For example: `3nWgxWbDKWWDIk0FKfF5DV`.

### SessionIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Session ID of the request. For example: `gV7pCSW2vGaaJNFi3GSpuPIjNbKVbSxRvx34LJsIvuc=`.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

### UserType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** User type of the request.

Possible values are:

- `A`—App
- `C`—Customer Portal
- `P`—Partner Portal
- `G`—Guest

