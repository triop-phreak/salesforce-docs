---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62607be9b8fdbc7fe7c366f09a908e4b5e6bf30b1250f78ef34543afa0843e67
title: Loyalty Journal Subtype DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyjournalsubtypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyjournalsubtypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3a9dbcc8d956dc0ad2775cf679c4f1afca1d1b817f230012e1dfea88925352c
products:
  - Data 360
---
# Loyalty Journal Subtype DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyJournalSubtype__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyJournalTypeId** has a FOREIGNKEY relationship with the [Loyalty Journal Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyjournaltypedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyJournalTypeId](#kq_loyaltyjournaltypeid)
- [LastModifiedDate](#lastmodifieddate)
- [LoyaltyJournalTypeId](#loyaltyjournaltypeid)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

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

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyJournalSubtype record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyJournalTypeId

- **Field API Name:** `KQ_LoyaltyJournalTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyJournalTypeId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LoyaltyJournalTypeId

- **Field API Name:** `ssot__LoyaltyJournalTypeId__c`
- **Data Type:** TEXT
- **Description:** Types of Loyalty Transaction Journal entries include: accrual, redemption, signup and expiration.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Within Loyalty Journal Types such as accural, redemption and signup, finer-grained types can be defined, for example watched video, product purchase, or product review.
