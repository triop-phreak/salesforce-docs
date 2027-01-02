---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc393ea9bb50024c6e4c6d215b10852e2afa4788258de59131245facb21174f3
title: Cc Aggr Source Code Activation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccaggrsourcecodeactivationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccaggrsourcecodeactivationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0e0e2b5f5f9fe431d74862670617ce023390a7c5b95e3e0a440ba1d019fef24
products:
  - Data 360
---
# Cc Aggr Source Code Activation DMO

This DMO aggregates source code activation data by date, registration status, source code group, site, and device class.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcAggrSourceCodeActivation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** SiteId  

## Relationships

- **SourceCodeGroupId** has a FOREIGNKEY relationship with the [Cc Dim Source Code Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsourcecodegroupdmo-dmo.md) `Id` field.
- **SiteId** has a FOREIGNKEY relationship with the [Cc Dim Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsitedmo-dmo.md) `Id` field.


## Fields

- [ActivationDate](#activationdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceClassCode](#deviceclasscode)
- [InternalOrganizationId](#internalorganizationid)
- [IsRegistered](#isregistered)
- [KQ_SiteId](#kq_siteid)
- [KQ_SourceCodeGroupId](#kq_sourcecodegroupid)
- [NumberOfActivations](#numberofactivations)
- [NumberOfSourceCodeGroups](#numberofsourcecodegroups)
- [NumberOfSourceCodes](#numberofsourcecodes)
- [SiteId](#siteid)
- [SourceCodeGroupId](#sourcecodegroupid)
- [SourceCodeStatus](#sourcecodestatus)

### ActivationDate

- **Field API Name:** `ActivationDate__c`
- **Data Type:** DATEONLY
- **Description:** Date of source code activation.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceClassCode

- **Field API Name:** `DeviceClassCode__c`
- **Data Type:** TEXT
- **Description:** Code for the device classification.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRegistered

- **Field API Name:** `IsRegistered__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the user was registered.

### KQ_SiteId

- **Field API Name:** `KQ_SiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SiteId

### KQ_SourceCodeGroupId

- **Field API Name:** `KQ_SourceCodeGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceCodeGroupId

### NumberOfActivations

- **Field API Name:** `NumberOfActivations__c`
- **Data Type:** DOUBLE
- **Description:** Total number of source code activations.

### NumberOfSourceCodeGroups

- **Field API Name:** `NumberOfSourceCodeGroups__c`
- **Data Type:** DOUBLE
- **Description:** Number of distinct source code groups activated.

### NumberOfSourceCodes

- **Field API Name:** `NumberOfSourceCodes__c`
- **Data Type:** DOUBLE
- **Description:** Number of distinct source codes activated.

### SiteId

- **Field API Name:** `SiteId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_site.

### SourceCodeGroupId

- **Field API Name:** `SourceCodeGroupId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_source_code_group.

### SourceCodeStatus

- **Field API Name:** `SourceCodeStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the source code.
