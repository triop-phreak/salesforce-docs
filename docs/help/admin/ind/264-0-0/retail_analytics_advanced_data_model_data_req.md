---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75ae130615c1117f5452090aa88798f95498e9b154049f3e2923015f2813624c
title: Data Requirements for the Advanced Data Model App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_analytics_advanced_data_model_data_req.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_analytics_advanced_data_model_data_req.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2986c1e97620be7bed9020b0bb83ce6fe64486af4fbbd6e6f4e8559c1d8deab
description: Before you create the Analytics for Consumer Goods - Advanced Data Model app, ensure that your data meets these specific requirements. Otherwise, the data fails the CRM Analytics check and you see an error message.
products:
  - Consumer Goods
release: "264"
---
# Data Requirements for the Advanced Data Model App

Before you create the Analytics for Consumer Goods - Advanced Data Model app, ensure that your data meets these specific requirements. Otherwise, the data fails the CRM Analytics check and you see an error message.

Ensure that the integration user has access to these objects.

- Account
- Account Team Member
- Activity Product
- Activity
- Advanced Order Item
- Advanced Order
- Advanced Promotion
- Case
- Customer Extension
- Customer Set Customer
- Customer Set
- Customer Trade Org Hierarchy
- Data Type
- Job Definition Template
- Job Definition List Product
- Job ListJob Template
- POS
- Product Hierarchy
- Product
- Promotion Template
- Question
- Role
- User
- Visit
- Visit Job

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note As the dashboards use data from these objects, ensure that each object contains at least one record.