---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa616e8207b1ca22ccdd592c170640ff72ea7d9880420e0230d0770f8bfb7f43
title: Appraisal Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-appraisalitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-appraisalitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e59b34f61fb87b59089c33d6a9a9e73df44417938de6757380fdd2d2accbe29b
products:
  - Data 360
---
# Appraisal Item DMO

Represents an item that is appraised, such as a vehicle or an asset.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AppraisalItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **AppraisalId** has a FOREIGNKEY relationship with the [Appraisal DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-appraisaldmo-dmo.md) `Id` field.
- **AppraisedByRelatedRecordId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **AppraisedByRelatedRecordId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Vehicle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-vehicledmo-dmo.md) `Id` field.
- **RelatedRecordId** has a FOREIGNKEY relationship with the [Party Financial Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyfinancialassetdmo-dmo.md) `Id` field.
- **UsageUnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [AddressId](#addressid)
- [AppraisalId](#appraisalid)
- [AppraisalItemName](#appraisalitemname)
- [AppraisalItemType](#appraisalitemtype)
- [AppraisedByRecordObject](#appraisedbyrecordobject)
- [AppraisedByRelatedRecordId](#appraisedbyrelatedrecordid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConditionType](#conditiontype)
- [CustomerAskingValueAmt](#customeraskingvalueamt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExteriorColorName](#exteriorcolorname)
- [FinalValueAmt](#finalvalueamt)
- [FinalValueDate](#finalvaluedate)
- [Id](#id)
- [IdentificationNumber](#identificationnumber)
- [InitialValueAmt](#initialvalueamt)
- [InitialValueLogicText](#initialvaluelogictext)
- [InstallDate](#installdate)
- [InternalOrganizationId](#internalorganizationid)
- [IsAddOnIncluded](#isaddonincluded)
- [IsCustomized](#iscustomized)
- [IsHandoverComplete](#ishandovercomplete)
- [KQ_AddressId](#kq_addressid)
- [KQ_AppraisalId](#kq_appraisalid)
- [KQ_AppraisedByRelatedRecordId](#kq_appraisedbyrelatedrecordid)
- [KQ_Id](#kq_id)
- [KQ_RelatedRecordId](#kq_relatedrecordid)
- [KQ_UsageUnitOfMeasureId](#kq_usageunitofmeasureid)
- [LicensePlateNumber](#licenseplatenumber)
- [MakeName](#makename)
- [ManufacturedDate](#manufactureddate)
- [ModelName](#modelname)
- [ModelYear](#modelyear)
- [OwnershipType](#ownershiptype)
- [PurchaseDate](#purchasedate)
- [RegistrationState](#registrationstate)
- [RegistrationZipCode](#registrationzipcode)
- [RelatedRecordId](#relatedrecordid)
- [RelatedRecordObject](#relatedrecordobject)
- [TotalAdjustmentValueAmt](#totaladjustmentvalueamt)
- [TrimName](#trimname)
- [UsageNumber](#usagenumber)
- [UsageUnitOfMeasureId](#usageunitofmeasureid)
- [WarrantyEndDate](#warrantyenddate)

### AddressId

- **Field API Name:** `AddressId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AppraisalId

- **Field API Name:** `AppraisalId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AppraisalItemName

- **Field API Name:** `AppraisalItemName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the appraisal item name.

### AppraisalItemType

- **Field API Name:** `AppraisalItemType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the appraisal item type.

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

### ConditionType

- **Field API Name:** `ConditionType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the condition type.

### CustomerAskingValueAmt

- **Field API Name:** `CustomerAskingValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the customer asking value amt. Do not include currency symbols or commas.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExteriorColorName

- **Field API Name:** `ExteriorColorName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the exterior color name.

### FinalValueAmt

- **Field API Name:** `FinalValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the final value amt. Do not include currency symbols or commas.

### FinalValueDate

- **Field API Name:** `FinalValueDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the final value date in the YYYY-MM-DD format.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IdentificationNumber

- **Field API Name:** `IdentificationNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the identification number.

### InitialValueAmt

- **Field API Name:** `InitialValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the initial value amt. Do not include currency symbols or commas.

### InitialValueLogicText

- **Field API Name:** `InitialValueLogicText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the initial value logic text.

### InstallDate

- **Field API Name:** `InstallDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the install date in the YYYY-MM-DD format.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAddOnIncluded

- **Field API Name:** `IsAddOnIncluded__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is add on included (true) or not (false).

### IsCustomized

- **Field API Name:** `IsCustomized__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is customized (true) or not (false).

### IsHandoverComplete

- **Field API Name:** `IsHandoverComplete__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is handover complete (true) or not (false).

### KQ_AddressId

- **Field API Name:** `KQ_AddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AddressId

### KQ_AppraisalId

- **Field API Name:** `KQ_AppraisalId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AppraisalId

### KQ_AppraisedByRelatedRecordId

- **Field API Name:** `KQ_AppraisedByRelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AppraisedByRelatedRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedRecordId

- **Field API Name:** `KQ_RelatedRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedRecordId

### KQ_UsageUnitOfMeasureId

- **Field API Name:** `KQ_UsageUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UsageUnitOfMeasureId

### LicensePlateNumber

- **Field API Name:** `LicensePlateNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the license plate number.

### MakeName

- **Field API Name:** `MakeName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the make name.

### ManufacturedDate

- **Field API Name:** `ManufacturedDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the manufactured date in the YYYY-MM-DD format.

### ModelName

- **Field API Name:** `ModelName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the model name.

### ModelYear

- **Field API Name:** `ModelYear__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the model year.

### OwnershipType

- **Field API Name:** `OwnershipType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ownership type.

### PurchaseDate

- **Field API Name:** `PurchaseDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the purchase date in the YYYY-MM-DD format.

### RegistrationState

- **Field API Name:** `RegistrationState__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the registration state.

### RegistrationZipCode

- **Field API Name:** `RegistrationZipCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the registration zip code.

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

### TrimName

- **Field API Name:** `TrimName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the trim name.

### UsageNumber

- **Field API Name:** `UsageNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the usage number. Do not include currency symbols or commas.

### UsageUnitOfMeasureId

- **Field API Name:** `UsageUnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### WarrantyEndDate

- **Field API Name:** `WarrantyEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the warranty end date in the YYYY-MM-DD format.
