---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f09c17c543e32a3d5c1addfdd36a490060f39433fcb9e0ed8fde7686be2b9c2
title: Scope 3 Procurement Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-scope3procurementitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3procurementitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85c8a7cd61c9641c3d65a91220df9f3974b39e0468f86e9d314e1b116a43e9e2
products:
  - Data 360
---
# Scope 3 Procurement Item DMO

## Object Properties

**Object API Name:** `ssot__Scope3ProcurementItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PcmtEmssnFctrSetItemId** has a FOREIGNKEY relationship with the [Procurement Emission Factor Set Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-procurementemissionfactorsetitemdmo-dmo.md) `Id` field.
- **SustainabilityScorecardId** has a FOREIGNKEY relationship with the [Sustainability Scorecard DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sustainabilityscorecarddmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **ProductEmissionsFactorId** has a FOREIGNKEY relationship with the [Product Emissions Factor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productemissionsfactordmo-dmo.md) `Id` field.
- **ProcurementSummaryId** has a FOREIGNKEY relationship with the [Scope 3 Procurement Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-scope3procurementsummarydmo-dmo.md) `Id` field.


## Fields

- [CalculatedScope3EmssnInTco2eQty](#calculatedscope3emssnintco2eqty)
- [CalculationDetailTxt](#calculationdetailtxt)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FinalScorecardEmissionsQty](#finalscorecardemissionsqty)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsRecordLockedInd](#isrecordlockedind)
- [KQ_Id](#kq_id)
- [KQ_PcmtEmssnFctrSetItemId](#kq_pcmtemssnfctrsetitemid)
- [KQ_ProcurementSummaryId](#kq_procurementsummaryid)
- [KQ_ProductEmissionsFactorId](#kq_productemissionsfactorid)
- [KQ_ProductId](#kq_productid)
- [KQ_SustainabilityScorecardId](#kq_sustainabilityscorecardid)
- [Name](#name)
- [PcmtEmssnFctrSetItemId](#pcmtemssnfctrsetitemid)
- [ProcurementSummaryId](#procurementsummaryid)
- [ProductEmissionsFactorId](#productemissionsfactorid)
- [ProductId](#productid)
- [PurchaseQuantity](#purchasequantity)
- [ReportDate](#reportdate)
- [Scope3EmissionsCalculationType](#scope3emissionscalculationtype)
- [Scope3EmissionsInTco2Qty](#scope3emissionsintco2qty)
- [Scope3GhgCategory](#scope3ghgcategory)
- [Scp3QtyBsdEmssnInTco2eQty](#scp3qtybsdemssnintco2eqty)
- [Scp3UncatgEmissionsQty](#scp3uncatgemissionsqty)
- [SpendingCategory1Name](#spendingcategory1name)
- [SpendingCategory2Name](#spendingcategory2name)
- [SpendingCategory3Name](#spendingcategory3name)
- [SpentAmount](#spentamount)
- [SpentDate](#spentdate)
- [SupplierId](#supplierid)
- [SupplierUnitOfMeasure](#supplierunitofmeasure)
- [SustainabilityScorecardId](#sustainabilityscorecardid)
- [TotScpe3EmssnPerMillionSpentQty](#totscpe3emssnpermillionspentqty)
- [VendorScope3EmssnInTco2eNumber](#vendorscope3emssnintco2enumber)

### CalculatedScope3EmssnInTco2eQty

- **Field API Name:** `CalculatedScope3EmssnInTco2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 emissions for this procurement item record. This value is calculated based on the amount spent, the total scope 3 emissions per million spent, and the parent procurement summary record's inflation rate.

### CalculationDetailTxt

- **Field API Name:** `CalculationDetailTxt__c`
- **Data Type:** TEXT
- **Description:** For internal use only. The native carbon calculations metadata.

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

### FinalScorecardEmissionsQty

- **Field API Name:** `FinalScorecardEmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The final scope 3 emissions value that's displayed based on the selected calculation measure.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRecordLockedInd

- **Field API Name:** `IsRecordLockedInd__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the procurement item record and the associated energy use records are locked for editing. The default value is 'false'.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PcmtEmssnFctrSetItemId

- **Field API Name:** `KQ_PcmtEmssnFctrSetItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PcmtEmssnFctrSetItemId

### KQ_ProcurementSummaryId

- **Field API Name:** `KQ_ProcurementSummaryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProcurementSummaryId

### KQ_ProductEmissionsFactorId

- **Field API Name:** `KQ_ProductEmissionsFactorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductEmissionsFactorId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_SustainabilityScorecardId

- **Field API Name:** `KQ_SustainabilityScorecardId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SustainabilityScorecardId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### PcmtEmssnFctrSetItemId

