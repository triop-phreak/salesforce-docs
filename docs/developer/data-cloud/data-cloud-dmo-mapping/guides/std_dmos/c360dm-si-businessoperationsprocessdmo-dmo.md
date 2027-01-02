---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f294e6c9e238c6fbe68f38a2f89d4d905da8f77e125bcb08009d67f44139c896
title: Business Operations Process DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-businessoperationsprocessdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessoperationsprocessdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd58c15ebd58dd16140d3f52325f563a456fbb4f387159009dc80dc5f6086498
products:
  - Data 360
---
# Business Operations Process DMO

## Object Properties

**Object API Name:** `ssot__BusinessOperationsProcess__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [ApiName](#apiname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CommentsText](#commentstext)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FunctionalRepresentativeId](#functionalrepresentativeid)
- [FunctionalRepresentativeObject](#functionalrepresentativeobject)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ParentBusinessOperProcId](#parentbusinessoperprocid)
- [Status](#status)
- [TechnicalRepresentativeId](#technicalrepresentativeid)

### ApiName

- **Field API Name:** `ssot__ApiName__c`
- **Data Type:** TEXT
- **Description:** The unique name of the record in the API.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CommentsText

- **Field API Name:** `ssot__CommentsText__c`
- **Data Type:** TEXT
- **Description:** Notes or observations about the business operations process.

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
- **Description:** The description of the business operations process.

### FunctionalRepresentativeId

- **Field API Name:** `ssot__FunctionalRepresentativeId__c`
- **Data Type:** TEXT
- **Description:** The team or an individual associated with managing the functional aspects of the business operations process.

### FunctionalRepresentativeObject

- **Field API Name:** `ssot__FunctionalRepresentativeObject__c`
- **Data Type:** TEXT
- **Description:** Name of ther referenced object as Functional Representative. For example, AccountContact, User.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this BusinessOperationsProcess record. Maximum size is 15 characters.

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
- **Description:** The name of the business operations process.

### ParentBusinessOperProcId

- **Field API Name:** `ssot__ParentBusinessOperProcId__c`
- **Data Type:** TEXT
- **Description:** The parent business operations process associated with this business operations process.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the business operations process. For example,Active, Inactive.

### TechnicalRepresentativeId

- **Field API Name:** `ssot__TechnicalRepresentativeId__c`
- **Data Type:** TEXT
- **Description:** The team or an individual associated with managing the technical aspects of the business operations process.
