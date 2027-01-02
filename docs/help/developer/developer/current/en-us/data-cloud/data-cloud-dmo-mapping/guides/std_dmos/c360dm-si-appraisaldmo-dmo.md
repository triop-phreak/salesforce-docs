---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af3dca7d5dee0513b731a3931ea3d2d3f57208287d8f62dac112268075ff8b3a
title: Appraisal DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-appraisaldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-appraisaldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c8ad3dafc8094ab0fa50eafb5f7a1afd75cb6e9b8270d2bcce09e45522ca049
products:
  - Data 360
---
# Appraisal DMO

Represents the appraisal for one or more items.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `Appraisal_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AppraisedByRelatedRecordId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **AppraisedByRelatedRecordId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **InitiatedByRelatedRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **InitiatedByRelatedRecordId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **InitiatedByRelatedRecordId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.


## Fields

- [AppraisalName](#appraisalname)
- [AppraisalStatus](#appraisalstatus)
- [AppraisedByRecordObject](#appraisedbyrecordobject)
- [AppraisedByRelatedRecordId](#appraisedbyrelatedrecordid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentText](#commenttext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FeeAmt](#feeamt)
- [FinalAppraisalValueAmt](#finalappraisalvalueamt)
- [Id](#id)
- [InitiatedByRecordObject](#initiatedbyrecordobject)
- [InitiatedByRelatedRecordId](#initiatedbyrelatedrecordid)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AppraisedByRelatedRecordId](#kq_appraisedbyrelatedrecordid)
- [KQ_Id](#kq_id)
- [KQ_InitiatedByRelatedRecordId](#kq_initiatedbyrelatedrecordid)
- [KQ_RelatedRecordId](#kq_relatedrecordid)
- [PurposeType](#purposetype)
- [RelatedRecordId](#relatedrecordid)
- [RelatedRecordObject](#relatedrecordobject)
- [TotalAdjustmentValueAmt](#totaladjustmentvalueamt)
- [TotalItemFinalValueAmt](#totalitemfinalvalueamt)
- [ValidityEndDate](#validityenddate)

### AppraisalName

- **Field API Name:** `AppraisalName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the appraisal name.

### AppraisalStatus

- **Field API Name:** `AppraisalStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the appraisal status.

### AppraisedByRecordObject

- **Field API Name:** `AppraisedByRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the appraised by record object.

### AppraisedByRelatedRecordId

- **Field API Name:** `AppraisedByRelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentText

- **Field API Name:** `CommentText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the comment text.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FeeAmt

- **Field API Name:** `FeeAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the fee amt. Do not include currency symbols or commas.

### FinalAppraisalValueAmt

- **Field API Name:** `FinalAppraisalValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the final appraisal value amt. Do not include currency symbols or commas.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InitiatedByRecordObject

- **Field API Name:** `InitiatedByRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the initiated by record object.

### InitiatedByRelatedRecordId

- **Field API Name:** `InitiatedByRelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is active (true) or not (false).

### KQ_AppraisedByRelatedRecordId

- **Field API Name:** `KQ_AppraisedByRelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AppraisedByRelatedRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InitiatedByRelatedRecordId

- **Field API Name:** `KQ_InitiatedByRelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InitiatedByRelatedRecordId

### KQ_RelatedRecordId

- **Field API Name:** `KQ_RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedRecordId

### PurposeType

- **Field API Name:** `PurposeType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the purpose type.

### RelatedRecordId

- **Field API Name:** `RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedRecordObject

- **Field API Name:** `RelatedRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related record object.

### TotalAdjustmentValueAmt

- **Field API Name:** `TotalAdjustmentValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the total adjustment value amt. Do not include currency symbols or commas.

### TotalItemFinalValueAmt

- **Field API Name:** `TotalItemFinalValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the total item final value amt. Do not include currency symbols or commas.

### ValidityEndDate

- **Field API Name:** `ValidityEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the validity end date in the YYYY-MM-DD format.
