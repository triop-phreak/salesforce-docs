---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1531645caa96d27aa604c5ef919d33454be6e9d209d77c844c8756bb56195ac
title: Create a Dispatcher Profile and User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_create_a_dispatcher_profile_and_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_create_a_dispatcher_profile_and_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08dec895b5f961ceec5b182d3772731436e821567034fd1a55f2ff74da1ae3bd
description: Create a dedicated dispatcher profile and user so that dispatchers can run the callout process. This task is required when you want a separate user to initiate and manage emergency callouts.
products:
  - Energy and Utilities
release: "264"
---
# Create a Dispatcher Profile and User

Create a dedicated dispatcher profile and user so that dispatchers can run the callout process. This task is required when you want a separate user to initiate and manage emergency callouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Energy &amp; Utilities - Growth, Field Service for Energy &amp; Utilities, and Contractors for Energy &amp; Utilities</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d26900e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26900e72 ">To create a dispatcher profile and user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26900e72 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and select **Profiles**.
2. Next to the Standard User profile, click **Clone**.
3. Enter the profile name and click **Save**.
4. On the new profile, click **Edit**.
5. Enable Run Flows access.
6. Save your changes.
7. Create the dispatcher user by using the created profile.
    1. From Setup, in the Quick Find box, enter Users, and select **Users**.
    2. Click **New User**.
    3. Enter the user details.
    4. Select the dispatcher profile that you created for the profile.
    5. Assign these permission sets to the dispatcher user. For instructions, see [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).
        
        - Energy & Utilities Cloud Features
        - Emergency Management Standard Permission Set
        - Field Service Dispatcher License
        - Field Service Dispatcher Permissions
        - FieldServiceDispatcherStandard
    6. Save your changes.
8. Enable custom notifications for the dispatcher profile.
    1. From Setup, in the Quick Find Box, enter Profiles, and select **Profiles**.
    2. Open the dispatcher profile.
    3. Click **Edit**.
    4. Search for custom notifications and select **Send Custom Notifications**.
    5. Save your changes.