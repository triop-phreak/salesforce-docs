---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdd36302fffbc1ae72bf0da1be0285d4e2c5502e72d726bcc4fffa02bfc609f0
title: Prog Based Hlth Rsk Asmt Fctr DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-progbasedhlthrskasmtfctrdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-progbasedhlthrskasmtfctrdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8d4a6df704eb1baf0423608f71f3f8d51ca5342823eb18c89008c8cfbe4e912
products:
  - Data 360
---
# Prog Based Hlth Rsk Asmt Fctr DMO

Stores program-based risk adjustment factors for health risk assessment.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `ProgBasedHlthRskAsmtFctr_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CmnyFullBnftDualDisabledNbr](#cmnyfullbnftdualdisablednbr)
- [CmnyPartialBenefitDualAgedNbr](#cmnypartialbenefitdualagednbr)
- [CmnyPartialBnftDualDsblNbr](#cmnypartialbnftdualdsblnbr)
- [CommunityFullBnftDualAgedNbr](#communityfullbnftdualagednbr)
- [CommunityNonDualAgedNbr](#communitynondualagednbr)
- [CommunityNonDualDisabledNbr](#communitynondualdisablednbr)
- [CommunityNumber](#communitynumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GenderText](#gendertext)
- [Id](#id)
- [InstitutionalNumber](#institutionalnumber)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsDisabled](#isdisabled)
- [IsOriginallyDisabled](#isoriginallydisabled)
- [KQ_Id](#kq_id)
- [ProgramType](#programtype)
- [PublishedYear](#publishedyear)
- [RskAdjFctrName](#rskadjfctrname)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CmnyFullBnftDualDisabledNbr

- **Field API Name:** `CmnyFullBnftDualDisabledNbr__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home, has full benefits from both Medicare and Medicaid, and is enrolled in Medicare because of a disability.

### CmnyPartialBenefitDualAgedNbr

- **Field API Name:** `CmnyPartialBenefitDualAgedNbr__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home, has partial benefits from both Medicare and Medicaid, and is enrolled in Medicare because of their age.

### CmnyPartialBnftDualDsblNbr

- **Field API Name:** `CmnyPartialBnftDualDsblNbr__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home, has partial benefits from both Medicare and Medicaid, and is enrolled in Medicare because of a disability.

### CommunityFullBnftDualAgedNbr

- **Field API Name:** `CommunityFullBnftDualAgedNbr__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home, has full benefits from both Medicare and Medicaid, and is enrolled in Medicare because of their age.

### CommunityNonDualAgedNbr

- **Field API Name:** `CommunityNonDualAgedNbr__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home, is covered only by Medicare, and is enrolled in Medicare because of their age.

### CommunityNonDualDisabledNbr

- **Field API Name:** `CommunityNonDualDisabledNbr__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home, is covered only by Medicare, and is enrolled in Medicare because of a disability.

### CommunityNumber

- **Field API Name:** `CommunityNumber__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at home.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GenderText

- **Field API Name:** `GenderText__c`
- **Data Type:** TEXT
- **Description:** Specifies the gender of the patient.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InstitutionalNumber

- **Field API Name:** `InstitutionalNumber__c`
- **Data Type:** DOUBLE
- **Description:** Specifies the risk adjustment factor for a patient who lives at a healthcare facility.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the risk adjustment factors defined in the record are active. The default value is false.

### IsDisabled

- **Field API Name:** `IsDisabled__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the patient has a disability. The default value is false.

### IsOriginallyDisabled

- **Field API Name:** `IsOriginallyDisabled__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that patient was originally disabled. The default value is false.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ProgramType

- **Field API Name:** `ProgramType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of program that the risk adjustment factors are defined for.

### PublishedYear

- **Field API Name:** `PublishedYear__c`
- **Data Type:** DOUBLE
- **Description:** The year when the risk adjustment factors were published.

### RskAdjFctrName

- **Field API Name:** `RskAdjFctrName__c`
- **Data Type:** TEXT
- **Description:** The system-generated name of the record.
