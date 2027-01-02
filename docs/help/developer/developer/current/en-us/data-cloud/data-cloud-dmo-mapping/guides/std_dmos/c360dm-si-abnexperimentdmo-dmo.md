---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d0c414503eeaebee4c63a5ce64e88c510ffd96e34950ad241e0d706e0b892e3
title: Experiment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-abnexperimentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 263432bae74454edbb4c6c50094f590fdcb0b29eb22abf2f1aef2b4ae3819dca
products:
  - Data 360
---
# Experiment DMO

## Object Properties

**Object API Name:** `ssot__AbnExperiment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PersonalizationSchemaId** has a FOREIGNKEY relationship with the [Personalization Schema DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationschemadmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DeveloperName](#developername)
- [ExperimentSource](#experimentsource)
- [ExperimentState](#experimentstate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PersonalizationSchemaId](#kq_personalizationschemaid)
- [Name](#name)
- [PersonalizationSchemaId](#personalizationschemaid)
- [PersonalizationSchemaType](#personalizationschematype)
- [ProfileDataGraphId](#profiledatagraphid)
- [StartedDateTime](#starteddatetime)
- [StoppedDateTime](#stoppeddatetime)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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
- **Description:** A description of the Experiment.

### DeveloperName

- **Field API Name:** `ssot__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** Required. The API name of the ABN experiment. Maximum size is 255 characters.

### ExperimentSource

- **Field API Name:** `ssot__ExperimentSource__c`
- **Data Type:** TEXT
- **Description:** An enumerated type that specifies the builder or app this experiment was created in. Valid values are Created, Started, Stopped, and Archived.

### ExperimentState

- **Field API Name:** `ssot__ExperimentState__c`
- **Data Type:** TEXT
- **Description:** The user-configurable state of the experiment. Valid values are Created, Running, Completed, and Archived.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AbnExperiment record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PersonalizationSchemaId

- **Field API Name:** `KQ_PersonalizationSchemaId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizationSchemaId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Experiment.

### PersonalizationSchemaId

- **Field API Name:** `ssot__PersonalizationSchemaId__c`
- **Data Type:** TEXT
- **Description:** For a custom schema, the schema of the Experiment. In the Platform object, the ENUMORID is split into two mutually exclusive fields: id and enum.

### PersonalizationSchemaType

- **Field API Name:** `ssot__PersonalizationSchemaType__c`
- **Data Type:** TEXT
- **Description:** For a standard schema, the schema of the Experiment. Possible values include ExperienceVariation or Flow.

### ProfileDataGraphId

- **Field API Name:** `ssot__ProfileDataGraphId__c`
- **Data Type:** TEXT
- **Description:** Optional. A data graph is required only if the Experiement has recommendation cohorts.

### StartedDateTime

- **Field API Name:** `ssot__StartedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date/time the Experiment was started. No value is provided if the Experiment was never started.

### StoppedDateTime

- **Field API Name:** `ssot__StoppedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date/time the Experiment was stopped. No value is provided if the Experiment was never stopped.
