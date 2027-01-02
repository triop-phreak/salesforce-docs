---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 687bbf49cb6f601096aaa28daccc207e6f72c9ed8cb1661fe3cbf4acc2499df1
title: Financial Goal Party DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-financialgoalpartydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialgoalpartydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 525dc3d8847ddf773da8715d9c7dd4e5466f327bab90dc1329e3051b439cfddc
products:
  - Data 360
---
# Financial Goal Party DMO

## Object Properties

**Object API Name:** `ssot__FinancialGoalParty__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialGoalId** has a FOREIGNKEY relationship with the [Financial Goal DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialgoaldmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FinancialGoalId](#financialgoalid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FinancialGoalId](#kq_financialgoalid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PartyId](#partyid)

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

### FinancialGoalId

- **Field API Name:** `ssot__FinancialGoalId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Financial Goal.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this FinancialGoalParty record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FinancialGoalId

- **Field API Name:** `KQ_FinancialGoalId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialGoalId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the association.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related Party.
