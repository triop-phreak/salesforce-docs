---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 202e7aab27d9e402026e140711cf496553bbd548e0478ecd0966778cc53649ec
title: Set Up AI Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_license_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_license_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e3f68983759f68ac3cd2904701ea0c9ae8588a852ba78dbf379faff65f56bcf
description: To use AI Model Builder (formerly Einstein Studio Model Builder), your org must be provisioned with an applicable license, and users must be assigned the appropriate permission.
products:
  - Data 360
release: "264"
---
# Set Up AI Models

To use AI Model Builder (formerly Einstein Studio Model Builder), your org must be provisioned with an applicable license, and users must be assigned the appropriate permission.

### Required Editions

Data 360 is available in several standard Salesforce editions and includes single-user access to Data 360. All licenses provide permission sets, which are automatically created when a license is provisioned in your org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## Permissions

Users who manage their models in AI Models require the following permission:

  
| User Permission | What It Enables | Learn More |
| --- | --- | --- |
| Allow users to manage models in AI Models | Create, update, and delete predictive models in AI Models. | [Manage AI Models](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2024_summer_ai_model_permissions.htm&release=250&type=5&language=en_US) |

## Permission Sets

This permission is available in the following permission sets when a license is provisioned in your org.

 
| Permission Set | Provides |
| --- | --- |
| Data Cloud Architect | Admin-level access to all AI Models features, including the ability to create, update, delete, and activate models. |
| Data Cloud User | Restricted access to use a model, including getting predictions and improvements derived from a model. |

## Give Users Access to AI Models

To allow users to manage their models in AI Models, assign them the relevant Data Cloud permission sets and permissions. For more information on giving users access to AI Models, see [Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Data 360 Standard Editions and Licenses](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5&language=en_US)
- [_Salesforce Help_: Manage Access with Data 360 Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&language=en_US)
- [_Salesforce Help_: Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)