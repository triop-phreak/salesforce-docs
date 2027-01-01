---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60005f806c1cef4d1d07516725b5cf9151b04ce789550fc5d08e66043ae88a19
title: Data Requirements to Create the Analytics for Consumer Goods App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_analytics_getdataready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_analytics_getdataready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5f77c365506e62dcb43afdcb0084f3503bee4663b97e4bf8e1998764731cc0f
description: Data in your org has to meet specific requirements before you can create Analytics for Consumer Goods.
products:
  - Consumer Goods
release: "264"
---
# Data Requirements to Create the Analytics for Consumer Goods App

Data in your org has to meet specific requirements before you can create Analytics for Consumer Goods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled.</td></tr></tbody></table>

Your org must have at least one record in each of these objects:

- Account
- RetailStore
- Visit
- RetailVisitKpi
- Product2
- Order (Required only if you want CRM Analytics to use retail execution and sales data)

While creating the app, if your org’s data doesn’t meet the minimum requirements, you see a message describing what to fix.