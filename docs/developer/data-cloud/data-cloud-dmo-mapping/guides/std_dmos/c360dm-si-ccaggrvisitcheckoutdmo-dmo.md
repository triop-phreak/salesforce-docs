---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6758b5ebb995115ee0ed89379d8521cac6010bd38e8ba6de149d99b0b6eb32c2
title: Cc Aggr Visit Checkout DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccaggrvisitcheckoutdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccaggrvisitcheckoutdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4685689f9cb47036817fead14dbe3f9fb8459bb9a3b868fa5721a382afe561c
products:
  - Data 360
---
# Cc Aggr Visit Checkout DMO

Aggregate data for checkout step visits.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcAggrVisitCheckout_std__dlm`  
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
- [NumberOfHits](#numberofhits)
- [NumberOfVisits](#numberofvisits)
- [SiteId](#siteid)
- [StepName](#stepname)
- [StepNumber](#stepnumber)
- [VisitDate](#visitdate)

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

### NumberOfHits

- **Field API Name:** `NumberOfHits__c`
- **Data Type:** DOUBLE
- **Description:** Number of hits on this checkout step.

### NumberOfVisits

- **Field API Name:** `NumberOfVisits__c`
- **Data Type:** DOUBLE
- **Description:** Number of visits that reached this checkout step.

### SiteId

- **Field API Name:** `SiteId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_site.

### StepName

- **Field API Name:** `StepName__c`
- **Data Type:** TEXT
- **Description:** Name of the checkout step.

### StepNumber

- **Field API Name:** `StepNumber__c`
- **Data Type:** DOUBLE
- **Description:** The numerical order of the checkout step.

### VisitDate

- **Field API Name:** `VisitDate__c`
- **Data Type:** DATEONLY
- **Description:** Date of the sales submission.
