---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ee10b8e4647ccea54ff210ffb414c7396db53280f44b9e49d9b7a07af26cfd6
title: KnowledgeArticleVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-knowledgearticleversion.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticleversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f23ff95d33c5d7162e67ccecb93691d24cfad5de35ddfa908a9735ab193cc02d
products:
  - Salesforce Platform
---

# KnowledgeArticleVersion

Provides a global view of standard article fields across all types of articles depending on their version.

Use this object to:

- Query or search generically across multiple types of articles.
- Filter on a specific version.
- Update standard fields in draft versions.

When you query on the archived article, the results include both the article and the article’s archived versions.

[Knowledge__kav](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledge__kav.md) is derived from this object.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 18.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- Knowledge must be enabled in your org. A user must have the View Articles permission enabled. Salesforce Knowledge users, unlike customer and partner users, must also be granted the `Knowledge User` feature license.

## Fields

### ArchivedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who archived the article.
- **Relationship name:** ArchivedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ArchivedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date the article version was archived.

### ArticleArchivedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who archived the article.
- **Relationship name:** ArticleArchivedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ArticleArchivedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date the article was archived.

### ArticleCaseAttachCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of cases where this article is attached.

### ArticleCreatedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who created the article.
- **Relationship name:** ArticleCreatedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ArticleCreatedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date the article was created.

### ArticleMasterLanguage

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The article's original language. Only accessible if your knowledge base supports multiple languages.
- **Possible values:**
  - **en_US** — English
  - **fr** — French

### ArticleNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, Sort
- **Description:** The unique number automatically assigned to the article when it's created. You can't change the format or value for this field.

### ArticleTotalViewCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Total number of views for the article.

### ArticleType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist
- **Description:** Indicates the API Name of the article type. The `ArticleType` is assigned to the article when it's created. You can't change the value of this field. This field is available in orgs using Knowledge in Salesforce Classic in API version 26.0 and later.
- **Possible values:**
  - **article__kav** — article__kav

