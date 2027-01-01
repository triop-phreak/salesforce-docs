---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 008c9e33207811c54bbe0133d08aa5e477af6263596d913d7efdacd2e9f80c45
title: Create Employee Users for the Employee Services Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_portal_create_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_portal_create_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a350c1437c56f1f4d63deb7e58f2c60e42170e72497974f1f1c7a01cd0f40023
description: Create the employee users who sign in to the Employee Services portal site, using either the Unified Employee License or the Customer Community Plus license.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create Employee Users for the Employee Services Portal

Create the employee users who sign in to the Employee Services portal site, using either the Unified Employee License or the Customer Community Plus license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Create Users with the Unified Employee License

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note We recommend the Unified Employee License for all portal users, regardless of which template your site uses. To move your existing Customer Community Plus users, see [Migrate Customer Community Plus Users to Unified Employee License](https://help.salesforce.com/s/articleView?id=service.it_srvcs_ccp_to_uel_migration.htm&release=264.0.0&type=5 "Migrate your existing employee users in IT Service from Customer Community Plus (CCP) licenses to the Unified Employee License (UEL) in a single bulk operation. Run the UEL migration tool from Setup to standardize on a single licensing model and establish employees as standard Salesforce users.").

Follow the steps in [Set Up Employees for IT Services](https://help.salesforce.com/s/articleView?id=service.it_srvcs_create_emp_users.htm&release=264.0.0&type=5 "To provide a seamless service experience, you must create Employee records using the appropriate licenses and assign the necessary privileges to ensure they have the right level of access and support.") to create your employee users with the Unified Employee License and add them as members of your portal site.

## Create Users with the Customer Community Plus License

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76159e134">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76159e134 ">To create user profiles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76159e134 ">
                <p>Manage External Users</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Manage Profiles and Permission Sets</p>
              </td>

            </tr>
          </tbody>
        </table>

Create new employee users with the Customer Community Plus license as follows, and [migrate to the Unified Employee License](https://help.salesforce.com/s/articleView?id=service.it_srvcs_ccp_to_uel_migration.htm&release=264.0.0&type=5 "Migrate your existing employee users in IT Service from Customer Community Plus (CCP) licenses to the Unified Employee License (UEL) in a single bulk operation. Run the UEL migration tool from Setup to standardize on a single licensing model and establish employees as standard Salesforce users.") when you're ready.

1. Create a user profile.
    1. From Setup, in the Quick Find box, enter Profiles, then select **Profiles**.
    2. Find the Customer Community Plus User profile and clone it.
    3. Enter a name for the new profile, such as Employee Customer Profile.
    4. Save your changes.
    5. In the new profile, find Standard Object Permissions and select **Read** and **View All Fields** access for the Knowledge object.
        
        These permissions make sure employees can see knowledge articles in the Agentic Center.
2. Create an employee.
    1. From the App Launcher, find and select **Employees**.
    2. Click **New**, add the employee details, and click **OK**.
    3. On the employee's person account record page, from Quick Actions, select **Enable Customer User**.
3. Configure user details.
    1. On the setup page for the user, set the User License to Customer Community Plus.
    2. In the Profile field, select the profile you created earlier.
    3. Save your changes.
4. Assign permission sets to the user.
    1. On the setup page for the user, under Permission Set Assignments, click **Edit Assignments**.
    2. Move the required permission sets to the Selected list, and save your changes.
        
        See [Set Up Permission Sets and Access for the Employee Services Portal](https://help.salesforce.com/s/articleView?id=service.it_srvcs_portal_permissions.htm&release=264.0.0&type=5 "Before you set up your Employee Services portal site, enable the org-level features the portal depends on. Then assign employees a license and the permission sets that give them access to the IT service records and features they need.").
5. Make the employee user profile a member of the Employee Services portal you created.
    1. From Setup, in the Quick Find box, enter Sites, and select **All Sites** under Digital Experiences.
    2. Find your site and under the Action tab, click **Workspaces**.
    3. Click **Administration**, and then click **Members**.
    4. Under Select Profiles, switch to **All** from the Search drop-down menu.
    5. Add the profile you created earlier for the Employee Services portal to the Selected Profiles list.
    6. Save your changes.
    7. Click **Settings**.
    8. Activate the site.

The employee receives a login link and username information in the email you provided. They can create a new password and log in to the portal by using their credentials.