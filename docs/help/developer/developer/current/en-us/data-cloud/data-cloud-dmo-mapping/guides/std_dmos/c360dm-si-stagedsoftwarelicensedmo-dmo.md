---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4bfb01fe006c5ed151e9e16464e24ffbed1dbc46464d0692d5bf5c0f9dd98a1
title: Staged Software License DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-stagedsoftwarelicensedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-stagedsoftwarelicensedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a34bc5ca08cf115a62f7a215694d77835d55d02db6757972e5b64924236d4f3c
products:
  - Data 360
---
# Staged Software License DMO

Staging table for software license records ingested from external systems before promotion into Core Product2, Asset, and SoftwareLicense entities.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__StagedSoftwareLicenseDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Fields

- [AnnualContractValueAmt](#annualcontractvalueamt)
- [AvailableQuantity](#availablequantity)
- [BillingAccountName](#billingaccountname)
- [BillingFrequencyType](#billingfrequencytype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CnsmpLimitTimePeriodType](#cnsmplimittimeperiodtype)
- [ComplianceStateType](#compliancestatetype)
- [ConsumedQuantity](#consumedquantity)
- [ConsumptionLimitNbr](#consumptionlimitnbr)
- [ConsumptionUnit](#consumptionunit)
- [CostPerUnitAmt](#costperunitamt)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [EntpLicenseAgreeScopeText](#entplicenseagreescopetext)
- [HasDowngradeRights](#hasdowngraderights)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsAutoRenewal](#isautorenewal)
- [IsEntpLicenseAgreement](#isentplicenseagreement)
- [IsProcessed](#isprocessed)
- [ItOwnerName](#itownername)
- [LicenseExternalIdentifier](#licenseexternalidentifier)
- [LicenseMetricType](#licensemetrictype)
- [LicenseModelType](#licensemodeltype)
- [LicenseType](#licensetype)
- [LicenseUsageType](#licenseusagetype)
- [ProductExternalIdentifier](#productexternalidentifier)
- [PurchasedQuantity](#purchasedquantity)
- [PurchasePriceAmt](#purchasepriceamt)
- [RenewalNoticePeriodList](#renewalnoticeperiodlist)
- [RenewalNoticePeriodUnit](#renewalnoticeperiodunit)
- [SoftwareEditionName](#softwareeditionname)
- [SoftwareLicenseKey](#softwarelicensekey)
- [SoftwareManufacturerName](#softwaremanufacturername)
- [SoftwareName](#softwarename)
- [SoftwarePublisherName](#softwarepublishername)
- [SoftwareVersionName](#softwareversionname)
- [SourceType](#sourcetype)
- [StartDate](#startdate)
- [SupportEndDate](#supportenddate)
- [TenantUrl](#tenanturl)
- [TotalContractValueAmt](#totalcontractvalueamt)

### AnnualContractValueAmt

- **Field API Name:** `std__AnnualContractValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** The recurring financial value of the software license contract over a 12-month period.

### AvailableQuantity

- **Field API Name:** `std__AvailableQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The total count of software license allocations currently available for deployment.

### BillingAccountName

- **Field API Name:** `std__BillingAccountName__c`
- **Data Type:** TEXT
- **Description:** The corporate name associated with the financial profile handling license invoice settlement.

### BillingFrequencyType

- **Field API Name:** `std__BillingFrequencyType__c`
- **Data Type:** TEXT
- **Description:** The designated interval at which invoices are processed for the license, such as monthly, quarterly, or annually.

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CnsmpLimitTimePeriodType

- **Field API Name:** `std__CnsmpLimitTimePeriodType__c`
- **Data Type:** TEXT
- **Description:** The recurring timeframe over which the consumption limit is tracked, such as monthly or annually.

### ComplianceStateType

- **Field API Name:** `std__ComplianceStateType__c`
- **Data Type:** TEXT
- **Description:** The verified auditing alignment of the software license, indicating whether the allocation status is compliant or non-compliant.

### ConsumedQuantity

- **Field API Name:** `std__ConsumedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The total count of software license allocations currently used or assigned.

### ConsumptionLimitNbr

- **Field API Name:** `std__ConsumptionLimitNbr__c`
- **Data Type:** DOUBLE
- **Description:** The maximum allowance or ceiling assigned for usage-based license consumption.

### ConsumptionUnit

- **Field API Name:** `std__ConsumptionUnit__c`
- **Data Type:** TEXT
- **Description:** The metric unit representing a single block of consumption, such as data volume or API calls.

### CostPerUnitAmt

- **Field API Name:** `std__CostPerUnitAmt__c`
- **Data Type:** CURRENCY
- **Description:** The financial cost associated with a single unit or seat of the software license.

### CreatedDateTime

- **Field API Name:** `std__CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Required. The date and time when the staged software license record was first written to the staging table.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `std__EndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the software license term concludes.

### EntpLicenseAgreeScopeText

- **Field API Name:** `std__EntpLicenseAgreeScopeText__c`
- **Data Type:** TEXT
- **Description:** The specific geographical or organizational reach governed by the enterprise license agreement.

### HasDowngradeRights

- **Field API Name:** `std__HasDowngradeRights__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the license grants rights to downgrade to an earlier version or lower edition.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** Required. The unique identifier of the staged software license record.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAutoRenewal

- **Field API Name:** `std__IsAutoRenewal__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the software license is configured to automatically renew at the conclusion of its effective term.

### IsEntpLicenseAgreement

- **Field API Name:** `std__IsEntpLicenseAgreement__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the staged software license is governed by a parent corporate enterprise license agreement.

### IsProcessed

- **Field API Name:** `std__IsProcessed__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether a later Data Cloud process has already handled the staged row.

### ItOwnerName

- **Field API Name:** `std__ItOwnerName__c`
- **Data Type:** TEXT
- **Description:** The full identity title of the interior information technology representative responsible for managing the license.

### LicenseExternalIdentifier

- **Field API Name:** `std__LicenseExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external tracking or system identifier representing the license record in a separate source platform.

### LicenseMetricType

- **Field API Name:** `std__LicenseMetricType__c`
- **Data Type:** TEXT
- **Description:** The unit of measurement used to determine license allocations, such as users, devices, or cores.

### LicenseModelType

- **Field API Name:** `std__LicenseModelType__c`
- **Data Type:** TEXT
- **Description:** The architectural structure of the license framework, such as concurrent, node-locked, or floating.

### LicenseType

- **Field API Name:** `std__LicenseType__c`
- **Data Type:** TEXT
- **Description:** The configuration structure of the license, such as perpetual, subscription, or concurrent user metrics.

### LicenseUsageType

- **Field API Name:** `std__LicenseUsageType__c`
- **Data Type:** TEXT
- **Description:** The operational application intent of the license, such as production, sandbox, testing, or development.

### ProductExternalIdentifier

- **Field API Name:** `std__ProductExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external tracking or system identifier representing the product record in a separate source platform.

### PurchasedQuantity

- **Field API Name:** `std__PurchasedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The total number of units or seats purchased under the software license agreement.

### PurchasePriceAmt

- **Field API Name:** `std__PurchasePriceAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total monetary amount paid to acquire the software license.

### RenewalNoticePeriodList

- **Field API Name:** `std__RenewalNoticePeriodList__c`
- **Data Type:** TEXT
- **Description:** The quantitative duration required to submit a non-renewal notification to the software provider.

### RenewalNoticePeriodUnit

- **Field API Name:** `std__RenewalNoticePeriodUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of time measuring the renewal notice interval, such as days or months.

### SoftwareEditionName

- **Field API Name:** `std__SoftwareEditionName__c`
- **Data Type:** TEXT
- **Description:** The specific variant or commercial tier of the staged software product, such as Professional or Enterprise.

### SoftwareLicenseKey

- **Field API Name:** `std__SoftwareLicenseKey__c`
- **Data Type:** TEXT
- **Description:** The primary alpha-numeric sequence, activation code, or serial number used to authenticate the product deployment.

### SoftwareManufacturerName

- **Field API Name:** `std__SoftwareManufacturerName__c`
- **Data Type:** TEXT
- **Description:** The organization or company that manufactured the staged software product.

### SoftwareName

- **Field API Name:** `std__SoftwareName__c`
- **Data Type:** TEXT
- **Description:** Required. The formal name or title of the staged software product.

### SoftwarePublisherName

- **Field API Name:** `std__SoftwarePublisherName__c`
- **Data Type:** TEXT
- **Description:** The name of the software publisher.

### SoftwareVersionName

- **Field API Name:** `std__SoftwareVersionName__c`
- **Data Type:** TEXT
- **Description:** The designated release version number or build string of the staged software product.

### SourceType

- **Field API Name:** `std__SourceType__c`
- **Data Type:** TEXT
- **Description:** The name or designated category of the origin system providing the staged data.

### StartDate

- **Field API Name:** `std__StartDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the software license term becomes effective.

### SupportEndDate

- **Field API Name:** `std__SupportEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the technical support or maintenance coverage for the software license ends.

### TenantUrl

- **Field API Name:** `std__TenantUrl__c`
- **Data Type:** URL
- **Description:** The digital endpoint path or instance web address dedicated to the specific deployment environment.

### TotalContractValueAmt

- **Field API Name:** `std__TotalContractValueAmt__c`
- **Data Type:** CURRENCY
- **Description:** The total contract value for the software license.
