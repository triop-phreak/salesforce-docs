---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 134ee15160156fbb9b85b4736de402ae22e56ed389d13b8c93e12bf29dfd3110
title: Add Members to the Provider Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_add_site_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_add_site_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: baa695495d4a93e18567d13fa790378d2ab8087cb9755bf33f5c93329d138b1e
description: Use profiles and permission sets to manage the membership of your Experience Cloud site for providers. By adding permissions and the Network Express Community User profile to the site, all users assigned with the profile and permissions become members of the site and gain access to it. Site members can then log in and access the site's authenticated pages to complete the credentialing process.
products:
  - Health
release: "264"
---
# Add Members to the Provider Experience Cloud Site

Use profiles and permission sets to manage the membership of your Experience Cloud site for providers. By adding permissions and the Network Express Community User profile to the site, all users assigned with the profile and permissions become members of the site and gain access to it. Site members can then log in and access the site's authenticated pages to complete the credentialing process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and
                Health Cloud for Experience Cloud Sites</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201363e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201363e66 ">To add members to an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201363e66 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

**Prerequisite**: [Create a User Profile for Your Provider Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_add_site_user_profile.htm&release=264.0.0&type=5 "Create a user profile for your Provider Experience Cloud site and assign the required permissions to that profile. Use this profile to manage the site membership. All site members can then log in to the site and complete the credentialing process.")

1. From Setup, under Digital Experiences, click **All Sites**.
2. Click **Workspaces** next to your experience cloud site for providers.
3. Go to Administration and select **Members**.
4. In the Select Profiles section, select **All** from the Search dropdown.
5. Move the Network Express Community User profile to Selected Profiles.
6. In the Select Permission Sets section, move the followings permission sets to Selected Permission Sets:
    - Health Cloud Admin
    - Health Cloud Api
    - Health Cloud Limited
    - Health Cloud Standard
7. Save your changes.

#### See Also

- [_Salesforce Help_: Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&type=5&language=en_US)