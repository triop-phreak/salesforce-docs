---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3031f7b0072e6a3c5b473cc63c52f884902345fc12a2d140b94519087e4c38fc
title: User Sales Territory DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-usersalesterritorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usersalesterritorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: daa7bd090918f33bbec773df1b0febfb6c345d55b31cfa703ccee22164e51cf0
products:
  - Data 360
---
# User Sales Territory DMO

## Object Properties

**Object API Name:** `ssot__UserSalesTerritory__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [SalesTerritoryId](#salesterritoryid)
- [UserId](#userid)
- [UserRoleInSalesTerritory](#userroleinsalesterritory)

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
- **Description:** A unique identifier for each User Territor record and this is a Primary Key.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the user is active or inactive in the given territory.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### SalesTerritoryId

- **Field API Name:** `ssot__SalesTerritoryId__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the territory that the user is assigned to. Maximum size is 15 characters.

### UserId

- **Field API Name:** `ssot__UserId__c`
- **Data Type:** TEXT
- **Description:** Required. The ID of the user who is assigned to the territory. Maximum size is 15 characters.

### UserRoleInSalesTerritory

- **Field API Name:** `ssot__UserRoleInSalesTerritory__c`
- **Data Type:** TEXT
- **Description:** The role of the user in a territory. Label is Role in Territory. Possible values are:  - Owner - Administrator - Sales Rep
