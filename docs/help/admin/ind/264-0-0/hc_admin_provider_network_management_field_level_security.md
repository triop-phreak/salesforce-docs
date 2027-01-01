---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a7b0027bc7f057b3fde8c033eb9938293332459091e8bd3810ba4e387f2fe76
title: Configure Field Level Security for Provider Network Management Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34238dd437980932779aa41df8036195dea57538dce4832fe78d1c3883148f95
description: Enable field level security on a profile-by-profile basis to restrict your users from viewing or editing specific fields. Give appropriate access permissions on standard and custom fields for the Network Express Community User and System Administrator profiles to help your users handle the provider enrollment process without issues.
products:
  - Health
release: "264"
---
# Configure Field Level Security for Provider Network Management Profiles

Enable field level security on a profile-by-profile basis to restrict your users from viewing or editing specific fields. Give appropriate access permissions on standard and custom fields for the Network Express Community User and System Administrator profiles to help your users handle the provider enrollment process without issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48343e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48343e66 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48343e66 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

**Prerequisite**: [Create a User Profile for Your Provider Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_add_site_user_profile.htm&release=264.0.0&type=5 "Create a user profile for your Provider Experience Cloud site and assign the required permissions to that profile. Use this profile to manage the site membership. All site members can then log in to the site and complete the credentialing process.")

1. From Setup, go to Profiles.
2. Select the Network Express Community User profile that you configured and go to the Field-Level Security section.
3. Under Standard Field-Level Security, click **View** next to **Person Employment**, and then click **Edit**.
4. Set Read access for all fields.
5. Save your changes and then click **Back to Profile**.
6. Under Standard Field-Level Security, click **View** next to **Insurance Policy**, and then click **Edit**.
7. Set Read access for all fields, save your changes, and then click **Back to Profile**.
8. Go back to the Profiles page, select the System Administrator profile and go to the Field-Level Security section.
9. Under Standard Field-Level Security, set Edit access for all fields in the Person Employment and Insurance Policy objects, and then click **Back to Profile**.
10. Under Standard Field-Level Security, click **View** next to **Lead**, and then click **Edit** next to the Lead object.
11. Set Read access for the **Fax** field, save your changes.

#### See Also

- [_Salesforce Help_: Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?language=en_US&id=sf.users_fields_fls.htm)