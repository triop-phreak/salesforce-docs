---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c0ad6a861fcf22c281db11f202e9dde1fff3d2caf4e7647b1d85381ec3bb3a1
title: Party Category DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partycategorydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partycategorydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ba9e6da174d22f3530fd68b48cf30e6718bd415ea58cf2cf41c8491cdfdce63
products:
  - Data 360
---
# Party Category DMO

The criteria for categorizing contacts and accounts based on specific classification information for a specified time period.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PartyCategory_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Classification](#classification)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [PartyCategoryName](#partycategoryname)
- [StartDate](#startdate)
- [Status](#status)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The account related to the classification record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Classification

- **Field API Name:** `Classification__c`
- **Data Type:** TEXT
- **Description:** The classification associated with the contact or account. Example values include Lapsed Donor, Legacy Prospect, Undergrad or Grad Prospect

### ContactId

- **Field API Name:** `ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact related to the classification record.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the classification.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PartyCategoryName

- **Field API Name:** `PartyCategoryName__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the party category.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the classification.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The status of the classification. Example values include Active, Inactive, Pending
