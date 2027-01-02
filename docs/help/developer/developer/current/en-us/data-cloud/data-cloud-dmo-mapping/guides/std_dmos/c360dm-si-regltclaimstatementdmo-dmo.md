---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbdf7a057ebe00c9ff59e589330a96470c1a096ca57c9a8e63062b0b3c0f785c
title: Reglt Claim Statement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-regltclaimstatementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-regltclaimstatementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4f6be0d29ec853cf42a88eac0a5634e5e8ea574834ab0f05d81443f838e84c1
products:
  - Data 360
---
# Reglt Claim Statement DMO

Represents a snippet of text that makes a statement or assertion. After regulated claim statements are approved, users link them to annotations in regulated content versions to specify the part of the content that makes or substantiates a claim.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RegltClaimStatement_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExpirationDate](#expirationdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LanguageCode](#languagecode)
- [StatementText](#statementtext)
- [Status](#status)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExpirationDate

- **Field API Name:** `ExpirationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the claim statement expires.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The primary key of the regulated claim statement.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LanguageCode

- **Field API Name:** `LanguageCode__c`
- **Data Type:** TEXT
- **Description:** The language of the claim statement. The format is a two-letter language code, such as FR.

### StatementText

- **Field API Name:** `StatementText__c`
- **Data Type:** TEXT
- **Description:** The full text of the claim statement.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The current status of the claim statement within its lifecycle, such as Draft or Approved.
