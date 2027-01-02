---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74055cfb21deeb59808ae66090d330b93bcd85eab8fe4901aed3c38499d99f76
title: Energy Attr Cert Purchase DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-energyattrcertpurchasedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-energyattrcertpurchasedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 253c11e6cd45d3ebb1e2d011436755fb9b1c627c9aef77f4ca48bba4ee96d75f
products:
  - Data 360
---
# Energy Attr Cert Purchase DMO

Represents information about the purchase of energy attribute certificates from the clean energy project supplier. The information includes terms of engagement and the delivery type of energy attribute certificate.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `EnergyAttrCertPurchase_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CleanEnergyProjectId** has a FOREIGNKEY relationship with the [Clean Energy Project DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cleanenergyprojectdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CertifiedBy](#certifiedby)
- [CleanEnergyProjectId](#cleanenergyprojectid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [EnergyAttrCertPurchaseName](#energyattrcertpurchasename)
- [ExpectedAnnualPowerGnrnNbr](#expectedannualpowergnrnnbr)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvoiceNumber](#invoicenumber)
- [KQ_CleanEnergyProjectId](#kq_cleanenergyprojectid)
- [KQ_Id](#kq_id)
- [PlannedAnnualPowerGnrnNbr](#plannedannualpowergnrnnbr)
- [ProjRegistryIdentifier](#projregistryidentifier)
- [PurchaseOrderNumber](#purchaseordernumber)
- [PurchaseType](#purchasetype)
- [StartDate](#startdate)
- [TotalSpendAmt](#totalspendamt)
- [TotEnrgyAttrCrAllocMwhNbr](#totenrgyattrcrallocmwhnbr)
- [TotEnrgyAttrCrAvlMwhNbr](#totenrgyattrcravlmwhnbr)
- [TotEnrgyAttrCrPurchMwhNbr](#totenrgyattrcrpurchmwhnbr)
- [TradeLocation](#tradelocation)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CertifiedBy

- **Field API Name:** `CertifiedBy__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the certified by.

### CleanEnergyProjectId

- **Field API Name:** `CleanEnergyProjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity ended.

### EnergyAttrCertPurchaseName

- **Field API Name:** `EnergyAttrCertPurchaseName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the energy attr cert purchase name.

### ExpectedAnnualPowerGnrnNbr

- **Field API Name:** `ExpectedAnnualPowerGnrnNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the expected annual power gnrn nbr. Do not include currency symbols or commas.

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

### InvoiceNumber

- **Field API Name:** `InvoiceNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the invoice number.

### KQ_CleanEnergyProjectId

- **Field API Name:** `KQ_CleanEnergyProjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CleanEnergyProjectId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PlannedAnnualPowerGnrnNbr

- **Field API Name:** `PlannedAnnualPowerGnrnNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the planned annual power gnrn nbr. Do not include currency symbols or commas.

### ProjRegistryIdentifier

- **Field API Name:** `ProjRegistryIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the proj registry identifier.

### PurchaseOrderNumber

- **Field API Name:** `PurchaseOrderNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the purchase order number.

### PurchaseType

- **Field API Name:** `PurchaseType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the purchase type.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity began.

### TotalSpendAmt

- **Field API Name:** `TotalSpendAmt__c`
- **Data Type:** CURRENCY
- **Description:** Monetary amount representing the total spend amt. Do not include currency symbols or commas.

### TotEnrgyAttrCrAllocMwhNbr

- **Field API Name:** `TotEnrgyAttrCrAllocMwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot enrgy attr cr alloc mwh nbr. Do not include currency symbols or commas.

### TotEnrgyAttrCrAvlMwhNbr

- **Field API Name:** `TotEnrgyAttrCrAvlMwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot enrgy attr cr avl mwh nbr. Do not include currency symbols or commas.

### TotEnrgyAttrCrPurchMwhNbr

- **Field API Name:** `TotEnrgyAttrCrPurchMwhNbr__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the tot enrgy attr cr purch mwh nbr. Do not include currency symbols or commas.

### TradeLocation

- **Field API Name:** `TradeLocation__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the trade location.
