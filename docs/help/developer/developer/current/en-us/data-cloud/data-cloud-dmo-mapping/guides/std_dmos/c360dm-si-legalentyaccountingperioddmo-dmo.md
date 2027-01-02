---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e7c43acacfd3d9b34bf4e5ad9d38320668b50b492703a4c6632cdd9b63c450f
title: Legal Entity Accounting Period DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-legalentyaccountingperioddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-legalentyaccountingperioddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47ee77b8bdf226a86deba7fe90296ca2fc73f3a0ce4f2bc27469c8b848e0bb83
products:
  - Data 360
---
# Legal Entity Accounting Period DMO

## Object Properties

**Object API Name:** `ssot__LegalEntityAccountingPeriod__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccountingPeriodId](#accountingperiodid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LegalEntityAccountingPeriodStatus](#legalentityaccountingperiodstatus)
- [LegalEntityId](#legalentityid)

### AccountingPeriodId

- **Field API Name:** `ssot__AccountingPeriodId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### LegalEntityAccountingPeriodStatus

- **Field API Name:** `ssot__LegalEntityAccountingPeriodStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the legal entity accounting period status.

### LegalEntityId

- **Field API Name:** `ssot__LegalEntityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
