---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55a1e00d22e7ddb9897fcbdb329e1f538a4066ef57ac089ad49c40c95cb3ea9f
title: Sales Order Change Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesorderchangelogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderchangelogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52a3fd519d705c1f0a559bf7c1c20c94ae95c177b3dd0cb07af43ef22b488958
products:
  - Data 360
---
# Sales Order Change Log DMO

## Object Properties

**Object API Name:** `ssot__SalesOrderChangeLog__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedSalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **ChangeSalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **ChangeSalesOrderProductId** has a FOREIGNKEY relationship with the [Sales Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductdmo-dmo.md) `Id` field.
- **RelatedSalesOrderProductId** has a FOREIGNKEY relationship with the [Sales Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangeSalesOrderId](#changesalesorderid)
- [ChangeSalesOrderProductId](#changesalesorderproductid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ChangeSalesOrderId](#kq_changesalesorderid)
- [KQ_ChangeSalesOrderProductId](#kq_changesalesorderproductid)
- [KQ_Id](#kq_id)
- [KQ_RelatedSalesOrderId](#kq_relatedsalesorderid)
- [KQ_RelatedSalesOrderProductId](#kq_relatedsalesorderproductid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [RelatedSalesOrderId](#relatedsalesorderid)
- [RelatedSalesOrderProductId](#relatedsalesorderproductid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChangeSalesOrderId

- **Field API Name:** `ssot__ChangeSalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Id of the Change Order that revised an earlier Sales Order (the Original Sales Order).

### ChangeSalesOrderProductId

- **Field API Name:** `ssot__ChangeSalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the associated change order item. Maximum size is 36 characters.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SalesOrderChangeLog record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ChangeSalesOrderId

- **Field API Name:** `KQ_ChangeSalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ChangeSalesOrderId

### KQ_ChangeSalesOrderProductId

- **Field API Name:** `KQ_ChangeSalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ChangeSalesOrderProductId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedSalesOrderId

- **Field API Name:** `KQ_RelatedSalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedSalesOrderId

### KQ_RelatedSalesOrderProductId

- **Field API Name:** `KQ_RelatedSalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedSalesOrderProductId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Short description of the log entry.

### RelatedSalesOrderId

- **Field API Name:** `ssot__RelatedSalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the OrderSummary to which the associated OrderItemSummary belongs. Maximum size is 36 characters.

### RelatedSalesOrderProductId

- **Field API Name:** `ssot__RelatedSalesOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the OrderItemSummary to which the change applies. Maximum size is 36 characters.
