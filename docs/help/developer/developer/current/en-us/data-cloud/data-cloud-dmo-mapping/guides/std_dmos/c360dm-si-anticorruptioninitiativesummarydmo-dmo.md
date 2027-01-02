---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70add6ce2d3d02585fbc5aa9b48b51f3b18b0d170957a1e9e3738d8007e1b217
title: Anti-Corruption Initiative Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-anticorruptioninitiativesummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-anticorruptioninitiativesummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e29402e2a9627ca7cefd3e62afc35d5c59f2c6a869518bc321a56dbb2bc010d7
products:
  - Data 360
---
# Anti-Corruption Initiative Summary DMO

## Object Properties

**Object API Name:** `ssot__AntiCorruptionInitiativeSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Country](#country)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [EmployeeType](#employeetype)
- [Id](#id)
- [InitiativeType](#initiativetype)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DisclsReportingPeriodId](#kq_disclsreportingperiodid)
- [KQ_Id](#kq_id)
- [KQ_SubsidiaryAccountId](#kq_subsidiaryaccountid)
- [Name](#name)
- [RecipientCategory](#recipientcategory)
- [RecipientCount](#recipientcount)
- [RecipientPercentage](#recipientpercentage)
- [Region](#region)
- [SubsidiaryAccountId](#subsidiaryaccountid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Country

- **Field API Name:** `ssot__Country__c`
- **Data Type:** TEXT
- **Description:** The country where anti-corruption initiatives are applicable.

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
- **Description:** A description of the anti-corruption initiative statistics.

### DisclsReportingPeriodId

- **Field API Name:** `ssot__DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The reporting period the anti-corruption initiative statistics are generated for.

### EmployeeType

- **Field API Name:** `ssot__EmployeeType__c`
- **Data Type:** TEXT
- **Description:** The type of employees who participate in the anti-corruption initiative.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** The ID of the Anti Corruption Initiative Summary record.

### InitiativeType

- **Field API Name:** `ssot__InitiativeType__c`
- **Data Type:** TEXT
- **Description:** The type of initiative taken to educate participants about the anti-corruption policies and procedures.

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

### KQ_SubsidiaryAccountId

- **Field API Name:** `KQ_SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubsidiaryAccountId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Anti Corruption Initiative Summary record.

### RecipientCategory

- **Field API Name:** `ssot__RecipientCategory__c`
- **Data Type:** TEXT
- **Description:** The category of members who participate in anti-corruption initiatives.

### RecipientCount

- **Field API Name:** `ssot__RecipientCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of participants in anti-corruption initiatives based on the country or region.

### RecipientPercentage

- **Field API Name:** `ssot__RecipientPercentage__c`
- **Data Type:** PERCENT
- **Description:** The percentage of participants in anti-corruption initiatives based on the country or region.

### Region

- **Field API Name:** `ssot__Region__c`
- **Data Type:** TEXT
- **Description:** The region where anti-corruption initiatives are applicable.

### SubsidiaryAccountId

- **Field API Name:** `ssot__SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account that's identified as a subsidiary company.
