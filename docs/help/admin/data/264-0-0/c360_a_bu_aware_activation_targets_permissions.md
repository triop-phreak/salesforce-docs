---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d958e7d0b6d291b70c24a7b1e1d555bc883af3712319cd82d2282af1ab65f375
title: Restrict Access to Activation Targets for Specific Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_bu_aware_activation_targets_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_bu_aware_activation_targets_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed73912524e2bd50f3b4d8f43d3b0dc093928681ccbae60bc39bc48c60dc509e
description: Use permission sets to make sure users only have access to specific activation target data. Since Marketing Managers, Marketing Specialists and Data Aware Specialists, can view all activation targets by default, use permission sets to manage their access. To manage access, clone an existing permission set and share access to specific activation targets with users assigned to that permission set only. For example, restrict access to specific activation targets for users in specific departments or geographies.
release: "264"
---
# Restrict Access to Activation Targets for Specific Users

Use permission sets to make sure users only have access to specific activation target data. Since Marketing Managers, Marketing Specialists and Data Aware Specialists, can view all activation targets by default, use permission sets to manage their access. To manage access, clone an existing permission set and share access to specific activation targets with users assigned to that permission set only. For example, restrict access to specific activation targets for users in specific departments or geographies.

1. In Salesforce Setup, in the Quick Find box, enter Permission Sets.
2. To view the permission set you want to clone, select it.
3. Click **Clone**, make desired changes, and click **Save**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)
    
    Tip Name your cloned permission set so you can easily distinguish between the different permission sets.
4. Click **Object Settings**, select the **Activation Targets** object, and click **Edit**.
5. Deselect **View All Records**(1) and **Modify All Records**(2), and click **Save**(3).
    
    ![Permission Sets page in setup with (1) view all records deselected (2) modify all records deselected, and (3) save all called out in the image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/perm_sets_bu_aware_activation_targets.png)
6. In the Quick Find box, enter Sharing Settings.
7. In the Manage sharing settings for dropdown, select **Activation Targets**.
8. Under Activation Targets Sharing Rules, click **New**.
9. Name the rule, specify who to share the rule with, which records to share, the access level, and click **Save**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)
    
    Tip Use roles or groups to restrict activation target access to specific users.
    
    ![Sharing settings page with EU Marketers selected for steps 2 and 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/perm_sets_activation_targets_sharing_rules.png)

Users assigned to your new permission set can only see and create activations for specific activation targets in Data 360.

#### See Also

- [_Salesforce Help_: Business Unit Aware Integration: Marketing Cloud and Data 360 (PDF)](https://resources.docs.salesforce.com/242/latest/en-us/sfdc/pdf/cdp_bu_aware_guide.pdf)