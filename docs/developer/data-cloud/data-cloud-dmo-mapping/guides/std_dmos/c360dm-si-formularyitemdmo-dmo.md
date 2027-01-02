---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b840a7150aadde0e853502d644912086baa3ba7a6aae07f8f2bf069a8f5ed1f7
title: Formulary Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-formularyitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-formularyitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbc4b3839aa32179be9268afecf4c8079b727c3e2a47f38eb01c5608defe9fef
products:
  - Data 360
---
# Formulary Item DMO

Represents details of products within the formulary, including the drug tier, coverage and copay.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `FormularyItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FormularyId** has a FOREIGNKEY relationship with the [Formulary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-formularydmo-dmo.md) `Id` field.
- **ItemRecordId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ItemRecordId** has a FOREIGNKEY relationship with the [Life Science Marketable Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-lifesciencemarketableproductdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CopayAmt](#copayamt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [FormularyId](#formularyid)
- [HasQuantityLimit](#hasquantitylimit)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [ItemRecordId](#itemrecordid)
- [ItemRecordObject](#itemrecordobject)
- [KQ_FormularyId](#kq_formularyid)
- [KQ_Id](#kq_id)
- [KQ_ItemRecordId](#kq_itemrecordid)
- [PriorAuthorizationRequiredType](#priorauthorizationrequiredtype)
- [QuantityLimitDescription](#quantitylimitdescription)
- [Status](#status)
- [StepTherapyLimitType](#steptherapylimittype)
- [TierType](#tiertype)
- [TotalCoveredLifeCount](#totalcoveredlifecount)
- [TotalCoveredPharmacyLifeCount](#totalcoveredpharmacylifecount)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CopayAmt

- **Field API Name:** `CopayAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the copay amt. Do not include currency symbols or commas.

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

### EffectiveEndDate

- **Field API Name:** `EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective end date in the YYYY-MM-DD format.

### EffectiveStartDate

- **Field API Name:** `EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective start date in the YYYY-MM-DD format.

### FormularyId

- **Field API Name:** `FormularyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HasQuantityLimit

- **Field API Name:** `HasQuantityLimit__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record has quantity limit (true) or not (false).

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ItemRecordId

- **Field API Name:** `ItemRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ItemRecordObject

- **Field API Name:** `ItemRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the item record object.

### KQ_FormularyId

- **Field API Name:** `KQ_FormularyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FormularyId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ItemRecordId

- **Field API Name:** `KQ_ItemRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ItemRecordId

### PriorAuthorizationRequiredType

- **Field API Name:** `PriorAuthorizationRequiredType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the prior authorization required type.

### QuantityLimitDescription

- **Field API Name:** `QuantityLimitDescription__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the quantity limit description.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.

### StepTherapyLimitType

- **Field API Name:** `StepTherapyLimitType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the step therapy limit type.

### TierType

- **Field API Name:** `TierType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tier type.

### TotalCoveredLifeCount

- **Field API Name:** `TotalCoveredLifeCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of total covered lives for this record.

### TotalCoveredPharmacyLifeCount

- **Field API Name:** `TotalCoveredPharmacyLifeCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of total covered pharmacy lives for this record.
