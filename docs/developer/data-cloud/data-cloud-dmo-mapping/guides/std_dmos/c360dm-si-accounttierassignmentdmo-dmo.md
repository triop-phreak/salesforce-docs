---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f848c61cece75fc6468a303b1faa2ff639b79f921d25fe9b1fcae08360394101
title: Account Tier Assignment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accounttierassignmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accounttierassignmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 108bca2d461c75310828d28a9056fcfc8070a18c78e10a08874af6ae053a8bb9
products:
  - Data 360
---
# Account Tier Assignment DMO

Represents an account marketing tier assignment over time, including active and archived history.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__AccountTierAssignmentDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **TierId** has a FOREIGNKEY relationship with the [Account Tier Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accounttierdefinitiondmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsProtected](#isprotected)
- [KQ_AccountId](#kq_accountid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_TierId](#kq_tierid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [ReasonText](#reasontext)
- [StartDateTime](#startdatetime)
- [Status](#status)
- [TierId](#tierid)
- [Type](#type)

### AccountId

- **Field API Name:** `std__AccountId__c`
- **Data Type:** TEXT
- **Description:** Account identifier for this assignment.

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `std__CreatedById__c`
- **Data Type:** TEXT
- **Description:** Creator user identifier.

### CreatedDateTime

- **Field API Name:** `std__CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Source create timestamp.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDateTime

- **Field API Name:** `std__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** Assignment interval end when archived.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** Primary key of the account tier assignment record.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsProtected

- **Field API Name:** `std__IsProtected__c`
- **Data Type:** BOOLEAN
- **Description:** Whether automatic tiering must keep the account in its current tier. A Marketing Admin can still move the account or unlock the assignment.

### KQ_AccountId

- **Field API Name:** `std__KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CreatedById

- **Field API Name:** `std__KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `std__KQ_Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_LastModifiedById

- **Field API Name:** `std__KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_TierId

- **Field API Name:** `std__KQ_TierId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedById

- **Field API Name:** `std__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Last modifier user identifier.

### LastModifiedDateTime

- **Field API Name:** `std__LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Source last-modified timestamp.

### ReasonText

- **Field API Name:** `std__ReasonText__c`
- **Data Type:** TEXT
- **Description:** Why this tier was assigned.

### StartDateTime

- **Field API Name:** `std__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Assignment interval start.

### Status

- **Field API Name:** `std__Status__c`
- **Data Type:** TEXT
- **Description:** Active or archived lifecycle status.

### TierId

- **Field API Name:** `std__TierId__c`
- **Data Type:** TEXT
- **Description:** Tier definition identifier for this assignment.

### Type

- **Field API Name:** `std__Type__c`
- **Data Type:** TEXT
- **Description:** Manual or System assignment classification.
