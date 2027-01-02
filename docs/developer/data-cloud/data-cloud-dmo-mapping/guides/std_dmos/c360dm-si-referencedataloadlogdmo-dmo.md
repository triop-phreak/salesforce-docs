---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57ecd8c1e433b13b05b5a3e5e8462f34dd2e1288f0831b170e8745690521b209
title: Reference Data Load Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-referencedataloadlogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-referencedataloadlogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3379c191290268ad7e6f7fab5b1f093a981fe8fdaa0361d0508ba88c879c749
products:
  - Data 360
---
# Reference Data Load Log DMO

## Object Properties

**Object API Name:** `ssot__ReferenceDataLoadLog__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoadedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DatasetExternalIdentifier](#datasetexternalidentifier)
- [DatasetName](#datasetname)
- [DatasetType](#datasettype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ErrorMessageTxt](#errormessagetxt)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoadedById](#kq_loadedbyid)
- [LoadDateTime](#loaddatetime)
- [LoadedById](#loadedbyid)
- [LoadStatus](#loadstatus)
- [ProviderTxt](#providertxt)
- [SourceTxt](#sourcetxt)
- [TotalLoadedRecordCount](#totalloadedrecordcount)
- [TotalSkippedRecordCount](#totalskippedrecordcount)
- [TotalTimeQty](#totaltimeqty)
- [UsageType](#usagetype)
- [VersionNameTagTxt](#versionnametagtxt)
- [VersionNumber](#versionnumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DatasetExternalIdentifier

- **Field API Name:** `DatasetExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique external identifier for the dataset.

### DatasetName

- **Field API Name:** `DatasetName__c`
- **Data Type:** TEXT
- **Description:** The name of the dataset.

### DatasetType

- **Field API Name:** `DatasetType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of the dataset.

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
- **Description:** The description of the dataset.

### ErrorMessageTxt

- **Field API Name:** `ErrorMessageTxt__c`
- **Data Type:** TEXT
- **Description:** The error messages generated while loading dataset, if any.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ReferenceDataLoadLog record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoadedById

- **Field API Name:** `KQ_LoadedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoadedById

### LoadDateTime

- **Field API Name:** `LoadDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the dataset was loaded.

### LoadedById

- **Field API Name:** `LoadedById__c`
- **Data Type:** TEXT
- **Description:** The user who loaded the dataset.

### LoadStatus

- **Field API Name:** `LoadStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of loading the dataset.

### ProviderTxt

- **Field API Name:** `ProviderTxt__c`
- **Data Type:** TEXT
- **Description:** The organization that's providing this dataset.

### SourceTxt

- **Field API Name:** `SourceTxt__c`
- **Data Type:** TEXT
- **Description:** The source of the dataset.

### TotalLoadedRecordCount

- **Field API Name:** `TotalLoadedRecordCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of records that were updated or inserted.

### TotalSkippedRecordCount

- **Field API Name:** `TotalSkippedRecordCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of records that were skipped.

### TotalTimeQty

- **Field API Name:** `TotalTimeQty__c`
- **Data Type:** DOUBLE
- **Description:** The time duration taken to load the dataset.

### UsageType

- **Field API Name:** `UsageType__c`
- **Data Type:** TEXT
- **Description:** Specifies the usage type of the data gap.

### VersionNameTagTxt

- **Field API Name:** `VersionNameTagTxt__c`
- **Data Type:** TEXT
- **Description:** The name tag of the dataset version.

### VersionNumber

- **Field API Name:** `VersionNumber__c`
- **Data Type:** TEXT
- **Description:** The version number for the dataset.
