---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6590193a0b21a15dc17a86b4b0a13c25ff395582b56bda1bac3fb32b868bf416
title: Knowledge Article Version DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-knowledgearticleversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-knowledgearticleversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1bdb7b3375f4434247e0bfbd412db23bd63a7b890f6413bc2ae5b3588c534fd
products:
  - Data 360
---
# Knowledge Article Version DMO

## Object Properties

**Object API Name:** `ssot__KnowledgeArticleVersion__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **KnowledgeArticleId** has a FOREIGNKEY relationship with the [Knowledge Article DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-knowledgearticledmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **MasterVersionId** has a FOREIGNKEY relationship with the [Knowledge Article Version DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-knowledgearticleversiondmo-dmo.md) `Id` field.


## Fields

- [ArticleContentText](#articlecontenttext)
- [ArticleNumber](#articlenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [ExternalURL](#externalurl)
- [FirstPublishedDateTime](#firstpublisheddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsExternalData](#isexternaldata)
- [IsLatestVersion](#islatestversion)
- [IsPrimaryLanguage](#isprimarylanguage)
- [IsVisibleInApp](#isvisibleinapp)
- [IsVisibleInPublicKnowledgeBase](#isvisibleinpublicknowledgebase)
- [IsVisibleToCustomer](#isvisibletocustomer)
- [IsVisibleToPartner](#isvisibletopartner)
- [KnowledgeArticleId](#knowledgearticleid)
- [KnowledgePublicationStatus](#knowledgepublicationstatus)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_KnowledgeArticleId](#kq_knowledgearticleid)
- [KQ_MasterVersionId](#kq_masterversionid)
- [Language](#language)
- [LastModifiedDate](#lastmodifieddate)
- [MasterVersionId](#masterversionid)
- [Name](#name)
- [NextReviewDateTime](#nextreviewdatetime)
- [PrimaryLanguage](#primarylanguage)
- [RecordType](#recordtype)
- [URL](#url)
- [VersionNumber](#versionnumber)

### ArticleContentText

- **Field API Name:** `ssot__ArticleContentText__c`
- **Data Type:** TEXT
- **Description:** The subject matter of the article version.

### ArticleNumber

- **Field API Name:** `ssot__ArticleNumber__c`
- **Data Type:** TEXT
- **Description:** The unique number automatically assigned to the article when it's created. You can't change the format or value for this field.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Summary of the article. Maximum size is 1000 characters.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** The corresponding record Id from an external data source system.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** Corresponding record Id from external data source system.

### ExternalURL

- **Field API Name:** `ssot__ExternalURL__c`
- **Data Type:** TEXT
- **Description:** An external web address where the article version content is stored.

### FirstPublishedDateTime

- **Field API Name:** `ssot__FirstPublishedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the first published date time.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this KnowledgeArticleVersion record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsExternalData

- **Field API Name:** `ssot__IsExternalData__c`
- **Data Type:** TEXT
- **Description:** Indicate if it is from external system.

### IsLatestVersion

- **Field API Name:** `ssot__IsLatestVersion__c`
- **Data Type:** TEXT
- **Description:** Whether the article is the most current version. (true) or not (false). This field can betrueon the online or published version, a draft version in the primary language, a draft version in a translation, and the latest archived version. However, you can’t filter by (PublishState=’Online’) and (IsLatestVersion=false) because the online version is also the latest version. This field is available in API version 24.0 and later.

### IsPrimaryLanguage

- **Field API Name:** `ssot__IsPrimaryLanguage__c`
- **Data Type:** TEXT
- **Description:** Whether the article has one or more translations associated with it (true) or not (false).

### IsVisibleInApp

- **Field API Name:** `ssot__IsVisibleInApp__c`
- **Data Type:** TEXT
- **Description:** Required. Indicates the article is visible in the Articles tab (true) or not                                                                                                 (false).

### IsVisibleInPublicKnowledgeBase

- **Field API Name:** `ssot__IsVisibleInPublicKnowledgeBase__c`
- **Data Type:** TEXT
- **Description:** Required. Whether the article is visible in the public knowledge base (true) or not (false).

### IsVisibleToCustomer

- **Field API Name:** `ssot__IsVisibleToCustomer__c`
- **Data Type:** TEXT
- **Description:** Required. Whether the article is visible in the Customer Portal (true) or not (false).

### IsVisibleToPartner

- **Field API Name:** `ssot__IsVisibleToPartner__c`
- **Data Type:** TEXT
- **Description:** Required. Whether the article is visible in the partner portal (true) or not (false).

### KnowledgeArticleId

- **Field API Name:** `ssot__KnowledgeArticleId__c`
- **Data Type:** TEXT
- **Description:** The ID of the article independent from its version. The value for this field is retrieved from the ID field of the KnowledgeArticle object.

### KnowledgePublicationStatus

- **Field API Name:** `ssot__KnowledgePublicationStatus__c`
- **Data Type:** TEXT
- **Description:** The publication status for the article, such as Draft, Online, and Archived. A user must have the Manage Articles permission enabled to use Online. Article queries and searches in SOQL or SOSL require that you specify either the PublishStatus or the Id field in the WHERE clause. You can search for only one publication status per article type in a single SOSL query. When searching for articles with a PublishStatus of Archived, also check that IsLatestVersion equals false in your WHERE clause. Maximum size is 15 characters.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_KnowledgeArticleId

- **Field API Name:** `KQ_KnowledgeArticleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for KnowledgeArticleId

### KQ_MasterVersionId

- **Field API Name:** `KQ_MasterVersionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MasterVersionId

### Language

- **Field API Name:** `ssot__Language__c`
- **Data Type:** TEXT
- **Description:** The language that the article is written in, such as French or Chinese (Traditional). Querying or searching articles in SOSL requires that you specify the Language field in the WHERE clause. The language must be the same for all article types. Before API version 47.0, you must include the Language field to filter queries on Knowledge article versions. In API version 47.0 and later, you can filter queries on Knowledge article versions with or without Language depending on what you're querying.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### MasterVersionId

- **Field API Name:** `ssot__MasterVersionId__c`
- **Data Type:** TEXT
- **Description:** The ID of the source article, if the article is the translation of a source article. Only accessible if your knowledge base supports multiple languages.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. Article's title. Maximum size is 255 characters.

### NextReviewDateTime

- **Field API Name:** `ssot__NextReviewDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the next review date time.

### PrimaryLanguage

- **Field API Name:** `ssot__PrimaryLanguage__c`
- **Data Type:** TEXT
- **Description:** Primary Language of the Article.

### RecordType

- **Field API Name:** `ssot__RecordType__c`
- **Data Type:** TEXT
- **Description:** Represents a record type, which is a means by which customers can define subtypes of an entity with special page layouts.

### URL

- **Field API Name:** `ssot__URL__c`
- **Data Type:** TEXT
- **Description:** Required. The article's URL. Can contain alphanumeric characters and hyphens but can't begin or end with a hyphen. This value must be unique regardless of context. For example, a unique value allows you to get expected results when running an Apex test with SeeAllData set to false. UrlName is case-sensitive. Maximum size is 255 characters.

### VersionNumber

- **Field API Name:** `ssot__VersionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number assigned to a version of an article.
