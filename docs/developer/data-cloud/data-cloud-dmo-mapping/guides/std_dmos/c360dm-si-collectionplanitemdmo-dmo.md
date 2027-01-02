---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91857614591895bdb2878626094161bb3d4d1d248ad7f314705c8b08fa23075d
title: Collection Plan Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-collectionplanitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-collectionplanitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b020a8ddc78f76067b3d3881b2b679b9071d769bd064011b968283bbf1b72ec2
products:
  - Data 360
---
# Collection Plan Item DMO

## Object Properties

**Object API Name:** `ssot__CollectionPlanItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CollectionPlanId** has a FOREIGNKEY relationship with the [Collection Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-collectionplandmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CollectionPlanId](#collectionplanid)
- [CollectionPlanItemStatus](#collectionplanitemstatus)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CollectionPlanId](#kq_collectionplanid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ReferenceRecordId](#referencerecordid)
- [ReferenceRecordObject](#referencerecordobject)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CollectionPlanId

- **Field API Name:** `ssot__CollectionPlanId__c`
- **Data Type:** TEXT
- **Description:** Reference to the parent collection plan.

### CollectionPlanItemStatus

- **Field API Name:** `ssot__CollectionPlanItemStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the collection plan item. For example, New, Pending, Paid, Closed.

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
- **Description:** Required. A unique, system-generated identifier for this CollectionPlanItem record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CollectionPlanId

- **Field API Name:** `KQ_CollectionPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CollectionPlanId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the collection plan item.

### ReferenceRecordId

- **Field API Name:** `ssot__ReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Rrepresents the reference to the object against which the item is captured. For example, Invoice, FinancialAccountStatement.

### ReferenceRecordObject

- **Field API Name:** `ssot__ReferenceRecordObject__c`
- **Data Type:** TEXT
- **Description:** Name of the reference object. For example, FinancialAccountStatement, Invoice.
