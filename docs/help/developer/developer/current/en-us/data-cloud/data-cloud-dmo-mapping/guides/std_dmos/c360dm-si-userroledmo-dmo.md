---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cad93277303a259e1fb44627b5652bd09c0a21242712d1f27ab6a1d4569808f
title: Role DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-userroledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userroledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10e8746e2dc6831784bfd5dfe6a2183ad7ba3fa764917f32a4b8ae6ed5da22ce
products:
  - Data 360
---
# Role DMO

## Object Properties

**Object API Name:** `ssot__UserRole__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ForecastUserId](#forecastuserid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ParentRoleId](#parentroleid)
- [PortalAccountId](#portalaccountid)
- [PortalAccountOwnerId](#portalaccountownerid)
- [PortalType](#portaltype)
- [RollupDescription](#rollupdescription)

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

### ForecastUserId

- **Field API Name:** `ssot__ForecastUserId__c`
- **Data Type:** TEXT
- **Description:** The ID of the forecast manager associated with this role. Label isUser ID.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for each User Role record and this is a Primary Key.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. Name of the role. Corresponds toLabelon the user interface.

### ParentRoleId

- **Field API Name:** `ssot__ParentRoleId__c`
- **Data Type:** TEXT
- **Description:** The ID of the parent role.

### PortalAccountId

- **Field API Name:** `ssot__PortalAccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the role’s associated portal account. This field is read only.

### PortalAccountOwnerId

- **Field API Name:** `ssot__PortalAccountOwnerId__c`
- **Data Type:** TEXT
- **Description:** The ID of the role’s associated portal account’s owner. This field is read only.

### PortalType

- **Field API Name:** `ssot__PortalType__c`
- **Data Type:** TEXT
- **Description:** This value indicates the type of portal for the role: - None: Salesforce application role. - CustomerPortal: Customer portal role. - Partner: partner portal role. The field IsPartner used in release 8.0 maps to this value.This field replaces IsPartner beginning with release 9.0.

### RollupDescription

- **Field API Name:** `ssot__RollupDescription__c`
- **Data Type:** TEXT
- **Description:** Description of the forecast rollup. Label isDescription.
