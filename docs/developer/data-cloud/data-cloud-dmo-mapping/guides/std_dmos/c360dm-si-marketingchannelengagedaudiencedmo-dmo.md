---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e0dee99e852b7d2e20578412992fbcb6b86911e360d91c07ee7ba450a7758d5
title: Marketing Channel Engaged Audience DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-marketingchannelengagedaudiencedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketingchannelengagedaudiencedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8f1f65331b119cc05c64fe7451243c1c8fdbf23d48431f2185ee11338c7f45f
products:
  - Data 360
---
# Marketing Channel Engaged Audience DMO

## Object Properties

**Object API Name:** `ssot__MarketingChannelEngagedAudience__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AgeNumber](#agenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CityName](#cityname)
- [CompanyName](#companyname)
- [CompanySizeNumber](#companysizenumber)
- [CountryName](#countryname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Gender](#gender)
- [Id](#id)
- [IndustryName](#industryname)
- [InterestList](#interestlist)
- [InternalOrganizationId](#internalorganizationid)
- [JobName](#jobname)
- [KQ_Id](#kq_id)
- [RegionName](#regionname)

### AgeNumber

- **Field API Name:** `ssot__AgeNumber__c`
- **Data Type:** TEXT
- **Description:** The age range of the audience, helping to segment users based on their life stage.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CityName

- **Field API Name:** `ssot__CityName__c`
- **Data Type:** TEXT
- **Description:** The city where the audience resides.

### CompanyName

- **Field API Name:** `ssot__CompanyName__c`
- **Data Type:** TEXT
- **Description:** Refers to the company the audience is associated with, useful for B2B marketing.

### CompanySizeNumber

- **Field API Name:** `ssot__CompanySizeNumber__c`
- **Data Type:** TEXT
- **Description:** Defines the size of the company.

### CountryName

- **Field API Name:** `ssot__CountryName__c`
- **Data Type:** TEXT
- **Description:** Indicates the country where the audience is located.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Gender

- **Field API Name:** `ssot__Gender__c`
- **Data Type:** TEXT
- **Description:** Identifies the gender breakdown of the audience, allowing for gender-specific marketing strategies.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for the audience.

### IndustryName

- **Field API Name:** `ssot__IndustryName__c`
- **Data Type:** TEXT
- **Description:** Refers to the industry or sector the audience works in.

### InterestList

- **Field API Name:** `ssot__InterestList__c`
- **Data Type:** TEXT
- **Description:** Captures the interests or hobbies of the audience, used to personalize ads based on user preferences.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JobName

- **Field API Name:** `ssot__JobName__c`
- **Data Type:** TEXT
- **Description:** Refers to the job role or title of the audience, helping to segment professionals based on their career level.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### RegionName

- **Field API Name:** `ssot__RegionName__c`
- **Data Type:** TEXT
- **Description:** The specific region within a country, allowing for more localized marketing efforts.
