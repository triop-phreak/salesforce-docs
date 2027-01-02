---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd9c1f58f13fcc9744a4eeb4db36ebdbfb2621b8a8ed3268364a5e3aaa1bc064
title: Revenue Transaction Error Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-revenuetransactionerrorlogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-revenuetransactionerrorlogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1d74e4376fc81164912d85436360e0ab8af87c1f63eee5ed3da65113ebe0fb6
products:
  - Data 360
---
# Revenue Transaction Error Log DMO

## Object Properties

**Object API Name:** `ssot__RevenueTransactionErrorLog__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConfiguratorErrorMessageText](#configuratorerrormessagetext)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ErrorLogName](#errorlogname)
- [ErrorMessageText](#errormessagetext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [PrimaryObject](#primaryobject)
- [PrimaryObject2](#primaryobject2)
- [PrimaryObject2Id](#primaryobject2id)
- [PrimaryObjectId](#primaryobjectid)
- [RelatedIdObject2Id](#relatedidobject2id)
- [RelatedObject](#relatedobject)
- [RelatedObject2](#relatedobject2)
- [RelatedObjectId](#relatedobjectid)
- [RequestIdentifierText](#requestidentifiertext)
- [RequestText](#requesttext)
- [RevenueTransactionCategory](#revenuetransactioncategory)
- [RevenueTransactionErrorCode](#revenuetransactionerrorcode)
- [RevenueTransactionErrorSeverity](#revenuetransactionerrorseverity)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConfiguratorErrorMessageText

- **Field API Name:** `ssot__ConfiguratorErrorMessageText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the configurator error message text.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ErrorLogName

- **Field API Name:** `ssot__ErrorLogName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the error log name.

### ErrorMessageText

- **Field API Name:** `ssot__ErrorMessageText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the error message text.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### PrimaryObject

- **Field API Name:** `ssot__PrimaryObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the primary object.

### PrimaryObject2

- **Field API Name:** `ssot__PrimaryObject2__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the primary object2.

### PrimaryObject2Id

- **Field API Name:** `ssot__PrimaryObject2Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PrimaryObjectId

- **Field API Name:** `ssot__PrimaryObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedIdObject2Id

- **Field API Name:** `ssot__RelatedIdObject2Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RelatedObject

- **Field API Name:** `ssot__RelatedObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related object.

### RelatedObject2

- **Field API Name:** `ssot__RelatedObject2__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the related object2.

### RelatedObjectId

- **Field API Name:** `ssot__RelatedObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RequestIdentifierText

- **Field API Name:** `ssot__RequestIdentifierText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the request identifier text.

### RequestText

- **Field API Name:** `ssot__RequestText__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the request text.

### RevenueTransactionCategory

- **Field API Name:** `ssot__RevenueTransactionCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the revenue transaction category.

### RevenueTransactionErrorCode

- **Field API Name:** `ssot__RevenueTransactionErrorCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the revenue transaction error code.

### RevenueTransactionErrorSeverity

- **Field API Name:** `ssot__RevenueTransactionErrorSeverity__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the revenue transaction error severity.
