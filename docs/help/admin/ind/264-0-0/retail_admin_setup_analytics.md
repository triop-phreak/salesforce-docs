---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 685801b3d6a042f9478c4b62c7b3a579b86ed2101c922637c387cfb9672e83ab
title: Deploy Analytics for Consumer Goods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_setup_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_setup_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 060b98f203effda7847d2bef661ebb911b692870e5b8f064cd6ecb45018ac9a2
description: Before you create an app from the Analytics for Consumer Goods template and use the dashboards, deploy Analytics for Consumer Goods in your Salesforce org.
products:
  - Consumer Goods
release: "264"
---
# Deploy Analytics for Consumer Goods

Before you create an app from the Analytics for Consumer Goods template and use the dashboards, deploy Analytics for Consumer Goods in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_tip.png)

Tip Follow the steps in the order shown to deploy Analytics for Consumer Goods. If you haven’t used CRM Analytics before, learn about it from [Salesforce Help](https://help.salesforce.com/s/articleView?id=bi.htm&type=5#bi&language=en_US).

1. **[Enable CRM Analytics for Consumer Goods](https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_enable.htm&release=264.0.0&type=5)**  
    Before you create an app from the Analytics for Consumer Goods template, enable CRM Analytics in your Salesforce org.
2. **[Assign Analytics for Consumer Goods Administrator Permissions](https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_assign.htm&release=264.0.0&type=5)**  
    Enable admins to create and manage the Analytics for Consumer Goods app by assigning the relevant permissions.
3. **[Assign Analytics for Consumer Goods User Permissions](https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_assignuser.htm&release=264.0.0&type=5)**  
    Enable users to view the Analytics for Consumer Goods app by assigning the relevant permissions.
4. **[Data Requirements to Create the Analytics for Consumer Goods App](https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_getdataready.htm&release=264.0.0&type=5)**  
    Data in your org has to meet specific requirements before you can create Analytics for Consumer Goods.
5. **[Set Field-Level Security to Enable Creation of the Analytics for Consumer Goods App](https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_setfls.htm&release=264.0.0&type=5)**  
    Before you create the Analytics for Consumer Goods app, make sure that the Analytics Cloud Integration User profile has access to all fields in the app.
6. **[Create and Share an App from the Analytics for Consumer Goods Template](https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_createshareapp.htm&release=264.0.0&type=5)**  
    Create an app from the Analytics for Consumer Goods template, and share it with users in your org.
7. **[Schedule the Dataflow for the App](https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_scheduledataflow.htm&release=264.0.0&type=5)**  
    The app creation process includes dataflows that import the latest data to CRM Analytics. Schedule the app to refresh every day to ensure that your app uses up-to-date data. The app refresh ensures that the dataflows run in correct order.
8. **[Understand Analytics for Consumer Goods Limitations](https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_limitations.htm&release=264.0.0&type=5)**  
    The Analytics for Consumer Goods app gives you access to most CRM Analytics capabilities and features, but with limitations.
9. **[Embed Analytics for Consumer Goods Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_embedlightning.htm&release=264.0.0&type=5)**  
    The Analytics for Consumer Goods app includes dashboards you can embed and access in Lightning Experience pages.