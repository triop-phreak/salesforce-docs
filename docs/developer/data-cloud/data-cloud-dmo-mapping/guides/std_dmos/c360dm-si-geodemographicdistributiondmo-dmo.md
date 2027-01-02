---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92ba510aa6491c6f33540d9bb1180cca426408af54be652b464ad4eed4dfc0c3
title: Geo Demographic Distribution DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-geodemographicdistributiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-geodemographicdistributiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d506aae3667ec81053759ee2ae7962e4522ef912dd8057743238e27750fc8bf3
products:
  - Data 360
---
# Geo Demographic Distribution DMO

## Object Properties

**Object API Name:** `ssot__GeoDemographicDistribution__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AgeRange](#agerange)
- [AggregrationType](#aggregrationtype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Country](#country)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EducationLevel](#educationlevel)
- [EducationLevelPercentage](#educationlevelpercentage)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [EmploymentPercentage](#employmentpercentage)
- [Ethnicity](#ethnicity)
- [EthnicityPercentage](#ethnicitypercentage)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MedianHouseholdIncomeAmount](#medianhouseholdincomeamount)
- [MedianIndividualIncomeAmount](#medianindividualincomeamount)
- [PopulationCount](#populationcount)
- [ZipCode](#zipcode)

### AgeRange

- **Field API Name:** `ssot__AgeRange__c`
- **Data Type:** TEXT
- **Description:** The age range of individuals.

### AggregrationType

- **Field API Name:** `ssot__AggregrationType__c`
- **Data Type:** TEXT
- **Description:** The type of the aggregation grain.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Country

- **Field API Name:** `ssot__Country__c`
- **Data Type:** TEXT
- **Description:** The country where this entity is located. Maximum size is 15 characters.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EducationLevel

- **Field API Name:** `ssot__EducationLevel__c`
- **Data Type:** TEXT
- **Description:** The education level.

### EducationLevelPercentage

- **Field API Name:** `ssot__EducationLevelPercentage__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of population by education level.

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date within which the data values are relevant.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date within which the data values are relevant.

### EmploymentPercentage

- **Field API Name:** `ssot__EmploymentPercentage__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the population that's  employed.

### Ethnicity

- **Field API Name:** `ssot__Ethnicity__c`
- **Data Type:** TEXT
- **Description:** The ethnicity.

### EthnicityPercentage

- **Field API Name:** `ssot__EthnicityPercentage__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of population by ethnicity.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this GeoDemographicDistribution record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MedianHouseholdIncomeAmount

- **Field API Name:** `ssot__MedianHouseholdIncomeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The median income of households.

### MedianIndividualIncomeAmount

- **Field API Name:** `ssot__MedianIndividualIncomeAmount__c`
- **Data Type:** DOUBLE
- **Description:** The median income of individuals.

### PopulationCount

- **Field API Name:** `ssot__PopulationCount__c`
- **Data Type:** DOUBLE
- **Description:** The count of individuals.

### ZipCode

- **Field API Name:** `ssot__ZipCode__c`
- **Data Type:** TEXT
- **Description:** The code of the postal address for the purpose of sorting and delivering mai.
