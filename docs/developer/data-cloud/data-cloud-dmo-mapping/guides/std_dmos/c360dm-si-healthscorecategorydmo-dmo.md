---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bf91517b69318061f2dfa92c7ce941c64d277939d06a965b23b648264911d3f
title: Health Score Category DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthscorecategorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthscorecategorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c66c9a634a786b01ca1fc2235939f0ea26ab38abb4db7577b576e9bce4beb02c
products:
  - Data 360
---
# Health Score Category DMO

## Object Properties

**Object API Name:** `ssot__HealthScoreCategory__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentCategoryId** has a FOREIGNKEY relationship with the [Health Score Category DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthscorecategorydmo-dmo.md) `Id` field.


## Fields

- [CategoryName](#categoryname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [IconUrl](#iconurl)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [KQ_ParentCategoryId](#kq_parentcategoryid)
- [ParentCategoryId](#parentcategoryid)

### CategoryName

- **Field API Name:** `ssot__CategoryName__c`
- **Data Type:** TEXT
- **Description:** Name of a score category.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of a score category.

### IconUrl

- **Field API Name:** `ssot__IconUrl__c`
- **Data Type:** TEXT
- **Description:** Holds the URL for the icon of a score category.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthScoreCategory record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the Score Category is Active or Inactive.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentCategoryId

- **Field API Name:** `KQ_ParentCategoryId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentCategoryId

### ParentCategoryId

- **Field API Name:** `ssot__ParentCategoryId__c`
- **Data Type:** TEXT
- **Description:** Lookup that establishes establishes the parent score category for a score category.