- **Field API Name:** `ssot__PcmtEmssnFctrSetItemId__c`
- **Data Type:** TEXT
- **Description:** The procurement emissions factor set item that contains the emissions factor to be applied to this procurement item.

### ProcurementSummaryId

- **Field API Name:** `ssot__ProcurementSummaryId__c`
- **Data Type:** TEXT
- **Description:** The parent scope 3 procurement summary record for this scope 3 procurement item record.

### ProductEmissionsFactorId

- **Field API Name:** `ssot__ProductEmissionsFactorId__c`
- **Data Type:** TEXT
- **Description:** The product emissions factor that's used to calculate the quantity-based emissions for this procurement item.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The product that's being purchased in this procurement item.

### PurchaseQuantity

- **Field API Name:** `ssot__PurchaseQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of the items that are purchased in this procurement item.

### ReportDate

- **Field API Name:** `ReportDate__c`
- **Data Type:** DATEONLY
- **Description:** The date to include in reports and dashboards. The report date is set to the spent date, carbon footprint report end date, the first day of the calendar or fiscal year of the carbon footprint reporting year, or the current date.

### Scope3EmissionsCalculationType

- **Field API Name:** `ssot__Scope3EmissionsCalculationType__c`
- **Data Type:** TEXT
- **Description:** The calculation type for the scope 3 emissions.

### Scope3EmissionsInTco2Qty

- **Field API Name:** `Scope3EmissionsInTco2Qty__c`
- **Data Type:** DOUBLE
- **Description:** The calculated scope 3 emissions if you don't enter the emissions value provided by the vendor.

### Scope3GhgCategory

- **Field API Name:** `ssot__Scope3GhgCategory__c`
- **Data Type:** TEXT
- **Description:** The scope 3 GHG category.

### Scp3QtyBsdEmssnInTco2eQty

- **Field API Name:** `Scp3QtyBsdEmssnInTco2eQty__c`
- **Data Type:** DOUBLE
- **Description:** The calculated quantity-based scope 3 emissions for this procurement item record. The value is calculated based on the quantity of items purchased and the product emissions factor.

### Scp3UncatgEmissionsQty

- **Field API Name:** `Scp3UncatgEmissionsQty__c`
- **Data Type:** DOUBLE
- **Description:** The total scope 3 uncategorized emissions for all the associated procurement records.

### SpendingCategory1Name

- **Field API Name:** `ssot__SpendingCategory1Name__c`
- **Data Type:** TEXT
- **Description:** The first-level spending category for the procurement item.

### SpendingCategory2Name

- **Field API Name:** `ssot__SpendingCategory2Name__c`
- **Data Type:** TEXT
- **Description:** The second-level spending category for the procurement item, that's a subset of the first-level spending category.

### SpendingCategory3Name

- **Field API Name:** `ssot__SpendingCategory3Name__c`
- **Data Type:** TEXT
- **Description:** The third-level spending category for the procurement item, that's a subset of the second-level spending category.

### SpentAmount

- **Field API Name:** `ssot__SpentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount spent for this procurement item in the currency selected for the parent procurement summary record.

### SpentDate

- **Field API Name:** `ssot__SpentDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the amount was spent for this procurement item.

### SupplierId

- **Field API Name:** `ssot__SupplierId__c`
- **Data Type:** TEXT
- **Description:** The supplier associated with this procurement item.

### SupplierUnitOfMeasure

- **Field API Name:** `ssot__SupplierUnitOfMeasure__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the items that are purchased in this procurement item. For custom unit of measure, if the NamespacePrefix exists then this value is {NamespacePrefix}_custom_{DeveloperName of the SustainabilityUom object};

### SustainabilityScorecardId

- **Field API Name:** `ssot__SustainabilityScorecardId__c`
- **Data Type:** TEXT
- **Description:** The parent supplier sustainability scorecard record that's associated with the procurement item.

### TotScpe3EmssnPerMillionSpentQty

- **Field API Name:** `TotScpe3EmssnPerMillionSpentQty__c`
- **Data Type:** DOUBLE
- **Description:** Total scope 3 emissions per million spent that's adjusted according to the inflation rate in the associated scope 3 procurement summary record.

### VendorScope3EmssnInTco2eNumber

- **Field API Name:** `ssot__VendorScope3EmssnInTco2eNumber__c`
- **Data Type:** DOUBLE
- **Description:** The scope 3 emissions provided by the vendor to override the calculated total scope 3 emissions.
