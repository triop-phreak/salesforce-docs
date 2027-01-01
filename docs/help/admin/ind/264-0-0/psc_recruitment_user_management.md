---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c86f59be85dd6c8778872c8c2564680d516bbfd4fb8f10923c4e91b802be0d11
title: Manage Users for Talent Recruitment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_user_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_user_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a266a079a7fc514a31ea15a90c224b110be6e492ac7764013985a99eb2116964
description: Create the required roles, profiles, and user records for recruiters and HR specialists, hiring managers, and interviewers. Give users the permissions they need to complete their recruiting and hiring tasks.
products:
  - Public Sector
release: "264"
---
# Manage Users for Talent Recruitment Management

Create the required roles, profiles, and user records for recruiters and HR specialists, hiring managers, and interviewers. Give users the permissions they need to complete their recruiting and hiring tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Assign a Role to the Admin User

To create other users, the admin must have a role. Create and assign a role to the admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82216e87">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e87 ">To create, edit, and delete roles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e87 ">Manage Roles</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Roles, and then, under Users, select **Roles**.
2. Click **Set Up Roles**.
3. Under your organization’s name, click **Add Role**.
4. Enter a label, such as Admin. Press Tab to populate the role name.
5. Save your changes.
6. Assign the role to the admin.
    1. Click **Assign Users to Role**.
    2. Under Available Users, for Search, select **All Users**.
    3. Select the admin username, and then click **Add**.
    4. Save your changes.

## Create Roles for Talent Recruitment Management Users

Create roles for HR specialists and recruiters, hiring managers, and interviewers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82216e225">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e225 ">To create, edit, and delete roles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e225 ">Manage Roles</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Roles, and then, under Users, select **Roles**.
2. Click **Set Up Roles**.
3. Expand the Admin role and click **Add Role**.
4. Enter a label, such as HR Specialist. Press Tab to populate the role name.
5. Save your changes.
6. Repeat the step to create the roles for hiring managers and interviewers. Add the role for interviewers under the role for hiring managers in the hierarchy.

## Create a User Profile for Recruiters and HR Specialists

Clone and customize the Standard User profile for recruiters and HR specialists to give them access to the required features and objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82216e323">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e323 ">To create profiles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e323 ">Manage Profiles and Permission Sets</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note

Salesforce offers two ways to work with profiles: the enhanced profile user interface and the original profile user interface. You can switch between the two in Setup. Search for and select **User Management Settings**, and then turn **Enhanced Profile User Interface** on or off as needed. These instructions assume you're working with the enhanced profile user interface.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Next to the Standard User profile, click **Clone**.
3. Enter a name for the profile, such as HR User, and save your changes.
4. Select **Object Settings**.
    1. Set object permissions based on your needs, using the table as a guide.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong class="uicontrol">Object</strong></td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong class="uicontrol">Permissions</strong></td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Assessments</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Assessment Questions</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Assessment Question Assignments</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Assessment Question Configs</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Assessment Question Responses</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Assessment Question Sets</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Assessment Question Set Configs</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Assessment Question Versions</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Process Assessment Question Versions</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Script Configurations</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr></tbody></table>
    2. Click an object’s name to view its settings page, and then click **Edit**.
    3. In the Object Permissions section, turn on the required permissions.
    4. Save your changes.
5. Assign the person account record type to the profile.
    1. On the Object Settings page, click **Accounts**, and then click **Edit**.
    2. In the Account: Record Types and Page Layout Assignments section, set Person Account as an assigned record type.
    3. Save your changes.

## Add Recruiter and HR Specialist Users

Add recruiters and HR specialists as users to enable them to manage talent recruitment and hiring in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82216e608">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e608 ">To create users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e608 ">Manage Internal Users</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click **New User**.
3. Enter the user’s name and email address and a unique username in the form of an email address. By default, the username is the same as the email address.
4. For Role, select **HR Specialist**.
5. For User License, select **Salesforce**.
6. For Profile, select **HR User**.
7. Select **Generate new password and notify user immediately** to have the user’s login name and a verification link emailed to the new user.
8. Save your changes.
9. Hover over **Permission Set Assignments**, and then click **Edit Assignments**.
10. Move these permission sets from the Available Permission Sets list to the Enabled Permission Sets list.
    
    - Action Plans
    - Compliant Data Sharing User
    - Criteria-Based Search and Filter
    - Document Checklist
    - Dynamic Assessment Access
    - Industries Assessment
    - OmniStudio User
    - Talent Recruitment Management Specialist Access
    
    Alternatively, assign the user the Talent\_Recruitment\_Management\_Specialist permission set group to assign them the required permission sets.
    
    See [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.") and [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.").
11. Save your changes.

## Create a User Profile for Employees

Clone and customize the Standard Platform User profile to grant employees access to required objects and data on the employee site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82216e802">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e802 ">To create profiles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e802 ">Manage Profiles and Permission Sets</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note

