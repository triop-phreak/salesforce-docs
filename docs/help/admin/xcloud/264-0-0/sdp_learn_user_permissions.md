---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb6d0aac8e438f8f3fd1ce5d2e4cf1874fae0f686d93b37e2dca82eac32bc2fa
title: Learn About Data Pipelines User Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_learn_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_learn_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5f2de9f26e0510a26ce2a369369eb3589e7e8bb0eb4eeb22cd23f8f2224022a
description: Users with the Data Pipelines Add On User Settings permission set license can be assigned all Data Pipelines user permissions. To assign all Data Pipelines user permissions, assign them the Data Pipelines Add On permission set.
products:
  - Cross Cloud
release: "264"
---
# Learn About Data Pipelines User Permissions

Users with the Data Pipelines Add On User Settings permission set license can be assigned all Data Pipelines user permissions. To assign all Data Pipelines user permissions, assign them the Data Pipelines Add On permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Data Pipelines comes with these user permissions.

 
| User Permission | What It Enables |
| --- | --- |
| Add CRM Analytics Remote Connections | Add connections to access data from external data sources. |
| Edit Dataset Recipes | Create, edit, and run recipes. Monitor jobs in Data Manager. This user permission doesn’t enable editing security predicates in existing recipes or running and scheduling recipes based on datasets that have security predicates. Security predicates and sharing inheritance aren't supported in Salesforce Data Pipelines. |
| Recipes View Only | View the recipe details in the recipe editor. With this user permission, users can only see the **Recipes** option in the Data Manager. Users can't create, change, or delete recipes. |
| Edit CRM Analytics Dataflows | Edit, delete, and use remote connections; add and remove connected objects; run and schedule data sync; create, edit, delete, run, schedule, and monitor recipes. Use discretion when assigning this user permission because it enables access to all Salesforce object data to which the Integration User has access. See [Salesforce Data Access in CRM Analytics](https://help.salesforce.com/articleView?id=analytics.bi_security_salesforce_object_field_levels.htm&language=en_US). |
| Upload External Data to CRM Analytics | Upload external data to Data Pipelines to create a dataset. Monitor jobs in Data Manager. |
| Use Data Pipelines Base | Open Data Manager and query datasets using the API. At minimum, a user must be assigned this user permission to use Data Pipelines. |

The Edit Dataset Recipes and Edit CRM Analytics Dataflows user permissions enable some of the same features. To help distinguish when to use each user permission, check out [Data Prep Access Based on Your User Type](https://help.salesforce.com/articleView?id=analytics.bi_integrate_data_prep_data_security.htm&language=en_US).