---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca6395e159320168c3783b28b7fc5f2ad4e714dff91d73561ae930527a10d8e0
title: Inventory Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-inventoryrequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-inventoryrequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ded6ac4a5913d2dc92df942c47d298153bfae461276337b5785c66f8f82cdb6
products:
  - Data 360
---
# Inventory Request DMO

## Object Properties

**Object API Name:** `ssot__InventoryRequest__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DestinationLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ShipToAddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **WorkOrderItemId** has a FOREIGNKEY relationship with the [Work Order Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderitemdmo-dmo.md) `Id` field.
- **WorkOrderId** has a FOREIGNKEY relationship with the [Work Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderdmo-dmo.md) `Id` field.
- **SourceLocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DestinationLocationId](#destinationlocationid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InventoryRequestNumber](#inventoryrequestnumber)
- [InventoryRequestStatus](#inventoryrequeststatus)
- [KQ_AccountId](#kq_accountid)
- [KQ_CaseId](#kq_caseid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_DestinationLocationId](#kq_destinationlocationid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ShipToAddressId](#kq_shiptoaddressid)
- [KQ_SourceLocationId](#kq_sourcelocationid)
- [KQ_WorkOrderId](#kq_workorderid)
- [KQ_WorkOrderItemId](#kq_workorderitemid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [NeedByDateTime](#needbydatetime)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [ShipmentType](#shipmenttype)
- [ShipToAddressId](#shiptoaddressid)
- [ShipToGeocodeAccuracyType](#shiptogeocodeaccuracytype)
- [ShipToLatitude](#shiptolatitude)
- [ShipToLongitude](#shiptolongitude)
- [SourceLocationId](#sourcelocationid)
- [WorkOrderId](#workorderid)
- [WorkOrderItemId](#workorderitemid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the product request.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the product request.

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
- **Description:** A text field for details not recorded in the provided fields.

### DestinationLocationId

- **Field API Name:** `ssot__DestinationLocationId__c`
- **Data Type:** TEXT
- **Description:** Where the product is delivered.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this InventoryRequest record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InventoryRequestNumber

- **Field API Name:** `ssot__InventoryRequestNumber__c`
- **Data Type:** TEXT
- **Description:** An auto-assigned number that identifies the shipment.

### InventoryRequestStatus

- **Field API Name:** `ssot__InventoryRequestStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the inventory request.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_DestinationLocationId

- **Field API Name:** `KQ_DestinationLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DestinationLocationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ShipToAddressId

- **Field API Name:** `KQ_ShipToAddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShipToAddressId

### KQ_SourceLocationId

- **Field API Name:** `KQ_SourceLocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceLocationId

### KQ_WorkOrderId

- **Field API Name:** `KQ_WorkOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkOrderId

### KQ_WorkOrderItemId

- **Field API Name:** `KQ_WorkOrderItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkOrderItemId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** User who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### NeedByDateTime

- **Field API Name:** `ssot__NeedByDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date the product must be delivered by.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The Product Request owner.

### OwnerObject

- **Field API Name:** `ssot__OwnerObject__c`
- **Data Type:** TEXT
- **Description:** the name of the object in which the OwnerId value exists.

### ShipmentType

- **Field API Name:** `ssot__ShipmentType__c`
- **Data Type:** TEXT
- **Description:** The type of shipment. The values by default: None, Rush, Overnight, Next Business Day, Pick Up.

### ShipToAddressId

- **Field API Name:** `ssot__ShipToAddressId__c`
- **Data Type:** TEXT
- **Description:** The address that the product is to be delivered to.

### ShipToGeocodeAccuracyType

- **Field API Name:** `ssot__ShipToGeocodeAccuracyType__c`
- **Data Type:** TEXT
- **Description:** The accuracy of the geocode for the shipping address.

### ShipToLatitude

- **Field API Name:** `ssot__ShipToLatitude__c`
- **Data Type:** DOUBLE
- **Description:** The latitude of the location where the product is to be delivered to.

### ShipToLongitude

- **Field API Name:** `ssot__ShipToLongitude__c`
- **Data Type:** DOUBLE
- **Description:** The longitude of the location where the product is to be delivered to.

### SourceLocationId

- **Field API Name:** `ssot__SourceLocationId__c`
- **Data Type:** TEXT
- **Description:** The location the product is shipped from.

### WorkOrderId

- **Field API Name:** `ssot__WorkOrderId__c`
- **Data Type:** TEXT
- **Description:** The work order that the product request is related to.

### WorkOrderItemId

- **Field API Name:** `ssot__WorkOrderItemId__c`
- **Data Type:** TEXT
- **Description:** The work order line item that the product request is related to.
