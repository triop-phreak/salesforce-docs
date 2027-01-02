---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78e1e2d2cc15c7e8d3ac1e08c07ac61bce7f11a175a23edf17dc06622e751ecd
title: Marketing Channel Targeted Segment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-marketingchanneltargetedsegmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketingchanneltargetedsegmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db4f949944e19efc03b0efbd0ce6f795ea55a92780f625a1b448f892b908466c
products:
  - Data 360
---
# Marketing Channel Targeted Segment DMO

## Object Properties

**Object API Name:** `ssot__MarketingChannelTargetedSegment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AgeNumber](#agenumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DeviceType](#devicetype)
- [ExcludedCriteriaText](#excludedcriteriatext)
- [Gender](#gender)
- [Id](#id)
- [InterestList](#interestlist)
- [InternalOrganizationId](#internalorganizationid)
- [KeywordList](#keywordlist)
- [KQ_Id](#kq_id)
- [Language](#language)
- [LocationName](#locationname)
- [TargetedSegmentType](#targetedsegmenttype)

### AgeNumber

- **Field API Name:** `ssot__AgeNumber__c`
- **Data Type:** TEXT
- **Description:** The age range of the target audience for the media buy.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** A description of the audience that the media buy intends to reach.

### DeviceType

- **Field API Name:** `ssot__DeviceType__c`
- **Data Type:** TEXT
- **Description:** The types of devices targeted by the media buy, such as smartphones, tablets, or desktop computers.

### ExcludedCriteriaText

- **Field API Name:** `ssot__ExcludedCriteriaText__c`
- **Data Type:** TEXT
- **Description:** Excluded Audiences enable precise targeting by removing specific groups from receiving selected campaigns or advertisements.

### Gender

- **Field API Name:** `ssot__Gender__c`
- **Data Type:** TEXT
- **Description:** The gender focus of the media buy, targeting either male, female, or all genders.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique identifier for the targeting.

### InterestList

- **Field API Name:** `ssot__InterestList__c`
- **Data Type:** TEXT
- **Description:** The interests or hobbies of the audience targeted by the media buy.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KeywordList

- **Field API Name:** `ssot__KeywordList__c`
- **Data Type:** TEXT
- **Description:** Keywords used to target advertisements within the media buy.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Language

- **Field API Name:** `ssot__Language__c`
- **Data Type:** TEXT
- **Description:** The languages spoken by the target audience.

### LocationName

- **Field API Name:** `ssot__LocationName__c`
- **Data Type:** TEXT
- **Description:** The specific geographic area targeted by the media buy.

### TargetedSegmentType

- **Field API Name:** `ssot__TargetedSegmentType__c`
- **Data Type:** TEXT
- **Description:** The method used for targeting the media buy, such as demographic, geographic, or psychographic targeting.
