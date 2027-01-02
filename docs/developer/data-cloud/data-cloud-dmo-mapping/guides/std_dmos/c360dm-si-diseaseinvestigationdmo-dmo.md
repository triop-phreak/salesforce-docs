---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04581bbaba97ee133e4b24346fce0226150a277e0401e4082e7b3c1f74705b3d
title: Disease Investigation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-diseaseinvestigationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diseaseinvestigationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee4024b892981e71ea5e41071ef21f09a1aa35e9abc11dbe1c9f6a841e5be502
products:
  - Data 360
---
# Disease Investigation DMO

## Object Properties

**Object API Name:** `ssot__DiseaseInvestigation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AssigneeReferenceRecordId](#assigneereferencerecordid)
- [AssigneeReferenceRecordObject](#assigneereferencerecordobject)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentText](#commenttext)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiseaseDefinitionId](#diseasedefinitionid)
- [DiseaseInvestigationName](#diseaseinvestigationname)
- [DiseaseOutbreakId](#diseaseoutbreakid)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LocationReferenceRecordId](#locationreferencerecordid)
- [LocationReferenceRecordObject](#locationreferencerecordobject)
- [RelatedDiseaseInvestigationId](#relateddiseaseinvestigationid)
- [StartDateTime](#startdatetime)
- [Status](#status)
- [Type](#type)

### AssigneeReferenceRecordId

- **Field API Name:** `ssot__AssigneeReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** The user responsible for conducting the disease investigation.

### AssigneeReferenceRecordObject

- **Field API Name:** `ssot__AssigneeReferenceRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Asignee Record field.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentText

- **Field API Name:** `ssot__CommentText__c`
- **Data Type:** TEXT
- **Description:** Comments or notes related to the disease investigation.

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

### DiseaseDefinitionId

- **Field API Name:** `ssot__DiseaseDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The disease definition associated with the disease investigation.

### DiseaseInvestigationName

- **Field API Name:** `ssot__DiseaseInvestigationName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the disease investigation name.

### DiseaseOutbreakId

- **Field API Name:** `ssot__DiseaseOutbreakId__c`
- **Data Type:** TEXT
- **Description:** The disease outbreak associated with the disease investigation.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The end date and time of the disease investigation.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DiseaseInvestigation record. Maximum size is 15 characters.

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
- **Description:** The location or address associated with the disease investigation.

### LocationReferenceRecordObject

- **Field API Name:** `ssot__LocationReferenceRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Location Record field.

### RelatedDiseaseInvestigationId

- **Field API Name:** `ssot__RelatedDiseaseInvestigationId__c`
- **Data Type:** TEXT
- **Description:** A related disease investigation associated with the disease investigation.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The start date and time of the disease investigation.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the disease investigation.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of disease investigation.
