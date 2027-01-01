---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f01434e1f8849ab7e0d6b4cceda139e260d52927fa8d1cf333de52b34336fc1
title: Create a Partner User Profile for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_experience_cloud_partner_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_partner_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36b2fc1d52258fba0f26d4f69ccb13c0686ffafce9b6716b68bc127eb024f050
description: A manufacturer can create a partner portal by using Experience Cloud and collaborate with partners, distributors, and suppliers on sales agreements, forecasts, rebate programs, and so on. Partners can log in to the portal, track information about orders, work orders, and warranties. They can also get visibility into the activities related to their assets, leads, and opportunities.
products:
  - Manufacturing
release: "264"
---
# Create a Partner User Profile for Manufacturing

A manufacturer can create a partner portal by using Experience Cloud and collaborate with partners, distributors, and suppliers on sales agreements, forecasts, rebate programs, and so on. Partners can log in to the portal, track information about orders, work orders, and warranties. They can also get visibility into the activities related to their assets, leads, and opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67637e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67637e66 ">To create user profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67637e66 ">
              <p>Manage External Users</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Profiles and Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that you have the Partner Community license for Experience Cloud added to your org. See [Partner Portal User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_partnerportal.htm&type=5&language=en_US).

1. Create a user profile.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **User Profiles**.
    2. Clone the Partner Community User profile.
    3. Enter a name for the new user profile, and save your changes.
    4. Change the user permissions, tab settings, and object permissions as needed.
2. Add a partner account.
    1. Open the account record of the account that you want to enable as a partner.
    2. Click ![Quick Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/quick_action.png), and select **Enable as Partner**.
    3. Open the contact record of the contact that you want to enable as a partner user.
    4. Click ![Quick Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/quick_action.png), and select **Enable Partner User.**
3. Add user details.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Provide the details of the user.
        
         
        | Field | Description |
        | --- | --- |
        | Email | Email address that the welcome email with login credentials is to be sent to. |
        | Role | Some community licenses, such as Customer Community Plus and Partner Community, require a role to be assigned to external users. |
        | User License | Select Partner Community. |
        | Profile | Enter the name of the cloned user profile. |
    3. To activate the user, select **Active**.
    4. Select **Generate new password and notify user immediately**.
    5. Save your changes.
4. Add permissions.
    1. In Setup, on the User page of the new user, go to Permission Set License Assignments, and click **Edit Assignments**.
    2. For the required permission set licenses, select **Enabled**, and save your changes.
    3. In Permission Set Assignments, click **Edit Assignments**.
    4. Move the required permission sets to the Selected list, and save your changes.
5. Create an Experience Cloud site and assign the partner user profile as a member.
    
    See [Create an Experience Cloud Site with the Manufacturing Template](https://help.salesforce.com/s/articleView?id=ind.sa_admin_mfgcomenable_task.htm&release=264.0.0&type=5 "Create an Experience Cloud site to connect with and collaborate with your partners and customers. To quickly build a site, use the predefined Manufacturing template that includes the Manufacturing objects and features. You can also create a site from scratch or by using another template and adding the Manufacturing objects to the site.").
6. Create a sharing set to control record access for objects that are related with an account or contact that matches the user’s account or contact.
    
    For example, to help partners work on the cases assigned to them, you can set up the access as User = Account, Target Case = Related Account, and Access Level = Read/Write. See [Object and Record Sharing with External Users for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_sharing.htm&release=264.0.0&type=5 "Ensure that the external users who use the Experience Cloud site get the right access to the relevant records and that they can view only the information that you want to share with them. You can control sharing access at the level of objects, fields, and records.")

When the partner user logs in to the Experience Cloud site, they can see the objects and records that you provided them access to.