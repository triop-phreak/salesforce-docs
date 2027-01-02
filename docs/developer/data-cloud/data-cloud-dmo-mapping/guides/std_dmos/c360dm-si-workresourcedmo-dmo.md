---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d1562417b4cf221471ba3442af13596d359202c630b21ef8a985b2c5bcbc8ca
title: Work Resource DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-workresourcedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workresourcedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05484029bb27c47bde821001d0208d4c9b5f616b4818ca7cd93b8438cdddf4f9
products:
  - Data 360
---
# Work Resource DMO

## Object Properties

**Object API Name:** `ssot__WorkResource__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LastKnownLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AssetId](#assetid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsCapacityBased](#iscapacitybased)
- [IsOptimizationCapable](#isoptimizationcapable)
- [IsPrimary](#isprimary)
- [KQ_AccountId](#kq_accountid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastKnownLocationId](#kq_lastknownlocationid)
- [KQ_OwnerId](#kq_ownerid)
- [LastKnownLocationDateTime](#lastknownlocationdatetime)
- [LastKnownLocationId](#lastknownlocationid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [OwnerId](#ownerid)
- [PrimaryLocationId](#primarylocationid)
- [ResourceId](#resourceid)
- [WorkResourceType](#workresourcetype)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Account associated with the Work Resource.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Asset associated with the Work Resource.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Work Resource.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this WorkResource record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Whether the work resource is active or not.

### IsCapacityBased

- **Field API Name:** `ssot__IsCapacityBased__c`
- **Data Type:** TEXT
- **Description:** Whether the work resource is capacity based or not.

### IsOptimizationCapable

- **Field API Name:** `ssot__IsOptimizationCapable__c`
- **Data Type:** TEXT
- **Description:** Indiacates if the resource can be included in scheduling optimization.

### IsPrimary

- **Field API Name:** `ssot__IsPrimary__c`
- **Data Type:** TEXT
- **Description:** Whether this is a primary work resource.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastKnownLocationId

- **Field API Name:** `KQ_LastKnownLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastKnownLocationId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### LastKnownLocationDateTime

- **Field API Name:** `ssot__LastKnownLocationDateTime__c`
- **Data Type:** DATETIME
- **Description:** Last Known Location Date Time of the Work Resource.

### LastKnownLocationId

- **Field API Name:** `ssot__LastKnownLocationId__c`
- **Data Type:** TEXT
- **Description:** The last known location associated with the work resoruce.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Work Resource.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** Reference to the owner of the record it can be a User, UserGroup.

### PrimaryLocationId

- **Field API Name:** `ssot__PrimaryLocationId__c`
- **Data Type:** TEXT
- **Description:** The primary location associated with the work resoruce.

### ResourceId

- **Field API Name:** `ssot__ResourceId__c`
- **Data Type:** TEXT
- **Description:** The user who acts as a Worker Resource.

### WorkResourceType

- **Field API Name:** `ssot__WorkResourceType__c`
- **Data Type:** TEXT
- **Description:** The type of the work resource: For example, Worker, Crew, Asset.
