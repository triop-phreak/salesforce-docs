---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac21d306ab92639f480ef6691303e2a44d452669c67225ce8567e56a672395b3
title: Opportunity Preferred Seller DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-opportunitypreferredsellerdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitypreferredsellerdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b450d212d069aa97258bc9954fed1a5231870b3aa515e2f706472a0e3e74577
products:
  - Data 360
---
# Opportunity Preferred Seller DMO

## Object Properties

**Object API Name:** `ssot__OpportunityPreferredSeller__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [OpportunityId](#opportunityid)
- [OpportunitySellerRole](#opportunitysellerrole)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The associated Account record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The associated Contact record.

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
- **Description:** Required. A unique, system-generated identifier for this OpportunityPreferredSeller record. Maximum size is 15 characters.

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
- **Description:** The name of the Lead Line Item.

### OpportunityId

- **Field API Name:** `ssot__OpportunityId__c`
- **Data Type:** TEXT
- **Description:** The associated Opportunity record.

### OpportunitySellerRole

- **Field API Name:** `ssot__OpportunitySellerRole__c`
- **Data Type:** TEXT
- **Description:** The role of the Account in relation to the associated Oportunity, such as the opportunity's preferred partner or dealer.
