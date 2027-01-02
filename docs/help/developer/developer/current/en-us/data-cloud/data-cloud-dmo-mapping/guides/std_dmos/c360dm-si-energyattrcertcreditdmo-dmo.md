---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d87edf7fcaf556eeb528b2c19324abdfc41383fd291621f6cff92ab9b7322c75
title: Energy Attr Cert Credit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-energyattrcertcreditdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-energyattrcertcreditdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea8e2630e8a33e95889862e329c0f77b308c9fe6549155fa4f2ed2bf6bb96dde
products:
  - Data 360
---
# Energy Attr Cert Credit DMO

Represents information about the energy attribute certificate credits related to energy attribute certificate purchase.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EnergyAttrCertCredit_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EnergyAttrCertPurchaseId** has a FOREIGNKEY relationship with the [Energy Attr Cert Purchase DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-energyattrcertpurchasedmo-dmo.md) `Id` field.
- **CleanEnergyProjectId** has a FOREIGNKEY relationship with the [Clean Energy Project DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cleanenergyprojectdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CleanEnergyProjectId](#cleanenergyprojectid)
- [CleanEnergyType](#cleanenergytype)
- [CostPerUnitAmt](#costperunitamt)
- [CreditsAllocatedInMwhNbr](#creditsallocatedinmwhnbr)
- [CreditsAvailableInMwhNbr](#creditsavailableinmwhnbr)
- [CreditsIssueDate](#creditsissuedate)
- [CreditsPurchasedInMwhNbr](#creditspurchasedinmwhnbr)
- [CreditsRetiredDate](#creditsretireddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EnergyAttrCertCreditName](#energyattrcertcreditname)
- [EnergyAttrCertPurchaseId](#energyattrcertpurchaseid)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRetired](#isretired)
- [KQ_CleanEnergyProjectId](#kq_cleanenergyprojectid)
- [KQ_EnergyAttrCertPurchaseId](#kq_energyattrcertpurchaseid)
- [KQ_Id](#kq_id)
- [PurchaseDate](#purchasedate)
- [SupplierId](#supplierid)
- [TotalCostAmt](#totalcostamt)
- [VintagePeriod](#vintageperiod)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CleanEnergyProjectId

- **Field API Name:** `CleanEnergyProjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CleanEnergyType

- **Field API Name:** `CleanEnergyType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the clean energy type.

### CostPerUnitAmt

- **Field API Name:** `CostPerUnitAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the cost per unit amt. Do not include currency symbols or commas.

### CreditsAllocatedInMwhNbr

- **Field API Name:** `CreditsAllocatedInMwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the credits allocated in mwh nbr. Do not include currency symbols or commas.

### CreditsAvailableInMwhNbr

- **Field API Name:** `CreditsAvailableInMwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the credits available in mwh nbr. Do not include currency symbols or commas.

### CreditsIssueDate

- **Field API Name:** `CreditsIssueDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the credits issue date in the YYYY-MM-DD format.

### CreditsPurchasedInMwhNbr

- **Field API Name:** `CreditsPurchasedInMwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the credits purchased in mwh nbr. Do not include currency symbols or commas.

### CreditsRetiredDate

- **Field API Name:** `CreditsRetiredDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the credits retired date in the YYYY-MM-DD format.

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

### EnergyAttrCertCreditName

- **Field API Name:** `EnergyAttrCertCreditName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the energy attr cert credit name.

### EnergyAttrCertPurchaseId

- **Field API Name:** `EnergyAttrCertPurchaseId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external identifier.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRetired

- **Field API Name:** `IsRetired__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is retired (true) or not (false).

### KQ_CleanEnergyProjectId

- **Field API Name:** `KQ_CleanEnergyProjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CleanEnergyProjectId

### KQ_EnergyAttrCertPurchaseId

- **Field API Name:** `KQ_EnergyAttrCertPurchaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EnergyAttrCertPurchaseId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PurchaseDate

- **Field API Name:** `PurchaseDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the purchase date in the YYYY-MM-DD format.

### SupplierId

- **Field API Name:** `SupplierId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TotalCostAmt

- **Field API Name:** `TotalCostAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the total cost amt. Do not include currency symbols or commas.

### VintagePeriod

- **Field API Name:** `VintagePeriod__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the vintage period.
