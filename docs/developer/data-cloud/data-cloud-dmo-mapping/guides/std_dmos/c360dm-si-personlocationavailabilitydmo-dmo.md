---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 931f99d62c5457ad3e9f2493a7dde4f6dfa6a3803c4cd7b16884fd9a657dbd4e
title: Person Location Availability DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personlocationavailabilitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personlocationavailabilitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 581c218f2533148f2c7a54c287ef2312b773635cfd74785f04396ec2163267a6
products:
  - Data 360
---
# Person Location Availability DMO

Represents a the availability of a person at a specific location
Eg: Warehouse 1

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PersonLocationAvailability_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **OperatingHoursId** has a FOREIGNKEY relationship with the [Operating Hours DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-operatinghoursdmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [KQ_LocationId](#kq_locationid)
- [KQ_OperatingHoursId](#kq_operatinghoursid)
- [LocationId](#locationid)
- [OperatingHoursId](#operatinghoursid)
- [UsageType](#usagetype)

### AccountContactId

- **Field API Name:** `AccountContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_OperatingHoursId

- **Field API Name:** `KQ_OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OperatingHoursId

### LocationId

- **Field API Name:** `LocationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### OperatingHoursId

- **Field API Name:** `OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### UsageType

- **Field API Name:** `UsageType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the usage type.
