---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e13256539c8cb0363597101c4eeb7257562bdfe0025ea25b37d8ed80cf147b8
title: Sustainability Credit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sustainabilitycreditdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sustainabilitycreditdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1eae27a369a55e085e37191dcbadee8cb7bcee0355a60b9e6d0784c310fdf711
products:
  - Data 360
---
# Sustainability Credit DMO

Represents the credits that a company buys to offset its carbon emissions.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SustainabilityCredit_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SustainabilityPurchaseId** has a FOREIGNKEY relationship with the [Sustainability Purchase DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sustainabilitypurchasedmo-dmo.md) `Id` field.
- **CrbnCreditProjectId** has a FOREIGNKEY relationship with the [Crbn Credit Project DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-crbncreditprojectdmo-dmo.md) `Id` field.
- **SupplierId** has a FOREIGNKEY relationship with the [Supplier DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-supplierdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CostPerUnitAmt](#costperunitamt)
- [CrbnCreditProjectId](#crbncreditprojectid)
- [CreditsAllocatedQty](#creditsallocatedqty)
- [CreditsAvailableQty](#creditsavailableqty)
- [CreditsIssueDate](#creditsissuedate)
- [CreditsPurchasedQty](#creditspurchasedqty)
- [CreditsRetiredDate](#creditsretireddate)
- [CreditsUnit](#creditsunit)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CrbnCreditProjectId](#kq_crbncreditprojectid)
- [KQ_Id](#kq_id)
- [KQ_SupplierId](#kq_supplierid)
- [KQ_SustainabilityPurchaseId](#kq_sustainabilitypurchaseid)
- [PurchaseDate](#purchasedate)
- [Status](#status)
- [SupplierId](#supplierid)
- [SustainabilityCreditName](#sustainabilitycreditname)
- [SustainabilityPurchaseId](#sustainabilitypurchaseid)
- [TotalCostAmt](#totalcostamt)
- [VintageYearTxt](#vintageyeartxt)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CostPerUnitAmt

- **Field API Name:** `CostPerUnitAmt__c`
- **Data Type:** CURRENCY
- **Description:** The cost of each unit of credits.

### CrbnCreditProjectId

- **Field API Name:** `CrbnCreditProjectId__c`
- **Data Type:** TEXT
- **Description:** The carbon credit project associated with the sustainability credit.

### CreditsAllocatedQty

- **Field API Name:** `CreditsAllocatedQty__c`
- **Data Type:** DOUBLE
- **Description:** The number of credits that are allocated to the organization's emissions inventory.

### CreditsAvailableQty

- **Field API Name:** `CreditsAvailableQty__c`
- **Data Type:** DOUBLE
- **Description:** The number of credits that are available after allocation.

### CreditsIssueDate

- **Field API Name:** `CreditsIssueDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the credits were issued.

### CreditsPurchasedQty

- **Field API Name:** `CreditsPurchasedQty__c`
- **Data Type:** DOUBLE
- **Description:** The number of credits that the organization purchases.

### CreditsRetiredDate

- **Field API Name:** `CreditsRetiredDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the credits are retired from the registry.

### CreditsUnit

- **Field API Name:** `CreditsUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the credits.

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
- **Description:** A description of the sustainability credit.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external identifier of the sustainability credit record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the sustainability credit record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CrbnCreditProjectId

- **Field API Name:** `KQ_CrbnCreditProjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CrbnCreditProjectId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SupplierId

- **Field API Name:** `KQ_SupplierId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SupplierId

### KQ_SustainabilityPurchaseId

- **Field API Name:** `KQ_SustainabilityPurchaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SustainabilityPurchaseId

### PurchaseDate

- **Field API Name:** `PurchaseDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the credits were purchased.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the sustainability credit.

### SupplierId

- **Field API Name:** `SupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier associated with the sustainability credit.

### SustainabilityCreditName

- **Field API Name:** `SustainabilityCreditName__c`
- **Data Type:** TEXT
- **Description:** The name of the sustainability credit record.

### SustainabilityPurchaseId

- **Field API Name:** `SustainabilityPurchaseId__c`
- **Data Type:** TEXT
- **Description:** The sustainability purchase that the credits were bought in, such as a purchase of carbon credits.

### TotalCostAmt

- **Field API Name:** `TotalCostAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total amount that the organization spent on the credits.

### VintageYearTxt

- **Field API Name:** `VintageYearTxt__c`
- **Data Type:** TEXT
- **Description:** The vintage year of the credits, which is the year when the credits were issued.
