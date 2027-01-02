---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eef3a6c2543ba347c9ab8c6c13861951c8f90b6090d88b1e124478df4ba0db73
title: Social Contribution Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-socialcontributionsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-socialcontributionsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a1a4e0f2db5990a9c801bba2cdd621a3fadecba225aef95f1b43cedaaa6ce65
products:
  - Data 360
---
# Social Contribution Summary DMO

## Object Properties

**Object API Name:** `ssot__SocialContributionSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.


## Fields

- [CategoryName](#categoryname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContribOrganizationName](#contriborganizationname)
- [Country](#country)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DisclsReportingPeriodId](#kq_disclsreportingperiodid)
- [KQ_Id](#kq_id)
- [KQ_SubsidiaryAccountId](#kq_subsidiaryaccountid)
- [Name](#name)
- [NonMonetaryCtrbNumber](#nonmonetaryctrbnumber)
- [NonMonetaryCtrbType](#nonmonetaryctrbtype)
- [RecipientName](#recipientname)
- [SocialContributionTypeCode](#socialcontributiontypecode)
- [SubsidiaryAccountId](#subsidiaryaccountid)
- [SubtypeCd](#subtypecd)
- [TotalAmount](#totalamount)
- [Type](#type)

### CategoryName

- **Field API Name:** `ssot__CategoryName__c`
- **Data Type:** TEXT
- **Description:** The category of social contribution.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContribOrganizationName

- **Field API Name:** `ssot__ContribOrganizationName__c`
- **Data Type:** TEXT
- **Description:** The name of the organization making the social contribution.

### Country

- **Field API Name:** `ssot__Country__c`
- **Data Type:** TEXT
- **Description:** The country where the recipient is located.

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
- **Description:** The description of the social contribution statistics.

### DisclsReportingPeriodId

- **Field API Name:** `ssot__DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The reporting period for which the social contribution statistics are generated.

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

### KQ_SubsidiaryAccountId

- **Field API Name:** `KQ_SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubsidiaryAccountId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the record.

### NonMonetaryCtrbNumber

- **Field API Name:** `ssot__NonMonetaryCtrbNumber__c`
- **Data Type:** DOUBLE
- **Description:** The non-monetary social contribution.

### NonMonetaryCtrbType

- **Field API Name:** `ssot__NonMonetaryCtrbType__c`
- **Data Type:** TEXT
- **Description:** The type of non-monetary contribution.

### RecipientName

- **Field API Name:** `ssot__RecipientName__c`
- **Data Type:** TEXT
- **Description:** The name of the contribution recipient.

### SocialContributionTypeCode

- **Field API Name:** `ssot__SocialContributionTypeCode__c`
- **Data Type:** TEXT
- **Description:** The type of social contribution.

### SubsidiaryAccountId

- **Field API Name:** `ssot__SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account that's identified as a subsidiary company.

### SubtypeCd

- **Field API Name:** `SubtypeCd__c`
- **Data Type:** TEXT
- **Description:** Specifies the subtype of the financial and in-kind political contributions made directly and indirectly by the company.

### TotalAmount

- **Field API Name:** `ssot__TotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of the social contribution.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** The type of data gap to track.
