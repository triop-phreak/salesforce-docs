---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6b3b4fb862a0041be6bee44a5a3cecdd631f0750f21e2fa22ac74fa8984ca6c
title: View and Edit Password Policies in Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_profiles_password_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_profiles_password_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 919cfd37d2ccdd953ef354b953fea8cf186e01d8c55005e2b9021ae922c0797d
description: To ensure that the appropriate level of password security is used for your organization, specify password requirements with Password Policies settings for users assigned to a profile. Profile Password Policies settings override the organization-wide Password Policies for that profile’s users. If you don’t set Password Policies on a profile, the organization-wide Password Policies apply. New profile Password Policies take effect for existing profile users when they reset their passwords.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# View and Edit Password Policies in Profiles

To ensure that the appropriate level of password security is used for your organization, specify password requirements with Password Policies settings for users assigned to a profile. Profile Password Policies settings override the organization-wide Password Policies for that profile’s users. If you don’t set Password Policies on a profile, the organization-wide Password Policies apply. New profile Password Policies take effect for existing profile users when they reset their passwords.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Custom Profiles available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67376e107">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67376e107 ">To edit session and password settings in profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67376e107 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67376e107 ">To set password policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67376e107 ">Manage Password Policies</td>

          </tr>
        </tbody>
      </table>

Changes to the organization-wide Password Policies don’t apply to users of a profile with its own Password Policies.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select a profile.
3. Depending on which user interface you’re using, do one of the following.
    - In the enhanced profile user interface, click **Password Policies**, then click **Edit**.
    - In the original profile user interface, click **Edit**, then scroll to the Password Policies section.
4. Change the values for the profile.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note You can change this setting to an expiration date that is earlier or later than the previous expiration date. To remove an expiration date, select **Never expires**.
5. Click **Save**.

- **[Password Policy Fields in Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_password_policies_ref.htm&release=264.0.0&type=5)**  
    Specify password requirements with Password Policies settings. Understand how each field impacts a profile’s password requirements.