### AssignedById

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who assigned the article.
- **Relationship name:** AssignedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### AssignedToId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user assigned to the article.
- **Relationship name:** AssignedTo
- **Relationship type:** polymorphic
- **Refers to:** Queue, [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### AssignmentDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date the article was assigned to a user.

### AssignmentDueDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The due date when an article is assigned.

### AssignmentNote

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** Notes to the assignee from the user who assigned the article.

### FirstPublishedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date when the article was first published.

### IsLatestVersion

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 24.0
- **Description:** Indicates whether the article is the most current version. (`true`) or not (`false`). This field can be `true` on the online or published version, a draft version in the primary language, a draft version in a translation, and the latest archived version. However, you can’t filter by (PublishState=’Online’) and (IsLatestVersion=false) because the online version is also the latest version.
- **Default value:** false

### IsMasterLanguage

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the article has one or more translations associated with it (`true`) or not (`false`). Only accessible if your knowledge base supports multiple languages.
- **Default value:** false

### IsOutOfDate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the source article has been updated since this translated version was created (`true`) or not (`false`). Only accessible if your knowledge base supports multiple languages.
- **Default value:** false

### IsVisibleInApp

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Required. Indicates whether the article is visible in the Articles tab (`true`) or not (`false`).

### IsVisibleInCsp

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Required. Indicates whether the article is visible in the Customer Portal (`true`) or not (`false`).

### IsVisibleInPkb

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Required. Indicates whether the article is visible in the public knowledge base (`true`) or not (`false`).

### IsVisibleInPrm

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Required. Indicates whether the article is visible in the partner portal (`true`) or not (`false`).

### KnowledgeArticleId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the article independent from its version. The value for this field is retrieved from the `Id` field of the KnowledgeArticle object.
- **Relationship name:** KnowledgeArticleId
- **Relationship type:** relationship
- **Refers to:** [KnowledgeArticle](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticle.html)

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The language that the article is written in, such as `French` or `Chinese (Traditional)`.

Querying or searching articles in SOSL require that you specify the `Language` field in the WHERE clause. The language must be the same for all article types.

Before API version 47.0, you must include the `Language` field to filter queries on Knowledge article versions. In API version 47.0 and later, you can filter queries on Knowledge article versions with or without `Language` depending on what you are querying.
- **Possible values:**
  - **en_US** — English
  - **fr** — French

### LargeLanguageModel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Shows the LLM used to create an article version. This object is available in API version 59.0 and later.

### LastPublishedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date when the article was last published.

### MasterVersionId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the source article, if the article is the translation of a source article. Only accessible if your knowledge base supports multiple languages.
- **Relationship name:** MasterVersion
- **Relationship type:** relationship
- **Refers to:** [KnowledgeArticleVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticleversion.html)

### MigratedToFromArticleVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 43.0
- **Description:** The ID for the corresponding pre- or post-migration article version. Contains values only in orgs that migrate from Classic to Lightning Knowledge.

### NextReviewDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The date when the article must next be reviewed for accuracy.

### OwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the article's owner.

### PublishStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The publication status for the article:

A user must have the “Manage Articles” permission enabled to use `Online`.

Article queries and searches in SOQL or SOSL require that you specify either the `PublishStatus` or the `Id` field in the WHERE clause. You can search for only one publication status per article type in a single SOSL query. When searching for articles with a `PublishStatus` of `Archived`, also check that `IsLatestVersion` equals `false` in your WHERE clause.
- **Possible values:**
  - **Draft** — Draft (default)
  - **Online** — Published
  - **Archived** — Archived
- **Default value:** Draft

### SourceId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the source from which the article was created (Case or Reply).
- **Relationship name:** SourceId
- **Relationship type:** polymorphic
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [Reply](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-reply.html)

### Summary

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** Summary of the article. Maximum size is 1000 characters.

### Title

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Required. Article's title. Maximum size is 255 characters.

### TranslationCompletedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date and time when the article was last translated. Only accessible if your knowledge base supports multiple languages.

### TranslationExportedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date and time when the article was last exported for translation. Only accessible if your knowledge base supports multiple languages.

### TranslationImportedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Date and time when the article was last imported for translation. Only accessible if your knowledge base supports multiple languages.

### UrlName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Required. Represents the article's URL. Can contain alphanumeric characters and hyphens but can't begin or end with a hyphen. This value must be unique regardless of context. (For example, a unique value allows you to get expected results when running an Apex test with `SeeAllData` set to `false`.) `UrlName` is case-sensitive and its maximum size is 255 characters.

### ValidationStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group
- **Description:** Shows whether the content of the article has been validated. Possible values are `Validated` and `Not Validated`. The default value is `Not Validated`.

### VersionNumber

- **Type:** int
- **Properties:** Group, Sort
- **Introduced:** API version 24.0
- **Description:** The number assigned to a version of an article.

## Usage

Use this object to query, retrieve, or search for articles across all types of articles depending on their version. You can update draft primary articles. Also, you can delete articles that aren’t drafts. Client applications can use KnowledgeArticleVersion with `describeDataCategoryGroups()` and `describeDataCategoryGroupStructures()` to return the category groups and the category structure associated with Salesforce Knowledge.

To access an article independent of its version, use the KnowledgeArticle object.

In Lightning Knowledge, the type of article is determined by the `RecordType` field on the concrete derived object (for example, [Knowledge__kav](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledge__kav.md)). For Knowledge in Salesforce Classic, the type of article is determined by the `ArticleType` field and the concrete derived object uses the prefix of the article type name (for example, FAQ__kav for the FAQ article type).

## SOQL Samples

The following SOQL clause uses KnowledgeArticleVersion to query all published articles from all articles complying with the classification specified in the WITH DATA CATEGORY clause:

```
SELECT Title, Summary
FROM KnowledgeArticleVersion
WHERE PublishStatus='Online'
AND Language = 'en_US'
WITH DATA CATEGORY Geography__c ABOVE_OR_BELOW europe__c AND Product__c BELOW All__c
```

The following SOQL clause for Lightning Knowledge uses the `Offer` record type to limit the query to all draft articles:

```
SELECT Id, Title
FROM Knowledge__kav
WHERE PublishStatus='Draft'
AND Language = 'en_US'
AND RecordTypeId = '<specify RecordTypeId for Offer here>'
WITH DATA CATEGORY Geography__c AT (france__c,usa__c) AND Product__c ABOVE dsl__c
```

The following SOQL clause for Salesforce Classic uses the `Offer` article type to limit the query to all draft articles:

```
SELECT Id, Title
FROM Offer__kav
WHERE PublishStatus='Draft'
AND Language = 'en_US'
WITH DATA CATEGORY Geography__c AT (france__c,usa__c) AND Product__c ABOVE dsl__c
```

The following SOQL clause uses KnowledgeArticleVersion to query the IDs of all archived versions of a particular article:

```
SELECT Id
FROM KnowledgeArticleVersion
WHERE PublishStatus='Archived'
AND IsLatestVersion=false
AND KnowledgeArticleId='kA1D00000001PQ6KAM'
```

## SOQL and SOSL with KnowledgeArticleVersion

- Filter on a single value of `PublishStatus` for best results. To find all versions of each article, omit the `PublishStatus` filter, but do filter on one or more master key IDs. To retrieve all archived versions for a given article, specify a SOQL filter where `IsLatestVersion` is `false`.
- In API version 46.0 and earlier, queries without a filter on `PublishStatus` return published articles by default. In API version 47.0 and later, draft, published, and archived articles are returned when Lightning Knowledge is enabled.
- To support security, only users with the “View Draft Articles” permission see articles whose `PublishStatus` value is `Draft`. Similarly, only users with the “View Archived Articles” permission see articles whose `PublishStatus` value is `Archived`
- Archived article versions are stored in the `Knowledge__kav` object. To query archived article versions, specify the article `Id` and set `IsLatestVersion='0'`.
- You can’t use binding variables in Apex SOQL statements with KnowledgeArticleVersion objects. For example, the following SOQL statement causes a compilation error.
  ```
  final String PUBLISH_STATUS_ONLINE = 'Online';
  List<Knowledge__kav> articles = [ 
  SELECT Id FROM Knowledge__kav 
  WHERE PublishStatus = :PUBLISH_STATUS_ONLINE 
  ];
  ```
  Instead, use dynamic SOQL as follows. See [Dynamic SOQL](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dynamic_soql.htm) in Apex Developer Guide.
  ```
  final String PUBLISH_STATUS_ONLINE = 'Online'; 
  final String q = 'SELECT Id, PublishStatus FROM Knowledge__kav 
  WHERE PublishStatus = :PUBLISH_STATUS_ONLINE';
  List<Knowledge__kav> articles = Database.query(q);
  ```

## Other Usage for SOQL and SOSL with KnowledgeArticleVersion

To expose the *migrated_to_from_id* on **KnowledgeArticle** and **KnowledgeArticleVersion** to the sObject API: expose **MigratedToFromArticleVersion** in **KnowledgeArticleVersion**.

- For SOQL:
  - To filter by **MigratedToFromArticleVersion**, remove any other filters.
  - When filtering by **MigratedToFromArticleVersion**, use the '=' or 'IN' operator.
  - When filtering by **MigratedToFromArticleVersion**, the value can't be null or empty.
- SOSL doesn’t support **MigratedToFromArticleVersion**.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [KnowledgeArticleVersionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-knowledgearticleversionhistory.md)

