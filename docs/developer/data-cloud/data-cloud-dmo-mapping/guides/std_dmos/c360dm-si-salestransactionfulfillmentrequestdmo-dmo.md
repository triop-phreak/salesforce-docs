---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 597859e055ea96a6fc6a1c68105495f00e4c51c86c959961ffb583db6b624b10
title: Sales Transaction Fulfillment Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salestransactionfulfillmentrequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salestransactionfulfillmentrequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a6d77c6216025a46af5dff37a8c6c97b668d4e60f1f4129cd989f804bcc6b4a
products:
  - Data 360
---
# Sales Transaction Fulfillment Request DMO

## Object Properties

**Object API Name:** `ssot__SalesTransactionFulfillmentRequest__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FulfillmentPlanId** has a FOREIGNKEY relationship with the [Fulfillment Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentplandmo-dmo.md) `Id` field.
- **SalesTransactionReferenceId** has a FOREIGNKEY relationship with the [Sales Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductdmo-dmo.md) `Id` field.
- **SalesTransactionReferenceId** has a FOREIGNKEY relationship with the [Quote DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-quotedmo-dmo.md) `Id` field.
- **SalesTransactionReferenceId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.


## Fields

- [AssetizationStatus](#assetizationstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DecompositionStatus](#decompositionstatus)
- [FulfillmentPlanId](#fulfillmentplanid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FulfillmentPlanId](#kq_fulfillmentplanid)
- [KQ_Id](#kq_id)
- [KQ_SalesTransactionReferenceId](#kq_salestransactionreferenceid)
- [OrchestrationStatus](#orchestrationstatus)
- [RoutingStatus](#routingstatus)
- [SalesTransactionReferenceId](#salestransactionreferenceid)
- [SalesTransactionReferenceObject](#salestransactionreferenceobject)
- [SalesTransactionType](#salestransactiontype)
- [Status](#status)

### AssetizationStatus

- **Field API Name:** `ssot__AssetizationStatus__c`
- **Data Type:** TEXT
- **Description:** Assetization Status within the fulfillment process.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DecompositionStatus

- **Field API Name:** `ssot__DecompositionStatus__c`
- **Data Type:** TEXT
- **Description:** Decomposition Status within the fulfillment process.

### FulfillmentPlanId

- **Field API Name:** `ssot__FulfillmentPlanId__c`
- **Data Type:** TEXT
- **Description:** Reference to the corresponding Fulfillment plan.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SalesTransactionFulfillmentRequest record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FulfillmentPlanId

- **Field API Name:** `KQ_FulfillmentPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfillmentPlanId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SalesTransactionReferenceId

- **Field API Name:** `KQ_SalesTransactionReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesTransactionReferenceId

### OrchestrationStatus

- **Field API Name:** `ssot__OrchestrationStatus__c`
- **Data Type:** TEXT
- **Description:** Orchestration Status within the fulfillment process.

### RoutingStatus

- **Field API Name:** `ssot__RoutingStatus__c`
- **Data Type:** TEXT
- **Description:** Routing Status within the fulfillment process.

### SalesTransactionReferenceId

- **Field API Name:** `ssot__SalesTransactionReferenceId__c`
- **Data Type:** TEXT
- **Description:** Record id of actual Sales Transaction that's  getting fulfilled. Eg: An Order or OrderSummary Id.

### SalesTransactionReferenceObject

- **Field API Name:** `ssot__SalesTransactionReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The source of actual Sales Transaction record.

### SalesTransactionType

- **Field API Name:** `ssot__SalesTransactionType__c`
- **Data Type:** TEXT
- **Description:** Type of sales transaction that's processed by the fulfillment request or its sub-order.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** Overall status of the fulfillment.
