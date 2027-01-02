---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ce51cafa6b8d9f17c72a2c8bb98cb0d881f298aa7597a8e45cabe713da30f23
title: Authorization Application Place DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-authorizationapplicationplacedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationapplicationplacedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0415c30a6b52e8bc8fc0921dee68683157934d5eb0618e48defab803cc644713
products:
  - Data 360
---
# Authorization Application Place DMO

## Object Properties

**Object API Name:** `ssot__AuthorizationApplicationPlace__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PlaceId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **PlaceId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **AuthorizationId** has a FOREIGNKEY relationship with the [Party Business License DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partybusinesslicensedmo-dmo.md) `Id` field.


## Fields

- [AuthorizationApplicationId](#authorizationapplicationid)
- [AuthorizationId](#authorizationid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AuthorizationId](#kq_authorizationid)
- [KQ_Id](#kq_id)
- [KQ_PlaceId](#kq_placeid)
- [Name](#name)
- [PlaceId](#placeid)
- [PlaceObject](#placeobject)

### AuthorizationApplicationId

- **Field API Name:** `ssot__AuthorizationApplicationId__c`
- **Data Type:** TEXT
- **Description:** The associated Regulatory Authorization Application.

### AuthorizationId

- **Field API Name:** `ssot__AuthorizationId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Authorization.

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
- **Description:** Required. A unique, system-generated identifier for this AuthorizationApplicationPlace record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AuthorizationId

- **Field API Name:** `KQ_AuthorizationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AuthorizationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PlaceId

- **Field API Name:** `KQ_PlaceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PlaceId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the authorization application place.

### PlaceId

- **Field API Name:** `ssot__PlaceId__c`
- **Data Type:** TEXT
- **Description:** The associated Place. For example, Location, Address.

### PlaceObject

- **Field API Name:** `ssot__PlaceObject__c`
- **Data Type:** TEXT
- **Description:** Name of the referenced place object. For example, Location, Address.
