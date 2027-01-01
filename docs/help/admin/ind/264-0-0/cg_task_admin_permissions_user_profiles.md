---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24025f68f78a19d690b1fb21c53d1a71d1833208d22d7e65d82fe057d14f443c
title: Maintain Profile Field Permissions (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_permissions_user_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_permissions_user_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 069c12eafcfb126397984469045f8964b3f25629c0ba269cf294f1cf772bdc6f
description: In managed packages, you can’t package and deploy the field permissions to share Salesforce objects. You can only manually maintain field permissions on Salesforce objects. Without field permissions, when you create an order on a mobile device, the order disappears from the visit agenda and no visit is visible.
products:
  - Consumer Goods
release: "264"
---
# Maintain Profile Field Permissions (Enhanced Model)

In managed packages, you can’t package and deploy the field permissions to share Salesforce objects. You can only manually maintain field permissions on Salesforce objects. Without field permissions, when you create an order on a mobile device, the order disappears from the visit agenda and no visit is visible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have the Consumer Goods Cloud enabled</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. To add permissions, select the profile type:
    
    - **CGCloud\_User\_Profile\_Standard** or **CGCloud\_User\_Profile** (based on the profile in use)
    - **System Administrator**
3. Go to Field Level Security.
4. From Standard Field-Level Security, for Event, click **View**, and then click **Edit**.
5. For the Events object, for the Type field, select **Read Access** and **Edit Access**.
6. For the Account object, for the Operating hours field, select **Read Access** and **Edit Access.**
7. For the Location object, for the Visitor Address field, select **Read Access** and **Edit Access.**
8. Save your changes.

#### See Also

- [Assign Permission Sets to Consumer Goods Managed Package Users](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_offline_app_permsets.htm&release=264.0.0&type=5 "Give users access to specific features and functions without altering the existing profiles of the users.")