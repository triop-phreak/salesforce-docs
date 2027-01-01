---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6edee23c5fb587bf2bc93d525108a0e9b0c3fa92383cf993df041de9353a31a
title: Set up Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/set-up-bre.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.set-up-bre.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff9a7be16eda4c995551372ebf103e2fe18020329cfe8a9a4089d7e3736aca83
description: Configure your users to use Business Rules Engine and assign permission sets so that the users can access expression sets and lookup tables.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Set up Business Rules Engine

Configure your users to use Business Rules Engine and assign permission sets so that the users can access expression sets and lookup tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note Business Rules Engine components are included in a Full Sandbox copy with all objects. However, they aren't included in Partial, Developer, or Developer Pro Sandbox copies.

- [Permission Sets for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.bre_permission_sets.htm&language=en_US&type=5)Review the level of access and permissions provided by the permission sets that are associated with Business Rules Engine permission set licenses. Permission set licenses entitle users to access features that aren’t included in their user licenses.
- [Create a Custom Permission Set](https://help.salesforce.com/s/articleView?id=ind.create_a_read_only_permission_set.htm&language=en_US&type=5)A Salesforce org that has Business Rules Engine comes with a Rule Engine Designer permission set. If you want to create custom permission sets, clone and then modify the Rule Engine Designer permission set. For example, you can create a read-only permission set for users to only view and run but not create, edit, or delete expression sets.
- [Assign a Permission Set to Users](https://help.salesforce.com/s/articleView?id=ind.assign_permission_set_to_users.htm&language=en_US&type=5)Assign a permission set to users to provide the users the required access to Business Rules Engine objects.
- [Permissions for Community and Guest Users](https://help.salesforce.com/s/articleView?id=ind.permissions_for_community_guest_users.htm&language=en_US&type=5)Users with the community and guest user profiles can run expression sets and decision matrices when the profiles are assigned the permissions to run expression sets and decision matrices.

- **[Price Protection Claim Calculation using Business Rules Engine](https://help.salesforce.com/s/articleView?id=xcloud.chrm-pp-bre-expressionset.htm&release=264.0.0&type=5)**  
    Create a scalable process to calculate Price Protection claim amount per line item using Business Rules Engine. Business Rules Engine is a suite of features that helps you automate complex decision-making.