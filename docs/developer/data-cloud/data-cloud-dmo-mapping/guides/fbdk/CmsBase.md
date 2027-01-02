---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54c908e387958c7b995e3f5e46be7fcaea753f19dd4d9893fb4fc891cb2f0b33
title: CMS Base
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/fbdk/CmsBase.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/CmsBase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02cc99cc132317c7b5620e9ddba37b2e21f20010df6674965f1990b7cb520495
products:
  - Data 360
---
# CMS Base

Deploy this data kit to bring Salesforce CMS content metadata into Data 360 and enable intelligent content discovery.

**Version:** 2.0

## What's Included in This Data Bundle

This data bundle includes the following components:


**Data Transforms**

- **[Content Taxonomy Term Expanded Transform](#content-taxonomy-term-expanded-transform-data-transform)**
- **[Managed Content Delivery Transform](#managed-content-delivery-transform-data-transform)**
- **[Managed Content Relationship Transform](#managed-content-relationship-transform-data-transform)**
- **[Managed Content Transform](#managed-content-transform-data-transform)**
- **[Managed Content Variant Delivery Transform](#managed-content-variant-delivery-transform-data-transform)**
- **[Managed Content Variant Transform](#managed-content-variant-transform-data-transform)**

**Stream Bundles**

- **[CMS Content Bundle](#cms-content-bundle-stream-bundle)**
- **[Content Taxonomy Bundle](#content-taxonomy-bundle-stream-bundle)**

**Data Source Objects**

- **[Digital Content DLO](#digital-content-dlo-data-source-object)**
- **[Digital Content Delivery DLO](#digital-content-delivery-dlo-data-source-object)**
- **[Digital Content Electronic Media DLO](#digital-content-electronic-media-dlo-data-source-object)**
- **[Digital Content Relationship DLO](#digital-content-relationship-dlo-data-source-object)**
- **[Digital Content Variant DLO](#digital-content-variant-dlo-data-source-object)**
- **[Digital Content Variant Delivery DLO](#digital-content-variant-delivery-dlo-data-source-object)**
- **[Electronic Media DLO](#electronic-media-dlo-data-source-object)**
- **[Electronic Media Delivery DLO](#electronic-media-delivery-dlo-data-source-object)**
- **[Electronic Media Variant DLO](#electronic-media-variant-dlo-data-source-object)**
- **[Electronic Media Variant Delivery DLO](#electronic-media-variant-delivery-dlo-data-source-object)**

## Managed Content Transform Data Transform

**Name:** ManagedContentTransform

**Label:** Managed Content Transform

**Version:** 1

**Field Mappings:**
| Source Field | Target Field |
|--------------|--------------|
| LastModifiedDate__c | LastModifiedDate__c |
| TemplateId__c | TemplateId__c |
| AuthoredManagedContentSpaceId__c | AuthoredManagedContentSpaceId__c |
| IsTemplate__c | IsTemplate__c |
| PrimaryLanguage__c | PrimaryLanguage__c |
| LastModifiedById__c | LastModifiedById__c |
| IsMedia__c | IsMedia__c |
| IsDeleted__c | IsDeleted__c |
| CreatedDate__c | CreatedDate__c |
| ApiName__c | ApiName__c |
| ContentKey__c | ContentKey__c |
| DataSpaceId__c | DataSpaceId__c |
| CreatedById__c | CreatedById__c |
| ExternalId__c | ExternalId__c |
| ContentTypeFullyQualifiedName__c | ContentTypeFullyQualifiedName__c |
| Id__c | Id__c |
| Name__c | Name__c |
| SystemModstamp__c | SystemModstamp__c |
| SfdcOrganizationId__c | SfdcOrganizationId__c |
| cdp_sys_SourceVersion__c | cdp_sys_SourceVersion__c |
| IsTemplateBoolean__c | IsTemplateBoolean__c |

**Source Object:** ManagedContentTransform

**Source Object Developer Name:** ManagedContentTransform

**Data Cloud Component Type:** MktDataTransform

## Managed Content Variant Delivery Transform Data Transform

**Name:** ManagedContentVariantDeliveryTransform

**Label:** Managed Content Variant Delivery Transform

**Version:** 1

**Field Mappings:**
| Source Field | Target Field |
|--------------|--------------|
| LastModifiedDate__c | LastModifiedDate__c |
| SystemModstamp__c | SystemModstamp__c |
| CreatedById__c | CreatedById__c |
| IsMedia__c | IsMedia__c |
| ContentTypeFullyQualifiedName__c | ContentTypeFullyQualifiedName__c |
| Language__c | Language__c |
| UrlName__c | UrlName__c |
| VariantKey__c | VariantKey__c |
| IsPrimary__c | IsPrimary__c |
| LastModifiedById__c | LastModifiedById__c |
| IsDeleted__c | IsDeleted__c |
| CreatedDate__c | CreatedDate__c |
| DataSpaceId__c | DataSpaceId__c |
| UrlValue__c | UrlValue__c |
| AltText__c | AltText__c |
| VersionNumber__c | VersionNumber__c |
| ManagedContentSpaceId__c | ManagedContentSpaceId__c |
| VariantType__c | VariantType__c |
| Id__c | Id__c |
| Name__c | Name__c |
| ContentKey__c | ContentKey__c |
| AltBodyMimeType__c | AltBodyMimeType__c |
| SfdcOrganizationId__c | SfdcOrganizationId__c |
| cdp_sys_SourceVersion__c | cdp_sys_SourceVersion__c |
| IsPrimaryVariantBoolean__c | IsPrimaryVariantBoolean__c |

**Source Object:** ManagedContentVariantDeliveryTransform

**Source Object Developer Name:** ManagedContentVariantDeliveryTransform

**Data Cloud Component Type:** MktDataTransform

## Managed Content Delivery Transform Data Transform

**Name:** ManagedContentDeliveryTransform

**Label:** Managed Content Delivery Transform

**Version:** 1

**Field Mappings:**
| Source Field | Target Field |
|--------------|--------------|
| SystemModstamp__c | SystemModstamp__c |
| IsTemplate__c | IsTemplate__c |
| CreatedById__c | CreatedById__c |
| DataSpaceId__c | DataSpaceId__c |
| Name__c | Name__c |
| LastModifiedDate__c | LastModifiedDate__c |
| ContentTypeFullyQualifiedName__c | ContentTypeFullyQualifiedName__c |
| IsMedia__c | IsMedia__c |
| CreatedDate__c | CreatedDate__c |
| SfdcOrganizationId__c | SfdcOrganizationId__c |
| LastModifiedById__c | LastModifiedById__c |
| TemplateId__c | TemplateId__c |
| IsDeleted__c | IsDeleted__c |
| Id__c | Id__c |
| ContentKey__c | ContentKey__c |
| PrimaryLanguage__c | PrimaryLanguage__c |
| cdp_sys_SourceVersion__c | cdp_sys_SourceVersion__c |
| IsTemplateBoolean__c | IsTemplateBoolean__c |

**Source Object:** ManagedContentDeliveryTransform

**Source Object Developer Name:** ManagedContentDeliveryTransform

**Data Cloud Component Type:** MktDataTransform

## Managed Content Variant Transform Data Transform

**Name:** ManagedContentVariantTransform

**Label:** Managed Content Variant Transform

**Version:** 1

**Field Mappings:**
| Source Field | Target Field |
|--------------|--------------|
| UrlName__c | UrlName__c |
| IsDeleted__c | IsDeleted__c |
| LastModifiedById__c | LastModifiedById__c |
| IsPublished__c | IsPublished__c |
| DataSpaceId__c | DataSpaceId__c |
| VariantType__c | VariantType__c |
| VersionNumber__c | VersionNumber__c |
| CreatedDate__c | CreatedDate__c |
| IsPrimary__c | IsPrimary__c |
| ManagedContentSpaceId__c | ManagedContentSpaceId__c |
| SystemModstamp__c | SystemModstamp__c |
| SfdcOrganizationId__c | SfdcOrganizationId__c |
| LastModifiedDate__c | LastModifiedDate__c |
| ContentTypeFullyQualifiedName__c | ContentTypeFullyQualifiedName__c |
| AltBodyMimeType__c | AltBodyMimeType__c |
| AltText__c | AltText__c |
| ManagedContentId__c | ManagedContentId__c |
| IsReady__c | IsReady__c |
| ManagedContentVariantStatus__c | ManagedContentVariantStatus__c |
| CreatedById__c | CreatedById__c |
| IsMedia__c | IsMedia__c |
| HasLocks__c | HasLocks__c |
| UrlValue__c | UrlValue__c |
| Name__c | Name__c |
| ManagedContentKey__c | ManagedContentKey__c |
| Language__c | Language__c |
| VariantKey__c | VariantKey__c |
| Id__c | Id__c |
| cdp_sys_SourceVersion__c | cdp_sys_SourceVersion__c |
| IsPrimaryVariantBoolean__c | IsPrimaryVariantBoolean__c |

**Source Object:** ManagedContentVariantTransform

**Source Object Developer Name:** ManagedContentVariantTransform

**Data Cloud Component Type:** MktDataTransform

## Managed Content Relationship Transform Data Transform

**Name:** ManagedContentRelationshipTransform

**Label:** Managed Content Relationship Transform

**Version:** 1

**Field Mappings:**
| Source Field | Target Field |
|--------------|--------------|
| LastModifiedDate__c | LastModifiedDate__c |
| IsDeleted__c | IsDeleted__c |
| SystemModstamp__c | SystemModstamp__c |
| LinkedEntityEnumOrId__c | LinkedEntityEnumOrId__c |
| CreatedDate__c | CreatedDate__c |
| SfdcOrganizationId__c | SfdcOrganizationId__c |
| LastModifiedById__c | LastModifiedById__c |
| Id__c | Id__c |
| Contributor__c | Contributor__c |
| LinkType__c | LinkType__c |
| CreatedById__c | CreatedById__c |
| IsMedia__c | IsMedia__c |
| cdp_sys_SourceVersion__c | cdp_sys_SourceVersion__c |
| DataSpaceId__c | DataSpaceId__c |

**Source Object:** ManagedContentRelationshipTransform

**Source Object Developer Name:** ManagedContentRelationshipTransform

**Data Cloud Component Type:** MktDataTransform

## Content Taxonomy Term Expanded Transform Data Transform

**Name:** ContentTaxonomyTermExpandedTransform

**Label:** Content Taxonomy Term Expanded Transform

**Version:** 1

**Field Mappings:**
| Source Field | Target Field |
|--------------|--------------|
| Id__c | Id__c |
| ContentTaxonomyTermName__c | ContentTaxonomyTermName__c |
| Ancestors__c | Ancestors__c |
| Custom_KQ__c | KQ_Custom_KQ__c |
| Description__c | Description__c |

**Source Object:** ContentTaxonomyTermExpandedTransform

**Source Object Developer Name:** ContentTaxonomyTermExpandedTransform

**Data Cloud Component Type:** MktDataTransform

## CMS Content Bundle Stream Bundle

**Data Platform:** Salesforce_Sales_and_Service_Cloud

**Label:** CMS Content Bundle

**Name:** CmsContentBundle

**Description:** Get a unified view of your CMS content with preconfigured data streams.

### ManagedContentChannel Data Stream Template

**Name:** ManagedContentChannel

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ManagedContentChannel

##### DMO Mapping

**DMO Name:** DigitalContentChannelDmo

### ManagedContentSpaceChannel Data Stream Template

**Name:** ManagedContentSpaceChannel

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ManagedContentSpaceChannel

##### DMO Mapping

**DMO Name:** DigitalContentSpaceChannelDmo

### ManagedContentSpace Data Stream Template

**Name:** ManagedContentSpace

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ManagedContentSpace

##### DMO Mapping

**DMO Name:** DigitalContentSpaceDmo

### ManagedContentChannelStatus Data Stream Template

**Name:** ManagedContentChannelStatus

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ManagedContentChannelStatus

##### DMO Mapping

**DMO Name:** DigitalContentPublishChannelDmo

##### Field Set Extension

###### Digital Content ID Data Source Field

**Name:** DigitalContentId

**Label:** Digital Content ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** DigitalContentId

**Field Formula:** IF(sourceField['IsMedia'] == "false", sourceField['DeliveryId'], "")

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

###### Electronic Media ID Data Source Field

**Name:** ElectronicMediaId

**Label:** Electronic Media ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ElectronicMediaId

**Field Formula:** IF(sourceField['IsMedia'] == "true", sourceField['DeliveryId'], "")

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

### ManagedContentDelivery Data Stream Template

**Name:** ManagedContentDelivery

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ManagedContentDelivery

##### Field Set Extension

###### Is Template Boolean Data Source Field

**Name:** IsTemplateBoolean

**Label:** Is Template Boolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsTemplateBoolean

**Field Formula:** IF(sourceField['IsTemplate'] == 1, true, false)

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

### ManagedContentLink2 Data Stream Template

**Name:** ManagedContentLink2

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ManagedContentLink2

### ManagedContentVariantDelivery Data Stream Template

**Name:** ManagedContentVariantDelivery

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ManagedContentVariantDelivery

##### Field Set Extension

###### Is Primary Variant Boolean Data Source Field

**Name:** IsPrimaryVariantBoolean

**Label:** Is Primary Variant Boolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsPrimaryVariantBoolean

**Field Formula:** IF(sourceField['IsPrimary'] == 'true', true, false)

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

### ManagedContentVariant Data Stream Template

**Name:** ManagedContentVariant

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ManagedContentVariant

##### Field Set Extension

###### Is Primary Variant Boolean Data Source Field

**Name:** IsPrimaryVariantBoolean

**Label:** Is Primary Variant Boolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsPrimaryVariantBoolean

**Field Formula:** IF(sourceField['IsPrimary'] == "true", true, false)

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

### ManagedContent Data Stream Template

**Name:** ManagedContent

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ManagedContent

##### Field Set Extension

###### Is Template Boolean Data Source Field

**Name:** IsTemplateBoolean

**Label:** Is Template Boolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsTemplateBoolean

**Field Formula:** IF(sourceField['IsTemplate'] == 1, true, false)

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

## Content Taxonomy Bundle Stream Bundle

**Data Platform:** Salesforce_Sales_and_Service_Cloud

**Label:** Content Taxonomy Bundle

**Name:** ContentTaxonomyBundle

**Description:** Get a unified view of your content taxonomy with preconfigured data streams.

### ContentTaxonomyModel Data Stream Template

**Name:** ContentTaxonomyModel

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ContentTaxonomyModel

##### DMO Mapping

**DMO Name:** ContentTaxonomyModelDmo

### ContentTaxonomyRelatedTerm Data Stream Template

**Name:** ContentTaxonomyRelatedTerm

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ContentTaxonomyRelatedTerm

##### DMO Mapping

**DMO Name:** ContentTaxonomyRelatedTermDmo

### ContentTaxonomyTermRelatedTerm Data Stream Template

**Name:** ContentTaxonomyTermRelatedTerm

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ContentTaxonomyTermRelatedTerm

##### DMO Mapping

**DMO Name:** ContentTaxonomyTermRelationshipDmo

### ContentTaxonomyTermRelationshipType Data Stream Template

**Name:** ContentTaxonomyTermRelationshipType

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ContentTaxonomyTermRelationshipType

##### DMO Mapping

**DMO Name:** ContentTaxonomyTermRelTypeDmo

### ContentTaxonomyTerm Data Stream Template

**Name:** ContentTaxonomyTerm

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ContentTaxonomyTerm

##### DMO Mapping

**DMO Name:** ContentTaxonomyTermDmo

### ContentTaxonomy Data Stream Template

**Name:** ContentTaxonomy

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ContentTaxonomy

##### DMO Mapping

**DMO Name:** ContentTaxonomyDmo

### ContentTaxonomyTermRelatedObject Data Stream Template

**Name:** ContentTaxonomyTermRelatedObject

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

**Full Refresh Interval Days:** NONE

#### Data Source Object

**Source Object:** ContentTaxonomyTermRelatedObject

##### DMO Mapping

**DMO Name:** ContentTaxonomyTermRelObjectDmo

##### Field Set Extension

###### Digital Content ID Data Source Field

**Name:** DigitalContentId

**Label:** Digital Content ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** DigitalContentId

**Field Formula:** IF(sourceField['IsMedia'] == "false", sourceField['ReferenceObjectId'], "")

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

###### Electronic Media ID Data Source Field

**Name:** ElectronicMediaId

**Label:** Electronic Media ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ElectronicMediaId

**Field Formula:** IF(sourceField['IsMedia'] == "true", sourceField['ReferenceObjectId'], "")

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

## Digital Content Variant Delivery DLO Data Source Object

**Name:** DigitalContentVariantDeliveryDLO

**Label:** Digital Content Variant Delivery DLO

**Version:** 1

**Object Type:** Object

**Object Category:** Related

**Source Object:** DigitalContentVariantDeliveryDLO__dll

### Alternate Body Mime Type Data Source Field

**Name:** AltBodyMimeType

**Label:** Alternate Body Mime Type

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** AltBodyMimeType

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Alternate Text Data Source Field

**Name:** AltText

**Label:** Alternate Text

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** AltText

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### cdp_sys_SourceVersion Data Source Field

**Name:** cdp_sys_SourceVersion

**Label:** cdp_sys_SourceVersion

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** cdp_sys_SourceVersion

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Content Key Data Source Field

**Name:** ContentKey

**Label:** Content Key

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentKey

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.ContentKey

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Content Type Fully Qualified Name Data Source Field

**Name:** ContentTypeFullyQualifiedName

**Label:** Content Type Fully Qualified Name

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentTypeFullyQualifiedName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DigitalContentType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created By ID Data Source Field

**Name:** CreatedById

**Label:** Created By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CreatedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.CreatedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created Date Data Source Field

**Name:** CreatedDate

**Label:** Created Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** CreatedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.CreatedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Data Source Field

**Name:** DataSource

**Label:** Data Source

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSource

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DataSourceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Object Data Source Field

**Name:** DataSourceObject

**Label:** Data Source Object

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSourceObject

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DataSourceObjectId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Space ID Data Source Field

**Name:** DataSpaceId

**Label:** Data Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** DataSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Digital Content Variant Delivery ID Data Source Field

**Name:** Id

**Label:** Digital Content Variant Delivery ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Id

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Is Primary Key:** true

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.Id

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Internal Organization Data Source Field

**Name:** InternalOrganization

**Label:** Internal Organization

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** InternalOrganization

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.InternalOrganizationId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Primary Variant Boolean Data Source Field

**Name:** IsPrimaryVariantBoolean

**Label:** Is Primary Variant Boolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsPrimaryVariantBoolean

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.IsPrimary

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Deleted Data Source Field

**Name:** IsDeleted

**Label:** Is Deleted

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsDeleted

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Media Data Source Field

**Name:** IsMedia

**Label:** Is Media

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsMedia

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Primary Variant Data Source Field

**Name:** IsPrimary

**Label:** Is Primary Variant

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsPrimary

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Language Data Source Field

**Name:** Language

**Label:** Language

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Language

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.Language

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Last Modified By ID Data Source Field

**Name:** LastModifiedById

**Label:** Last Modified By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LastModifiedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.LastModifiedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Last Modified Date Data Source Field

**Name:** LastModifiedDate

**Label:** Last Modified Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** LastModifiedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.LastModifiedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Managed Content Space ID Data Source Field

**Name:** ManagedContentSpaceId

**Label:** Managed Content Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ManagedContentSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DigitalContentSpaceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Title Data Source Field

**Name:** Name

**Label:** Title

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Name

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.NameInterfaceField

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Sfdc Organization ID Data Source Field

**Name:** SfdcOrganizationId

**Label:** Sfdc Organization ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** SfdcOrganizationId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### System Modstamp Data Source Field

**Name:** SystemModstamp

**Label:** System Modstamp

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** SystemModstamp

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Content Slug Data Source Field

**Name:** UrlName

**Label:** Content Slug

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** UrlName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.UrlName

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### URL Value Data Source Field

**Name:** UrlValue

**Label:** URL Value

**Data Type:** Url

**Definition Creation Type:** Custom

**External Name:** UrlValue

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Variant Key Data Source Field

**Name:** VariantKey

**Label:** Variant Key

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** VariantKey

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.VariantKey

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Variant Type Data Source Field

**Name:** VariantType

**Label:** Variant Type

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** VariantType

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.VariantType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Version Number Data Source Field

**Name:** VersionNumber

**Label:** Version Number

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** VersionNumber

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.VersionNumber

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Digital Content Variant Delivery DLO Data Source

**Name:** Dig

**Label:** Digital Content Variant Delivery DLO

**Prefix:** Dig

## Electronic Media Delivery DLO Data Source Object

**Name:** ElectronicMediaDeliveryDLO

**Label:** Electronic Media Delivery DLO

**Version:** 1

**Object Type:** Object

**Object Category:** Related

**Source Object:** ElectronicMediaDeliveryDLO__dll

### cdp_sys_SourceVersion Data Source Field

**Name:** cdp_sys_SourceVersion

**Label:** cdp_sys_SourceVersion

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** cdp_sys_SourceVersion

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Content Key Data Source Field

**Name:** ContentKey

**Label:** Content Key

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentKey

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.ContentKey

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Content Type Fully Qualified Name Data Source Field

**Name:** ContentTypeFullyQualifiedName

**Label:** Content Type Fully Qualified Name

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentTypeFullyQualifiedName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.ElectronicMediaType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created By ID Data Source Field

**Name:** CreatedById

**Label:** Created By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CreatedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.CreatedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created Date Data Source Field

**Name:** CreatedDate

**Label:** Created Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** CreatedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.CreatedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Data Source Field

**Name:** DataSource

**Label:** Data Source

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSource

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.DataSourceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Object Data Source Field

**Name:** DataSourceObject

**Label:** Data Source Object

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSourceObject

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.DataSourceObjectId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Space ID Data Source Field

**Name:** DataSpaceId

**Label:** Data Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** DataSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Electronic Media Delivery ID Data Source Field

**Name:** Id

**Label:** Electronic Media Delivery ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Id

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Is Primary Key:** true

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.Id

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Internal Organization Data Source Field

**Name:** InternalOrganization

**Label:** Internal Organization

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** InternalOrganization

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.InternalOrganizationId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Template Boolean Data Source Field

**Name:** IsTemplateBoolean

**Label:** Is Template Boolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsTemplateBoolean

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Deleted Data Source Field

**Name:** IsDeleted

**Label:** Is Deleted

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsDeleted

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Media Data Source Field

**Name:** IsMedia

**Label:** Is Media

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsMedia

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Template Data Source Field

**Name:** IsTemplate

**Label:** Is Template

**Data Type:** Number

**Definition Creation Type:** Custom

**External Name:** IsTemplate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Last Modified By ID Data Source Field

**Name:** LastModifiedById

**Label:** Last Modified By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LastModifiedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.LastModifiedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Last Modified Date Data Source Field

**Name:** LastModifiedDate

**Label:** Last Modified Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** LastModifiedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.LastModifiedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Title Data Source Field

**Name:** Name

**Label:** Title

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Name

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.NameInterfaceField

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Primary Language Data Source Field

**Name:** PrimaryLanguage

**Label:** Primary Language

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** PrimaryLanguage

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.Language

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Sfdc Organization ID Data Source Field

**Name:** SfdcOrganizationId

**Label:** Sfdc Organization ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** SfdcOrganizationId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### System Modstamp Data Source Field

**Name:** SystemModstamp

**Label:** System Modstamp

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** SystemModstamp

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Template Managed Content ID Data Source Field

**Name:** TemplateId

**Label:** Template Managed Content ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** TemplateId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Electronic Media Delivery DLO Data Source

**Name:** Ele

**Label:** Electronic Media Delivery DLO

**Prefix:** Ele

## Digital Content Delivery DLO Data Source Object

**Name:** DigitalContentDeliveryDLO

**Label:** Digital Content Delivery DLO

**Version:** 1

**Object Type:** Object

**Object Category:** Related

**Source Object:** DigitalContentDeliveryDLO__dll

### cdp_sys_SourceVersion Data Source Field

**Name:** cdp_sys_SourceVersion

**Label:** cdp_sys_SourceVersion

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** cdp_sys_SourceVersion

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Content Key Data Source Field

**Name:** ContentKey

**Label:** Content Key

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentKey

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.ContentKey

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Content Type Fully Qualified Name Data Source Field

**Name:** ContentTypeFullyQualifiedName

**Label:** Content Type Fully Qualified Name

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentTypeFullyQualifiedName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DigitalContentType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created By ID Data Source Field

**Name:** CreatedById

**Label:** Created By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CreatedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.CreatedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created Date Data Source Field

**Name:** CreatedDate

**Label:** Created Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** CreatedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.CreatedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Data Source Field

**Name:** DataSource

**Label:** Data Source

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSource

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DataSourceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Object Data Source Field

**Name:** DataSourceObject

**Label:** Data Source Object

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSourceObject

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DataSourceObjectId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Space ID Data Source Field

**Name:** DataSpaceId

**Label:** Data Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** DataSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Digital Content Delivery ID Data Source Field

**Name:** Id

**Label:** Digital Content Delivery ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Id

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Is Primary Key:** true

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.Id

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Internal Organization Data Source Field

**Name:** InternalOrganization

**Label:** Internal Organization

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** InternalOrganization

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.InternalOrganizationId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Template Boolean Data Source Field

**Name:** IsTemplateBoolean

**Label:** Is Template Boolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsTemplateBoolean

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.IsTemplate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Deleted Data Source Field

**Name:** IsDeleted

**Label:** Is Deleted

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsDeleted

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Media Data Source Field

**Name:** IsMedia

**Label:** Is Media

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsMedia

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Template Data Source Field

**Name:** IsTemplate

**Label:** Is Template

**Data Type:** Number

**Definition Creation Type:** Custom

**External Name:** IsTemplate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Last Modified By ID Data Source Field

**Name:** LastModifiedById

**Label:** Last Modified By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LastModifiedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.LastModifiedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Last Modified Date Data Source Field

**Name:** LastModifiedDate

**Label:** Last Modified Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** LastModifiedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.LastModifiedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Title Data Source Field

**Name:** Name

**Label:** Title

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Name

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.NameInterfaceField

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Primary Language Data Source Field

**Name:** PrimaryLanguage

**Label:** Primary Language

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** PrimaryLanguage

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.Language

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Sfdc Organization ID Data Source Field

**Name:** SfdcOrganizationId

**Label:** Sfdc Organization ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** SfdcOrganizationId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### System Modstamp Data Source Field

**Name:** SystemModstamp

**Label:** System Modstamp

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** SystemModstamp

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Template Managed Content ID Data Source Field

**Name:** TemplateId

**Label:** Template Managed Content ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** TemplateId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.TemplateId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Digital Content Delivery DLO Data Source

**Name:** Dig

**Label:** Digital Content Delivery DLO

**Prefix:** Dig

## Electronic Media Variant Delivery DLO Data Source Object

**Name:** ElectronicMediaVariantDeliveryDLO

**Label:** Electronic Media Variant Delivery DLO

**Version:** 1

**Object Type:** Object

**Object Category:** Related

**Source Object:** ElectronicMediaVariantDeliveryDLO__dll

### Alternate Body Mime Type Data Source Field

**Name:** AltBodyMimeType

**Label:** Alternate Body Mime Type

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** AltBodyMimeType

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.ElectronicMediaFormat

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Alternate Text Data Source Field

**Name:** AltText

**Label:** Alternate Text

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** AltText

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.Description

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### cdp_sys_SourceVersion Data Source Field

**Name:** cdp_sys_SourceVersion

**Label:** cdp_sys_SourceVersion

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** cdp_sys_SourceVersion

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Content Key Data Source Field

**Name:** ContentKey

**Label:** Content Key

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentKey

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.ContentKey

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Content Type Fully Qualified Name Data Source Field

**Name:** ContentTypeFullyQualifiedName

**Label:** Content Type Fully Qualified Name

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentTypeFullyQualifiedName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.ElectronicMediaType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created By ID Data Source Field

**Name:** CreatedById

**Label:** Created By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CreatedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.CreatedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created Date Data Source Field

**Name:** CreatedDate

**Label:** Created Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** CreatedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.CreatedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Data Source Field

**Name:** DataSource

**Label:** Data Source

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSource

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.DataSourceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Object Data Source Field

**Name:** DataSourceObject

**Label:** Data Source Object

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSourceObject

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.DataSourceObjectId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Space ID Data Source Field

**Name:** DataSpaceId

**Label:** Data Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** DataSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Electronic Media Variant Delivery ID Data Source Field

**Name:** Id

**Label:** Electronic Media Variant Delivery ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Id

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Is Primary Key:** true

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.Id

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Internal Organization Data Source Field

**Name:** InternalOrganization

**Label:** Internal Organization

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** InternalOrganization

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.InternalOrganizationId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Primary Variant Boolean Data Source Field

**Name:** IsPrimaryVariantBoolean

**Label:** Is Primary Variant Boolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsPrimaryVariantBoolean

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.IsPrimary

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Deleted Data Source Field

**Name:** IsDeleted

**Label:** Is Deleted

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsDeleted

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Media Data Source Field

**Name:** IsMedia

**Label:** Is Media

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsMedia

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Primary Variant Data Source Field

**Name:** IsPrimary

**Label:** Is Primary Variant

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsPrimary

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Language Data Source Field

**Name:** Language

**Label:** Language

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Language

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.Language

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Last Modified By ID Data Source Field

**Name:** LastModifiedById

**Label:** Last Modified By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LastModifiedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.LastModifiedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Last Modified Date Data Source Field

**Name:** LastModifiedDate

**Label:** Last Modified Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** LastModifiedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.LastModifiedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Managed Content Space ID Data Source Field

**Name:** ManagedContentSpaceId

**Label:** Managed Content Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ManagedContentSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.DigitalContentSpaceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Title Data Source Field

**Name:** Name

**Label:** Title

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Name

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.NameInterfaceField

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Sfdc Organization ID Data Source Field

**Name:** SfdcOrganizationId

**Label:** Sfdc Organization ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** SfdcOrganizationId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### System Modstamp Data Source Field

**Name:** SystemModstamp

**Label:** System Modstamp

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** SystemModstamp

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Content Slug Data Source Field

**Name:** UrlName

**Label:** Content Slug

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** UrlName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.UrlName

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### URL Value Data Source Field

**Name:** UrlValue

**Label:** URL Value

**Data Type:** Url

**Definition Creation Type:** Custom

**External Name:** UrlValue

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.MediaUrl

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Variant Key Data Source Field

**Name:** VariantKey

**Label:** Variant Key

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** VariantKey

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.VariantKey

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Variant Type Data Source Field

**Name:** VariantType

**Label:** Variant Type

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** VariantType

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.VariantType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Version Number Data Source Field

**Name:** VersionNumber

**Label:** Version Number

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** VersionNumber

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.VersionNumber

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Electronic Media Variant Delivery DLO Data Source

**Name:** Ele

**Label:** Electronic Media Variant Delivery DLO

**Prefix:** Ele

## Digital Content Electronic Media DLO Data Source Object

**Name:** DigitalContentElectronicMediaDLO

**Label:** Digital Content Electronic Media DLO

**Version:** 1

**Object Type:** Object

**Object Category:** Related

**Source Object:** DigitalContentElectronicMediaDLO__dll

### cdp_sys_SourceVersion Data Source Field

**Name:** cdp_sys_SourceVersion

**Label:** cdp_sys_SourceVersion

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** cdp_sys_SourceVersion

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Contributor Data Source Field

**Name:** Contributor

**Label:** Contributor

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Contributor

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentElectronicMediaDmo.DigitalContentId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created By ID Data Source Field

**Name:** CreatedById

**Label:** Created By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CreatedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Created Date Data Source Field

**Name:** CreatedDate

**Label:** Created Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** CreatedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Data Source Data Source Field

**Name:** DataSource

**Label:** Data Source

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSource

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentElectronicMediaDmo.DataSourceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Object Data Source Field

**Name:** DataSourceObject

**Label:** Data Source Object

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSourceObject

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentElectronicMediaDmo.DataSourceObjectId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Space ID Data Source Field

**Name:** DataSpaceId

**Label:** Data Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** DataSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Digital Content Electronic Media ID Data Source Field

**Name:** Id

**Label:** Digital Content Electronic Media ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Id

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Is Primary Key:** true

#### Data Src Data Model Field Map

**Target Field:** DigitalContentElectronicMediaDmo.Id

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Internal Organization Data Source Field

**Name:** InternalOrganization

**Label:** Internal Organization

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** InternalOrganization

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentElectronicMediaDmo.InternalOrganizationId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Deleted Data Source Field

**Name:** IsDeleted

**Label:** Is Deleted

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsDeleted

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Media Data Source Field

**Name:** IsMedia

**Label:** Is Media

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsMedia

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Last Modified By ID Data Source Field

**Name:** LastModifiedById

**Label:** Last Modified By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LastModifiedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Last Modified Date Data Source Field

**Name:** LastModifiedDate

**Label:** Last Modified Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** LastModifiedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Linked Entity Enum Or ID Data Source Field

**Name:** LinkedEntityEnumOrId

**Label:** Linked Entity Enum Or ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LinkedEntityEnumOrId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentElectronicMediaDmo.ElectronicMediaId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Link Type Data Source Field

**Name:** LinkType

**Label:** Link Type

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LinkType

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentElectronicMediaDmo.DigitalContentRelationshipType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Sfdc Organization ID Data Source Field

**Name:** SfdcOrganizationId

**Label:** Sfdc Organization ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** SfdcOrganizationId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### System Modstamp Data Source Field

**Name:** SystemModstamp

**Label:** System Modstamp

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** SystemModstamp

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Digital Content Electronic Media DLO Data Source

**Name:** Dig

**Label:** Digital Content Electronic Media DLO

**Prefix:** Dig

## Digital Content Relationship DLO Data Source Object

**Name:** DigitalContentRelationshipDLO

**Label:** Digital Content Relationship DLO

**Version:** 1

**Object Type:** Object

**Object Category:** Related

**Source Object:** DigitalContentRelationshipDLO__dll

### cdp_sys_SourceVersion Data Source Field

**Name:** cdp_sys_SourceVersion

**Label:** cdp_sys_SourceVersion

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** cdp_sys_SourceVersion

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Contributor Data Source Field

**Name:** Contributor

**Label:** Contributor

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Contributor

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentRelationshipDmo.DigitalContentId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created By ID Data Source Field

**Name:** CreatedById

**Label:** Created By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CreatedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Created Date Data Source Field

**Name:** CreatedDate

**Label:** Created Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** CreatedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Data Source Data Source Field

**Name:** DataSource

**Label:** Data Source

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSource

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentRelationshipDmo.DataSourceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Object Data Source Field

**Name:** DataSourceObject

**Label:** Data Source Object

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSourceObject

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentRelationshipDmo.DataSourceObjectId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Space ID Data Source Field

**Name:** DataSpaceId

**Label:** Data Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** DataSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Digital Content Relationship ID Data Source Field

**Name:** Id

**Label:** Digital Content Relationship ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Id

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Is Primary Key:** true

#### Data Src Data Model Field Map

**Target Field:** DigitalContentRelationshipDmo.Id

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Internal Organization Data Source Field

**Name:** InternalOrganization

**Label:** Internal Organization

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** InternalOrganization

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentRelationshipDmo.InternalOrganizationId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Deleted Data Source Field

**Name:** IsDeleted

**Label:** Is Deleted

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsDeleted

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Media Data Source Field

**Name:** IsMedia

**Label:** Is Media

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsMedia

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Last Modified By ID Data Source Field

**Name:** LastModifiedById

**Label:** Last Modified By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LastModifiedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Last Modified Date Data Source Field

**Name:** LastModifiedDate

**Label:** Last Modified Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** LastModifiedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Linked Entity Enum Or ID Data Source Field

**Name:** LinkedEntityEnumOrId

**Label:** Linked Entity Enum Or ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LinkedEntityEnumOrId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentRelationshipDmo.RelatedDigitalContentId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Link Type Data Source Field

**Name:** LinkType

**Label:** Link Type

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LinkType

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentRelationshipDmo.DigitalContentRelationshipType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Sfdc Organization ID Data Source Field

**Name:** SfdcOrganizationId

**Label:** Sfdc Organization ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** SfdcOrganizationId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### System Modstamp Data Source Field

**Name:** SystemModstamp

**Label:** System Modstamp

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** SystemModstamp

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Digital Content Relationship DLO Data Source

**Name:** Dig

**Label:** Digital Content Relationship DLO

**Prefix:** Dig

## Electronic Media Variant DLO Data Source Object

**Name:** ElectronicMediaVariantDLO

**Label:** Electronic Media Variant DLO

**Version:** 1

**Object Type:** Object

**Object Category:** Related

**Source Object:** ElectronicMediaVariantDLO__dll

### Alternate Body Mime Type Data Source Field

**Name:** AltBodyMimeType

**Label:** Alternate Body Mime Type

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** AltBodyMimeType

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.ElectronicMediaFormat

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Alternate Text Data Source Field

**Name:** AltText

**Label:** Alternate Text

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** AltText

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.Description

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### cdp_sys_SourceVersion Data Source Field

**Name:** cdp_sys_SourceVersion

**Label:** cdp_sys_SourceVersion

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** cdp_sys_SourceVersion

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Content Type Fully Qualified Name Data Source Field

**Name:** ContentTypeFullyQualifiedName

**Label:** Content Type Fully Qualified Name

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentTypeFullyQualifiedName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.ElectronicMediaType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created By ID Data Source Field

**Name:** CreatedById

**Label:** Created By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CreatedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.CreatedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created Date Data Source Field

**Name:** CreatedDate

**Label:** Created Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** CreatedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.CreatedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Data Source Field

**Name:** DataSource

**Label:** Data Source

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSource

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.DataSourceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Object Data Source Field

**Name:** DataSourceObject

**Label:** Data Source Object

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSourceObject

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.DataSourceObjectId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Space ID Data Source Field

**Name:** DataSpaceId

**Label:** Data Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** DataSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Locked for Updates Data Source Field

**Name:** HasLocks

**Label:** Locked for Updates

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** HasLocks

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Electronic Media Variant ID Data Source Field

**Name:** Id

**Label:** Electronic Media Variant ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Id

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Is Primary Key:** true

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.Id

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Internal Organization Data Source Field

**Name:** InternalOrganization

**Label:** Internal Organization

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** InternalOrganization

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.InternalOrganizationId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Primary Variant Boolean Data Source Field

**Name:** IsPrimaryVariantBoolean

**Label:** Is Primary Variant Boolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsPrimaryVariantBoolean

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.IsPrimary

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Deleted Data Source Field

**Name:** IsDeleted

**Label:** Is Deleted

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsDeleted

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Media Data Source Field

**Name:** IsMedia

**Label:** Is Media

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsMedia

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Primary Variant Data Source Field

**Name:** IsPrimary

**Label:** Is Primary Variant

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsPrimary

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Published Data Source Field

**Name:** IsPublished

**Label:** Is Published

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsPublished

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Ready to Publish Data Source Field

**Name:** IsReady

**Label:** Ready to Publish

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsReady

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Language Data Source Field

**Name:** Language

**Label:** Language

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Language

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.Language

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Last Modified By ID Data Source Field

**Name:** LastModifiedById

**Label:** Last Modified By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LastModifiedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.LastModifiedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Last Modified Date Data Source Field

**Name:** LastModifiedDate

**Label:** Last Modified Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** LastModifiedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.LastModifiedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Managed Content ID Data Source Field

**Name:** ManagedContentId

**Label:** Managed Content ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ManagedContentId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Content Key Data Source Field

**Name:** ManagedContentKey

**Label:** Content Key

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ManagedContentKey

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.ContentKey

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Managed Content Space ID Data Source Field

**Name:** ManagedContentSpaceId

**Label:** Managed Content Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ManagedContentSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.DigitalContentSpaceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Status Data Source Field

**Name:** ManagedContentVariantStatus

**Label:** Status

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ManagedContentVariantStatus

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.PublishStatus

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Title Data Source Field

**Name:** Name

**Label:** Title

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Name

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.NameInterfaceField

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Sfdc Organization ID Data Source Field

**Name:** SfdcOrganizationId

**Label:** Sfdc Organization ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** SfdcOrganizationId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### System Modstamp Data Source Field

**Name:** SystemModstamp

**Label:** System Modstamp

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** SystemModstamp

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Content Slug Data Source Field

**Name:** UrlName

**Label:** Content Slug

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** UrlName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.UrlName

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### URL Value Data Source Field

**Name:** UrlValue

**Label:** URL Value

**Data Type:** Url

**Definition Creation Type:** Custom

**External Name:** UrlValue

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.MediaUrl

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Variant Key Data Source Field

**Name:** VariantKey

**Label:** Variant Key

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** VariantKey

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.VariantKey

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Variant Type Data Source Field

**Name:** VariantType

**Label:** Variant Type

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** VariantType

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.VariantType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Version Number Data Source Field

**Name:** VersionNumber

**Label:** Version Number

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** VersionNumber

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.VersionNumber

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Electronic Media Variant DLO Data Source

**Name:** Ele

**Label:** Electronic Media Variant DLO

**Prefix:** Ele

## Electronic Media DLO Data Source Object

**Name:** ElectronicMediaDLO

**Label:** Electronic Media DLO

**Version:** 1

**Object Type:** Object

**Object Category:** Related

**Source Object:** ElectronicMediaDLO__dll

### API Name Data Source Field

**Name:** ApiName

**Label:** API Name

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ApiName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Authored Managed Content Space ID Data Source Field

**Name:** AuthoredManagedContentSpaceId

**Label:** Authored Managed Content Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** AuthoredManagedContentSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.DigitalContentSpaceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### cdp_sys_SourceVersion Data Source Field

**Name:** cdp_sys_SourceVersion

**Label:** cdp_sys_SourceVersion

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** cdp_sys_SourceVersion

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Content Key Data Source Field

**Name:** ContentKey

**Label:** Content Key

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentKey

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.ContentKey

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Content Type Fully Qualified Name Data Source Field

**Name:** ContentTypeFullyQualifiedName

**Label:** Content Type Fully Qualified Name

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentTypeFullyQualifiedName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.ElectronicMediaType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created By ID Data Source Field

**Name:** CreatedById

**Label:** Created By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CreatedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.CreatedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created Date Data Source Field

**Name:** CreatedDate

**Label:** Created Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** CreatedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.CreatedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Data Source Field

**Name:** DataSource

**Label:** Data Source

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSource

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.DataSourceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Object Data Source Field

**Name:** DataSourceObject

**Label:** Data Source Object

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSourceObject

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.DataSourceObjectId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Space ID Data Source Field

**Name:** DataSpaceId

**Label:** Data Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** DataSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### External ID Data Source Field

**Name:** ExternalId

**Label:** External ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ExternalId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Electronic Media ID Data Source Field

**Name:** Id

**Label:** Electronic Media ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Id

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Is Primary Key:** true

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.Id

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Internal Organization Data Source Field

**Name:** InternalOrganization

**Label:** Internal Organization

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** InternalOrganization

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.InternalOrganizationId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Template Boolean Data Source Field

**Name:** IsTemplateBoolean

**Label:** Is Template Boolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsTemplateBoolean

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Deleted Data Source Field

**Name:** IsDeleted

**Label:** Is Deleted

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsDeleted

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Media Data Source Field

**Name:** IsMedia

**Label:** Is Media

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsMedia

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Template Data Source Field

**Name:** IsTemplate

**Label:** Is Template

**Data Type:** Number

**Definition Creation Type:** Custom

**External Name:** IsTemplate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Last Modified By ID Data Source Field

**Name:** LastModifiedById

**Label:** Last Modified By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LastModifiedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.LastModifiedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Last Modified Date Data Source Field

**Name:** LastModifiedDate

**Label:** Last Modified Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** LastModifiedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.LastModifiedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Title Data Source Field

**Name:** Name

**Label:** Title

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Name

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.NameInterfaceField

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Primary Language Data Source Field

**Name:** PrimaryLanguage

**Label:** Primary Language

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** PrimaryLanguage

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** ElectronicMediaDmo.Language

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Sfdc Organization ID Data Source Field

**Name:** SfdcOrganizationId

**Label:** Sfdc Organization ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** SfdcOrganizationId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### System Modstamp Data Source Field

**Name:** SystemModstamp

**Label:** System Modstamp

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** SystemModstamp

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Template Managed Content ID Data Source Field

**Name:** TemplateId

**Label:** Template Managed Content ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** TemplateId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Electronic Media DLO Data Source

**Name:** Ele

**Label:** Electronic Media DLO

**Prefix:** Ele

## Digital Content DLO Data Source Object

**Name:** DigitalContentDLO

**Label:** Digital Content DLO

**Version:** 1

**Object Type:** Object

**Object Category:** Related

**Source Object:** DigitalContentDLO__dll

### API Name Data Source Field

**Name:** ApiName

**Label:** API Name

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ApiName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Authored Managed Content Space ID Data Source Field

**Name:** AuthoredManagedContentSpaceId

**Label:** Authored Managed Content Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** AuthoredManagedContentSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DigitalContentSpaceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### cdp_sys_SourceVersion Data Source Field

**Name:** cdp_sys_SourceVersion

**Label:** cdp_sys_SourceVersion

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** cdp_sys_SourceVersion

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Content Key Data Source Field

**Name:** ContentKey

**Label:** Content Key

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentKey

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.ContentKey

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Content Type Fully Qualified Name Data Source Field

**Name:** ContentTypeFullyQualifiedName

**Label:** Content Type Fully Qualified Name

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentTypeFullyQualifiedName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DigitalContentType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created By ID Data Source Field

**Name:** CreatedById

**Label:** Created By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CreatedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.CreatedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created Date Data Source Field

**Name:** CreatedDate

**Label:** Created Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** CreatedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.CreatedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Data Source Field

**Name:** DataSource

**Label:** Data Source

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSource

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DataSourceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Object Data Source Field

**Name:** DataSourceObject

**Label:** Data Source Object

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSourceObject

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DataSourceObjectId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Space ID Data Source Field

**Name:** DataSpaceId

**Label:** Data Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** DataSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### External ID Data Source Field

**Name:** ExternalId

**Label:** External ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ExternalId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Digital Content ID Data Source Field

**Name:** Id

**Label:** Digital Content ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Id

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Is Primary Key:** true

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.Id

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Internal Organization Data Source Field

**Name:** InternalOrganization

**Label:** Internal Organization

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** InternalOrganization

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.InternalOrganizationId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Template Boolean Data Source Field

**Name:** IsTemplateBoolean

**Label:** Is Template Boolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsTemplateBoolean

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.IsTemplate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Deleted Data Source Field

**Name:** IsDeleted

**Label:** Is Deleted

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsDeleted

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Media Data Source Field

**Name:** IsMedia

**Label:** Is Media

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsMedia

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Template Data Source Field

**Name:** IsTemplate

**Label:** Is Template

**Data Type:** Number

**Definition Creation Type:** Custom

**External Name:** IsTemplate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Last Modified By ID Data Source Field

**Name:** LastModifiedById

**Label:** Last Modified By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LastModifiedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.LastModifiedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Last Modified Date Data Source Field

**Name:** LastModifiedDate

**Label:** Last Modified Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** LastModifiedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.LastModifiedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Title Data Source Field

**Name:** Name

**Label:** Title

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Name

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.NameInterfaceField

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Primary Language Data Source Field

**Name:** PrimaryLanguage

**Label:** Primary Language

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** PrimaryLanguage

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.Language

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Sfdc Organization ID Data Source Field

**Name:** SfdcOrganizationId

**Label:** Sfdc Organization ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** SfdcOrganizationId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### System Modstamp Data Source Field

**Name:** SystemModstamp

**Label:** System Modstamp

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** SystemModstamp

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Template Managed Content ID Data Source Field

**Name:** TemplateId

**Label:** Template Managed Content ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** TemplateId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.TemplateId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Digital Content DLO Data Source

**Name:** Dig

**Label:** Digital Content DLO

**Prefix:** Dig

## Digital Content Variant DLO Data Source Object

**Name:** DigitalContentVariantDLO

**Label:** Digital Content Variant DLO

**Version:** 1

**Object Type:** Object

**Object Category:** Related

**Source Object:** DigitalContentVariantDLO__dll

### Alternate Body Mime Type Data Source Field

**Name:** AltBodyMimeType

**Label:** Alternate Body Mime Type

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** AltBodyMimeType

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Alternate Text Data Source Field

**Name:** AltText

**Label:** Alternate Text

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** AltText

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### cdp_sys_SourceVersion Data Source Field

**Name:** cdp_sys_SourceVersion

**Label:** cdp_sys_SourceVersion

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** cdp_sys_SourceVersion

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Content Type Fully Qualified Name Data Source Field

**Name:** ContentTypeFullyQualifiedName

**Label:** Content Type Fully Qualified Name

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContentTypeFullyQualifiedName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DigitalContentType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created By ID Data Source Field

**Name:** CreatedById

**Label:** Created By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CreatedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.CreatedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Created Date Data Source Field

**Name:** CreatedDate

**Label:** Created Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** CreatedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.CreatedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Data Source Field

**Name:** DataSource

**Label:** Data Source

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSource

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DataSourceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Source Object Data Source Field

**Name:** DataSourceObject

**Label:** Data Source Object

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSourceObject

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DataSourceObjectId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Data Space ID Data Source Field

**Name:** DataSpaceId

**Label:** Data Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** DataSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Locked for Updates Data Source Field

**Name:** HasLocks

**Label:** Locked for Updates

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** HasLocks

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Digital Content Variant ID Data Source Field

**Name:** Id

**Label:** Digital Content Variant ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Id

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Is Primary Key:** true

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.Id

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Internal Organization Data Source Field

**Name:** InternalOrganization

**Label:** Internal Organization

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** InternalOrganization

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.InternalOrganizationId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Primary Variant Boolean Data Source Field

**Name:** IsPrimaryVariantBoolean

**Label:** Is Primary Variant Boolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsPrimaryVariantBoolean

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.IsPrimary

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Is Deleted Data Source Field

**Name:** IsDeleted

**Label:** Is Deleted

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsDeleted

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Media Data Source Field

**Name:** IsMedia

**Label:** Is Media

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsMedia

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Primary Variant Data Source Field

**Name:** IsPrimary

**Label:** Is Primary Variant

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsPrimary

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Is Published Data Source Field

**Name:** IsPublished

**Label:** Is Published

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsPublished

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Ready to Publish Data Source Field

**Name:** IsReady

**Label:** Ready to Publish

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsReady

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Language Data Source Field

**Name:** Language

**Label:** Language

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Language

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.Language

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Last Modified By ID Data Source Field

**Name:** LastModifiedById

**Label:** Last Modified By ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** LastModifiedById

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.LastModifiedById

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Last Modified Date Data Source Field

**Name:** LastModifiedDate

**Label:** Last Modified Date

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** LastModifiedDate

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.LastModifiedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Managed Content ID Data Source Field

**Name:** ManagedContentId

**Label:** Managed Content ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ManagedContentId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Content Key Data Source Field

**Name:** ManagedContentKey

**Label:** Content Key

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ManagedContentKey

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.ContentKey

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Managed Content Space ID Data Source Field

**Name:** ManagedContentSpaceId

**Label:** Managed Content Space ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ManagedContentSpaceId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.DigitalContentSpaceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Status Data Source Field

**Name:** ManagedContentVariantStatus

**Label:** Status

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ManagedContentVariantStatus

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.PublishStatus

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Title Data Source Field

**Name:** Name

**Label:** Title

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Name

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.NameInterfaceField

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Sfdc Organization ID Data Source Field

**Name:** SfdcOrganizationId

**Label:** Sfdc Organization ID

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** SfdcOrganizationId

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### System Modstamp Data Source Field

**Name:** SystemModstamp

**Label:** System Modstamp

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** SystemModstamp

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

### Content Slug Data Source Field

**Name:** UrlName

**Label:** Content Slug

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** UrlName

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.UrlName

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### URL Value Data Source Field

**Name:** UrlValue

**Label:** URL Value

**Data Type:** Url

**Definition Creation Type:** Custom

**External Name:** UrlValue

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

### Variant Key Data Source Field

**Name:** VariantKey

**Label:** Variant Key

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** VariantKey

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.VariantKey

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Variant Type Data Source Field

**Name:** VariantType

**Label:** Variant Type

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** VariantType

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.VariantType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Version Number Data Source Field

**Name:** VersionNumber

**Label:** Version Number

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** VersionNumber

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

#### Data Src Data Model Field Map

**Target Field:** DigitalContentDmo.VersionNumber

**Is Filter Applied:** false

**Filter Operation Type:** Equal

### Digital Content Variant DLO Data Source

**Name:** Dig

**Label:** Digital Content Variant DLO

**Prefix:** Dig

