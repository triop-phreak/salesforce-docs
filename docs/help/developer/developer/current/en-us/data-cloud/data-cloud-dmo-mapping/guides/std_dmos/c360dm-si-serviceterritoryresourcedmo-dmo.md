---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bdefc9aca4cd27018fc307c949b9bd5272ce0e57a1c72470811401cac497b1a
title: Service Territory Resource DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-serviceterritoryresourcedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-serviceterritoryresourcedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 261e151c727dd53ce3aee7bb14b1b156690de7e86b305d85755778e94cbceb17
products:
  - Data 360
---
# Service Territory Resource DMO

## Object Properties

**Object API Name:** `ssot__ServiceTerritoryResource__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.


## Fields

- [AddressId](#addressid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AddressId](#kq_addressid)
- [KQ_Id](#kq_id)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [OperatingHoursId](#operatinghoursid)
- [ServiceTerritoryId](#serviceterritoryid)
- [ServiceTerritoryResourceIdentifier](#serviceterritoryresourceidentifier)
- [StartDateTime](#startdatetime)
- [TerritoryAssociationType](#territoryassociationtype)
- [WorkResourceId](#workresourceid)

### AddressId

- **Field API Name:** `ssot__AddressId__c`
- **Data Type:** TEXT
- **Description:** Address of the home based location for resource in that territory.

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

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** End Date and Time of the association.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this ServiceTerritoryResource record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AddressId

- **Field API Name:** `KQ_AddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AddressId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### OperatingHoursId

- **Field API Name:** `ssot__OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated operating hours of that resource for that territory.

### ServiceTerritoryId

- **Field API Name:** `ssot__ServiceTerritoryId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent service territory.

### ServiceTerritoryResourceIdentifier

- **Field API Name:** `ssot__ServiceTerritoryResourceIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifier key of the Service Territory Resource.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** Start Date and Time of the association.

### TerritoryAssociationType

- **Field API Name:** `ssot__TerritoryAssociationType__c`
- **Data Type:** TEXT
- **Description:** Represents how a work resource is associated to a territory. For example, Primary, Secondary, Relocation.

### WorkResourceId

- **Field API Name:** `ssot__WorkResourceId__c`
- **Data Type:** TEXT
- **Description:** Reference to the assigned work resource.