Salesforce offers two ways to work with profiles: the enhanced profile user interface and the original profile user interface. You can switch between the two in Setup. Search for and select **User Management Settings**, and then turn **Enhanced Profile User Interface** on or off as needed. These instructions assume you're working with the enhanced profile user interface.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Next to the Standard Platform User profile, click **Clone**.
3. Enter a name for the profile, such as Employee User, and save your changes.
4. Click **Edit**.
5. In the Field-Level Security section, next to the Assessment object, click **View**.
6. Click **Edit**.
7. For all the fields, enable **Read Access**, and save your changes.
8. Similarly, enable Read Access for all the fields on the Assessment Question Response object.

## Create Employee Site Users

To provide employees access to your Employee site for Talent Recruitment Management, make them standard platform users and assign them the Salesforce Platform license and the cloned Standard Platform User profile. Depending on their responsibilities in the recruitment process, assign them the appropriate role.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82216e936">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e936 ">To create or edit Salesforce Platform users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e936 ">Manage Users</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, find and select **Users**
2. Click **New User**.
3. Enter the user’s name and email address and a unique username in the form of an email address. By default, the username is the same as the email address.
4. Select **Salesforce Platform** as the user license. The user license determines which profiles are available for the user.
5. Select the user profile that you cloned, Employee User.
6. Select an appropriate role. For example, Hiring Manager, Interviewer.
7. If necessary, change the system-generated nickname for the user. The nickname is the user’s display name in an Experience Cloud site.
8. To ensure that the user doesn’t receive a password until you activate your Experience Cloud site, deselect **Generate new password and notify user immediately**.
9. Save your changes.

## Assign Permissions to Hiring Managers and Interviewers

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82216e1049">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e1049 ">To create or edit Salesforce Platform users:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e1049 ">Manage Users</td>

            </tr>
          </tbody>
        </table>

1. Assign these permission sets to hiring managers.
    
    - Action Plans
    - Criteria-Based Search and Filter for Experience Cloud
    - Document Checklist
    - Dynamic Assessment Access
    - Industries Assessment
    - Industries Visit
    - OmniStudio User
    - Talent Recruitment Management Hiring Manager Access
    
    Alternatively, assign them the Talent\_Recruitment\_Management\_Hiring\_Manager permission set group to assign them the required permission sets.
2. Assign these permission sets to interviewers.
    
    - Action Plans
    - Criteria-Based Search and Filter for Experience Cloud
    - Document Checklist
    - Dynamic Assessment Access
    - Industries Assessment
    - Industries Visit
    - OmniStudio User
    - Talent Recruitment Management Employee Access
    
    Alternatively, assign them the Talent\_Recruitment\_Management\_Employee permission set group to assign them the required permission sets.

See [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.") and [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.").

## Create a User Profile for Applicants

Clone and customize the Customer Community Plus User profile for applicants to give them access to the required features and objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82216e1199">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e1199 ">To create profiles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82216e1199 ">Manage Profiles and Permission Sets</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note

Salesforce offers two ways to work with profiles: the enhanced profile user interface and the original profile user interface. You can switch between the two in Setup. Search for and select **User Management Settings**, and then turn **Enhanced Profile User Interface** on or off as needed. These instructions assume you're working with the enhanced profile user interface.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Next to the Customer Community Plus User profile, click **Clone**.
3. Enter a name for the profile, such as Applicant User, and save your changes.
4. Select **System Permissions** and then click **Edit**.
5. Select **Enables consumers and partners to execute Omniscripts, DRs, Cards through a Community or off platform**.
6. Save your changes.
7. Select **Object Settings**.
    1. Set object permissions based on your needs, using the table as a guide.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong class="uicontrol">Object</strong></td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong class="uicontrol">Permissions</strong></td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Accounts</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Communication Subscription</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Communication Subscription Channel Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Communication Subscription Consent</td><td class="slds-cell-wrap" style="vertical-align:top;">Read, Edit</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Contacts</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Contact Point Email</td><td class="slds-cell-wrap" style="vertical-align:top;">Read, Edit</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Document Checklist Items</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit, Delete</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Engagement Channel Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Data Transformation Items</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Data Transformations</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Electronic Signature Templates</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Processes</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Process Compilations</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Process Elements</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Process Transient Data</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni Script Configurations</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">OmniScript Saved Sessions</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit, Delete</td></tr><tr class=""><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Omni UI Cards</td><td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr></tbody></table>
    2. Click an object’s name to view its settings page, and then click **Edit**.
    3. In the Object Permissions section, turn on the required permissions.
    4. Save your changes.
8. Assign the person account record type to the profile.
    1. On the Object Settings page, click **Accounts**, and then click **Edit**.
    2. In the Account: Record Types and Page Layout Assignments section, set Person Account as an assigned record type.
    3. Save your changes.