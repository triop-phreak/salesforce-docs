---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4aea64df90328df673929cda20ad8acde309a30b6b177ac839eb5f6306f656a
title: Content Source DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contentsourcedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contentsourcedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fbea11199f2f30f26f8da186c1ae19646782dd9cce0d0a2d005d8914c6a978a
products:
  - Data 360
---
# Content Source DMO

Represents the data source that's referenced by an object.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ContentSource_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentSourceName](#contentsourcename)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExtractDataMapperInputTxt](#extractdatamapperinputtxt)
- [ExtractDataMapperName](#extractdatamappername)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [RelatedFieldApiName](#relatedfieldapiname)
- [RelatedObjectApiName](#relatedobjectapiname)
- [RelatedRecordIdentifier](#relatedrecordidentifier)
- [TransformDataMapperName](#transformdatamappername)
- [Type](#type)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentSourceName

- **Field API Name:** `ContentSourceName__c`
- **Data Type:** TEXT
- **Description:** The name of the content source record.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExtractDataMapperInputTxt

- **Field API Name:** `ExtractDataMapperInputTxt__c`
- **Data Type:** TEXT
- **Description:** The input to the OmniStudio Data Mapper that extracts data from the content source.

### ExtractDataMapperName

- **Field API Name:** `ExtractDataMapperName__c`
- **Data Type:** TEXT
- **Description:** The name of the OmniStudio Data Mapper that extracts data from the content source.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the content source record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RelatedFieldApiName

- **Field API Name:** `RelatedFieldApiName__c`
- **Data Type:** TEXT
- **Description:** The API name of the field in the related object that contains the data for the content source.

### RelatedObjectApiName

- **Field API Name:** `RelatedObjectApiName__c`
- **Data Type:** TEXT
- **Description:** The API name of the object associated with the content source.

### RelatedRecordIdentifier

- **Field API Name:** `RelatedRecordIdentifier__c`
- **Data Type:** TEXT
- **Description:** The identifier of the record that contains the data for the content source.

### TransformDataMapperName

- **Field API Name:** `TransformDataMapperName__c`
- **Data Type:** TEXT
- **Description:** The name of the OmniStudio Data Mapper that transforms data from the content source.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of content source.
