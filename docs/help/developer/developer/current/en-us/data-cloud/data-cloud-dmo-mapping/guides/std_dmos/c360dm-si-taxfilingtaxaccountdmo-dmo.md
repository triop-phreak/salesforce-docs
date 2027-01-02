---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a0bea7e8fe6369189c3a8f18b6ccc76dc55231c53a609cd4fd592261f8694bd
title: Tax Filing Tax Account DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxfilingtaxaccountdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingtaxaccountdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83e59804a48d9d444598d1415a2c928883081ccab55252f2c45db3a6d2ec50dc
products:
  - Data 360
---
# Tax Filing Tax Account DMO

Junction entity that links a tax filing to one or more tax accounts. Supports many-to-many associations between filings and accounts.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxFilingTaxAccount_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TaxFilingId** has a FOREIGNKEY relationship with the [Tax Filing DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingdmo-dmo.md) `Id` field.
- **TaxAccountId** has a FOREIGNKEY relationship with the [Tax Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxaccountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [TaxAccountId](#taxaccountid)
- [TaxFilingId](#taxfilingid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when the record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the junction record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when the record was last modified.

### TaxAccountId

- **Field API Name:** `TaxAccountId__c`
- **Data Type:** TEXT
- **Description:** The tax account included in this filing.

### TaxFilingId

- **Field API Name:** `TaxFilingId__c`
- **Data Type:** TEXT
- **Description:** The tax filing that includes this tax account.
