---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66b6f3eb81158eca32f7f549ac0c9c72c13a1120c65f6a1e5aa5b3ac4822fc5b
title: Plan Benefit Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-planbenefititemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planbenefititemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c66c9496c38215a85e4edf5fbf7b92f994fd88f4f649c74f4804543d34e0a0d2
products:
  - Data 360
---
# Plan Benefit Item DMO

## Object Properties

**Object API Name:** `ssot__PlanBenefitItem__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PlanBenefitId** has a FOREIGNKEY relationship with the [Plan Benefit DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-planbenefitdmo-dmo.md) `Id` field.


## Fields

- [AdditionalInformationNoteText](#additionalinformationnotetext)
- [BenefitCategoryText](#benefitcategorytext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CoverageLevelName](#coveragelevelname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InNetworkCoverageAmount](#innetworkcoverageamount)
- [InternalOrganizationId](#internalorganizationid)
- [IsInPlanNetwork](#isinplannetwork)
- [KQ_Id](#kq_id)
- [KQ_PlanBenefitId](#kq_planbenefitid)
- [Name](#name)
- [OutofNetworkCoverageAmount](#outofnetworkcoverageamount)
- [PlanBenefitId](#planbenefitid)
- [ServiceTypeCodeText](#servicetypecodetext)
- [ServiceTypeText](#servicetypetext)
- [SourceSystemModifiedDate](#sourcesystemmodifieddate)
- [SourceSystemName](#sourcesystemname)
- [TimePeriodDescription](#timeperioddescription)

### AdditionalInformationNoteText

- **Field API Name:** `ssot__AdditionalInformationNoteText__c`
- **Data Type:** TEXT
- **Description:** Additional information about this benefit item.

### BenefitCategoryText

- **Field API Name:** `ssot__BenefitCategoryText__c`
- **Data Type:** TEXT
- **Description:** Name of the benefit category this item belongs to.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CoverageLevelName

- **Field API Name:** `ssot__CoverageLevelName__c`
- **Data Type:** TEXT
- **Description:** Description of the level of coverage provided.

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
- **Description:** Required. A unique, system-generated identifier for this PlanBenefitItem record. Maximum size is 36 characters.

### InNetworkCoverageAmount

- **Field API Name:** `ssot__InNetworkCoverageAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount available to contribute towards treatment costs for each treatment undertaken by the health plan's preferred providers.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsInPlanNetwork

- **Field API Name:** `ssot__IsInPlanNetwork__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the benefit is only available in the plan network.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PlanBenefitId

- **Field API Name:** `KQ_PlanBenefitId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PlanBenefitId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of this benefit item.

### OutofNetworkCoverageAmount

- **Field API Name:** `ssot__OutofNetworkCoverageAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount available to contribute towards treatment costs for each treatment undertaken by non-preferred providers.

### PlanBenefitId

- **Field API Name:** `ssot__PlanBenefitId__c`
- **Data Type:** TEXT
- **Description:** The standard benefits available under a plan that the purchaser offers to their members.

### ServiceTypeCodeText

- **Field API Name:** `ssot__ServiceTypeCodeText__c`
- **Data Type:** TEXT
- **Description:** The code for the type of service this plan benefit item provides for.

### ServiceTypeText

- **Field API Name:** `ssot__ServiceTypeText__c`
- **Data Type:** TEXT
- **Description:** The type of service this plan benefit item provides for.

### SourceSystemModifiedDate

- **Field API Name:** `ssot__SourceSystemModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date on which this benefits item was last updated from the source system.

### SourceSystemName

- **Field API Name:** `ssot__SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the system this benefits item record came from.

### TimePeriodDescription

- **Field API Name:** `ssot__TimePeriodDescription__c`
- **Data Type:** TEXT
- **Description:** A description of the period during which services under this plan benefit item are to be rendered or continued.
