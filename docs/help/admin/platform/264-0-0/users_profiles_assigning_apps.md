---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af05a00d62f74d3d453e5179296d06eb8d9c49a1a870b9a646e4eeae049ab4e6
title: View and Edit Assigned Apps in Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_profiles_assigning_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_profiles_assigning_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d4b05f64bb9a46a29c1bb07b213c69e7376e181a77e13a2416b7b7cd0c6832d
description: Assigned app settings specify the apps that users can select in the Lightning Platform app menu.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# View and Edit Assigned Apps in Profiles

Assigned app settings specify the apps that users can select in the Lightning Platform app menu.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Profiles available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40488e107">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40488e107 ">To edit app visibility settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40488e107 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Every profile must have at least one visible app, except profiles associated with Customer Portal users because apps aren’t available to them.

To specify app visibility:

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select a profile.
3. Depending on which user interface you're using, do one of the following:
    - In the enhanced profile user interface, click **Assigned Apps**, and then click **Edit**.
    - In the original profile user interface, click **Edit**, and then scroll to the Custom App Settings section.
4. Select one default app. The default app appears when users log in for the first time.
5. Select **Visible** for any other apps that you want to make visible.
6. Save your changes. In the enhanced profile user interface, if prompted, confirm any additional changes that must be made to keep permissions in alignment from previous changes.

#### See Also

- [Configure Default Settings in Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_using_enhanced_ui.htm&release=264.0.0&type=5 "Configure assigned apps, record types, page layouts, and other default settings in profiles so that assigned users can see the data and apps required to complete their work.")
- [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&release=264.0.0&type=5 "Profiles define default settings for users. When you create users, you assign a profile to each one.")