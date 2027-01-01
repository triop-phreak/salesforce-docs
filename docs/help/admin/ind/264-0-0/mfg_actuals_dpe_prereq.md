---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdc1545a5b2a1f8e9ab0d2cc71a02e12c61253f7b84682a5623cd4e82a9cc238
title: Prerequisites for Using the Actuals Calculation Prebuilt App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_actuals_dpe_prereq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_actuals_dpe_prereq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9c74df21279bda91af9fff6a4627732e09cc8b5054fc3b5ebbf053d78b6955d
description: Review these prerequisites before you deploy and use the Calculate Actuals Using Data Processing Engine prebuilt app.
products:
  - Manufacturing
release: "264"
---
# Prerequisites for Using the Actuals Calculation Prebuilt App

Review these prerequisites before you deploy and use the Calculate Actuals Using Data Processing Engine prebuilt app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- Enable the features Sales Agreements and Data Pipelines in your org where you deploy the prebuilt app packages.
- Use the prebuilt app to only calculate actuals for sales agreements where the actual calculation mode is selected as Manually via API upload.
- To customize the Data Processing Engine (DPE) definitions, you must be assigned the Data Pipelines Base User permission set.
- To use any object other than Order as the data source for calculating actual revenue and quantity, customize the Data Processing Engine (DPE) definition.
- To create and save changes to the Data Processing Engine definitions, you need the Customize Application and Modify All Data admin permissions.
- Add the Calculate actuals based on DPE field to the Sales Agreement record page layout.
- If you use the Recalculate Actuals quick action to calculate actuals for sales agreements after the Data Processing Engine has already updated the values, the values are overwritten for the future schedules.