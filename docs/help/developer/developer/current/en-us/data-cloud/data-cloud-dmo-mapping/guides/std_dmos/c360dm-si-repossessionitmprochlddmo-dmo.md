---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a22a011e8c521a57f0d049ff868129697575222bae8f29182c949829cf64279
title: Repossession Itm Proc Hld DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-repossessionitmprochlddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitmprochlddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d483619e3fa4a950463d443b3f1d617921d20518f878a54ede17deae950c64aa
products:
  - Data 360
---
# Repossession Itm Proc Hld DMO

A legal or operational process hold placed on an item, including the user who placed it, the user who released it, and start and end dates.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RepossessionItmProcHld_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RepossessionItemId** has a FOREIGNKEY relationship with the [Repossession Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionitemdmo-dmo.md) `Id` field.
- **PlacedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ReleasedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [HoldReasonType](#holdreasontype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [NotesText](#notestext)
- [PlacedById](#placedbyid)
- [ReleasedById](#releasedbyid)
- [ReleaseReasonType](#releasereasontype)
- [RepossessionItemId](#repossessionitemid)
- [RepossessionItmProcHldName](#repossessionitmprochldname)
- [StartDate](#startdate)
- [Status](#status)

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

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the hold is scheduled to expire or was actually concluded.

### HoldReasonType

- **Field API Name:** `HoldReasonType__c`
- **Data Type:** TEXT
- **Description:** A categorized explanation for why the recovery process has been paused.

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

### NotesText

- **Field API Name:** `NotesText__c`
- **Data Type:** TEXT
- **Description:** The detailed qualitative information regarding the circumstances of the hold or specific instructions for the recovery representative.

### PlacedById

- **Field API Name:** `PlacedById__c`
- **Data Type:** TEXT
- **Description:** The internal user associated with the repossession hold, who authorized and initiated the hold.

### ReleasedById

- **Field API Name:** `ReleasedById__c`
- **Data Type:** TEXT
- **Description:** The internal user associated with the repossession hold, who authorized the resumption of the repossession process.

### ReleaseReasonType

- **Field API Name:** `ReleaseReasonType__c`
- **Data Type:** TEXT
- **Description:** The justification for lifting the hold.

### RepossessionItemId

- **Field API Name:** `RepossessionItemId__c`
- **Data Type:** TEXT
- **Description:** The repossession item record associated with the repossession hold.

### RepossessionItmProcHldName

- **Field API Name:** `RepossessionItmProcHldName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated record name for the repossession item processing hold (autonumber format RPHLD-{000000000}).

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the hold was officially applied and recovery efforts were ordered to stop.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The current status of the repossession hold record.
