---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0868c0156b5b5f35c00435158c9def8b41457d22b1f8dd123bee0dc0c2e095a2
title: Branch Unit DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-branchunitdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-branchunitdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87d179816407f32c0087dcbbac1a4943ec247d2ab9b79c86bb9c973fd1f8a359
products:
  - Data 360
---
# Branch Unit DMO

## Object Properties

**Object API Name:** `ssot__BranchUnit__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccountId](#accountid)
- [BranchManagerId](#branchmanagerid)
- [BranchUnitOperationalState](#branchunitoperationalstate)
- [BranchUnitType](#branchunittype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [ExternalBranchIdentifier](#externalbranchidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [LocationId](#locationid)
- [Name](#name)
- [OperatingHoursId](#operatinghoursid)
- [OwnerId](#ownerid)
- [ParentBranchUnitId](#parentbranchunitid)
- [ServiceTerritoryId](#serviceterritoryid)
- [StartDate](#startdate)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

### BranchManagerId

- **Field API Name:** `ssot__BranchManagerId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BranchUnitOperationalState

- **Field API Name:** `ssot__BranchUnitOperationalState__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the branch unit operational state.

### BranchUnitType

- **Field API Name:** `ssot__BranchUnitType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the branch unit type.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity ended.

### ExternalBranchIdentifier

- **Field API Name:** `ssot__ExternalBranchIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external branch identifier.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is active (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### OperatingHoursId

- **Field API Name:** `ssot__OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the user who owns this record.

### ParentBranchUnitId

- **Field API Name:** `ssot__ParentBranchUnitId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ServiceTerritoryId

- **Field API Name:** `ssot__ServiceTerritoryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date and time when the record or activity began.
