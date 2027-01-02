---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d1c1b0410292c69ba5b0a04a6143c6b4004b65c1032173d8022fec023128e24
title: Disease Outbreak DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-diseaseoutbreakdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diseaseoutbreakdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfa7e74c45fc12949ae94a78245ef2ca82267ee8c1cb359c3bf7574d252babeb
products:
  - Data 360
---
# Disease Outbreak DMO

## Object Properties

**Object API Name:** `ssot__DiseaseOutbreak__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DetectionDateTime](#detectiondatetime)
- [DiseaseDefinitionId](#diseasedefinitionid)
- [DiseaseOutbreakName](#diseaseoutbreakname)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LocationReferenceRecordId](#locationreferencerecordid)
- [LocationReferenceRecordObject](#locationreferencerecordobject)
- [ManuallyRecordedConfirmedCount](#manuallyrecordedconfirmedcount)
- [ManuallyRecordedSuspectedCount](#manuallyrecordedsuspectedcount)
- [OutbreakLevel](#outbreaklevel)
- [RelatedDiseaseOutbreakId](#relateddiseaseoutbreakid)
- [ReportedById](#reportedbyid)
- [ReportedByObject](#reportedbyobject)
- [StartDate](#startdate)
- [Status](#status)
- [TotalConfirmedCount](#totalconfirmedcount)
- [TotalSuspectedCount](#totalsuspectedcount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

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
- **Description:** The description of the disease outbreak.

### DetectionDateTime

- **Field API Name:** `ssot__DetectionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the disease outbreak detection.

### DiseaseDefinitionId

- **Field API Name:** `ssot__DiseaseDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The disease definition associated with the disease outbreak.

### DiseaseOutbreakName

- **Field API Name:** `ssot__DiseaseOutbreakName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the disease outbreak name.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date and time of the disease outbreak.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DiseaseOutbreak record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LocationReferenceRecordId

- **Field API Name:** `ssot__LocationReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The location, address, or healthcare facility associated with the disease outbreak.

### LocationReferenceRecordObject

- **Field API Name:** `ssot__LocationReferenceRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Location Record field.

### ManuallyRecordedConfirmedCount

- **Field API Name:** `ssot__ManuallyRecordedConfirmedCount__c`
- **Data Type:** DOUBLE
- **Description:** The manually recorded count of people affected by the disease outbreak, based on informal reports.

### ManuallyRecordedSuspectedCount

- **Field API Name:** `ssot__ManuallyRecordedSuspectedCount__c`
- **Data Type:** DOUBLE
- **Description:** The manually recorded count of people suspected to be affected by the disease outbreak, based on informal reports.

### OutbreakLevel

- **Field API Name:** `ssot__OutbreakLevel__c`
- **Data Type:** TEXT
- **Description:** The geographical scope of the outbreak, such as local, multi-jurisdictional, provincial, national, or facility-based.

### RelatedDiseaseOutbreakId

- **Field API Name:** `ssot__RelatedDiseaseOutbreakId__c`
- **Data Type:** TEXT
- **Description:** A related outbreak associated with the disease outbreak.

### ReportedById

- **Field API Name:** `ssot__ReportedById__c`
- **Data Type:** TEXT
- **Description:** The user who reported the disease outbreak.

### ReportedByObject

- **Field API Name:** `ssot__ReportedByObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Reported By field.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date and time of the disease outbreak.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the disease outbreak.

### TotalConfirmedCount

- **Field API Name:** `ssot__TotalConfirmedCount__c`
- **Data Type:** DOUBLE
- **Description:** The total confirmed count of people affected by the disease outbreak.

### TotalSuspectedCount

- **Field API Name:** `ssot__TotalSuspectedCount__c`
- **Data Type:** DOUBLE
- **Description:** The total suspected count of people affected by the disease outbreak.
