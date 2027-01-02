---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a5e2ba19fba88411d552475c222c5d4749a7e21fa555f813ea4f04b17e5cde7
title: Care Request Supporting Cntnt DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carerequestsupportingcntntdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestsupportingcntntdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7204183a22e266288de310ad64680fd5af2134449583eed1fc57395bb4b565d6
products:
  - Data 360
---
# Care Request Supporting Cntnt DMO

Represents supporting content associated with a care request such as assessments or documents.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CareRequestSupportingCntnt_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CareRequestId** has a FOREIGNKEY relationship with the [Care Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carerequestdmo-dmo.md) `Id` field.
- **ContentRefRecordId** has a FOREIGNKEY relationship with the [Assessment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentdmo-dmo.md) `Id` field.
- **CategoryCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **InformationTypeCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ReasonCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.


## Fields

- [CareRequestId](#carerequestid)
- [CategoryCodeId](#categorycodeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentReferenceObject](#contentreferenceobject)
- [ContentRefRecordId](#contentrefrecordid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InformationTypeCodeId](#informationtypecodeid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareRequestId](#kq_carerequestid)
- [KQ_CategoryCodeId](#kq_categorycodeid)
- [KQ_ContentRefRecordId](#kq_contentrefrecordid)
- [KQ_Id](#kq_id)
- [KQ_InformationTypeCodeId](#kq_informationtypecodeid)
- [KQ_ReasonCodeId](#kq_reasoncodeid)
- [ReasonCodeId](#reasoncodeid)
- [RequestedDateTime](#requesteddatetime)
- [SequenceNumber](#sequencenumber)
- [SubmissionType](#submissiontype)
- [SubmittedDateTime](#submitteddatetime)
- [SupportingContentName](#supportingcontentname)

### CareRequestId

- **Field API Name:** `CareRequestId__c`
- **Data Type:** TEXT
- **Description:** The care request that the supporting content is captured for.

### CategoryCodeId

- **Field API Name:** `CategoryCodeId__c`
- **Data Type:** TEXT
- **Description:** The code representing the category that the supporting content belongs to.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentReferenceObject

- **Field API Name:** `ContentReferenceObject__c`
- **Data Type:** TEXT
- **Description:** Name of the content reference record object.

### ContentRefRecordId

- **Field API Name:** `ContentRefRecordId__c`
- **Data Type:** TEXT
- **Description:** The assessment or content document used as the supporting content.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InformationTypeCodeId

- **Field API Name:** `InformationTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** The code representing the type of supporting content added to the care request.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareRequestId

- **Field API Name:** `KQ_CareRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareRequestId

### KQ_CategoryCodeId

- **Field API Name:** `KQ_CategoryCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CategoryCodeId

### KQ_ContentRefRecordId

- **Field API Name:** `KQ_ContentRefRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentRefRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InformationTypeCodeId

- **Field API Name:** `KQ_InformationTypeCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InformationTypeCodeId

### KQ_ReasonCodeId

- **Field API Name:** `KQ_ReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReasonCodeId

### ReasonCodeId

- **Field API Name:** `ReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** The code representing the reason why the supporting content is required.

### RequestedDateTime

- **Field API Name:** `RequestedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the supporting content was requested.

### SequenceNumber

- **Field API Name:** `SequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sequence number of the content when multiple contents are available.

### SubmissionType

- **Field API Name:** `SubmissionType__c`
- **Data Type:** TEXT
- **Description:** Specifies the channel that's used to submit the supporting content. Possible values are: CDex, Fax, Other, Portal, X12

### SubmittedDateTime

- **Field API Name:** `SubmittedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the supporting content was submitted.

### SupportingContentName

- **Field API Name:** `SupportingContentName__c`
- **Data Type:** TEXT
- **Description:** The name of the record.
