---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db58b67fc8aceb89fc7f00bc4cf0474fcfd45c02b35fb92d0cb5e42f5409fb1f
title: Shipment Product DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-shipmentproductdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shipmentproductdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 711ea004361b252cc5ceef766e0d2488f0a0a8a418221acf81e00415ba7165b9
products:
  - Data 360
---
# Shipment Product DMO

An item on a list of one or more that comprises a shipment.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ShipmentProduct_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FulfillmentOrderProductId** has a FOREIGNKEY relationship with the [Fulfillment Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderproductdmo-dmo.md) `Id` field.
- **ReturnOrderProductId** has a FOREIGNKEY relationship with the [Return Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderproductdmo-dmo.md) `Id` field.
- **SalesOrderProductId** has a FOREIGNKEY relationship with the [Sales Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductdmo-dmo.md) `Id` field.
- **ShipmentId** has a FOREIGNKEY relationship with the [Shipment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shipmentdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [ExpectedDeliveryDateTime](#expecteddeliverydatetime)
- [FulfillmentOrderProductId](#fulfillmentorderproductid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FulfillmentOrderProductId](#kq_fulfillmentorderproductid)
- [KQ_Id](#kq_id)
- [KQ_ReturnOrderProductId](#kq_returnorderproductid)
- [KQ_SalesOrderProductId](#kq_salesorderproductid)
- [KQ_ShipmentId](#kq_shipmentid)
- [Quantity](#quantity)
- [ReturnOrderProductId](#returnorderproductid)
- [SalesOrderProductId](#salesorderproductid)
- [ShipmentId](#shipmentid)
- [TrackingNumberText](#trackingnumbertext)
- [TrackingUrl](#trackingurl)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### ExpectedDeliveryDateTime

- **Field API Name:** `ExpectedDeliveryDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the expected delivery date time.

### FulfillmentOrderProductId

- **Field API Name:** `FulfillmentOrderProductId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FulfillmentOrderProductId

- **Field API Name:** `KQ_FulfillmentOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfillmentOrderProductId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReturnOrderProductId

- **Field API Name:** `KQ_ReturnOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReturnOrderProductId

### KQ_SalesOrderProductId

- **Field API Name:** `KQ_SalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderProductId

### KQ_ShipmentId

- **Field API Name:** `KQ_ShipmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShipmentId

### Quantity

- **Field API Name:** `Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The count or numerical value of the quantity for this record.

### ReturnOrderProductId

- **Field API Name:** `ReturnOrderProductId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SalesOrderProductId

- **Field API Name:** `SalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShipmentId

- **Field API Name:** `ShipmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TrackingNumberText

- **Field API Name:** `TrackingNumberText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the tracking number text.

### TrackingUrl

- **Field API Name:** `TrackingUrl__c`
- **Data Type:** URL
- **Description:** The URL for tracking url.
