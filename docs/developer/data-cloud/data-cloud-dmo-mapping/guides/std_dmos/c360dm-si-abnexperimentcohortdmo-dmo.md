---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ae3fed7ddff85de8dd8dfdeefc59d79c8ddeca7d5b3dc8f2381648874614f75
title: Experiment Cohort DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-abnexperimentcohortdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentcohortdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc5e2d3574f53acf0c14ad0defe2b4e7003a3963c582426ced1b3f05877b5e4f
products:
  - Data 360
---
# Experiment Cohort DMO

## Object Properties

**Object API Name:** `ssot__AbnExperimentCohort__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AbnExperimentId** has a FOREIGNKEY relationship with the [Experiment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-abnexperimentdmo-dmo.md) `Id` field.


## Fields

- [AbnExperimentId](#abnexperimentid)
- [AllocationWeight](#allocationweight)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DeveloperName](#developername)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsControl](#iscontrol)
- [KQ_AbnExperimentId](#kq_abnexperimentid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PersonalizerId](#personalizerid)

### AbnExperimentId

- **Field API Name:** `ssot__AbnExperimentId__c`
- **Data Type:** TEXT
- **Description:** The Experiment assigned to the Cohort.

### AllocationWeight

- **Field API Name:** `ssot__AllocationWeight__c`
- **Data Type:** DOUBLE
- **Description:** A number between 0 and 10000 defining how likely this cohort is to be selected. All cohorts' weights sum to 10,000.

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
- **Description:** Required. Description of the experiment cohort. Maximum size is 255 characters.

### DeveloperName

- **Field API Name:** `ssot__DeveloperName__c`
- **Data Type:** TEXT
- **Description:** Required. The API name of the experiment cohort. Maximum size is 255 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AbnExperimentCohort record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsControl

- **Field API Name:** `ssot__IsControl__c`
- **Data Type:** TEXT
- **Description:** Whether this is the control cohort, of which there must be exactly one.

### KQ_AbnExperimentId

- **Field API Name:** `KQ_AbnExperimentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AbnExperimentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. The primary name or label for this AbnExperimentCohort record. Maximum size is 255 characters.

### PersonalizerId

- **Field API Name:** `ssot__PersonalizerId__c`
- **Data Type:** TEXT
- **Description:** An optional personalizer that provides personalized DMO content.
