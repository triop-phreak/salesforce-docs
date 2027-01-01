---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 578196397d7d9caa2f668c75590cf3e7ca5ca5c69cc7f27a3fbcbfeaec8e77c9
title: Create Internal and External Users for Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_create_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_create_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0010a148a34f538828b52d8d50d2658e8104968f9a4f19d5c94197293adad815
description: Create users and assign them the Advanced Therapy Management profiles that you created.
products:
  - Life Sciences
release: "264"
---
# Create Internal and External Users for Advanced Therapy Management

Create users and assign them the Advanced Therapy Management profiles that you created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125342e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125342e66 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125342e66 ">
              <p>Multi-Step Scheduling permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Multi-Step Scheduling
                features</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125342e66 ">To create, edit, and delete Life Sciences Cloud data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125342e66 ">Health Cloud Starter perm set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125342e66 ">To create, edit, and delete Health Cloud data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125342e66 ">
              <p>Health Cloud Foundation perm set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Health Cloud</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125342e66 ">To create users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125342e66 "> Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and select **Users**.
2. Click **New User**.
3. Enter the user’s name and email address and a unique username in the form of an email address. By default, the username is the same as the email address.
4. For User License, select **Salesforce**.
5. For Profile, select the profile you created. For example, for treatment center coordinator, select QTC coordinator.
6. Save your changes.

Add another user for the profile that confirms the booking.