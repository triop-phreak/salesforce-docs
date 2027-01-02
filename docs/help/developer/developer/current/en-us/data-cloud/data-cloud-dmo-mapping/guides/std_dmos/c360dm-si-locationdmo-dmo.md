---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5fa3f4dae302a4917d0ea621bec9d32a8a5e6356e6299852f065e98cb1f3780
title: Location DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-locationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e0ca9a8802a7f95611f5ad6a972718abe4c649ad5658855e2e7ca2e84bf96e9
products:
  - Data 360
---
# Location DMO

## Object Properties

**Object API Name:** `ssot__Location__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **VisitorAddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **OperatingHoursId** has a FOREIGNKEY relationship with the [Operating Hours DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-operatinghoursdmo-dmo.md) `Id` field.
- **ParentLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **RootLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AssignedFulfillmentOrderCount](#assignedfulfillmentordercount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CloseDate](#closedate)
- [ConstructionEndDate](#constructionenddate)
- [ConstructionStartDate](#constructionstartdate)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultProcessingTime](#defaultprocessingtime)
- [DefaultProcessingTimeUnit](#defaultprocessingtimeunit)
- [Description](#description)
- [DrivingDirectionsText](#drivingdirectionstext)
- [ExternalSourceId](#externalsourceid)
- [FulfillmentOrderCapacityNumber](#fulfillmentordercapacitynumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsHealthcareLocation](#ishealthcarelocation)
- [IsInventoryLocation](#isinventorylocation)
- [IsMobileLocation](#ismobilelocation)
- [KQ_AccountId](#kq_accountid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_OperatingHoursId](#kq_operatinghoursid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ParentLocationId](#kq_parentlocationid)
- [KQ_RootLocationId](#kq_rootlocationid)
- [KQ_VisitorAddressId](#kq_visitoraddressid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [Latitude](#latitude)
- [LocationAreaSize](#locationareasize)
- [LocationHierarchyLevelNumber](#locationhierarchylevelnumber)
- [LocationStatus](#locationstatus)
- [LocationType](#locationtype)
- [LogoName](#logoname)
- [Longitude](#longitude)
- [MeetingLinkUrl](#meetinglinkurl)
- [Name](#name)
- [OccupantCount](#occupantcount)
- [OpenDate](#opendate)
- [OperatingHoursId](#operatinghoursid)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [ParentLocationId](#parentlocationid)
- [PossessionDate](#possessiondate)
- [PrimaryPropertyFunction](#primarypropertyfunction)
- [RemodelEndDate](#remodelenddate)
- [RemodelStartDate](#remodelstartdate)
- [RootLocationId](#rootlocationid)
- [SystemModstamp](#systemmodstamp)
- [TimeZone](#timezone)
- [VisitorAddressId](#visitoraddressid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Reference to the owner account of the Location.

### AssignedFulfillmentOrderCount

- **Field API Name:** `ssot__AssignedFulfillmentOrderCount__c`
- **Data Type:** DOUBLE
- **Description:** specifies how many fulfillment order have been assigned so far.  Tt is up to customer to reset the Assigned Fulfillment Order Count to match their business process.  Tt can be daily, every 2 days,

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CloseDate

- **Field API Name:** `ssot__CloseDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the close date.

### ConstructionEndDate

- **Field API Name:** `ssot__ConstructionEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the construction end date.

### ConstructionStartDate

- **Field API Name:** `ssot__ConstructionStartDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the construction start date.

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

### DefaultProcessingTime

- **Field API Name:** `ssot__DefaultProcessingTime__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the default processing time. Do not include currency symbols or commas.

### DefaultProcessingTimeUnit

- **Field API Name:** `ssot__DefaultProcessingTimeUnit__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the default processing time unit.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** A brief description of the location.

### DrivingDirectionsText

- **Field API Name:** `ssot__DrivingDirectionsText__c`
- **Data Type:** TEXT
- **Description:** Directions to the location. Maximum size is 255 characters.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** Identifier of a location. Maximum size is 255 characters.

### FulfillmentOrderCapacityNumber

- **Field API Name:** `ssot__FulfillmentOrderCapacityNumber__c`
- **Data Type:** DOUBLE
- **Description:** specifies what is the maximum number or fulfillment orders a location can be assigned to in a given period of time.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Primary key for the location.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsHealthcareLocation

- **Field API Name:** `ssot__IsHealthcareLocation__c`
- **Data Type:** TEXT
- **Description:** Identifies this location as intended providing healthcare services and if yes more info exist in Healthcare Location.

### IsInventoryLocation

- **Field API Name:** `ssot__IsInventoryLocation__c`
- **Data Type:** TEXT
- **Description:** Whether the location stores parts.

### IsMobileLocation

- **Field API Name:** `ssot__IsMobileLocation__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the location moves (true) or not (false). For example, a truck or tool box.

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

### KQ_ParentLocationId

- **Field API Name:** `KQ_ParentLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentLocationId

### KQ_RootLocationId

- **Field API Name:** `KQ_RootLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RootLocationId

### KQ_VisitorAddressId

- **Field API Name:** `KQ_VisitorAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for VisitorAddressId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** User who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### Latitude

- **Field API Name:** `ssot__Latitude__c`
- **Data Type:** DOUBLE
- **Description:** The latitude of the location.

### LocationAreaSize

- **Field API Name:** `ssot__LocationAreaSize__c`
- **Data Type:** DOUBLE
- **Description:** The size of the location.

### LocationHierarchyLevelNumber

- **Field API Name:** `ssot__LocationHierarchyLevelNumber__c`
- **Data Type:** DOUBLE
- **Description:** The location’s position in a location hierarchy. If the location has no parent or child locations, its level is 1. Locations that belong to a hierarchy have a level of 1 for the root location, 2 for the child locations of the root location, 3 for their children, and so forth.

### LocationStatus

- **Field API Name:** `ssot__LocationStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the location for. For example,

### LocationType

- **Field API Name:** `ssot__LocationType__c`
- **Data Type:** TEXT
- **Description:** The Picklist of location types. It has no default values, so you must populate it before creating any location records.

### LogoName

- **Field API Name:** `ssot__LogoName__c`
- **Data Type:** TEXT
- **Description:** A symbol or other design adopted by an organization to identify its locations.

### Longitude

- **Field API Name:** `ssot__Longitude__c`
- **Data Type:** DOUBLE
- **Description:** The longitude of the location.

### MeetingLinkUrl

- **Field API Name:** `ssot__MeetingLinkUrl__c`
- **Data Type:** TEXT
- **Description:** web address of a meeting that's  being held in-person at the location.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the location. For example, Service Van #4.

### OccupantCount

- **Field API Name:** `ssot__OccupantCount__c`
- **Data Type:** DOUBLE
- **Description:** Number of occupants living at the location.

### OpenDate

- **Field API Name:** `ssot__OpenDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the open date.

### OperatingHoursId

- **Field API Name:** `ssot__OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Operating Hours related to the Location.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The location’s owner or driver.

### OwnerObject

- **Field API Name:** `ssot__OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Indicates the Owner object name. For example, User, UserGroup.

### ParentLocationId

- **Field API Name:** `ssot__ParentLocationId__c`
- **Data Type:** TEXT
- **Description:** The location’s parent location. For example, if vans are stored at a warehouse when not in service, the warehouse is the parent location.

### PossessionDate

- **Field API Name:** `ssot__PossessionDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the possession date.

### PrimaryPropertyFunction

- **Field API Name:** `ssot__PrimaryPropertyFunction__c`
- **Data Type:** TEXT
- **Description:** The primary function of the location. For example,

### RemodelEndDate

- **Field API Name:** `ssot__RemodelEndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the remodel end date.

### RemodelStartDate

- **Field API Name:** `ssot__RemodelStartDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the remodel start date.

### RootLocationId

- **Field API Name:** `ssot__RootLocationId__c`
- **Data Type:** TEXT
- **Description:** (Read Only) The top-level location in the location’s hierarchy.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was last modified by a user or by an automated process.

### TimeZone

- **Field API Name:** `ssot__TimeZone__c`
- **Data Type:** TEXT
- **Description:** The Picklist of available time zones.

### VisitorAddressId

- **Field API Name:** `ssot__VisitorAddressId__c`
- **Data Type:** TEXT
- **Description:** Lookup to an account’s or client’s address.
