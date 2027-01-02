---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba24bf4b7ba553c4a6e733b0b9972c6158615402ac77fce73b0a12a154c9d795
title: Quote DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-quotedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-quotedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 956f55376af4aed119618b18c5f11f9045356d9a15239d63fb23acdf14158bbd
products:
  - Data 360
---
# Quote DMO

## Object Properties

**Object API Name:** `ssot__Quote__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **QuoteOwnerUserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **CustomerAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **OpportunityId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [CustomerAccountId](#customeraccountid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CustomerAccountId](#kq_customeraccountid)
- [KQ_Id](#kq_id)
- [KQ_OpportunityId](#kq_opportunityid)
- [KQ_QuoteOwnerUserId](#kq_quoteowneruserid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [Name](#name)
- [OpportunityId](#opportunityid)
- [QuoteNumber](#quotenumber)
- [QuoteOwnerUserId](#quoteowneruserid)
- [QuoteStatus](#quotestatus)
- [QuoteStatusCategory](#quotestatuscategory)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### CustomerAccountId

- **Field API Name:** `ssot__CustomerAccountId__c`
- **Data Type:** TEXT
- **Description:** A party's Account that used to track and organize purchase transaction and financial data, including quotes.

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
- **Description:** Required. A unique, system-generated identifier for this Quote record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CustomerAccountId

- **Field API Name:** `KQ_CustomerAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CustomerAccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OpportunityId

- **Field API Name:** `KQ_OpportunityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OpportunityId

### KQ_QuoteOwnerUserId

- **Field API Name:** `KQ_QuoteOwnerUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for QuoteOwnerUserId

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. Name for the quote. Limit: 225 characters.

### OpportunityId

- **Field API Name:** `OpportunityId__c`
- **Data Type:** TEXT
- **Description:** The parent Opportunity Id.

### QuoteNumber

- **Field API Name:** `ssot__QuoteNumber__c`
- **Data Type:** TEXT
- **Description:** A system-generated number that identifies the quote.

### QuoteOwnerUserId

- **Field API Name:** `ssot__QuoteOwnerUserId__c`
- **Data Type:** TEXT
- **Description:** The person within the organization that created the quote who is responsible for it.

### QuoteStatus

- **Field API Name:** `QuoteStatus__c`
- **Data Type:** TEXT
- **Description:** An optional status that defines a Quote Status Category value at a fine level of detail, for example Activated-Final.

### QuoteStatusCategory

- **Field API Name:** `ssot__QuoteStatusCategory__c`
- **Data Type:** TEXT
- **Description:** Categories of Quote status (Draft, InApproval, Activated), required. Quote Status Category can be defined at a finer level by Quote Status, which is optional.
