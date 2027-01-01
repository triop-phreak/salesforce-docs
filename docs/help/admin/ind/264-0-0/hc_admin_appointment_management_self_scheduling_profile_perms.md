---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddbc13d903c2fc71776637f7ae84c3fa88ac8137e0ea4b544b82703e047b5ea4
title: Create a Profile and Assign Permissions to Authenticated Users for Self-Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_self_scheduling_profile_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_profile_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be6deaf1fbc0ca7a6dbfd1421857836bd3644e47d315b890bbbe3c7d8ba52226
description: Give authenticated users access to the permissions, objects, and fields required to schedule their own appointments.
products:
  - Health
release: "264"
---
# Create a Profile and Assign Permissions to Authenticated Users for Self-Scheduling

Give authenticated users access to the permissions, objects, and fields required to schedule their own appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d182613e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182613e66 ">To assign permission sets and object access to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182613e66 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182613e66 ">To access Health Cloud objects for site users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182613e66 ">Health Cloud for Experience Cloud Sites</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d182613e66 ">To administer a Health Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d182613e66 ">HealthCloud for Community</td>

          </tr>
        </tbody>
      </table>

These steps are similar to setting up a Health Cloud Community user.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Clone the Customer Community Plus User or Customer Community User profile.
    
    For details, see [Create or Clone Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&type=5&language=en_US).
3. Enter a descriptive name for the profile, for example Self-Scheduling Customer Community Plus User.
4. Click **Edit**.
5. In the Administrative Permissions section, select **Manage Health Cloud**, and verify that **Select Files from Salesforce** and **Share Files with People in Experience Cloud sites** are selected.
    
    These options aren’t available to the Customer Community User Profile.
6. In the General User Permissions section, select **View Content in Portals**.
    
    This option isn’t available to the Customer Community User Profile.
7. In the Standard Object Permissions section, grant access to these objects.
    
    | Object Name | Basic Access |
    | --- | --- |
    | Accounts | Read, Create |
    | Appointment Categories | Read |
    | Appointment Reasons | Read |
    | Appointment Reason Engagement Channel Types | Read |
    | Appointment Topic Time Slots | Read |
    | Asset | Read |
    | Asset Types | Read |
    | Care Provider Facility Specialties | Read |
    | Care Provider Searchable Field | Read |
    | Care Specialties | Read |
    | Care Specialty Taxonomies | Read |
    | Care Taxonomies | Read |
    | Cases | Read, Create, Edit |
    | Code Sets | Read |
    | Contacts | Read |
    | Document Checklist Items | Read |
    | Documents | Read |
    | Engagement Channel Types | Read |
    | Healthcare Diagnoses | Read |
    | Healthcare Facilities | Read |
    | Healthcare Facility Networks | Read |
    | Healthcare Payer Networks | Read |
    | Healthcare Practitioner Facilities | Read, Create, Edit |
    | Healthcare Practitioner Facility Appointments | Read, Create, Edit |
    | Healthcare Procedures | Read |
    | Healthcare Providers | Read |
    | Healthcare Provider NPIs | Read |
    | Healthcare Provider Specialties | Read |
    | Healthcare Provider Taxonomies | Read |
    | Member Plans | Read, Create, Edit |
    | Omni Data Transformation Items | Read |
    | Omni Data Transformations | Read |
    | Omni Electronic Signature Templates | Read |
    | Omni Process Compilations | Read |
    | Omni Process Elements | Read |
    | Omni Process Transient Data | Read |
    | Omni Processes | Read |
    | OmniScript Saved Sessions | Read |
    | Omni UI Cards | Read |
    | Operating Hours | Read |
    | Service Appointment Assets | Read, Create, Edit |
    | Service Appointment Attendees | Read, Create, Edit |
    | Service Appointments | Read, Create, Edit |
    | Service Resources | Read |
    | Service Territories | Read |
    | Solutions | Read |
    | Work Type Asset Types | Read |
    | Work Type Care Specialties | Read |
    | Work Type Code Set Bundles | Read |
    | Work Type Groups | Read |
    | Work Types | Read |
8. Save your changes.
9. On the Profiles page, click the cloned profile.
    
    In the Field-Level Security section, make sure the profile shows Read access for all the fields in objects that you granted access to in the previous step.
    
    For Time Slot, also assign Edit Access.
    
    These options aren’t available to the Customer Community User Profile.
10. In the Enabled Apex Class Access section, click **Edit** and add all Available Apex Classes to Enabled Apex Classes.
11. Save your changes.

#### See Also

- [Share Waitlist Data with Authenticated Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_waitlist_management_share_waitlist_data.htm&release=264.0.0&type=5 "Create a profile or update an existing profile to assign the permissions that portal users require to access Waitlist Management objects and flows. Waitlist Management is only available for authenticated portal users.")