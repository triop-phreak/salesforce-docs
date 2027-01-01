---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3035fd3dff97522f47927f1d8a8b2bd3953f8f783e46cb333db07655229438ce
title: Set Field-Level Security for the Advanced Account Forecasting Analytics for Manufacturing App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_admin_analytics_set_field_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_admin_analytics_set_field_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e799314f8f3203999e094444fcdf1c7d23342d7f704ee925e39c5709d55473b3
description: Before you create the Advanced Account Forecasting Analytics for Manufacturing app, make sure that the Analytics Cloud Integration User profile has access to all of the fields that the app uses.
products:
  - Manufacturing
release: "264"
---
# Set Field-Level Security for the Advanced Account Forecasting Analytics for Manufacturing App

Before you create the Advanced Account Forecasting Analytics for Manufacturing app, make sure that the Analytics Cloud Integration User profile has access to all of the fields that the app uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. From Setup, in Object Manager, click an object that's used in the Advanced Account Forecasting Analytics for Manufacturing app.
2. Click **Fields & Relationships**.
3. Click the field name and then click **Set Field-Level Security**.
4. For the Analytics Cloud Integration User profile, select **Visible**, and then save your changes.
5. Repeat these steps for all of the fields on all of the objects that the app uses.