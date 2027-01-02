---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f7aba1ccd0ee97596d1b4e609f215edd3199d8695b71f1e13617ad0ee0665bf
title: Engagement Analysis Text Association DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementanalysistextassociationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysistextassociationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23b31a1700793b1f0788ca6044c578ddfec87966a75d1e40e35ac377784285ab
products:
  - Data 360
---
# Engagement Analysis Text Association DMO

A junction DMO linking each EngagementAnalysisText object to the record from where the data is to be processed to generate insights (for example, Case, WorkOrder, Opportunity).

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EngagementAnalysisTextAssociation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EngagementAnalysisTextId** has a FOREIGNKEY relationship with the [Engagement Analysis Text DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysistextdmo-dmo.md) `Id` field.


## Fields

- [AssociatedObject](#associatedobject)
- [AssociatedRecordId](#associatedrecordid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementAnalysisTextId](#engagementanalysistextid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EngagementAnalysisTextId](#kq_engagementanalysistextid)
- [KQ_Id](#kq_id)

### AssociatedObject

- **Field API Name:** `AssociatedObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the associated object.

### AssociatedRecordId

- **Field API Name:** `AssociatedRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementAnalysisTextId

- **Field API Name:** `EngagementAnalysisTextId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EngagementAnalysisTextId

- **Field API Name:** `KQ_EngagementAnalysisTextId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementAnalysisTextId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
