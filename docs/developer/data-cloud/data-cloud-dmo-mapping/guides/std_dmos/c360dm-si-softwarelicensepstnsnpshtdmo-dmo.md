---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e2f0efcb904f514b7c8a0b555cd8132498a4c70deedba0545879991a2b6e905
title: Software License Pstn Snpsht DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-softwarelicensepstnsnpshtdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-softwarelicensepstnsnpshtdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e00155656b608e896142c9abfd5448110fddbfad263810cc7e46ad4b7af28ce
products:
  - Data 360
---
# Software License Pstn Snpsht DMO

The compliance delta - calculated state per software product. Aggregates SoftwareEntitlement vs. SoftwareConsumption; append-only ledger

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__SoftwareLicensePstnSnpshtDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SoftwareLicenseId** has a FOREIGNKEY relationship with the [Software License DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-softwarelicensedmo-dmo.md) `Id` field.


## Fields

- [AllocatedQuantity](#allocatedquantity)
- [AvailableQuantity](#availablequantity)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CnsmpComplianceStateType](#cnsmpcompliancestatetype)
- [CnsmpLimitTimePeriodType](#cnsmplimittimeperiodtype)
- [CnsmpLmtPeriodEndDateTime](#cnsmplmtperiodenddatetime)
- [ComplianceStateType](#compliancestatetype)
- [ConsumedQuantity](#consumedquantity)
- [ConsumptionLimitAmt](#consumptionlimitamt)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastReconciledDateTime](#lastreconcileddatetime)
- [LicenseExternalIdentifier](#licenseexternalidentifier)
- [LicenseMetricType](#licensemetrictype)
- [LicenseType](#licensetype)
- [PurchasedQuantity](#purchasedquantity)
- [SoftwareLicenseId](#softwarelicenseid)
- [SourceType](#sourcetype)
- [SurplusQuantity](#surplusquantity)
- [UnitsConsumedNbr](#unitsconsumednbr)

### AllocatedQuantity

- **Field API Name:** `std__AllocatedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of licenses already allocated.

### AvailableQuantity

- **Field API Name:** `std__AvailableQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of licenses available to be allocated.

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CnsmpComplianceStateType

- **Field API Name:** `std__CnsmpComplianceStateType__c`
- **Data Type:** TEXT
- **Description:** Denormalized rollup from SoftwareLicensePosition DMO for consumption-based licenses.

### CnsmpLimitTimePeriodType

- **Field API Name:** `std__CnsmpLimitTimePeriodType__c`
- **Data Type:** TEXT
- **Description:** The duration or billing cycle used for the consumption limit.

### CnsmpLmtPeriodEndDateTime

- **Field API Name:** `std__CnsmpLmtPeriodEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** End date on the consumption limit

### ComplianceStateType

- **Field API Name:** `std__ComplianceStateType__c`
- **Data Type:** TEXT
- **Description:** Denormalized rollup from SoftwareLicensePosition DMO for quick filtering and dashboard display without requiring a Data Cloud query.

### ConsumedQuantity

- **Field API Name:** `std__ConsumedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of licenses consumed.

### ConsumptionLimitAmt

- **Field API Name:** `std__ConsumptionLimitAmt__c`
- **Data Type:** CURRENCY
- **Description:** The budget or quota ceiling for a consumption-based software asset.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the software license position snapshot record.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastReconciledDateTime

- **Field API Name:** `std__LastReconciledDateTime__c`
- **Data Type:** DATETIME
- **Description:** Report timestamp

### LicenseExternalIdentifier

- **Field API Name:** `std__LicenseExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external ID from an integrated system, such as a Zylo entitlement ID.

### LicenseMetricType

- **Field API Name:** `std__LicenseMetricType__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for quantity-based pricing, such as user-based, device, concurrent, or processor core.

### LicenseType

- **Field API Name:** `std__LicenseType__c`
- **Data Type:** TEXT
- **Description:** The pricing model used for the software asset, such as quantity-based or consumption-based.

### PurchasedQuantity

- **Field API Name:** `std__PurchasedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of licenses available for quantity-based pricing.

### SoftwareLicenseId

- **Field API Name:** `std__SoftwareLicenseId__c`
- **Data Type:** TEXT
- **Description:** Associated Sw License

### SourceType

- **Field API Name:** `std__SourceType__c`
- **Data Type:** TEXT
- **Description:** Source of the license position report

### SurplusQuantity

- **Field API Name:** `std__SurplusQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of surplus licenses.

### UnitsConsumedNbr

- **Field API Name:** `std__UnitsConsumedNbr__c`
- **Data Type:** DOUBLE
- **Description:** Units consumed from consumption limit
