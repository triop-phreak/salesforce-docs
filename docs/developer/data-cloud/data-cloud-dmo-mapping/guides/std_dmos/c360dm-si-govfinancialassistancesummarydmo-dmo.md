---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efdc4cd0b27e461cb1bd683287c3737a3cad7c5ac9d28f5bcd26ef65f16d5675
title: Government Financial Assistance Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-govfinancialassistancesummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-govfinancialassistancesummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db8a0dfc8c85519c434a066da965256487513be3cca1b01c3f39e755f21694c4
products:
  - Data 360
---
# Government Financial Assistance Summary DMO

## Object Properties

**Object API Name:** `ssot__GovFinancialAssistanceSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubsidiaryAccountd** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Country](#country)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DisclsReportingPeriodId](#kq_disclsreportingperiodid)
- [KQ_Id](#kq_id)
- [KQ_SubsidiaryAccountd](#kq_subsidiaryaccountd)
- [Name](#name)
- [SubsidiaryAccountd](#subsidiaryaccountd)
- [TotalAmount](#totalamount)
- [Type](#type)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Country

- **Field API Name:** `ssot__Country__c`
- **Data Type:** TEXT
- **Description:** The country where the government financial assistance is provided.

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
- **Description:** The description of the government financial assistance statistics.

### DisclsReportingPeriodId

- **Field API Name:** `ssot__DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The reporting period for which the government financial assistance statistics are generated.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Id of the record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DisclsReportingPeriodId

- **Field API Name:** `KQ_DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DisclsReportingPeriodId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SubsidiaryAccountd

- **Field API Name:** `KQ_SubsidiaryAccountd__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubsidiaryAccountd

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the record.

### SubsidiaryAccountd

- **Field API Name:** `ssot__SubsidiaryAccountd__c`
- **Data Type:** TEXT
- **Description:** The account that's identified as a subsidiary company.

### TotalAmount

- **Field API Name:** `ssot__TotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of financial assistance based on a combination of assistance type and country.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of financial assistance from the government.
