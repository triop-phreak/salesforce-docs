---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a9d1e5eb9fb7b0c0d885a9d23a1cd0af7e13c1a4659928a2dc3e4deb1eb1828
title: Assign Permission Sets to Appointment Users in Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_assign_perm_sets_appt_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_perm_sets_appt_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98a99f47bbbe18ea29e3473cb46c2f5001cff5b4bfcdd7cf49a81b57986598f9
description: After you create permission sets for appointments, assign them to your staff members and learners.
products:
  - Education
release: "264"
---
# Assign Permission Sets to Appointment Users in Education Cloud

After you create permission sets for appointments, assign them to your staff members and learners.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To assign permission sets to appointment users in Education Cloud: | Education Cloud Full Access |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_tip.png)

Tip To see what permission set licenses are available, from Setup, in the Quick Find box, enter Company Setup, and then select **Company Information**.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click a user.
3. In the Permission Set Assignments section, click **Edit Assignments**.
4. Add these permission sets.
    
      
    | Permission set | Description | Recommended Users |
    | --- | --- | --- |
    | Education Cloud Full Access | Give users access to Education Cloud objects and components. | Staff members |
    | Omnistudio User | Give users the ability to schedule appointments. | Staff members |
    | Education Cloud for Experience Cloud Access | Give Experience Cloud users access to Education Cloud. | Learners |
    | [Custom Permission Set for Portal Users](https://help.salesforce.com/s/articleView?id=sfdo.ec_update_portal_user_perms_appt.htm&release=264.0.0&type=5 "Create a permission set that gives portal users read and edit access to the fields that they need to book appointments.") | Give portal users read and edit access to the fields they need to book appointments. | Learners and staff members |
5. Save your changes.