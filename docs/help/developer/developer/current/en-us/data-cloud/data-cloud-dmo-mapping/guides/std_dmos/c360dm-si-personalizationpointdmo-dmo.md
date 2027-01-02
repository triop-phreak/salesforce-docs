---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae8160097519c948620d383a1074951949178cff632ecd32bdcf3493394b0e7f
title: Personalization Point DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personalizationpointdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationpointdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0217ff247c3df58b92a2932b3e99014ac3433a67ff320296cda7ead34f7f7ee
products:
  - Data 360
---
# Personalization Point DMO

## Object Properties

**Object API Name:** `ssot__PersonalizationPoint__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PersonalizationSchemaId** has a FOREIGNKEY relationship with the [Personalization Schema DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationschemadmo-dmo.md) `Id` field.
- **AbnExperimentId** has a FOREIGNKEY relationship with the [Experiment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentdmo-dmo.md) `Id` field.
- **RootPersonalizationPointId** has a FOREIGNKEY relationship with the [Personalization Point DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationpointdmo-dmo.md) `Id` field.


## Fields

- [AbnExperimentId](#abnexperimentid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AbnExperimentId](#kq_abnexperimentid)
- [KQ_Id](#kq_id)
- [KQ_PersonalizationSchemaId](#kq_personalizationschemaid)
- [KQ_RootPersonalizationPointId](#kq_rootpersonalizationpointid)
- [LastModifiedDate](#lastmodifieddate)
- [MaxItemsCount](#maxitemscount)
- [Name](#name)
- [PersonalizationPointSource](#personalizationpointsource)
- [PersonalizationPointStatus](#personalizationpointstatus)
- [PersonalizationSchemaId](#personalizationschemaid)
- [PersonalizationSchemaName](#personalizationschemaname)
- [PersonalizationSchemaType](#personalizationschematype)
- [PersonalizationType](#personalizationtype)
- [ProfileDataGraphId](#profiledatagraphid)
- [RootPersonalizationPointId](#rootpersonalizationpointid)

### AbnExperimentId

- **Field API Name:** `ssot__AbnExperimentId__c`
- **Data Type:** TEXT
- **Description:** The top level object for experiment. An experiment is similar to a Personalization Point but the result is randomized rather than rule based.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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
- **Description:** Description of the Personalization Point.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PersonalizationPoint record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AbnExperimentId

- **Field API Name:** `KQ_AbnExperimentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AbnExperimentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PersonalizationSchemaId

- **Field API Name:** `KQ_PersonalizationSchemaId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizationSchemaId

### KQ_RootPersonalizationPointId

- **Field API Name:** `KQ_RootPersonalizationPointId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RootPersonalizationPointId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### MaxItemsCount

- **Field API Name:** `ssot__MaxItemsCount__c`
- **Data Type:** DOUBLE
- **Description:** The maximum number of items for this Personalization Point.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Personalization point. For example, Personalization Point 1.

### PersonalizationPointSource

- **Field API Name:** `ssot__PersonalizationPointSource__c`
- **Data Type:** TEXT
- **Description:** Where the Personalization Point was defined. Values: PERSONALIZATION_APP, EXPERIENCE_BUILDER.

### PersonalizationPointStatus

- **Field API Name:** `ssot__PersonalizationPointStatus__c`
- **Data Type:** TEXT
- **Description:** The status of pipeline processing to create the content for the Personalization Point. Example values: Processing, Active, Error, Deleting.

### PersonalizationSchemaId

- **Field API Name:** `ssot__PersonalizationSchemaId__c`
- **Data Type:** TEXT
- **Description:** The object which uses the output of the Personalization Point.

### PersonalizationSchemaName

- **Field API Name:** `ssot__PersonalizationSchemaName__c`
- **Data Type:** TEXT
- **Description:** Required. The name of the personalization schema for the personalization point. Maximum size is 255 characters.

### PersonalizationSchemaType

- **Field API Name:** `ssot__PersonalizationSchemaType__c`
- **Data Type:** TEXT
- **Description:** The schema of this experiment if it is a standard schema with values like ExperienceVariation, Flow.

### PersonalizationType

- **Field API Name:** `ssot__PersonalizationType__c`
- **Data Type:** TEXT
- **Description:** Required. The type of personalization point. Maximum size is 255 characters.

### ProfileDataGraphId

- **Field API Name:** `ssot__ProfileDataGraphId__c`
- **Data Type:** TEXT
- **Description:** Describes the personalization target. For example, a profile describing individuals, or a profile describing Accounts.

### RootPersonalizationPointId

- **Field API Name:** `ssot__RootPersonalizationPointId__c`
- **Data Type:** TEXT
- **Description:** Parent identifier or a personalization point.  Multiple personalization points with the same RootPersonalizationPoint identifier is reported as the same personalization point. Allows for continuity between if personalization points are reconfigured.
