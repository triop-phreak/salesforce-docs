---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 932d6a0059585edcae76a16814155eec0459e9559ba8f0fa852584ac5acb01ad
title: Authorized Location Permit Schedule DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-authlocationpermitscheduledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authlocationpermitscheduledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b226927c9c6ced2e28386f46aae69158dd981cf2a4967995bc71d8df603c530b
products:
  - Data 360
---
# Authorized Location Permit Schedule DMO

## Object Properties

**Object API Name:** `ssot__AuthLocationPermitSchedule__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AuthApplicationPlaceId** has a FOREIGNKEY relationship with the [Authorization Application Place DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationapplicationplacedmo-dmo.md) `Id` field.


## Fields

- [AuthApplicationPlaceId](#authapplicationplaceid)
- [AuthEndDate](#authenddate)
- [AuthLocationPermitWorkDay](#authlocationpermitworkday)
- [AuthStartDate](#authstartdate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AuthApplicationPlaceId](#kq_authapplicationplaceid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [WorkEndTime](#workendtime)
- [WorkStartTime](#workstarttime)

### AuthApplicationPlaceId

- **Field API Name:** `ssot__AuthApplicationPlaceId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Authorization Application Place.

### AuthEndDate

- **Field API Name:** `ssot__AuthEndDate__c`
- **Data Type:** DATEONLY
- **Description:** End date of the authorization period.

### AuthLocationPermitWorkDay

- **Field API Name:** `ssot__AuthLocationPermitWorkDay__c`
- **Data Type:** TEXT
- **Description:** Days during which the authorization is valid.

### AuthStartDate

- **Field API Name:** `ssot__AuthStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Start date of the authorization period.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AuthLocationPermitSchedule record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AuthApplicationPlaceId

- **Field API Name:** `KQ_AuthApplicationPlaceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AuthApplicationPlaceId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the authorization location access schedule.

### WorkEndTime

- **Field API Name:** `ssot__WorkEndTime__c`
- **Data Type:** DATETIME
- **Description:** Time when the authorization ends.

### WorkStartTime

- **Field API Name:** `ssot__WorkStartTime__c`
- **Data Type:** DATETIME
- **Description:** Time when the authorization starts.
