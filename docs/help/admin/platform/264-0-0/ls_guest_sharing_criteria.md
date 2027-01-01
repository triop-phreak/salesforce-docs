---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38b0572ddc98f4ecaf380d38570416d7b12cb74929ad198d61a8a8b3d77486ba
title: Create Sharing Rules for Guest Users Who Schedule Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_guest_sharing_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_guest_sharing_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c4a42bc96dbb257255a617a78bcfab93e081cd684e06f79c432edfc59377a5c
description: Create criteria-based record-sharing rules to control which records are exposed to your guest users.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create Sharing Rules for Guest Users Who Schedule Appointments

Create criteria-based record-sharing rules to control which records are exposed to your guest users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note Operating Hours, Service Resource, Service Territory, Work Type, and Work Type Group require at least one sharing rule each. Without at least one sharing rule per object, unauthenticated users can’t access the records required for the Inbound New Guest Appointment flow.

1. From Setup, in the Quick Find box, enter Sharing, then select **Sharing Settings**.
2. Under Service Resource Sharing Rules, click **New**.
3. Enter a label for the rule.
    
    ![Sharing Rule setup screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_guest_sharing.png)
4. Select **Guest user access, based on criteria** (1).
5. Define the criteria for your guest record-sharing rule (2).
6. From the **Share with** dropdown list, select your guest user (3).
7. Set Access Level to **Read Only** (4), and then click **Save**.
8. Repeat these steps for Operating Hours, Service Territory, Work Type, and Work Type Group sharing rules.

#### See Also

- [Grant Guest Users Required User and Object Permissions](https://help.salesforce.com/s/articleView?id=platform.ls_guest_user_permissions.htm&release=264.0.0&type=5 "To schedule appointments, guest users need certain user and object permissions. You can grant these permissions to guest users through the guest user profile for your Experience Cloud site.")