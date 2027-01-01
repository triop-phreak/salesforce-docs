---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faae7ac4289a4700bff6ff647e25b6e9ba9bdb41802d24c1a2f414e65e3b3876
title: Set Up Multi-Markets with Sales Orgs (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_admin_concept_sales_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_admin_concept_sales_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1808ff10d45bfc79bf9f03d5d51b27274779b08e9b3a8388670a0a7b94d6ee45
description: Use multi-market management in Consumer Goods Cloud (CG Cloud) to filter data, business processes, and configurations within a Salesforce org by market and avoid creating multiple Salesforce orgs for each market. Multi-market management supports a global template approach within an org by setting up sales organizations within a Salesforce org. Multi-market management supports only processes that are based on the CG Cloud Enhanced Model, such as advanced visits, advanced orders, sales folders, and advanced promotions. Multi-market isn’t supported out-of-the-box for retail stores, assessment tasks, action plans, or retail store KPIs.
products:
  - Consumer Goods
release: "264"
---
# Set Up Multi-Markets with Sales Orgs (Enhanced Model)

Use multi-market management in Consumer Goods Cloud (CG Cloud) to filter data, business processes, and configurations within a Salesforce org by market and avoid creating multiple Salesforce orgs for each market. Multi-market management supports a global template approach within an org by setting up sales organizations within a Salesforce org. Multi-market management supports only processes that are based on the CG Cloud Enhanced Model, such as advanced visits, advanced orders, sales folders, and advanced promotions. Multi-market isn’t supported out-of-the-box for retail stores, assessment tasks, action plans, or retail store KPIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Sales orgs are a part of the Consumer Goods Cloud Enhanced Model.

Sales organizations are business segments within CG Cloud that you can use to structure your data and business processes by your organizational unit. For example, if Salesforce organization is a wardrobe or cabinet, sales organizations are the drawers in which you can put your products, accounts, or business process configurations to segment your data. Big CG companies can use sales organizations that have complex and varied Go-To-Market (GTM) strategies that have various processes for different product categories. Big players can also use sales organizations to introduce their solutions to various markets and various countries that differ in processes or GTM strategies.

For example, company A operates in multiple European countries (multi-markets). The company has multiple retail channels, slightly different products, and substantially different go-to-market strategy and business processes for each country. Company A can use sales orgs in two ways: either create a Salesforce Org and CG Cloud sales org for every country or create one Salesforce Org for Europe and separate CG Cloud Sales Orgs for each country.

![Diagram showing Company A with Salesforce Org and CG Cloud sales org for every country or Company A with one Salesforce Org for Europe and separate CG Cloud Sales Orgs for each country.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_mutlimarkets.png)

By using sales orgs, you can:

- Assign offline users to one sales org
- Assign online users, such as business admins to one or more sales orgs
- Segment master data, such as accounts and products of a sales org
- Segment master data, such as accounts and products of a sales org

Every user in your company performs a different set of activities. You can typically divide your users into three groups: admins, supervisors, and reps. Each user can belong to more than one sales org. You can also assign users to a Mobility Sales Org, which specifies the sales org of the user’s mobile device. The mobile device receives only data relevant to the specified Mobility Sales Org. A user can belong to only one Mobility Sales Org.

![Drawing showing Sales Rep assigned to only one sales org and Business Admin or Online user assigned to multiple sales orgs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_salesorg_users.png)

A field user (offline user) usually belongs to only one sales organization (Mobility Sales Org). A back-office user (online user or business admin) can belong to multiple sales orgs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Note: When you upgrade the RE managed package, make sure to add picklist value sets to the sales org and the business area.

- **[Add Sales Org Picklist Values (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_picklist_sales_org.htm&release=264.0.0&type=5)**  
    To create a sales org, first add values to the sales org picklist. The Sales Organization drop-down list values are retrieved from the predefined picklist values part of the Global Value Set.
- **[Add Business Area Picklist Values (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_picklist_business_area.htm&release=264.0.0&type=5)**  
    To use Retail Execution in the Consumer Goods Offline mobile app, add values to the business area picklist value set.
- **[Create a Sales Org (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_sales_org.htm&release=264.0.0&type=5)**  
    Create a sales org to segment data based on your business processes by geography, product division, or account team. Segment configurations by business in one Salesforce org. Manage multiple markets (multi-markets) in one Salesforce org. You can also create multiple sales orgs.
- **[Set Up Penny Perfect Pricing for Multi-Market (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_ppp_multimarket.htm&release=264.0.0&type=5)**  
    Configure sales organizations with Penny Perfect Pricing to automatically apply market-specific pricing logic based on the customer and order context.