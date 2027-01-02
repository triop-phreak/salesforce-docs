---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5c39c790933771d8c90f82a72a8689385fcbd85fdf1bb6fcc783e0cb4e842a6
title: Repossession Item Vendor DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-repossessionitemvendordmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitemvendordmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb71ac49c100f4c48ab010b471bf966a5f49a65a173595015ab82a0f63e03e39
products:
  - Data 360
---
# Repossession Item Vendor DMO

The third-party vendor account engaged to recover an item, including an active flag.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RepossessionItemVendor_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RepossessionItemId** has a FOREIGNKEY relationship with the [Repossession Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitemdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AssignmentPurposeType](#assignmentpurposetype)
- [AssignmentStatus](#assignmentstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [RepossessionItemId](#repossessionitemid)
- [RepossessionItemVendorName](#repossessionitemvendorname)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The account record associated with the assignee.

### AssignmentPurposeType

- **Field API Name:** `AssignmentPurposeType__c`
- **Data Type:** TEXT
- **Description:** The purpose defining why an account or a user was assigned to the repossession item.

### AssignmentStatus

- **Field API Name:** `AssignmentStatus__c`
- **Data Type:** TEXT
- **Description:** The current status of the assignee's work on the repossession.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was created.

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
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the vendor assignment for the repossession item is currently active.

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who last modified the record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### RepossessionItemId

- **Field API Name:** `RepossessionItemId__c`
- **Data Type:** TEXT
- **Description:** The repossession item associated with the repossession item assignment record.

### RepossessionItemVendorName

- **Field API Name:** `RepossessionItemVendorName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated record name for the repossession item vendor (autonumber format RIV-{000000000}).
