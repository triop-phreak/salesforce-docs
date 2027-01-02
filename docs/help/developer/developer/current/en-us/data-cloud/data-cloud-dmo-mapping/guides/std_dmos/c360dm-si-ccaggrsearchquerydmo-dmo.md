---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 308a742aeddb0c97e9143788bf591bafede32296430081c73290078659a3df58
title: Cc Aggr Search Query DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccaggrsearchquerydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccaggrsearchquerydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5137cecc4604ec1585bf2caffac558b00c8f23846cdf5ccca9397fe5b538af58
products:
  - Data 360
---
# Cc Aggr Search Query DMO

Aggregate search query analytics data.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcAggrSearchQuery_std__dlm`  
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
- [NumberOfResults](#numberofresults)
- [NumberOfSearchesWithoutResults](#numberofsearcheswithoutresults)
- [NumberOfSearchesWithResults](#numberofsearcheswithresults)
- [NumOfVisitsWithoutSearchResults](#numofvisitswithoutsearchresults)
- [NumOfVisitsWithSearchResults](#numofvisitswithsearchresults)
- [Query](#query)
- [SearchDate](#searchdate)
- [SiteId](#siteid)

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

### NumberOfResults

- **Field API Name:** `NumberOfResults__c`
- **Data Type:** DOUBLE
- **Description:** Total number of search results returned.

### NumberOfSearchesWithoutResults

- **Field API Name:** `NumberOfSearchesWithoutResults__c`
- **Data Type:** DOUBLE
- **Description:** Number of searches that yielded no results.

### NumberOfSearchesWithResults

- **Field API Name:** `NumberOfSearchesWithResults__c`
- **Data Type:** DOUBLE
- **Description:** Number of searches that yielded results.

### NumOfVisitsWithoutSearchResults

- **Field API Name:** `NumOfVisitsWithoutSearchResults__c`
- **Data Type:** DOUBLE
- **Description:** Number of visits that included searches without results.

### NumOfVisitsWithSearchResults

- **Field API Name:** `NumOfVisitsWithSearchResults__c`
- **Data Type:** DOUBLE
- **Description:** Number of visits that included searches with results.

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
