---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e5c55624671c78ea54b58fad7941ff1fce84e1fa1f1c7a5afadf391580eb689
title: Opportunity Stage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-opportunitystagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitystagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3702015a3505b91aff1d66fe14c257c4a651221be8878af08dd8ef16be56644e
products:
  - Data 360
---
# Opportunity Stage DMO

## Object Properties

**Object API Name:** `ssot__OpportunityStage__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DefaultForecastCategory](#defaultforecastcategory)
- [DefaultForecastCategoryName](#defaultforecastcategoryname)
- [DefaultProbabilityPercent](#defaultprobabilitypercent)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsClosed](#isclosed)
- [IsWon](#iswon)
- [KQ_Id](#kq_id)
- [LabelText](#labeltext)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [SortOrderNumber](#sortordernumber)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DefaultForecastCategory

- **Field API Name:** `ssot__DefaultForecastCategory__c`
- **Data Type:** TEXT
- **Description:** The default forecast category for this OpportunityStage value. The forecast category automatically determines how opportunities are tracked and totaled in a forecast. Possible values are: - BestCase - Closed - Forecast - MostLikely - Omitted - Pipeline

### DefaultForecastCategoryName

- **Field API Name:** `ssot__DefaultForecastCategoryName__c`
- **Data Type:** TEXT
- **Description:** The default forecast category value for this OpportunityStage value. Possible values are: - Best Case - Closed - Commit - Most Likely - Omitted - Pipeline Maximum size is 255 characters.

### DefaultProbabilityPercent

- **Field API Name:** `ssot__DefaultProbabilityPercent__c`
- **Data Type:** DOUBLE
- **Description:** The default percentage estimate of the confidence in closing a specific opportunity for this opportunity stage value. Label is Probability (%).

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of this opportunity stage value. Limit: 255 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OpportunityStage record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this opportunity stage value is active (true) or not (false). Inactive opportunity stage values are not available in the picklist and are retained for historical purposes only.

### IsClosed

- **Field API Name:** `ssot__IsClosed__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this opportunity stage value represents a closed opportunity (true) or not (false). Multiple opportunity stage values can represent a closed opportunity. Label isClosed.

### IsWon

- **Field API Name:** `ssot__IsWon__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this opportunity stage value represents a won opportunity (true) or not (false). Multiple opportunity stage values can represent a won opportunity. Label isWon.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LabelText

- **Field API Name:** `ssot__LabelText__c`
- **Data Type:** TEXT
- **Description:** Master label for this opportunity stage value. This display value is the internal label that does not get translated. Maximum size is 255 characters.

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. Uniquely identifies a picklist value so it can be retrieved without using an ID or master label. Maximum size is 255 characters.

### SortOrderNumber

- **Field API Name:** `ssot__SortOrderNumber__c`
- **Data Type:** DOUBLE
- **Description:** Number used to sort this value in the opportunity stage picklist. These numbers are not guaranteed to be sequential, as some previous opportunity stage values might have been deleted.
