---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3253cc5aac740525276fb27c6b7e448fe5df7f5c660cfc9b31883366bf74b80c
title: Cc Aggr Visit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccaggrvisitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccaggrvisitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5cfeb3bb13143f9a8fd942daf0639df3433c79cc0c71d0e3993dc7dfe87e4b1
products:
  - Data 360
---
# Cc Aggr Visit DMO

This DMO aggregates visit data by date, site, registration status, device class, locale, and search state.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcAggrVisit_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** SiteId  

## Relationships

- **SiteId** has a FOREIGNKEY relationship with the [Cc Dim Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsitedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceClassCode](#deviceclasscode)
- [InternalOrganizationId](#internalorganizationid)
- [IsRegistered](#isregistered)
- [KQ_SiteId](#kq_siteid)
- [LocaleCode](#localecode)
- [NumberOfBaskets](#numberofbaskets)
- [NumberOfCheckouts](#numberofcheckouts)
- [NumberOfConvertedVisits](#numberofconvertedvisits)
- [NumberOfOrders](#numberoforders)
- [NumberOfUnits](#numberofunits)
- [NumberOfVisits](#numberofvisits)
- [SearchState](#searchstate)
- [SiteId](#siteid)
- [StandardRevenueAmount](#standardrevenueamount)
- [VisitDate](#visitdate)
- [VisitDuration](#visitduration)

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

### DeviceClassCode

- **Field API Name:** `DeviceClassCode__c`
- **Data Type:** TEXT
- **Description:** Code for the device classification.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsRegistered

- **Field API Name:** `IsRegistered__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the customer was registered.

### KQ_SiteId

- **Field API Name:** `KQ_SiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SiteId

### LocaleCode

- **Field API Name:** `LocaleCode__c`
- **Data Type:** TEXT
- **Description:** Abbreviated locale code.

### NumberOfBaskets

- **Field API Name:** `NumberOfBaskets__c`
- **Data Type:** DOUBLE
- **Description:** Number of visits where items were added to the basket.

### NumberOfCheckouts

- **Field API Name:** `NumberOfCheckouts__c`
- **Data Type:** DOUBLE
- **Description:** Number of visits where checkout was initiated.

### NumberOfConvertedVisits

- **Field API Name:** `NumberOfConvertedVisits__c`
- **Data Type:** DOUBLE
- **Description:** Number of visits that resulted in a conversion.

### NumberOfOrders

- **Field API Name:** `NumberOfOrders__c`
- **Data Type:** DOUBLE
- **Description:** Number of orders placed during visits.

### NumberOfUnits

- **Field API Name:** `NumberOfUnits__c`
- **Data Type:** DOUBLE
- **Description:** Number of units ordered during visits.

### NumberOfVisits

- **Field API Name:** `NumberOfVisits__c`
- **Data Type:** DOUBLE
- **Description:** Total number of visits.

### SearchState

- **Field API Name:** `SearchState__c`
- **Data Type:** TEXT
- **Description:** State of search activity during the visit (for example, with_results, without_results).

### SiteId

- **Field API Name:** `SiteId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_site.

### StandardRevenueAmount

- **Field API Name:** `StandardRevenueAmount__c`
- **Data Type:** DOUBLE
- **Description:** Gross merchandise value in standard currency during visits.

### VisitDate

- **Field API Name:** `VisitDate__c`
- **Data Type:** DATEONLY
- **Description:** Date of the sales submission.

### VisitDuration

- **Field API Name:** `VisitDuration__c`
- **Data Type:** DOUBLE
- **Description:** Sum of visit durations.
