---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fae6106fbd6e2b122de56fe537960fd6bb26022db016ccab2b3ef797675777a
title: Clean Energy Project DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-cleanenergyprojectdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cleanenergyprojectdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6123c3080271d1eb1397dad95271e5e172c777eefd48998ac63e09769ba5b2e1
products:
  - Data 360
---
# Clean Energy Project DMO

Represents information about a project that provides credits a company can purchase to claim clean energy usage.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CleanEnergyProject_std__dlm`  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ElectrEmissionsFactorsId** has a FOREIGNKEY relationship with the [Electricity Emission Factor Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-electricityemissionsfactorsetdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CleanEnergyProjectName](#cleanenergyprojectname)
- [CleanEnergyType](#cleanenergytype)
- [CountryName](#countryname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DeveloperAccountId](#developeraccountid)
- [ElectrEmissionsFactorsId](#electremissionsfactorsid)
- [ExternalIdentifier](#externalidentifier)
- [FundedBy](#fundedby)
- [GridSubregion](#gridsubregion)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ElectrEmissionsFactorsId](#kq_electremissionsfactorsid)
- [KQ_Id](#kq_id)
- [LocationName](#locationname)
- [ProjectUrl](#projecturl)
- [RegionName](#regionname)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CleanEnergyProjectName

- **Field API Name:** `CleanEnergyProjectName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the clean energy project name.

### CleanEnergyType

- **Field API Name:** `CleanEnergyType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the clean energy type.

### CountryName

- **Field API Name:** `CountryName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the country name.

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

### DeveloperAccountId

- **Field API Name:** `DeveloperAccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ElectrEmissionsFactorsId

- **Field API Name:** `ElectrEmissionsFactorsId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalIdentifier

- **Field API Name:** `ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external identifier.

### FundedBy

- **Field API Name:** `FundedBy__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the funded by.

### GridSubregion

- **Field API Name:** `GridSubregion__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the grid subregion.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ElectrEmissionsFactorsId

- **Field API Name:** `KQ_ElectrEmissionsFactorsId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ElectrEmissionsFactorsId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LocationName

- **Field API Name:** `LocationName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the location name.

### ProjectUrl

- **Field API Name:** `ProjectUrl__c`
- **Data Type:** URL
- **Description:** The URL for project url.

### RegionName

- **Field API Name:** `RegionName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the region name.
