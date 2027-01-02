---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a21f403691e28308f1d9719ebbbd3f4e36876fb19affcaba040728a6402c6887
title: Retail Visit KPI DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-retailvisitkpidmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-retailvisitkpidmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fca2557b136116dd20f58a25e3f77c6a94055d5d5ff32820686c34babe89b38
products:
  - Data 360
---
# Retail Visit KPI DMO

## Object Properties

**Object API Name:** `ssot__RetailVisitKPI__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccountId](#accountid)
- [ActualValue](#actualvalue)
- [ActualValueDataType](#actualvaluedatatype)
- [AssessmentIndicatorDefinitionId](#assessmentindicatordefinitionid)
- [AssessmentTaskId](#assessmenttaskid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisplayOrder](#displayorder)
- [Id](#id)
- [InStoreLocationId](#instorelocationid)
- [InternalOrganizationId](#internalorganizationid)
- [IsManuallyAnswered](#ismanuallyanswered)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PlanogramId](#planogramid)
- [ProductCategoryId](#productcategoryid)
- [ProductId](#productid)
- [PromotionId](#promotionid)
- [RetailStoreGroupId](#retailstoregroupid)
- [RetailStoreId](#retailstoreid)
- [SourceContextObject](#sourcecontextobject)
- [SourceContextObjectRecordId](#sourcecontextobjectrecordid)
- [TargetValue](#targetvalue)
- [TargetValueDataType](#targetvaluedatatype)
- [UnitOfMeasureId](#unitofmeasureid)
- [UploadedImageCount](#uploadedimagecount)
- [VisitId](#visitid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The parent store account for which the KPI was captured.

### ActualValue

- **Field API Name:** `ssot__ActualValue__c`
- **Data Type:** TEXT
- **Description:** The expected KPI value for an assessment indicator definition against which the actual value is captured.

### ActualValueDataType

- **Field API Name:** `ssot__ActualValueDataType__c`
- **Data Type:** TEXT
- **Description:** Represemts the data type of Actual Value. For example, Boolean, Decimal, Integer, String, Date.

### AssessmentIndicatorDefinitionId

- **Field API Name:** `ssot__AssessmentIndicatorDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The assessment indicator definition ID that indicates the kind of parameter that's  audited.

### AssessmentTaskId

- **Field API Name:** `ssot__AssessmentTaskId__c`
- **Data Type:** TEXT
- **Description:** The assessment task Id under which this KPI data is being captured.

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

### DisplayOrder

- **Field API Name:** `ssot__DisplayOrder__c`
- **Data Type:** DOUBLE
- **Description:** The sequence in which the KPI must be displayed.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this RetailVisitKPI record. Maximum size is 15 characters.

### InStoreLocationId

- **Field API Name:** `ssot__InStoreLocationId__c`
- **Data Type:** TEXT
- **Description:** Represents Id of the in-store location for which the KPI value is associated with.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsManuallyAnswered

- **Field API Name:** `ssot__IsManuallyAnswered__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the manually answered or preset answer which may come from previous visit.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the retail visit KPI record.

### PlanogramId

- **Field API Name:** `ssot__PlanogramId__c`
- **Data Type:** TEXT
- **Description:** The id of the image i.e. planogram which is associated with KPI record.

### ProductCategoryId

- **Field API Name:** `ssot__ProductCategoryId__c`
- **Data Type:** TEXT
- **Description:** The id of the product category for which the KPI value is associated with.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The id of the product for which the KPI value is associated with.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** The id of the promotion for which the KPI value is associated with.

### RetailStoreGroupId

- **Field API Name:** `ssot__RetailStoreGroupId__c`
- **Data Type:** TEXT
- **Description:** The id of the retail store group for which the assessment indicator definition is defined.

### RetailStoreId

- **Field API Name:** `ssot__RetailStoreId__c`
- **Data Type:** TEXT
- **Description:** The id of the retail store for which the assessment indicator definition is defined.

### SourceContextObject

- **Field API Name:** `ssot__SourceContextObject__c`
- **Data Type:** TEXT
- **Description:** The name of the Source Context Object Record field.

### SourceContextObjectRecordId

- **Field API Name:** `ssot__SourceContextObjectRecordId__c`
- **Data Type:** TEXT
- **Description:** The record id of the object for which the KPI is being captuered.

### TargetValue

- **Field API Name:** `ssot__TargetValue__c`
- **Data Type:** TEXT
- **Description:** The expected KPI value for an assessment indicator definition against which the actual value is captured.

### TargetValueDataType

- **Field API Name:** `ssot__TargetValueDataType__c`
- **Data Type:** TEXT
- **Description:** Represemts the data type of Target Value. For example, Boolean, Decimal, Integer, String, Date.

### UnitOfMeasureId

- **Field API Name:** `ssot__UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** The unit used to measure the assessment indicator definition.

### UploadedImageCount

- **Field API Name:** `ssot__UploadedImageCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of images uploaded against a assesment indicator defintion.

### VisitId

- **Field API Name:** `ssot__VisitId__c`
- **Data Type:** TEXT
- **Description:** The associated visit.
