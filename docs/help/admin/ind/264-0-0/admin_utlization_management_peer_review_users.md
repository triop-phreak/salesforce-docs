---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f990eec5e2f4950776fa5439a4faea3a27814ff98e869730f1bdf5efae47c197
title: Create Users and Assign Permissions for Peer-to-Peer Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_utlization_management_peer_review_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_peer_review_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a49eea615e09789c3455b491b202740216372937428b1dee736ae4660e0a6c99
description: Create user records for each medical director and nurse in your organization, then assign them the required permissions to schedule and conduct peer-to-peer reviews.
products:
  - Health
release: "264"
---
# Create Users and Assign Permissions for Peer-to-Peer Scheduling

Create user records for each medical director and nurse in your organization, then assign them the required permissions to schedule and conduct peer-to-peer reviews.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the
                Lightning Scheduler Add-On license</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51357e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51357e66 ">To create users and assign permissions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51357e66 ">Manage Health Cloud</td>

          </tr>
        </tbody>
      </table>

1. Add medical directors and nurses as users in the org.
2. Create a permission set with the Salesforce Scheduler permission set license.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **New**.
    3. Enter a label, API name, and description for your permission set. For example, enter Salesforce Scheduler Resource.
    4. For License, select **Salesforce Scheduler**, and then click **Save**.
    5. On the permission set overview page, under System, click **System Permissions**.
    6. Click **Edit**.
    7. Enable the **Let a user be included in appointments in Salesforce Scheduler** permission.
    8. Save your work.
    9. In the Permission Changes Confirmation dialog, click **Save**.
3. Assign the Salesforce Scheduler permission set to the users you created for medical directors or nurses. Assigning the permission set automatically assigns the associated permission set license.
    1. On the Salesforce Scheduler permission set overview page, click **Manage Assignments**, and then click **Add Assignments**.
    2. Select the users, then click **Assign**.
    3. Click **Done**.