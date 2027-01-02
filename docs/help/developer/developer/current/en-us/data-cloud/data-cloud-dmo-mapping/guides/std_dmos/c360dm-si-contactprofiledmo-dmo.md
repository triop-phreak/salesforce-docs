---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afae7fa522518c2f89a458264f5d53fa86076d00356f3a46268c24e18588b80f
title: Contact Profile DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-contactprofiledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactprofiledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08bfdd38e61abc26004322f680278784962b82d10f9856b59db0eb9a3edf3e1a
products:
  - Data 360
---
# Contact Profile DMO

## Object Properties

**Object API Name:** `ssot__ContactProfile__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AccommodationType](#accommodationtype)
- [ApplicationIdentifier](#applicationidentifier)
- [AssetLiquidationValueAmount](#assetliquidationvalueamount)
- [BirthSexType](#birthsextype)
- [BusinessOwnershipValueAmount](#businessownershipvalueamount)
- [CarerStatus](#carerstatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DependentsStatus](#dependentsstatus)
- [HousingStatus](#housingstatus)
- [Id](#id)
- [IncomeAmount](#incomeamount)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [LearnerFinclSupportNumber](#learnerfinclsupportnumber)
- [LearnerGovernmentIdentifier](#learnergovernmentidentifier)
- [LivingArrangementType](#livingarrangementtype)
- [OccpClassification2010Type](#occpclassification2010type)
- [OccpClassification2020Type](#occpclassification2020type)
- [OtherAssetsValueAmount](#otherassetsvalueamount)
- [OtherNonprofitGiftAmount](#othernonprofitgiftamount)
- [OtherNonprofitGiftCount](#othernonprofitgiftcount)
- [ParentalEducationLevelType](#parentaleducationleveltype)
- [RealEstateValueAmount](#realestatevalueamount)
- [RecurringDonorType](#recurringdonortype)
- [ReligionType](#religiontype)
- [ResidenceSubType](#residencesubtype)
- [ResidenceType](#residencetype)
- [RetirementSavingsAmount](#retirementsavingsamount)
- [SocioeconomicClassType](#socioeconomicclasstype)
- [StockValueAmount](#stockvalueamount)
- [TribalAffiliationType](#tribalaffiliationtype)

### AccommodationType

- **Field API Name:** `AccommodationType__c`
- **Data Type:** TEXT
- **Description:** The individual's accommodation type during an academic interval.

### ApplicationIdentifier

- **Field API Name:** `ApplicationIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID assigned to an individual's application by the application system.

### AssetLiquidationValueAmount

- **Field API Name:** `ssot__AssetLiquidationValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The value of assets that can be liquidated within 90 days.

### BirthSexType

- **Field API Name:** `ssot__BirthSexType__c`
- **Data Type:** TEXT
- **Description:** The sex of an individual assigned at birth, as defined by the Office of the national Coordinator for Health IT (ONC). This extension aligns with the C-CDA Birth Sex Observation (LOINC 76689-9).

### BusinessOwnershipValueAmount

- **Field API Name:** `ssot__BusinessOwnershipValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The value of private businesses the contact owns.

### CarerStatus

- **Field API Name:** `CarerStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies the carer status of the individual. A carer is a person who has caring responsibilities for another person.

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

### DependentsStatus

- **Field API Name:** `DependentsStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies the dependents status of the individual. An individual can have dependents such as children or other individuals that they are responsible for.

### HousingStatus

- **Field API Name:** `ssot__HousingStatus__c`
- **Data Type:** TEXT
- **Description:** The housing status of the contact, such as evicted, homeless, or home owner.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ContactProfile record. Maximum size is 15 characters.

### IncomeAmount

- **Field API Name:** `ssot__IncomeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The annual income amount of the contact.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LearnerFinclSupportNumber

- **Field API Name:** `LearnerFinclSupportNumber__c`
- **Data Type:** TEXT
- **Description:** The numerical identifier assigned to the individual by government finance authorities.

### LearnerGovernmentIdentifier

- **Field API Name:** `LearnerGovernmentIdentifier__c`
- **Data Type:** TEXT
- **Description:** The government-assigned ID for the individual. The ID remains the same each year and across academic engagements.

### LivingArrangementType

- **Field API Name:** `ssot__LivingArrangementType__c`
- **Data Type:** TEXT
- **Description:** The type of living arrangement, such as alone or with parents.

### OccpClassification2010Type

- **Field API Name:** `OccpClassification2010Type__c`
- **Data Type:** TEXT
- **Description:** Specifies the occupational classification of the applicant or the applicant's parent or guardian using the Standard Occupational Classification (SOC) 2010 framework.

### OccpClassification2020Type

- **Field API Name:** `OccpClassification2020Type__c`
- **Data Type:** TEXT
- **Description:** Specifies the occupational classification of the applicant or the applicant's parent or guardian using the Standard Occupational Classification (SOC) 2020 framework.

### OtherAssetsValueAmount

- **Field API Name:** `ssot__OtherAssetsValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The value of the contact's assets that aren't covered by other ways of measuring net worth.

### OtherNonprofitGiftAmount

- **Field API Name:** `ssot__OtherNonprofitGiftAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of donations the contact has given to other nonprofits.

### OtherNonprofitGiftCount

- **Field API Name:** `ssot__OtherNonprofitGiftCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of donations the contact has given to other nonprofits.

### ParentalEducationLevelType

- **Field API Name:** `ParentalEducationLevelType__c`
- **Data Type:** TEXT
- **Description:** Specifies the highest level of education obtained by the parents or guardians of the applicant.

### RealEstateValueAmount

- **Field API Name:** `ssot__RealEstateValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The value of real estate the contact owns.

### RecurringDonorType

- **Field API Name:** `ssot__RecurringDonorType__c`
- **Data Type:** TEXT
- **Description:** The type of recurring donor.

### ReligionType

- **Field API Name:** `ReligionType__c`
- **Data Type:** TEXT
- **Description:** Specifies the religion of the individual.

### ResidenceSubType

- **Field API Name:** `ssot__ResidenceSubType__c`
- **Data Type:** TEXT
- **Description:** The subtype of residence.

### ResidenceType

- **Field API Name:** `ssot__ResidenceType__c`
- **Data Type:** TEXT
- **Description:** The type of residence, such as trailer, single-family home, or assisted living.

### RetirementSavingsAmount

- **Field API Name:** `ssot__RetirementSavingsAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of the contact's retirement savings.

### SocioeconomicClassType

- **Field API Name:** `SocioeconomicClassType__c`
- **Data Type:** TEXT
- **Description:** Specifies the socioeconomic classification of the applicant using a nationally defined classification system.

### StockValueAmount

- **Field API Name:** `ssot__StockValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The value of public stock the contact owns.

### TribalAffiliationType

- **Field API Name:** `ssot__TribalAffiliationType__c`
- **Data Type:** TEXT
- **Description:** The name of the tribe affiliated with the contact.
