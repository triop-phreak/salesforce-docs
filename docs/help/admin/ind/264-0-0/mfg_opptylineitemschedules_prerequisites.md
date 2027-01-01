---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43a8af3d36b7c4f2360394a9e51dcd8ff9bfdf591cc9f2eadd924b2060ebc035
title: Prerequisites for Using Advanced Account Forecasts with Opportunity Line Item Schedules Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_opptylineitemschedules_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_opptylineitemschedules_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d82fef81388ee39173c90308981bfe6c0729782112246fa9063a116e77b33b46
description: Review these prerequisites before you deploy and use the Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app.
products:
  - Manufacturing
release: "264"
---
# Prerequisites for Using Advanced Account Forecasts with Opportunity Line Item Schedules Prebuilt App

Review these prerequisites before you deploy and use the Advanced Account Forecasts with Opportunity Line Item Schedules prebuilt app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- To create advanced account forecasts, enable Advanced Account Forecasting in Setup. See [Enable Features for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&release=264.0.0&type=5 "Turn on settings in Setup to enable Manufacturing Cloud features. To get started with certain features, you must set up some prerequisites and additional configurations.").
- To create, manage, and run Data Processing Engine definitions, enable Data Pipelines in Setup. See [Enable Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=sf.reference_data_processing_engine_requirements.htm&language=en_US).
- To create opportunity records, provide users the Create permission on Opportunities.
- To add or edit opportunity products, provide users the Edit permission on opportunities and Read permission on products and price books.
- To create schedules for products on opportunities, enable product schedules. See [Enable Product Schedules](https://help.salesforce.com/s/articleView?id=sales.enabling_schedules.htm&type=5&language=en_US).
- Ensure your Salesforce org contains opportunity products with schedules. You can create opportunity product schedules of type quantity, revenue, or both. See [Establish Schedules for Products on Opportunities](https://help.salesforce.com/s/articleView?id=sales.products_establish.htm&type=5&language=en_US)
- To customize the Data Processing Engine (DPE) definitions, you must be assigned the Data Pipelines Base User permission set.
- To create and save changes to the Data Processing Engine definitions, you need the Customize Application and Modify All Data admin permissions.