---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0aeae81cb31a1dd4f1516a80eedf452b3e5fa3ff4f6b408b3d528b7be8918ac2
title: Partnership Agreement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partnershipagreementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partnershipagreementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5a9131339b3025804ef8bd6405bce83930fb420bfef4515d31a6b49a7b5ae87
products:
  - Data 360
---
# Partnership Agreement DMO

Represents a structured, renewable relationship with an external organization, such as a corporate, research, or training relationship.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__PartnershipAgreementDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **DepartmentId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ContractId** has a FOREIGNKEY relationship with the [Contract DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contractdmo-dmo.md) `Id` field.
- **IndicatorAssignmentId** has a FOREIGNKEY relationship with the [Indicator Assignment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-indicatorassignmentdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContractId](#contractid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DataUseCategory](#datausecategory)
- [DepartmentId](#departmentid)
- [DetailedSummaryText](#detailedsummarytext)
- [EndDate](#enddate)
- [EngagementModelType](#engagementmodeltype)
- [HasSponsoredResearch](#hassponsoredresearch)
- [Id](#id)
- [ImpactScoreNumber](#impactscorenumber)
- [IndicatorAssignmentId](#indicatorassignmentid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_ContractId](#kq_contractid)
- [KQ_DepartmentId](#kq_departmentid)
- [KQ_Id](#kq_id)
- [KQ_IndicatorAssignmentId](#kq_indicatorassignmentid)
- [PartnerReferenceNumberText](#partnerreferencenumbertext)
- [PartnershipAgreementName](#partnershipagreementname)
- [RenewalDate](#renewaldate)
- [ShortSummaryText](#shortsummarytext)
- [StartDate](#startdate)
- [Status](#status)

### AccountId

- **Field API Name:** `std__AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the partnership agreement.

### Category

- **Field API Name:** `std__Category__c`
- **Data Type:** TEXT
- **Description:** Specifies the category of the partnership agreement, for example, training agreement.

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContractId

- **Field API Name:** `std__ContractId__c`
- **Data Type:** TEXT
- **Description:** The contract associated with the partnership agreement.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataUseCategory

- **Field API Name:** `std__DataUseCategory__c`
- **Data Type:** TEXT
- **Description:** Specifies the data classification of the partnership agreement, for example, HIPAA.

### DepartmentId

- **Field API Name:** `std__DepartmentId__c`
- **Data Type:** TEXT
- **Description:** The department associated with the partnership agreement.

### DetailedSummaryText

- **Field API Name:** `std__DetailedSummaryText__c`
- **Data Type:** TEXT
- **Description:** The detailed summary of the partnership agreement.

### EndDate

- **Field API Name:** `std__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the partnership agreement.

### EngagementModelType

- **Field API Name:** `std__EngagementModelType__c`
- **Data Type:** TEXT
- **Description:** Specifies the engagement model of the partnership agreement, for example, grant.

### HasSponsoredResearch

- **Field API Name:** `std__HasSponsoredResearch__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the partnership agreement includes a research component (true) or not (false).

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### ImpactScoreNumber

- **Field API Name:** `std__ImpactScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** The impact score of the partnership agreement.

### IndicatorAssignmentId

- **Field API Name:** `std__IndicatorAssignmentId__c`
- **Data Type:** TEXT
- **Description:** The indicator assignment associated with the partnership agreement.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `std__KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ContractId

- **Field API Name:** `std__KQ_ContractId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DepartmentId

- **Field API Name:** `std__KQ_DepartmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `std__KQ_Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_IndicatorAssignmentId

- **Field API Name:** `std__KQ_IndicatorAssignmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PartnerReferenceNumberText

- **Field API Name:** `std__PartnerReferenceNumberText__c`
- **Data Type:** TEXT
- **Description:** The reference number assigned to the partnership agreement by the partner institution.

### PartnershipAgreementName

- **Field API Name:** `std__PartnershipAgreementName__c`
- **Data Type:** TEXT
- **Description:** The name of the partnership agreement.

### RenewalDate

- **Field API Name:** `std__RenewalDate__c`
- **Data Type:** DATEONLY
- **Description:** The next renewal date of the partnership agreement.

### ShortSummaryText

- **Field API Name:** `std__ShortSummaryText__c`
- **Data Type:** TEXT
- **Description:** The short summary of the partnership agreement.

### StartDate

- **Field API Name:** `std__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the partnership agreement.

### Status

- **Field API Name:** `std__Status__c`
- **Data Type:** TEXT
- **Description:** Specifies the status of the partnership agreement, for example, on hold.
