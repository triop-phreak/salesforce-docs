---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95480c96d2cce978b2e5fe12bee81372e538dc224401c08fb0969240a261e685
title: Electronic Media DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-electronicmediadmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-electronicmediadmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e986e8dbc3ce2a48bbc749b0e215356094492b629b03705e9201d46171856b9
products:
  - Data 360
---
# Electronic Media DMO

The Electronic Media DMO represents media files such as images, videos, audio files, documents, and other multimedia content that can be distributed to multiple channels. This content includes draft and published versions and variations for different languages, devices, or audience segments.

## Object Properties

**Object API Name:** `ssot__ElectronicMedia__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **DigitalContentSpaceId** has a FOREIGNKEY relationship with the [Digital Content Space DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentspacedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentCategory](#contentcategory)
- [ContentKey](#contentkey)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DigitalContentSpaceId](#digitalcontentspaceid)
- [ElectronicMediaFormat](#electronicmediaformat)
- [ElectronicMediaType](#electronicmediatype)
- [FileType](#filetype)
- [Id](#id)
- [ImageAlternateText](#imagealternatetext)
- [ImageTitle](#imagetitle)
- [ImageURL](#imageurl)
- [ImageViewType](#imageviewtype)
- [InternalOrganizationId](#internalorganizationid)
- [IsPrimary](#isprimary)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_DigitalContentSpaceId](#kq_digitalcontentspaceid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [Language](#language)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [MediaUrl](#mediaurl)
- [Name](#name)
- [ProviderName](#providername)
- [PublishStatus](#publishstatus)
- [TitleName](#titlename)
- [TypeId](#typeid)
- [UrlName](#urlname)
- [VariantKey](#variantkey)
- [VariantType](#varianttype)
- [VersionNumber](#versionnumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentCategory

- **Field API Name:** `ssot__ContentCategory__c`
- **Data Type:** TEXT
- **Description:** The electronic media category classification, such as "politics," "economics," or "sports."

### ContentKey

- **Field API Name:** `ContentKey__c`
- **Data Type:** TEXT
- **Description:** A unique identifier assigned at media creation that persists across all versions, variants, and environments and is used for content to media relationships, tracking, and migration.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who created the media.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the media was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** The electronic media description, which helps identify and organize its content and purpose.

### DigitalContentSpaceId

- **Field API Name:** `DigitalContentSpaceId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the digital content space, for example the CMS workspace that contains the media.

### ElectronicMediaFormat

- **Field API Name:** `ElectronicMediaFormat__c`
- **Data Type:** TEXT
- **Description:** The MIME type of the file, such as image/jpeg, video/mp4, or application/pdf. This type is the standardized content type for browsers, applications, and APIs to interpret and handle the file.

### ElectronicMediaType

- **Field API Name:** `ssot__ElectronicMediaType__c`
- **Data Type:** TEXT
- **Description:** The electronic media classification type, such as text, audio, video, or image.

### FileType

- **Field API Name:** `FileType__c`
- **Data Type:** TEXT
- **Description:** The format or extension of the file, such as jpg, mp4, or pdf. This type indicates how a file is stored, processed, and displayed.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier used as the primary key for the Electronic Media DMO.

### ImageAlternateText

- **Field API Name:** `ssot__ImageAlternateText__c`
- **Data Type:** TEXT
- **Description:** The alternate text for an image, which describes the image. This text is important for accessibility and search engine optimization.

### ImageTitle

- **Field API Name:** `ssot__ImageTitle__c`
- **Data Type:** TEXT
- **Description:** The title of the image.

### ImageURL

- **Field API Name:** `ssot__ImageURL__c`
- **Data Type:** TEXT
- **Description:** The URL of the image. We recommend using the MediaUrl field for all media types, including images.

### ImageViewType

- **Field API Name:** `ssot__ImageViewType__c`
- **Data Type:** TEXT
- **Description:** The view type classification of an image. This classification can indicate image size (small or large), usage purpose (swatch or thumbnail), and other classifications.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsPrimary

- **Field API Name:** `IsPrimary__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the variant is the primary variant. The primary variant is the source of truth for derivative variants.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_DigitalContentSpaceId

- **Field API Name:** `KQ_DigitalContentSpaceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DigitalContentSpaceId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### Language

- **Field API Name:** `Language__c`
- **Data Type:** TEXT
- **Description:** The language or locale of a content variant, for example, en_US, es, or ja_JP.

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who last modified the media.

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified the media.

### MediaUrl

- **Field API Name:** `ssot__MediaUrl__c`
- **Data Type:** TEXT
- **Description:** The URL of the media file.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name or title of the electronic media.

### ProviderName

- **Field API Name:** `ssot__ProviderName__c`
- **Data Type:** TEXT
- **Description:** The name of the service or company providing the media.

### PublishStatus

- **Field API Name:** `PublishStatus__c`
- **Data Type:** TEXT
- **Description:** The state of the media's editorial workflow, such as Draft, Published, or Revised. In Salesforce CMS, only published content is available to a CMS channel.

### TitleName

- **Field API Name:** `ssot__TitleName__c`
- **Data Type:** TEXT
- **Description:** A subtitle or extra descriptive information about the electronic media title.

### TypeId

- **Field API Name:** `ssot__TypeId__c`
- **Data Type:** TEXT
- **Description:** Deprecated.

### UrlName

- **Field API Name:** `UrlName__c`
- **Data Type:** TEXT
- **Description:** An identifier used in content routing and SEO-friendly URLs, such as "summer-2026-campaign."

### VariantKey

- **Field API Name:** `VariantKey__c`
- **Data Type:** TEXT
- **Description:** An identifier that combines the variant type and language, for example, s-en_US or t-es.

### VariantType

- **Field API Name:** `VariantType__c`
- **Data Type:** TEXT
- **Description:** The type of variant, such as "standard," "mobile," "tablet," or "variation." This field enables adapting content for languages, devices, and audience segments.

### VersionNumber

- **Field API Name:** `VersionNumber__c`
- **Data Type:** TEXT
- **Description:** A version identifier that tracks media changes over time and enables version history.
