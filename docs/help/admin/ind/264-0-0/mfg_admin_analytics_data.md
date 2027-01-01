---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 876fba16a892c4c97a1b405e1e0a4bf49183095785c8bc640e5a0f30b9c3d4f8
title: Data Required to Create the Analytics for Manufacturing App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_admin_analytics_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_admin_analytics_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22d012a0190a0558120d163aa5291f25c2a94e5c135ae45f120fd0255e323ed1
description: Before you create Analytics for Manufacturing app, ensure that your data meets these specific requirements. Otherwise, the data fails the CRM Analytics check and you see an error message.
products:
  - Manufacturing
release: "264"
---
# Data Required to Create the Analytics for Manufacturing App

Before you create Analytics for Manufacturing app, ensure that your data meets these specific requirements. Otherwise, the data fails the CRM Analytics check and you see an error message.

- Ensure to use record types in Salesforce.
- Ensure that the user has access to these objects:
    - Order Item
    - Product
    - Pricebook
    - Account
    - Opportunity Line Item

- To create and view data for sales agreements and account forecasts, ensure that the user has access to these objects:
    - Sales Agreement
    - Sales Agreement Product
    - Sales Agreement Product Schedule
    - Account Forecast
    - Account Forecast Period Metric
    - Account Product Forecast
    - Account Product Period Forecast

- To create and view data for account manager targets, ensure that the user has access to these objects:
    - Account Manager Target
    - Account
    - Account Manager Target Measure
    - Account Manager Target Distribution
    - Account Manager Periodic Target Distribution
    - User
    - Order

- To create and view data for rebates, ensure that the user has access to these objects:
    - Rebate Program Member
    - Account
    - Rebate Member Product Aggregate
    - Rebate Program Payout Period
    - Rebate Program
    - Order
    - Order Product
    - Opportunity
    - User
    - Transaction Journal
    - ProgramRebateTypPayoutSrc
    - ProgramRebateTypeBenefit