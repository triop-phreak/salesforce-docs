---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcf3e16d0463ec3f9757c7b451396b849cdd1a9a24c9924c651c71e207d17d40
title: Claim Case DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-claimcasedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimcasedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1b3cb1e46a6e542ab119a2b7e0d9e91dd0af14e5c3f06c0dd98f0316f07b529
products:
  - Data 360
---
# Claim Case DMO

## Object Properties

**Object API Name:** `ssot__ClaimCase__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ClaimId** has a FOREIGNKEY relationship with the [Claim DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-claimdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.


## Fields

- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClaimId](#claimid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ClaimId](#kq_claimid)
- [KQ_Id](#kq_id)
- [Name](#name)

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated case.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClaimId

- **Field API Name:** `ssot__ClaimId__c`
- **Data Type:** TEXT
- **Description:** Reference to the claim.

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClaimCase record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ClaimId

- **Field API Name:** `KQ_ClaimId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClaimId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the claim case.
