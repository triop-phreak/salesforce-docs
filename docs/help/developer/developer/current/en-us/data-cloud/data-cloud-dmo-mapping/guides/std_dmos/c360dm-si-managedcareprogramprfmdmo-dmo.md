---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac96aae9a92d759dbfd93fe95f16f1522d4ef8941ec9679a8a80f200d0d72597
title: Managed Care Program Prfm DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-managedcareprogramprfmdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-managedcareprogramprfmdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3fef870004af9ad24ec7d74be68ba224d0eb33b079e99b95bf75ff60df0d6b2
products:
  - Data 360
---
# Managed Care Program Prfm DMO

Represents the rating and enrollee retention rate according to the plan type of an average medicare advantage plan.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ManagedCareProgramPrfm_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DisclsReportingPeriodId** has a FOREIGNKEY relationship with the [Disclosure Reporting Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosurereportingperioddmo-dmo.md) `Id` field.
- **SubsidiaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CareProgramId** has a FOREIGNKEY relationship with the [Care Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramdmo-dmo.md) `Id` field.


## Fields

- [AverageProgramRatingNbr](#averageprogramratingnbr)
- [CareProgramId](#careprogramid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DisclsReportingPeriodId](#disclsreportingperiodid)
- [EnrolleeRetentionRatePct](#enrolleeretentionratepct)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareProgramId](#kq_careprogramid)
- [KQ_DisclsReportingPeriodId](#kq_disclsreportingperiodid)
- [KQ_Id](#kq_id)
- [KQ_SubsidiaryAccountId](#kq_subsidiaryaccountid)
- [ManagedCareProgramPrfmName](#managedcareprogramprfmname)
- [ProgramType](#programtype)
- [SubsidiaryAccountId](#subsidiaryaccountid)

### AverageProgramRatingNbr

- **Field API Name:** `AverageProgramRatingNbr__c`
- **Data Type:** DOUBLE
- **Description:** The rating of an average Medicare Advantage plan for the managed care plan type.

### CareProgramId

- **Field API Name:** `CareProgramId__c`
- **Data Type:** TEXT
- **Description:** The care program that the performance data applies to.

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

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** A description of the managed care program performance.

### DisclsReportingPeriodId

- **Field API Name:** `DisclsReportingPeriodId__c`
- **Data Type:** TEXT
- **Description:** The disclosure reporting period that the managed care program performance applies to.

### EnrolleeRetentionRatePct

- **Field API Name:** `EnrolleeRetentionRatePct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of enrollees who are retained in the plan type.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the managed care program performance record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareProgramId

- **Field API Name:** `KQ_CareProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramId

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

### ManagedCareProgramPrfmName

- **Field API Name:** `ManagedCareProgramPrfmName__c`
- **Data Type:** TEXT
- **Description:** The name of the managed care program performance record.

### ProgramType

- **Field API Name:** `ProgramType__c`
- **Data Type:** TEXT
- **Description:** The type of managed care plan.

### SubsidiaryAccountId

- **Field API Name:** `SubsidiaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The account identified as the subsidiary company.
