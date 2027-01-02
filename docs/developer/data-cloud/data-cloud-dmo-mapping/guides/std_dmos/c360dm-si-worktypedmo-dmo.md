---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f43d9cb8c3824aed6ec2946adcc4df25c1f5c59d1ef1e66245dc010997255fc
title: Work Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-worktypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-worktypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43d663bfd09c8ce7a9f053bfe8e1871a85546e1d8de32c521beae9166a47f77d
products:
  - Data 360
---
# Work Type DMO

## Object Properties

**Object API Name:** `ssot__WorkType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DurationUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **OperatingHoursId** has a FOREIGNKEY relationship with the [Operating Hours DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-operatinghoursdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DurationInMinutes](#durationinminutes)
- [DurationQuantity](#durationquantity)
- [DurationSource](#durationsource)
- [DurationUOMId](#durationuomid)
- [EstimatedDurationNumber](#estimateddurationnumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsBlindCycleCounting](#isblindcyclecounting)
- [IsCycleCounting](#iscyclecounting)
- [IsUsedForInventoryProjection](#isusedforinventoryprojection)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_DurationUOMId](#kq_durationuomid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_OperatingHoursId](#kq_operatinghoursid)
- [KQ_OwnerId](#kq_ownerid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [MinimumCrewSizeNumber](#minimumcrewsizenumber)
- [Name](#name)
- [OperatingHoursId](#operatinghoursid)
- [OwnerId](#ownerid)
- [RecommendedCrewSizeNumber](#recommendedcrewsizenumber)
- [ShouldAutoCreateSvcAppt](#shouldautocreatesvcappt)
- [SystemModstamp](#systemmodstamp)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** The description of the work type. Try to add details about the task or tasks that this work type represents.

### DurationInMinutes

- **Field API Name:** `ssot__DurationInMinutes__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the duration in minutes. Do not include currency symbols or commas.

### DurationQuantity

- **Field API Name:** `ssot__DurationQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the work type quantity.

### DurationSource

- **Field API Name:** `ssot__DurationSource__c`
- **Data Type:** TEXT
- **Description:** The source of the Work Order duration. Example: WorkType, TotalFromWorkPlan, Custom.

### DurationUOMId

- **Field API Name:** `ssot__DurationUOMId__c`
- **Data Type:** TEXT
- **Description:** The unit of the Estimated Duration: Minutes or Hours.

### EstimatedDurationNumber

- **Field API Name:** `ssot__EstimatedDurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the estimated duration number. Do not include currency symbols or commas.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this WorkType record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsBlindCycleCounting

- **Field API Name:** `ssot__IsBlindCycleCounting__c`
- **Data Type:** TEXT
- **Description:** Used for visits which are for inventory audit / counting stock. Calculations and rollups across inventory audit visits based on work type.

### IsCycleCounting

- **Field API Name:** `ssot__IsCycleCounting__c`
- **Data Type:** TEXT
- **Description:** used for visits which are for inventory audit / counting stock. Data Cloud based on data related to worktype can do visit roll ups and also calcs across inventory audit visits.

### IsUsedForInventoryProjection

- **Field API Name:** `ssot__IsUsedForInventoryProjection__c`
- **Data Type:** TEXT
- **Description:** Implies that a visit needs products that may be consumed during the visit, which impacts inventory levels. This is then used to calculate projected availability of inventory on a specific date.

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_DurationUOMId

- **Field API Name:** `KQ_DurationUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DurationUOMId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_OperatingHoursId

- **Field API Name:** `KQ_OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OperatingHoursId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### MinimumCrewSizeNumber

- **Field API Name:** `ssot__MinimumCrewSizeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The minimum crew size allowed for a crew assigned to the work. Work orders and work order line items inherit their work type's minimum crew size.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the work type. Try to use a name that helps users quickly understand the type of work orders that can be created from the work type. For example, “Annual Refrigerator Maintenance” or “Valve Replacement.”.

### OperatingHoursId

- **Field API Name:** `ssot__OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the related Operating Hours record. Maximum size is 15 characters.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The work type’s owner.

### RecommendedCrewSizeNumber

- **Field API Name:** `ssot__RecommendedCrewSizeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The recommended number of people on the service crew assigned to the work.

### ShouldAutoCreateSvcAppt

- **Field API Name:** `ssot__ShouldAutoCreateSvcAppt__c`
- **Data Type:** TEXT
- **Description:** Select this option to have a service appointment automatically created on work orders and work order line items that use the work type.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was last modified by a user or by an automated process.
