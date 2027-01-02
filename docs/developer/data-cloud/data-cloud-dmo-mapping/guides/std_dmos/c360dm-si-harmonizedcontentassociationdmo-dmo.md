---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f893d39d7a907df6cf7f5aeae8ed7f6df2f47ae61d8735825e874a514105a97b
title: Harmonized Content Association DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-harmonizedcontentassociationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-harmonizedcontentassociationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15cc398c4f7b59488ff8631abfb6f8109b48658d197cd704e14e582996683524
products:
  - Data 360
---
# Harmonized Content Association DMO

Relates a Harmonized Content document with an instance of Case, Work Order or other business entity. The Harmonized Content often serves the same purpose as a Knowledge Article and is associated to the business entity for similar reasons.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `HarmonizedContentAssociation_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HarmonizedContentId** has a FOREIGNKEY relationship with the [Harmonized Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-harmonizedcontentdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Work Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataCloudContentId](#datacloudcontentid)
- [DataCloudObjectName](#datacloudobjectname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HarmonizedContentId](#harmonizedcontentid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_HarmonizedContentId](#kq_harmonizedcontentid)
- [KQ_Id](#kq_id)
- [KQ_RelatedRecordId](#kq_relatedrecordid)
- [RelatedRecordId](#relatedrecordid)
- [RelatedRecordObject](#relatedrecordobject)
- [SalesforceId](#salesforceid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataCloudContentId

- **Field API Name:** `DataCloudContentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataCloudObjectName

- **Field API Name:** `DataCloudObjectName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the data cloud object name.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HarmonizedContentId

- **Field API Name:** `HarmonizedContentId__c`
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

### KQ_HarmonizedContentId

- **Field API Name:** `KQ_HarmonizedContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HarmonizedContentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedRecordId

- **Field API Name:** `KQ_RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedRecordId

### RelatedRecordId

- **Field API Name:** `RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedRecordObject

- **Field API Name:** `RelatedRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related record object.

### SalesforceId

- **Field API Name:** `SalesforceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
