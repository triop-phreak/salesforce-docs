---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 003a5d70b13c00003f92331e413dbd00e05162066c85be8dc93a9b300b71de1d
title: Digital Content DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-digitalcontentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b6380f888dd697a489810e38bf0594488ec076d27a5d999722957c21555b084
products:
  - Data 360
---
# Digital Content DMO

The Digital Content DMO represents digital content, such as emails, templates, landing pages, news content, blogs, and more that can be distributed to multiple channels. This content includes draft and published versions and variations for different languages, devices, or audience segments.

## Object Properties

**Object API Name:** `ssot__DigitalContent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **DigitalContentSpaceId** has a FOREIGNKEY relationship with the [Digital Content Space DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentspacedmo-dmo.md) `Id` field.
- **TemplateId** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentKey](#contentkey)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalContentSpaceId](#digitalcontentspaceid)
- [DigitalContentType](#digitalcontenttype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsManaged](#ismanaged)
- [IsPrimary](#isprimary)
- [IsTemplate](#istemplate)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_DigitalContentSpaceId](#kq_digitalcontentspaceid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_TemplateId](#kq_templateid)
- [Language](#language)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [PublishStatus](#publishstatus)
- [TemplateId](#templateid)
- [UrlName](#urlname)
- [VariantKey](#variantkey)
- [VariantType](#varianttype)
- [VersionNumber](#versionnumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentKey

- **Field API Name:** `ContentKey__c`
- **Data Type:** TEXT
- **Description:** A unique identifier assigned at content creation that persists across all versions, variants, and environments and is used for content to media relationships, tracking, and migration.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who created the content.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the content was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DigitalContentSpaceId

- **Field API Name:** `DigitalContentSpaceId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the digital content space, for example the CMS workspace that contains the content.

### DigitalContentType

- **Field API Name:** `ssot__DigitalContentType__c`
- **Data Type:** TEXT
- **Description:** The classification type of the digital content, such as news, email, or landing page.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier used as the primary key for the Digital Content DMO.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsManaged

- **Field API Name:** `ssot__IsManaged__c`
- **Data Type:** BOOLEAN
- **Description:** An indicator if the content is managed by Salesforce.

### IsPrimary

- **Field API Name:** `IsPrimary__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the variant is the primary variant. The primary variant is the source of truth for derivative variants.

### IsTemplate

- **Field API Name:** `ssot__IsTemplate__c`
- **Data Type:** BOOLEAN
- **Description:** An indicator if the content is a template.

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

### KQ_TemplateId

- **Field API Name:** `KQ_TemplateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TemplateId

### Language

- **Field API Name:** `Language__c`
- **Data Type:** TEXT
- **Description:** The language or locale of a content variant, such as en_US, es, or ja_JP.

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who most recently changed the content.

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified the content.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name or title of the digital content.

### PublishStatus

- **Field API Name:** `PublishStatus__c`
- **Data Type:** TEXT
- **Description:** The state of the digital content's editorial workflow, such as Draft, Published, or Revised. In Salesforce CMS, only published content is available to a CMS channel.

### TemplateId

- **Field API Name:** `ssot__TemplateId__c`
- **Data Type:** TEXT
- **Description:** A reference ID for the digital content template that the content was created from, if it was created from a template.

### UrlName

- **Field API Name:** `UrlName__c`
- **Data Type:** TEXT
- **Description:** An identifier used in content routing and SEO-friendly URLs, such as "summer-2026-campaign."

### VariantKey

- **Field API Name:** `VariantKey__c`
- **Data Type:** TEXT
- **Description:** An identifier that combines the variant type and language, for example, "s-en_US" or "t-es."

### VariantType

- **Field API Name:** `VariantType__c`
- **Data Type:** TEXT
- **Description:** The type of variant, such as "standard," "mobile," or "tablet." This field enables adapting content for languages, devices, and audience segments.

### VersionNumber

- **Field API Name:** `VersionNumber__c`
- **Data Type:** TEXT
- **Description:** A version identifier that tracks content changes over time and enables version history.
