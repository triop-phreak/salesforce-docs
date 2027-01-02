---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e25ffdad09bb65a27db68843a8646d03eef0b9490f0f196a10e6f7d671c9db22
title: Cc Aggr Search Conversion DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccaggrsearchconversiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccaggrsearchconversiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a819e0612fd8af0deb9a6183c75ad8c084f2454aef3155f9385340e053c67393
products:
  - Data 360
---
# Cc Aggr Search Conversion DMO

Aggregate search conversion analytics data.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcAggrSearchConversion_std__dlm`  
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
- [HasResults](#hasresults)
- [InternalOrganizationId](#internalorganizationid)
- [IsRegistered](#isregistered)
- [KQ_SiteId](#kq_siteid)
- [LocaleCode](#localecode)
- [NumberOfOrders](#numberoforders)
- [NumberOfSearches](#numberofsearches)
- [NumberOfUnits](#numberofunits)
- [NumberOfVisits](#numberofvisits)
- [Query](#query)
- [SearchDate](#searchdate)
- [SiteId](#siteid)
- [StandardRevenueAmount](#standardrevenueamount)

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

### HasResults

- **Field API Name:** `HasResults__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the search query yielded results.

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

### NumberOfOrders

- **Field API Name:** `NumberOfOrders__c`
- **Data Type:** DOUBLE
- **Description:** Total number of orders resulting from this query.

### NumberOfSearches

- **Field API Name:** `NumberOfSearches__c`
- **Data Type:** DOUBLE
- **Description:** Total number of searches for this query.

### NumberOfUnits

- **Field API Name:** `NumberOfUnits__c`
- **Data Type:** DOUBLE
- **Description:** Total number of units sold resulting from this query.

### NumberOfVisits

- **Field API Name:** `NumberOfVisits__c`
- **Data Type:** DOUBLE
- **Description:** Total number of visits associated with this query.

### Query

- **Field API Name:** `Query__c`
- **Data Type:** TEXT
- **Description:** The actual search query entered.

### SearchDate

- **Field API Name:** `SearchDate__c`
- **Data Type:** DATEONLY
- **Description:** Date of the sales submission.

### SiteId

- **Field API Name:** `SiteId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_site.

### StandardRevenueAmount

- **Field API Name:** `StandardRevenueAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total revenue in standard currency resulting from this query.
