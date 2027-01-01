---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb033f877d20f0ca2e54967742e8194bdaa331708299e383b55d30ba6cb4a581
title: Add Data Cloud Salesforce Connector Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_data_cloud_connector_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_data_cloud_connector_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7471099b76f83bb3ec612c468150edf5058121c7a47dee75132e0d0786a742fe
description: To ingest objects and fields into Data Cloud, add the View All Records and Read permissions to the Data Cloud Salesforce Connector permission set in your Salesforce org.
products:
  - Consumer Goods
release: "264"
---
# Add Data Cloud Salesforce Connector Permissions

To ingest objects and fields into Data Cloud, add the View All Records and Read permissions to the Data Cloud Salesforce Connector permission set in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

1. Log in to the Salesforce org that contains the objects and fields that you want to ingest into Data Cloud.
2. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
3. Select the Data Cloud Salesforce Connector permission set.
    
    The Data Cloud Salesforce Connector permission set is available only after you connect your org to Data Cloud. For deployed orgs that weren’t updated recently, the permission set is listed as Salesforce CDP Salesforce Connector Integration, Customer Data Platform Salesforce Connector Integration, or Customer 360 Audiences Salesforce Connector Integration.
4. Enable the Manage and Run Retail Execution CPG, Action Plans, Industries Visit, and the other Retail Execution system permissions in the Data Cloud Salesforce Connector permission set.
5. From Apps, select **Object Settings**.
6. Select the object that you want to ingest into Data Cloud.
7. To change the object permissions, click **Edit**.
8. Enable Read All, View All Records, and Edit permissions for these objects, ensuring Read Access for each field.
    
    For Retail Execution Base:
    
    | Object Name | Object Permissions |
    | --- | --- |
    | Account | Read, View All Records |
    | Address | Read, View All Records |
    | AssessmentIndicatorDefinition | Read, View All Records |
    | AssessmentTask | Read, View All Records |
    | AssessmentTaskDefinition | Read, View All Records |
    | AssessmentTaskIndDefinition | Read, View All Records |
    | AssessmentTaskOrder | Read, View All Records |
    | Assortment | Read, View All Records |
    | AssortmentProduct | Read, View All Records |
    | Contract | Read, View All Records |
    | InStoreLocation | Read, View All Records |
    | Location | Read, View All Records |
    | OperatingHours | Read, View All Records |
    | Opportunity | Edit |
    | Order | Read, View All Records |
    | OrderItem | — |
    | PriceBook2 | Read |
    | Product2 | Read |
    | ProductCategory | Read, View All Records |
    | Promotion | Read, View All Records |
    | RetailLocationGroup | Read, View All Records |
    | RetailStore | Read, View All Records |
    | RetailVisitKPI | Read, View All Records |
    | StoreAssortment | Read, View All Records |
    | StoreProduct | Read, View All Records |
    | Visit | Read, View All Records |
    
    For Retail Execution Enhanced:
    
    | Object Name | Object Permissions |
    | --- | --- |
    | Account | Read, View All Records |
    | Address | Read, View All Records |
    | AssessmentIndicatorDefinition | Read, View All Records |
    | AssessmentTask | Read, View All Records |
    | AssessmentTaskDefinition | Read, View All Records |
    | AssessmentTaskIndDefinition | Read, View All Records |
    | AssessmentTaskOrder | Read, View All Records |
    | Assortment | Read, View All Records |
    | AssortmentProduct | Read, View All Records |
    | Contract | Read, View All Records |
    | cgcloud\_\_Account\_Extension\_\_c | Read, View All Records |
    | cgcloud\_\_Account\_Relationship\_\_c | Read, View All Records |
    | cgcloud\_\_Account\_Set\_Account\_\_c | Read, View All Records |
    | cgcloud\_\_Account\_Trade\_Org\_Hierarchy\_\_c | Read, View All Records |
    | cgcloud\_\_Data\_Type\_\_c | Read, View All Records |
    | cgcloud\_\_Job\_Definition\_List\_\_c | Read, View All Records |
    | cgcloud\_\_Job\_Definition\_Template\_\_c | Read, View All Records |
    | cgcloud\_\_Job\_List\_\_c | Read, View All Records |
    | cgcloud\_\_Order\_\_c | Read, View All Records |
    | cgcloud\_\_Order\_Item\_\_c | Read, View All Records |
    | cgcloud\_\_POS\_\_c | Read, View All Records |
    | cgcloud\_\_POS\_Template\_\_c | Read, View All Records |
    | cgcloud\_\_Product\_Hierarchy\_\_c | Read, View All Records |
    | cgcloud\_\_Promotion\_\_c | Read, View All Records |
    | cgcloud\_\_Tactic\_\_c | Read, View All Records |
    | cgcloud\_\_Tactic\_Product\_\_c | Read, View All Records |
    | cgcloud\_\_Tactic\_Template\_\_c | Read, View All Records |
    | cgcloud\_\_Visit\_Job\_\_c | Read, View All Records |
    | cgcloud\_\_Job\_DL\_Job\_Definition\_Template\_\_c | Read, View All Records |
    | InStoreLocation | Read, View All Records |
    | Location | Read, View All Records |
    | OperatingHours | Read, View All Records |
    | Opportunity | Edit |
    | Order | Read, View All Records |
    | OrderItem | — |
    | PriceBook2 | Read |
    | Product2 | Read |
    | ProductCategory | Read, View All Records |
    | Promotion | Read, View All Records |
    | RetailLocationGroup | Read, View All Records |
    | RetailStore | Read, View All Records |
    | RetailVisitKPI | Read, View All Records |
    | StoreAssortment | Read, View All Records |
    | StoreProduct | Read, View All Records |
    | Visit | Read, View All Records |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note For the objects that you ingest into Data Cloud, enable Read permissions for related objects in Salesforce CRM even if you don’t ingest those related objects into Data Cloud. Ingested objects can reference related objects and you need permissions to access this related object information.
9. Save your changes.