---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d35c71b34da256eaba97911af316028e7c333d6f256055c69f24450ba9472ab
title: Create a Customer User Profile for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_experience_cloud_customer_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_customer_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 635951b173078e0746489e9771bd9963a0a6d396e64deaa00719891906b8f6e5
description: A manufacturer can create a customer portal by using Experience Cloud to help customers track the activities related to their assets, warranties, and so on. Create a user profile so that customers can log in to your portal and access information, resolve problems through self-service features, manage account and contact participants, and track the major milestones in the lifecycle of their assets.
products:
  - Manufacturing
release: "264"
---
# Create a Customer User Profile for Manufacturing

A manufacturer can create a customer portal by using Experience Cloud to help customers track the activities related to their assets, warranties, and so on. Create a user profile so that customers can log in to your portal and access information, resolve problems through self-service features, manage account and contact participants, and track the major milestones in the lifecycle of their assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94613e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94613e66 ">To create user profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94613e66 ">
              <p>Manage External Users</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Profiles and Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure you have the Customer Community Plus license for Experience Cloud added to your org. See [Customer Portal User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_customerportal.htm&type=5&language=en_US).

1. Create a user profile.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **User Profiles**.
    2. Clone the Customer Community Plus User profile.
    3. Enter a name and save the user profile.
    4. Review the user permissions, tab settings, and object permissions. Edit access as required.
2. Create a customer.
    1. Open the contact record of the contact that you want to enable as a customer user.
    2. Click ![Quick Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/quick_action.png), and select **Enable Customer User**.
3. Create a user.
    1. From Setup, in the Quick Find box, enter Users, and select **Users**.
    2. Click **New User**.
    3. Provide the details of the user.
        
         
        | Field | Description |
        | --- | --- |
        | Email | Email address that the welcome email with the login credentials is to be sent to. |
        | Role | Some community licenses, such as Customer Community Plus and Partner Community, require roles associated with an external user record. |
        | User License | Select Customer Community Plus. |
        | Profile | Name of the cloned user profile. |
    4. To activate the user, select **Active**.
    5. Select **Generate new password and notify user immediately**.
    6. Save your changes.
4. Assign permission set licenses and permission sets to the user.
    1. In Setup, on the User page of the new user, go to Permission Set License Assignments, and click **Edit Assignments**.
    2. For the required permission set licenses, select **Enabled**, and save your changes.
    3. To assign permission sets, go to Permission Set Assignments, click **Edit Assignments**.
    4. Move the desired permission sets to the Selected list, and save your changes.
5. Create an Experience Cloud site and assign the partner user profile as a member.
    
    See [Create an Experience Cloud Site with the Manufacturing Template](https://help.salesforce.com/s/articleView?id=ind.sa_admin_mfgcomenable_task.htm&release=264.0.0&type=5 "Create an Experience Cloud site to connect with and collaborate with your partners and customers. To quickly build a site, use the predefined Manufacturing template that includes the Manufacturing objects and features. You can also create a site from scratch or by using another template and adding the Manufacturing objects to the site.").
6. Create a sharing set to control record access for the objects that are related with an account or contact that matches the user’s account or contact.
    
    For example, to help partners work on the cases assigned to them, set up the access as User = Account, Target Case = Related Account, and Access Level = Read/Write. See [Object and Record Sharing with External Users for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_sharing.htm&release=264.0.0&type=5 "Ensure that the external users who use the Experience Cloud site get the right access to the relevant records and that they can view only the information that you want to share with them. You can control sharing access at the level of objects, fields, and records.")

The Contact that you enabled as a customer gets a welcome email with a link to the portal and their username. When the customer user logs in to the Experience Cloud site that you created, they can see the objects and records that you provided them access to.