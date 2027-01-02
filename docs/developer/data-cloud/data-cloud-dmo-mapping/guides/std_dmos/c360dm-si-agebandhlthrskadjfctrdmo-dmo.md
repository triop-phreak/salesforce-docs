---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d04dfc4dc1d4caae8a36111683c97f3acd76e5131ee7947c958c83bb76a945d2
title: Age Band Hlth Rsk Adj Fctr DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-agebandhlthrskadjfctrdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-agebandhlthrskadjfctrdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb8fcfbdc0eca082beb9347740d5bcaa14310b9ee085f66fcf64419ab3d2fdb2
products:
  - Data 360
---
# Age Band Hlth Rsk Adj Fctr DMO

Stores age-band-based risk adjustment factors for health risk assessment.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `AgeBandHlthRskAdjFctr_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Fields

- [AgeBandEndNbr](#agebandendnbr)
- [AgeBandHealthRiskFactorName](#agebandhealthriskfactorname)
- [AgeBandStartNbr](#agebandstartnbr)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CmnyFullBnftDualAgedNbr](#cmnyfullbnftdualagednbr)
- [CmnyPartialBenefitDualAgedNbr](#cmnypartialbenefitdualagednbr)
- [CmnyPartialBnftDualDsblNbr](#cmnypartialbnftdualdsblnbr)
- [CommunityFullBnftDualDsblNbr](#communityfullbnftdualdsblnbr)
- [CommunityNonDualAgedNbr](#communitynondualagednbr)
- [CommunityNonDualDisabledNbr](#communitynondualdisablednbr)
- [CommunityNumber](#communitynumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnrolleeType](#enrolleetype)
- [GenderText](#gendertext)
- [Id](#id)
- [InstitutionalNumber](#institutionalnumber)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_Id](#kq_id)
- [PublishedYear](#publishedyear)

### AgeBandEndNbr

- **Field API Name:** `AgeBandEndNbr__c`
- **Data Type:** DOUBLE
- **Description:** The upper limit of the age band.

### AgeBandHealthRiskFactorName

- **Field API Name:** `AgeBandHealthRiskFactorName__c`
- **Data Type:** TEXT
- **Description:** The system-generated name of the record.

### AgeBandStartNbr

- **Field API Name:** `AgeBandStartNbr__c`
- **Data Type:** DOUBLE
- **Description:** The lower limit of the age band.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CmnyFullBnftDualAgedNbr

- **Field API Name:** `CmnyFullBnftDualAgedNbr__c`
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

### CommunityFullBnftDualDsblNbr

- **Field API Name:** `CommunityFullBnftDualDsblNbr__c`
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

### EnrolleeType

- **Field API Name:** `EnrolleeType__c`
- **Data Type:** TEXT
- **Description:** Specifies whether the patient is a new enrollee or a continued enrollee. Possible values are: Continued, New. The default value is New.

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
- **Description:** Indicates that the risk adjustment factors specified in the record are active. The default value is false.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PublishedYear

- **Field API Name:** `PublishedYear__c`
- **Data Type:** DOUBLE
- **Description:** The year when the risk adjustment factors in the record were published.
