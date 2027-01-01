---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc580ff16cf6670592fad0dd2b323aef03433423c42e6f5dfa463c97202c65c3
title: Permissions for Advanced Account Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aaf_admin_permsetsa_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aaf_admin_permsetsa_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a9483fc2477d15b8cdb53012b67e6029a69edd1551922d269d93bcfc906b226
description: Assign permission sets to internal users and partners based on their required level of access to Advanced Account Forecasting and related features. Control access to the Mass Update and Import CSV buttons for Advanced Account Forecasting for your users by using permission sets. Before you assign permission sets, ensure that Advanced Account Forecasting and Data Pipelines are enabled.
products:
  - Manufacturing
release: "264"
---
# Permissions for Advanced Account Forecasting

Assign permission sets to internal users and partners based on their required level of access to Advanced Account Forecasting and related features. Control access to the Mass Update and Import CSV buttons for Advanced Account Forecasting for your users by using permission sets. Before you assign permission sets, ensure that Advanced Account Forecasting and Data Pipelines are enabled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Permission Sets

Assign these permission sets to the appropriate users.

 
| Permission Set | Description |
| --- | --- |
| Data Pipelines Base User | Gives users access to Data Processing Engine. |
| Manufacturing Advanced Account Forecasting | Gives users access to the advanced account forecasting objects and features. |
| Manufacturing Advanced Account Forecast For Community | Gives Experience Cloud users access to the advanced account forecasting objects and features. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Advanced Account Forecasting is available only for Partner Community users. This feature does not support Customer Community Plus (CCP) licenses. To ensure users can access advanced forecasting data and functionality, verify that they are assigned the appropriate Partner Community license.

## Configure Forecast Update Access

To determine which users can mass update forecasts and import forecasts from CSV files, you can clone a standard permission set, and then enable or disable these system permissions.

- Mass Update for Advanced Account Forecasting
- Import CSV for Advanced Account Forecasting

![System permissions in the Manufacturing Advanced Account Forecast permission set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/aaf_clone_permission_set.png)

## Considerations for Data Processing Engine Permissions

For data processing engine (DPE), review these additional permission considerations.

- If you added custom objects as data sources for data processing engine definitions, enable all settings for that object. For example, to use Quotes as a data source, enable Quotes in Setup.
- Users with the Analytics Cloud Integration User profile need Read access on all the objects and fields selected in the Data Source node.
- Ensure that field-level security is correctly assigned to users for all the fields used in a DPE definition.
- To define target objects and fields in a writeback node, and define the related field mapping, specify the writeback user in the writeback node. The writeback user must have Create access on all the target objects, fields, and related objects.

#### See Also

- [Permission Set Licenses for Internal Users in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_permission_set_licenses.htm&release=264.0.0&type=5 "Grant internal users access to the objects, workflows, and settings that are required to use the Manufacturing Cloud features. Admins must assign the appropriate combination of permission set licenses to a user based on the user’s role. Permission set licenses give users access to the features that aren’t included in their user licenses.")