---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f5dc78c5900fbb928ea3cabdf888d1d3a6b5bc84890fc803abe8c12f04fb4f5
title: Appraisal Adjustment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-appraisaladjustmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-appraisaladjustmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 682057e67d8f967ecb038362ee0f6b4a5867983e5dc931d571920475dd109ef6
products:
  - Data 360
---
# Appraisal Adjustment DMO

Represents an adjustment for the appraisal or appraisal item

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AppraisalAdjustment_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AdjustedByRelatedRecordId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **AdjustedByRelatedRecordId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **AppraisalId** has a FOREIGNKEY relationship with the [Appraisal DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-appraisaldmo-dmo.md) `Id` field.
- **AppraisalItemId** has a FOREIGNKEY relationship with the [Appraisal Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-appraisalitemdmo-dmo.md) `Id` field.


## Fields

- [AdjustedByRecordObject](#adjustedbyrecordobject)
- [AdjustedByRelatedRecordId](#adjustedbyrelatedrecordid)
- [AdjustmentValueAmt](#adjustmentvalueamt)
- [AppraisalAdjustmentName](#appraisaladjustmentname)
- [AppraisalAdjustmentStatus](#appraisaladjustmentstatus)
- [AppraisalAdjustmentType](#appraisaladjustmenttype)
- [AppraisalId](#appraisalid)
- [AppraisalItemId](#appraisalitemid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AdjustedByRelatedRecordId](#kq_adjustedbyrelatedrecordid)
- [KQ_AppraisalId](#kq_appraisalid)
- [KQ_AppraisalItemId](#kq_appraisalitemid)
- [KQ_Id](#kq_id)

### AdjustedByRecordObject

- **Field API Name:** `AdjustedByRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the adjusted by record object.

### AdjustedByRelatedRecordId

- **Field API Name:** `AdjustedByRelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AdjustmentValueAmt

- **Field API Name:** `AdjustmentValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the adjustment value amt. Do not include currency symbols or commas.

### AppraisalAdjustmentName

- **Field API Name:** `AppraisalAdjustmentName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the appraisal adjustment name.

### AppraisalAdjustmentStatus

- **Field API Name:** `AppraisalAdjustmentStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the appraisal adjustment status.

### AppraisalAdjustmentType

- **Field API Name:** `AppraisalAdjustmentType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the appraisal adjustment type.

### AppraisalId

- **Field API Name:** `AppraisalId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AppraisalItemId

- **Field API Name:** `AppraisalItemId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AdjustedByRelatedRecordId

- **Field API Name:** `KQ_AdjustedByRelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AdjustedByRelatedRecordId

### KQ_AppraisalId

- **Field API Name:** `KQ_AppraisalId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AppraisalId

### KQ_AppraisalItemId

- **Field API Name:** `KQ_AppraisalItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AppraisalItemId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
