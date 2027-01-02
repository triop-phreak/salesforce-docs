---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84f7d01157a8ef0890dceb5d71975d18f86b07c5810ef4b0ecf072e0c5c7bee1
title: Web Event Engagement Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-webeventengagementsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-webeventengagementsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6ecf10d876a5258a5fd87389c2176936819324b1aded4c61eab43e5cef34413
products:
  - Data 360
---
# Web Event Engagement Summary DMO

## Object Properties

**Object API Name:** `ssot__WebEventEngagementSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [AdId](#adid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceTypeConfigurationId](#devicetypeconfigurationid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [MediaBuyId](#mediabuyid)
- [WebEventEngagementSummaryDateTime](#webeventengagementsummarydatetime)
- [WebpageId](#webpageid)
- [WebsiteEventId](#websiteeventid)
- [WebsiteEventValueAmount](#websiteeventvalueamount)
- [WebsiteEventVisitsCount](#websiteeventvisitscount)
- [WebsiteId](#websiteid)
- [WebsiteSourceId](#websitesourceid)
- [WebsiteTotalEventsCount](#websitetotaleventscount)
- [WebsiteUniqueEventsCount](#websiteuniqueeventscount)

### AdId

- **Field API Name:** `ssot__AdId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. WebEventEngagementSummaries is the relationship name and Ad is the referenced object. Maximum size is 15 characters.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** Currency ISO code that applies to the amount fields.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceTypeConfigurationId

- **Field API Name:** `ssot__DeviceTypeConfigurationId__c`
- **Data Type:** TEXT
- **Description:** Device Type Configuration Id.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this WebEventEngagementSummary record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MediaBuyId

- **Field API Name:** `ssot__MediaBuyId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. WebEventEngagementSummaries is the relationship name and Media Buy is the referenced object. Maximum size is 15 characters.

### WebEventEngagementSummaryDateTime

- **Field API Name:** `ssot__WebEventEngagementSummaryDateTime__c`
- **Data Type:** DATETIME
- **Description:** Web Event Engagement Summary Date Time.

### WebpageId

- **Field API Name:** `ssot__WebpageId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. WebEventEngagementSummaries is the relationship name and Webpage is the referenced object. Maximum size is 15 characters.

### WebsiteEventId

- **Field API Name:** `ssot__WebsiteEventId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. WebEventEngagementSummaries is the relationship name and Website Event is the referenced object. Maximum size is 15 characters.

### WebsiteEventValueAmount

- **Field API Name:** `ssot__WebsiteEventValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** Values used to quantify or describe the event. These can be used to measure the monetary impact of user interactions, among other metrics.

### WebsiteEventVisitsCount

- **Field API Name:** `ssot__WebsiteEventVisitsCount__c`
- **Data Type:** DOUBLE
- **Description:** Visits during which a visitor triggers at least one event on the website.

### WebsiteId

- **Field API Name:** `ssot__WebsiteId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the related Website record. Maximum size is 15 characters.

### WebsiteSourceId

- **Field API Name:** `ssot__WebsiteSourceId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. WebEventEngagementSummaries is the relationship name and Website Source is the referenced object. Maximum size is 15 characters.

### WebsiteTotalEventsCount

- **Field API Name:** `ssot__WebsiteTotalEventsCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of events recorded on a website.

### WebsiteUniqueEventsCount

- **Field API Name:** `ssot__WebsiteUniqueEventsCount__c`
- **Data Type:** DOUBLE
- **Description:** Distinct event types recorded on a website.
