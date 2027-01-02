---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd413db27eb68ff27bc2c1685ee649562be28e4bca4902966f3d7e0366fb35ac
title: Repossession Item User DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-repossessionitemuserdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitemuserdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 320acbec61e1cbd6e6fcebb118d2dd25f79828f678b4b64b92e548ef3b755063
products:
  - Data 360
---
# Repossession Item User DMO

The internal users assigned to work a repossession item, optionally through a vendor.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RepossessionItemUser_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RepossessionItemId** has a FOREIGNKEY relationship with the [Repossession Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitemdmo-dmo.md) `Id` field.
- **UserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **RepossessionItemVendorId** has a FOREIGNKEY relationship with the [Repossession Item Vendor DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitemvendordmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AssignmentPurposeType](#assignmentpurposetype)
- [AssignmentStatus](#assignmentstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [RepossessionItemId](#repossessionitemid)
- [RepossessionItemUserName](#repossessionitemusername)
- [RepossessionItemVendorId](#repossessionitemvendorid)
- [UserId](#userid)

### AssignmentPurposeType

- **Field API Name:** `AssignmentPurposeType__c`
- **Data Type:** TEXT
- **Description:** The functional role or task assigned to an individual vendor user for a repossession item including responsibilities, such as field investigation, legal serving, or physical transport, ensuring clear accountability.

### AssignmentStatus

- **Field API Name:** `AssignmentStatus__c`
- **Data Type:** TEXT
- **Description:** The current work state or availability of the assigned user.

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
- **Description:** The repossession item associated with the repossession item user record.

### RepossessionItemUserName

- **Field API Name:** `RepossessionItemUserName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated record name for the repossession item user (autonumber format RIU-{000000000}).

### RepossessionItemVendorId

- **Field API Name:** `RepossessionItemVendorId__c`
- **Data Type:** TEXT
- **Description:** The repossession item vendor record associated with the repossession item user record.

### UserId

- **Field API Name:** `UserId__c`
- **Data Type:** TEXT
- **Description:** The user associated with the repossession item user record, who is performing the field work or managing the task.
