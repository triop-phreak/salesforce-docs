---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 762a5ca88578beb6ca9e3385eaccdb69de4dde7ecbd44fc1271f12a1faf4235c
title: Give Users Visibility into Salesforce My Trust Center Without a Full License
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mytrust_visibility_unified_employee.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mytrust_visibility_unified_employee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ab8f138cc16af48ab498b6700f88a623cebc1030ef4d7c78cc1ebd76b28b895
description: To give users view-only access to a tenant in Salesforce My Trust Center without a full license, assign them the Unified Employee license. Users with this license can view Salesforce My Trust Center for the tenant but can't access Salesforce itself.
products:
  - Cross Cloud
release: "264"
---
# Give Users Visibility into Salesforce My Trust Center Without a Full License

To give users view-only access to a tenant in Salesforce My Trust Center without a full license, assign them the Unified Employee license. Users with this license can view Salesforce My Trust Center for the tenant but can't access Salesforce itself.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2165e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2165e72 ">To create, clone, edit, and delete profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2165e72 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2165e72 ">To manage users and assign licenses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2165e72 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2165e72 ">To add members to an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2165e72 ">Be a member of the site AND Create and Set Up Experiences OR Be a member of the
              site AND View Setup and Configuration AND an experience admin, publisher, or builder
              in that site</td>

          </tr>
        </tbody>
      </table>

Users with a Unified Employee license can't log in to a Salesforce tenant directly (for example, to Lightning Experience). Instead, they access the tenant only through Experience Cloud sites or specific integrations, such as Slack. If a user with this license isn't a member of a site, they have no access to the tenant. Because the license follows the [external org-wide default sharing model](https://help.salesforce.com/s/articleView?id=platform.security_owd_external.htm&language=en_US&type=5), which is more restrictive than the [internal org-wide sharing default](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&language=en_US&type=5), it's a good fit for users who need only view access to My Trust Center.

1. Create a custom profile for My Trust Center visibility.
    
    Create or clone a profile that uses the Unified Employee license, such as the Unified Employee profile. Name the profile My Trust Center Visibility, and configure security restrictions, such as Login IP Ranges and Login Hours, to block interactive logins. See [Create a Custom Profile for Salesforce My Trust Center Visibility](https://help.salesforce.com/s/articleView?id=xcloud.create_custom_profile_for_salesforce_my_trust_center_visibility.htm&release=264.0.0&type=5 "Prevent interactive UI logins and direct API connections to your Salesforce org by configuring profile-level IP restrictions and login hours for users assigned to the Unified Employee license.").
2. Assign the license and custom profile. Follow the applicable steps in [Assign the Unified Employee License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_salesforce_UEL_assign.htm&type=5&language=en_US), and assign your My Trust Center custom profile to the user.
    
    If you don't assign the custom profile, users can't access any tenant information in My Trust Center.

If you don't have the Unified Employee license or need more, contact your Salesforce Account Executive.

- **[Create a Custom Profile for Salesforce My Trust Center Visibility](https://help.salesforce.com/s/articleView?id=xcloud.create_custom_profile_for_salesforce_my_trust_center_visibility.htm&release=264.0.0&type=5)**  
    Prevent interactive UI logins and direct API connections to your Salesforce org by configuring profile-level IP restrictions and login hours for users assigned to the Unified Employee license.

#### See Also

- [Unified Employee License Details](https://help.salesforce.com/s/articleView?id=platform.users_license_types_salesforce_unified_employee.htm&type=5&language=en_US)
- [Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&type=5&language=en_US)