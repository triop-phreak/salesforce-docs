---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 549e01082831756a0556e14ab97a470db6b22923790d173b33e6fa378abffa02
title: Financial Asset Portfolio Tgt Allocation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-finclassetportfoliotargetallocationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-finclassetportfoliotargetallocationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f94dde9a1df0ea9aaa69de8f0aa03808fd67ac4255293a1de376abe0c67810d9
products:
  - Data 360
---
# Financial Asset Portfolio Tgt Allocation DMO

## Object Properties

**Object API Name:** `ssot__FinancialAssetPortfolioTargetAllocation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

**note:** In a non-default data space, this DMO's API name is `<prefix>_FinclAssetPtfloTargetAllocation__dlm`, where `<prefix>` is the data space prefix. The name is shortened so that it stays within the 40-character limit after the prefix is added.

## Relationships

- **ReferenceTargetId** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.


## Fields

- [ActualAmount](#actualamount)
- [ActualLastUpdatedDateTime](#actuallastupdateddatetime)
- [ActualPercent](#actualpercent)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FinancialHoldingClass](#financialholdingclass)
- [FinancialHoldingSector](#financialholdingsector)
- [FinancialHoldingSubClass](#financialholdingsubclass)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [NegativeToleranceAmount](#negativetoleranceamount)
- [PositiveToleranceAmount](#positivetoleranceamount)
- [ReferenceTargetId](#referencetargetid)
- [ReferenceTargetObject](#referencetargetobject)
- [TargetPercent](#targetpercent)
- [VarianceAmount](#varianceamount)
- [VariancePercent](#variancepercent)

### ActualAmount

- **Field API Name:** `ssot__ActualAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the actual amount. Do not include currency symbols or commas.

### ActualLastUpdatedDateTime

- **Field API Name:** `ssot__ActualLastUpdatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the actual last updated date time.

### ActualPercent

- **Field API Name:** `ssot__ActualPercent__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the actual percent. Do not include currency symbols or commas.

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

### FinancialHoldingClass

- **Field API Name:** `ssot__FinancialHoldingClass__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the financial holding class.

### FinancialHoldingSector

- **Field API Name:** `ssot__FinancialHoldingSector__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the financial holding sector.

### FinancialHoldingSubClass

- **Field API Name:** `ssot__FinancialHoldingSubClass__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the financial holding sub class.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### NegativeToleranceAmount

- **Field API Name:** `ssot__NegativeToleranceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the negative tolerance amount. Do not include currency symbols or commas.

### PositiveToleranceAmount

- **Field API Name:** `ssot__PositiveToleranceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the positive tolerance amount. Do not include currency symbols or commas.

### ReferenceTargetId

- **Field API Name:** `ssot__ReferenceTargetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ReferenceTargetObject

- **Field API Name:** `ssot__ReferenceTargetObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the reference target object.

### TargetPercent

- **Field API Name:** `ssot__TargetPercent__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the target percent. Do not include currency symbols or commas.

### VarianceAmount

- **Field API Name:** `ssot__VarianceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the variance amount. Do not include currency symbols or commas.

### VariancePercent

- **Field API Name:** `ssot__VariancePercent__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the variance percent. Do not include currency symbols or commas.
