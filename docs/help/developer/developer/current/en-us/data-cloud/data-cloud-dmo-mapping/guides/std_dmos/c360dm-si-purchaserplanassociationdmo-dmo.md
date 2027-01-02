---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a395ff6eec572a8de7c085162dde87e22577d80d40c774600634c961ff10227b
title: Purchaser Plan Association DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-purchaserplanassociationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-purchaserplanassociationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ace273efc4e8fc57bad6dba47d8ed8c557d85730159346ffeb32335bca4af443
products:
  - Data 360
---
# Purchaser Plan Association DMO

## Object Properties

**Object API Name:** `ssot__PurchaserPlanAssociation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PurchaserPlanId** has a FOREIGNKEY relationship with the [Purchaser Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-purchaserplandmo-dmo.md) `Id` field.
- **PurchaserId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PurchaserId](#kq_purchaserid)
- [KQ_PurchaserPlanId](#kq_purchaserplanid)
- [Name](#name)
- [PurchaserId](#purchaserid)
- [PurchaserPlanId](#purchaserplanid)
- [Role](#role)
- [SourceSystemModified](#sourcesystemmodified)
- [SourceSystemName](#sourcesystemname)
- [Status](#status)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PurchaserPlanAssociation record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PurchaserId

- **Field API Name:** `KQ_PurchaserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PurchaserId

### KQ_PurchaserPlanId

- **Field API Name:** `KQ_PurchaserPlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PurchaserPlanId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of this purchaser to purchaser plan association.

### PurchaserId

- **Field API Name:** `ssot__PurchaserId__c`
- **Data Type:** TEXT
- **Description:** The Account of the organization that purchased the. health plan or members.

### PurchaserPlanId

- **Field API Name:** `ssot__PurchaserPlanId__c`
- **Data Type:** TEXT
- **Description:** The payer plan that a purchaser makes available to its members and members' dependents.

### Role

- **Field API Name:** `ssot__Role__c`
- **Data Type:** TEXT
- **Description:** Whether the purchaser plays a primary or secondary role in the plan.

### SourceSystemModified

- **Field API Name:** `ssot__SourceSystemModified__c`
- **Data Type:** DATETIME
- **Description:** The date on which this item was last changed on the source system.

### SourceSystemName

- **Field API Name:** `ssot__SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the system this record came from.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** Whether this purchaser plan relationship is active.
