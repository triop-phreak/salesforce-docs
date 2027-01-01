---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 430e41866054bd868a5f0e460cf2ad9e037f1d7868d5d4dcac361c4c928412bb
title: Business Rules Engine Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_business_rules_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_business_rules_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26bb279cb45d0901df688def758def4eab9df5c61f15a8592edbf5e9fb1f8a83
description: Configure your users to use Business Rules Engine and assign permission sets so that the users can access expression sets and lookup tables.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Business Rules Engine Setup

Configure your users to use Business Rules Engine and assign permission sets so that the users can access expression sets and lookup tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note Business Rules Engine components are included with all objects in the Full, Partial, Developer, Developer, and Pro sandbox copies.

- **[Permission Sets for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.bre_permission_sets.htm&release=264.0.0&type=5)**  
    Review the level of access and permissions provided by the permission sets that are associated with Business Rules Engine permission set licenses. The number of permission set licenses in your Salesforce org depends on your license configuration and on how your Industries solution is packaged. Permission set licenses entitle users to access features that aren’t included in their user licenses.
- **[Create a Custom Permission Set](https://help.salesforce.com/s/articleView?id=ind.create_a_read_only_permission_set.htm&release=264.0.0&type=5)**  
    A Salesforce org that has Business Rules Engine comes with a Rule Engine Designer permission set. If you want to create custom permission sets, clone and then modify the Rule Engine Designer permission set. For example, you can create a read-only permission set for users to only view and run but not create, edit, or delete expression sets.
- **[Assign a Permission Set to Users](https://help.salesforce.com/s/articleView?id=ind.assign_permission_set_to_users.htm&release=264.0.0&type=5)**  
    Assign a permission set to users to provide the users the required access to Business Rules Engine objects.
- **[Permissions for Community and Guest Users](https://help.salesforce.com/s/articleView?id=ind.permissions_for_community_guest_users.htm&release=264.0.0&type=5)**  
    Users with the community and guest user profiles can run expression sets and decision matrices when the profiles are assigned the permissions to run expression sets and decision matrices.