---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28d731e712c57bae5e02fe8bfa11fd0bcc7e107b246902f46d3e85b4b293f99c
title: Deploy Consumer Goods Cloud Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_data_cloud_deploy_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_data_cloud_deploy_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28a67c878d40b4e5a9e4d7fd9baf1da1d2bedff62264bae835adf1627b3784ca
description: After you install the Consumer Goods Data Cloud data kit package, deploy your data kit in Data Cloud.
products:
  - Consumer Goods
release: "264"
---
# Deploy Consumer Goods Cloud Data Streams

After you install the Consumer Goods Data Cloud data kit package, deploy your data kit in Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

1. In Data Cloud, go to the Data Streams tab.
2. Click **New**.
3. Select **Salesforce CRM**, and click **Next**.
4. Select the Salesforce org where you installed the data kit, and select **Consumer\_Goods\_Bundle**.
    
    Consumer\_Goods\_Bundle is a Salesforce-defined data stream definition that includes mapping to the Data Cloud DMO structure.
5. Click **Next**.
6. Select a data space.
7. Review your data streams and edit them if needed.
    
    By default, all fields from the data kit are deployed.
8. Click **Next**.
9. In the Name column, update the name of each data stream with the stream name in the table.
    
    Retail Execution Base:
    
    | Data Stream Name | Object Name | Object Category |
    | --- | --- | --- |
    | Account | Accounts | Profile |
    | Address | Addresses | Profile |
    | AssessmentIndicatorDefinition | Assessment Indicator Definition | Other |
    | AssessmentTask | Assessment Task | Other |
    | AssessmentTaskDefinition | Assessment Task Definition | Other |
    | AssessmentTaskIndDefinition | Assessment Task Ind Definition | Other |
    | AssessmentTaskOrder | Assessment Task Order | Other |
    | Assortment | Assortment | Profile |
    | AssortmentProduct | Assortment Product | Profile |
    | InStoreLocation | In Store Location | Profile |
    | Location | Locations | Profile |
    | Order | Orders | Engagement |
    | OrderItem | Order Items | Engagement |
    | Product2 | Products | Profile |
    | ProductCategory | Categories | Profile |
    | Promotion | Promotions | Other |
    | RetailLocationGroup | Retail Store Groups | Profile |
    | RetailStore | Retail Stores | Profile |
    | RetailVisitKPI | Retail Visit KPI | Other |
    | StoreAssortment | StoreAssortment | Other |
    | StoreProduct | Store Product | Profile |
    | Visit | Visits | Profile |
    
    Retail Execution Enhanced:
    
    | Data Stream Name | Object Name | Object Category |
    | --- | --- | --- |
    | Account | Accounts | Profile |
    | Address | Addresses | Profile |
    | AssessmentIndicatorDefinition | Assessment Indicator Definition | Other |
    | AssessmentTask | Assessment Task | Other |
    | AssessmentTaskDefinition | Assessment Task Definition | Other |
    | AssessmentTaskIndDefinition | Assessment Task Ind Definition | Other |
    | AssessmentTaskOrder | Assessment Task Order | Other |
    | Assortment | Assortment | Profile |
    | AssortmentProduct | AssortmentProduct | Profile |
    | cgcloud\_\_Account\_Extension\_\_c | Customer Extensions | Profile |
    | cgcloud\_\_Account\_Relationship\_\_c | Customer Relationship | Profile |
    | cgcloud\_\_Account\_Set\_Account\_\_c | Account Set |   |
    | cgcloud\_\_Account\_Trade\_Org\_Hierarchy\_\_c | Customer Trade Org Hierarchies | Profile |
    | cgcloud\_\_Data\_Type\_\_c | Data Type | Other |
    | cgcloud\_\_Job\_Definition\_List\_\_c | Job Definition List | Other |
    | cgcloud\_\_Job\_Definition\_Template\_\_c | Job Definition Template | Other |
    | cgcloud\_\_Job\_List\_\_c | Job List | Other |
    | cgcloud\_\_Order\_\_c | Advanced Orders | Engagement |
    | cgcloud\_\_Order\_Item\_\_c | Advanced Order Items | Engagement |
    | cgcloud\_\_POS\_\_c | POS | Profile |
    | cgcloud\_\_POS\_Template\_\_c | POS Template | Profile |
    | cgcloud\_\_Product\_Hierarchy\_\_c | Product Hierarchies | Profile |
    | cgcloud\_\_Promotion\_\_c | Advanced Promotions | Other |
    | cgcloud\_\_Tactic\_\_c | Tactics | Other |
    | cgcloud\_\_Tactic\_Product\_\_c | Tactic Products | Other |
    | cgcloud\_\_Tactic\_Template\_\_c | Tactic Template | Other |
    | cgcloud\_\_Visit\_Job\_\_c | Visit Job | Other |
    | cgcloud\_\_Job\_DL\_Job\_Definition\_Template\_\_c | cgcloud\_\_Job\_DL\_Job\_Definition\_Template\_\_c | Other |
    | InStoreLocation | In Store Location | Profile |
    | Location | Locations | Profile |
    | Order | Orders | Engagement |
    | OrderItem | Order Items | Engagement |
    | Product2 | Products | Profile |
    | ProductCategory | Categories | Profile |
    | Promotion | Promotions | Other |
    | RetailLocationGroup | Retail Store Groups | Profile |
    | RetailStore | Retail Stores | Profile |
    | RetailVisitKPI | Retail Visit KPI | Other |
    | StoreAssortment | Store Assortment | Other |
    | StoreProduct | Store Product | Profile |
    | Visit | Visits | Profile |
10. Click **Deploy**.

When the status of all data streams changes to Active, set up the Consumer Goods Cloud data kit.