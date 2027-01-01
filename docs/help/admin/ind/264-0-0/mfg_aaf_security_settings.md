---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e3af39589691c06dd0e16c79527d3b36d614df7642c8533ba4685b527bce60c
title: Permissions and Security Settings for Advanced Account Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_security_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_security_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8683c3821718e092b35ca633e7e5fb2ff9929aefa5c56faa74d81e695f73dd90
description: Assign the required permissions to users to set up and use Advanced Account Forecasting. Create sharing rules to give users the required access to the forecasting records. Set field-level security to grant users separate levels of access to forecast values.
products:
  - Manufacturing
release: "264"
---
# Permissions and Security Settings for Advanced Account Forecasting

Assign the required permissions to users to set up and use Advanced Account Forecasting. Create sharing rules to give users the required access to the forecasting records. Set field-level security to grant users separate levels of access to forecast values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Permissions for Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_permsetsa_task.htm&release=264.0.0&type=5)**  
    Assign permission sets to internal users and partners based on their required level of access to Advanced Account Forecasting and related features. Control access to the Mass Update and Import CSV buttons for Advanced Account Forecasting for your users by using permission sets. Before you assign permission sets, ensure that Advanced Account Forecasting and Data Pipelines are enabled.
- **[Create Sharing Rules for Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_create_sharing_rules_task.htm&release=264.0.0&type=5)**  
    Define sharing rules to give users, such as regional managers and account managers, access to Advanced Account Forecast Set Use and forecast fact records. Sharing rules extend your organization-wide default settings. You can create rules based on the record owner or other criteria.
- **[Set Field-Level Security for Advanced Account Forecasting](https://help.salesforce.com/s/articleView?id=ind.aaf_admin_flsperm_task.htm&release=264.0.0&type=5)**  
    To differentiate the forecast data that various users can view, configure the field-level security for the Advanced Account Forecast Set Use object and the forecast fact object.