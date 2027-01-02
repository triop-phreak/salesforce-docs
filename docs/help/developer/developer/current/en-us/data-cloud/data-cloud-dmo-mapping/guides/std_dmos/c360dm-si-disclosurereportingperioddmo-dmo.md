---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ca185cb1e0238ea32956dd37485e93238ab40217681847ff615f670ff4126e3
title: Disclosure Reporting Period DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-disclosurereportingperioddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7569de4d811c9a8dd8ed254066c9adf71a11a2b9191196f8f5bb88226d8bf839
products:
  - Data 360
---
# Disclosure Reporting Period DMO

## Object Properties

**Object API Name:** `ssot__DisclosureReportingPeriod__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AffiliateAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AffiliateAccountId](#affiliateaccountid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDate](#enddate)
- [Id](#id)
- [Identifier](#identifier)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AffiliateAccountId](#kq_affiliateaccountid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [StartDate](#startdate)

### AffiliateAccountId

- **Field API Name:** `ssot__AffiliateAccountId__c`
- **Data Type:** TEXT
- **Description:** The account that's identified as the affiliate account.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the reporting period.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the reporting period.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the reporting period.

### Identifier

- **Field API Name:** `Identifier__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the reporting period.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AffiliateAccountId

- **Field API Name:** `KQ_AffiliateAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AffiliateAccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the record.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the reporting period.
