---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e916fc9f394fa88111a32ade2558e4367d973ba94c38608d459f17d4281fe08b
title: Engagement Analysis Text Direct Feedback DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-engagementanalysistextdirectfeedbackdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysistextdirectfeedbackdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9f58d6115d7f50af28a525eac9cbb5beb5f94929140de7f121f026e9bf806eb
products:
  - Data 360
---
# Engagement Analysis Text Direct Feedback DMO

## Object Properties

**Object API Name:** `ssot__EngagementAnalysisTextDirectFeedback__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EngagementAnalysisTextId** has a FOREIGNKEY relationship with the [Engagement Analysis Text DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementanalysistextdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementAnalysisTextId](#engagementanalysistextid)
- [EngagementChannelSourceType](#engagementchannelsourcetype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EngagementAnalysisTextId](#kq_engagementanalysistextid)
- [KQ_Id](#kq_id)
- [TextAnalysisFeedbackType](#textanalysisfeedbacktype)
- [TextAnalysisFeedbackValue](#textanalysisfeedbackvalue)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementAnalysisTextId

- **Field API Name:** `ssot__EngagementAnalysisTextId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. EngagementAnalysisTextDirectFeedbacks is the relationship name and Engagement Analysis Text is the referenced object. Maximum size is 15 characters.

### EngagementChannelSourceType

- **Field API Name:** `ssot__EngagementChannelSourceType__c`
- **Data Type:** TEXT
- **Description:** The type of engagement analysis text direct feedback. Maximum size is 15 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EngagementAnalysisTextDirectFeedback record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EngagementAnalysisTextId

- **Field API Name:** `KQ_EngagementAnalysisTextId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementAnalysisTextId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### TextAnalysisFeedbackType

- **Field API Name:** `ssot__TextAnalysisFeedbackType__c`
- **Data Type:** TEXT
- **Description:** The type of engagement analysis text direct feedback. Maximum size is 15 characters.

### TextAnalysisFeedbackValue

- **Field API Name:** `ssot__TextAnalysisFeedbackValue__c`
- **Data Type:** DOUBLE
- **Description:** The value of engagement analysis text direct feedback.
