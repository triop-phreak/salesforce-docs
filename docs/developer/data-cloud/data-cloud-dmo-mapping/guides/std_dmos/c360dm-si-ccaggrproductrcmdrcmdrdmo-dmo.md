---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b071e94f75e7d3aa4b110b000e822248b1dde2d17101bfc0a7a20b5b9b7ba27
title: Cc Aggr Product Rcmd Rcmdr DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccaggrproductrcmdrcmdrdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccaggrproductrcmdrcmdrdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06e65b791d5520012a813e567d223913cedb746c576f90967ef31944ff0cf6a0
products:
  - Data 360
---
# Cc Aggr Product Rcmd Rcmdr DMO

This DMO aggregates product recommendation performance metrics by date, site, and recommender name.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcAggrProductRcmdRcmdr_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** SiteId  

## Relationships

- **SiteId** has a FOREIGNKEY relationship with the [Cc Dim Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsitedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_SiteId](#kq_siteid)
- [NumberOfCartAdds](#numberofcartadds)
- [NumberOfClicks](#numberofclicks)
- [NumberOfOrders](#numberoforders)
- [NumberOfProductsPurchased](#numberofproductspurchased)
- [NumberOfProductViews](#numberofproductviews)
- [NumberOfRecommenderViews](#numberofrecommenderviews)
- [RecommendationDate](#recommendationdate)
- [RecommenderName](#recommendername)
- [SiteId](#siteid)
- [StandardAttributedRevenue](#standardattributedrevenue)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_SiteId

- **Field API Name:** `KQ_SiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SiteId

### NumberOfCartAdds

- **Field API Name:** `NumberOfCartAdds__c`
- **Data Type:** DOUBLE
- **Description:** Total number of products added to cart from this recommender.

### NumberOfClicks

- **Field API Name:** `NumberOfClicks__c`
- **Data Type:** DOUBLE
- **Description:** Total number of clicks on recommended products from this recommender.

### NumberOfOrders

- **Field API Name:** `NumberOfOrders__c`
- **Data Type:** DOUBLE
- **Description:** Total number of orders resulting from this recommender.

### NumberOfProductsPurchased

- **Field API Name:** `NumberOfProductsPurchased__c`
- **Data Type:** DOUBLE
- **Description:** Total number of products purchased from this recommender.

### NumberOfProductViews

- **Field API Name:** `NumberOfProductViews__c`
- **Data Type:** DOUBLE
- **Description:** Total number of product views from this recommender.

### NumberOfRecommenderViews

- **Field API Name:** `NumberOfRecommenderViews__c`
- **Data Type:** DOUBLE
- **Description:** Total number of times this recommender was viewed.

### RecommendationDate

- **Field API Name:** `RecommendationDate__c`
- **Data Type:** DATEONLY
- **Description:** Date of the recommendation event.

### RecommenderName

- **Field API Name:** `RecommenderName__c`
- **Data Type:** TEXT
- **Description:** Name of the specific recommender.

### SiteId

- **Field API Name:** `SiteId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_site.

### StandardAttributedRevenue

- **Field API Name:** `StandardAttributedRevenue__c`
- **Data Type:** DOUBLE
- **Description:** Total attributed revenue in standard currency from this recommender.
