---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d610ca25f01648323d6eeebe216cb872492804cfa2757f1a5cf68458dd99b75
title: Product Configurator Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_product_configurator_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_product_configurator_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 652de3b8e6a50ce9ab792984a2742be77e83bfd1b2863665c2e580954e19015a
description: Product Configurator is managed by users with varying roles and expertise. Give users appropriate access by assigning prebuilt permission sets or custom permission set groups.
products:
  - Revenue Cloud
release: "264"
---
# Product Configurator Permission Sets

Product Configurator is managed by users with varying roles and expertise. Give users appropriate access by assigning prebuilt permission sets or custom permission set groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Create Users and Profiles

To begin, create users for Product Configurator. Then assign users the appropriate permission sets. To help you plan, refer to the permission set table for Product Configurator.

When you create a user, you must also assign a profile. Profiles define default settings for users. Some organizations create their own profiles, while others choose to use profiles included with Salesforce.

Remember, users can have only one profile, but can have many permission sets assigned to them.

## Assign Permission Sets

These prebuilt permission sets are based on user personas. Assigning these permission sets automatically grants the necessary user permissions and permission set license, and access to the features, objects, and fields needed to set up and use Product Configurator.

All these permission sets are available with the Product Configuration User permission set license.

Permission Sets  
| Permission Set | Included Permissions |
| --- | --- |
| Product Configurator | Assign this permission set to users who need read and edit access to Product Configurator objects and APIs. |
| Product Configuration Rules Designer | Assign this permission set to users who create and manage product configuration rules in Product Configurator with Business Rules Engine. |
| Product Configuration Constraints Designer | Assign this permission set to users who create and manage constraint types and rules in Product Configurator with Constraint Rules Engine. |

## Assign User Permissions

If you require more granular control and flexibility over user access, [create a custom permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US) and assign these individual user permissions based on the specific tasks that users must perform.

User Permissions  
| User Permission | Included Permissions |
| --- | --- |
| Product Configurator | Assign this user permission to users who need read and edit access to Product Configurator objects. |
| Product Configurator API User | Assign this user permission to users who need read and edit access to Headless Configurator APIs. |
| Manage Configurator with Business Rules Engine | Assign this user permission to users who need to create, read, edit, and delete configuration rules in Product Configurator with Business Rules Engine. |
| Manage Configurator with Constraint Rules Engine | Assign this user permission to users who need create, read, edit, and delete constraint types and rules in Product Configurator with Constraint Rules Engine. |

#### See Also

- [View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&type=5&language=en_US)
- [Create or Clone Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&type=5&language=en_US)
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&language=en_US)
- [Manage Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&type=5&language=en_US)