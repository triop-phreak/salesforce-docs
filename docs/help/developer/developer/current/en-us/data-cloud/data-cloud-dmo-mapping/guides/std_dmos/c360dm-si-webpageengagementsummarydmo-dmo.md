---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9a4bc21042a342243a542ef3c319f8d8b693207da01d5dae379af502f65b52e
title: Web Page Engagement Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-webpageengagementsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-webpageengagementsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75678c02c37ca46191a4f179f162751f2dbde20857cfcfe5006a65f403e3b0c2
products:
  - Data 360
---
# Web Page Engagement Summary DMO

## Object Properties

**Object API Name:** `ssot__WebPageEngagementSummary__dlm`  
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
- [WebPageEngagementSummaryDateTime](#webpageengagementsummarydatetime)
- [WebpageId](#webpageid)
- [WebsiteEngagedVisitsCount](#websiteengagedvisitscount)
- [WebsiteId](#websiteid)
- [WebsiteNewVisitsCount](#websitenewvisitscount)
- [WebsitePageExitsCount](#websitepageexitscount)
- [WebsitePageViewsCount](#websitepageviewscount)
- [WebsiteSourceId](#websitesourceid)
- [WebsiteTimeOnSiteTotalSeconds](#websitetimeonsitetotalseconds)
- [WebsiteTransactionRevenueAmount](#websitetransactionrevenueamount)
- [WebsiteTransactionsCount](#websitetransactionscount)
- [WebsiteTransactionValueAmount](#websitetransactionvalueamount)
- [WebsiteVisitorBouncesCount](#websitevisitorbouncescount)
- [WebsiteVisitorsCount](#websitevisitorscount)
- [WebsiteVisitsCount](#websitevisitscount)

### AdId

- **Field API Name:** `ssot__AdId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. WebPageEngagementSummaries is the relationship name and Ad is the referenced object. Maximum size is 15 characters.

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
- **Description:** Required. A unique, system-generated identifier for this WebPageEngagementSummary record. Maximum size is 15 characters.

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
- **Description:** This is a One to One (1:1) relationship field. WebPageEngagementSummaries is the relationship name and Media Buy is the referenced object. Maximum size is 15 characters.

### WebPageEngagementSummaryDateTime

- **Field API Name:** `ssot__WebPageEngagementSummaryDateTime__c`
- **Data Type:** DATETIME
- **Description:** Web Page Engagement Summary Date Time.

### WebpageId

- **Field API Name:** `ssot__WebpageId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. WebPageEngagementSummaries is the relationship name and Webpage is the referenced object. Maximum size is 15 characters.

### WebsiteEngagedVisitsCount

- **Field API Name:** `ssot__WebsiteEngagedVisitsCount__c`
- **Data Type:** DOUBLE
- **Description:** Visits that include specific interactions defined as engagement, such as spending a certain amount of time or viewing a number of pages.

### WebsiteId

- **Field API Name:** `ssot__WebsiteId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the related Website record. Maximum size is 15 characters.

### WebsiteNewVisitsCount

- **Field API Name:** `ssot__WebsiteNewVisitsCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of first-time visitors to a website.

### WebsitePageExitsCount

- **Field API Name:** `ssot__WebsitePageExitsCount__c`
- **Data Type:** DOUBLE
- **Description:** Instances where a visitor leaves the website from a specific page.

### WebsitePageViewsCount

- **Field API Name:** `ssot__WebsitePageViewsCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of pages viewed on a website.

### WebsiteSourceId

- **Field API Name:** `ssot__WebsiteSourceId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. WebPageEngagementSummaries is the relationship name and Website Source is the referenced object. Maximum size is 15 characters.

### WebsiteTimeOnSiteTotalSeconds

- **Field API Name:** `ssot__WebsiteTimeOnSiteTotalSeconds__c`
- **Data Type:** DOUBLE
- **Description:** The cumulative amount of time that visitors spend on a website during their visits.

### WebsiteTransactionRevenueAmount

- **Field API Name:** `ssot__WebsiteTransactionRevenueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The revenue generated from transactions completed on a website.

### WebsiteTransactionsCount

- **Field API Name:** `ssot__WebsiteTransactionsCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of transactions completed on a website.

### WebsiteTransactionValueAmount

- **Field API Name:** `ssot__WebsiteTransactionValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total monetary value of transactions completed during visits to a website.

### WebsiteVisitorBouncesCount

- **Field API Name:** `ssot__WebsiteVisitorBouncesCount__c`
- **Data Type:** DOUBLE
- **Description:** Visits where the visitor leaves the site without any interaction or navigation from the landing page.

### WebsiteVisitorsCount

- **Field API Name:** `ssot__WebsiteVisitorsCount__c`
- **Data Type:** DOUBLE
- **Description:** Individuals who visit a website, counted once regardless of multiple visits.

### WebsiteVisitsCount

- **Field API Name:** `ssot__WebsiteVisitsCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of visits to a website.
