---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57f433af458e8dc5b3c5062d2e3f0220e6adf78bc545482b380482b4e06e33fd
title: Clinical Measure DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-clinicalmeasuredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalmeasuredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fc03dbe90e895a18d2f9b119baf2476fe6571cd2f6544fa5fadf287c9ba09b7
products:
  - Data 360
---
# Clinical Measure DMO

Represents a clinical measure used to evaluate patient care quality and outcomes.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ClinicalMeasure_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalMeasureDescription](#clinicalmeasuredescription)
- [ClinicalRcmdSummary](#clinicalrcmdsummary)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [PublisherName](#publishername)
- [PurposeText](#purposetext)
- [RelatedResources](#relatedresources)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalMeasureDescription

- **Field API Name:** `ClinicalMeasureDescription__c`
- **Data Type:** TEXT
- **Description:** The description of the clinical measure.

### ClinicalRcmdSummary

- **Field API Name:** `ClinicalRcmdSummary__c`
- **Data Type:** TEXT
- **Description:** A summary of relevant clinical guidelines or other clinical recommendations supporting the clinical measure.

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

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PublisherName

- **Field API Name:** `PublisherName__c`
- **Data Type:** TEXT
- **Description:** The individual or organization that publishes and maintains the clinical measure.

### PurposeText

- **Field API Name:** `PurposeText__c`
- **Data Type:** TEXT
- **Description:** A short explanation of why a clinical measure is needed.

### RelatedResources

- **Field API Name:** `RelatedResources__c`
- **Data Type:** TEXT
- **Description:** Supplementary resources or materials supporting a clinical measure, such as additional documentation and citations.
