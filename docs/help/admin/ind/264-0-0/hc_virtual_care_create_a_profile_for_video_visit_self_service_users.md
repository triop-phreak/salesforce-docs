---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bab5f007f8896fe6beae719febe6b46ed54a6e6dbe0bbb230a58a38c76b5418
title: Create a Profile for Video Visit Self-Service Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_virtual_care_create_a_profile_for_video_visit_self_service_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_virtual_care_create_a_profile_for_video_visit_self_service_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7243925dce0f902a942ddea411c918994e7181dbafbebb81a44f4f3029e86a8a
description: Create a profile for your Experience Cloud site users to schedule video visits.
products:
  - Health
release: "264"
---
# Create a Profile for Video Visit Self-Service Users

Create a profile for your Experience Cloud site users to schedule video visits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the
                Customer Community or Customer Community Plus user license</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d232344e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232344e66 ">To access Health Cloud objects on an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232344e66 ">Health Cloud for Experience Cloud Sites permission set license</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232344e66 "> To administer a Health Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232344e66 ">HealthCloud For Community permission set license</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click **Clone** next to the **Customer Community Plus User**.
    
    For the Customer Community User, clone the Customer Community User Profile.
3. Enter a name for the profile and click **Save**.
4. **Edit** the cloned profile.
5. In the Administrative Permissions section, select **Manage Health Cloud** and verify **Select Files from Salesforce** and **Share Files with People in Experience Cloud Sites** are selected.
    
    These options aren’t available to the Customer Community User Profile.
6. In the General User Permissions section, select **View Content in Portals**.
    
    This option isn’t available to the Customer Community User Profile.
7. Grant the user the following Standard Object Permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Object Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Basic Access</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Accounts</td><td class="slds-cell-wrap" style="vertical-align:top;">Read, Create</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Appointment Reasons</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Appointment Reason Engagement Channel Types</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Appointment Topic Time Slots</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Care Provider Facility Specialties</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Care Provider Searchable Field</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Care Specialties</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Care Specialty Taxonomies</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Care Taxonomies</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Cases</td><td class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Code Sets</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Contacts</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Documents</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Document Checklist Items</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Engagement Channel Types</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Diagnoses</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Facilities</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Facility Networks</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Payer Networks</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Practitioner Facilities</td><td class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Practitioner Facility Appointments</td><td class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Procedures</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Providers</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Provider NPIs</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Provider Specialties</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Healthcare Provider Taxonomies</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Member Plans</td><td class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Omni Data Transformations</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Omni Data Transformation Items</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Omni Electronic Signature Templates</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Omni Processes</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Omni Process Compilations</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Omni Process Elements</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Omni Process Transient Data</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">OmniScript Saved Sessions</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Omni UI Cards</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Operating Hours</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Service Appointments</td><td class="slds-cell-wrap" style="vertical-align:top;">Read, Create, Edit</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Service Resources</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Service Territories</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Solutions</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Work Types</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Work Type Care Specialties</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Work Type Code Set Bundles</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Work Type Groups</td><td class="slds-cell-wrap" style="vertical-align:top;">Read</td></tr></tbody></table>

1. For Custom Object Permissions, grant the user Read access to Data Mapper Bulk Data.
2. Save your changes.
3. In the Field-Level Security ection for the cloned profile, ensure that all fields for the objects listed in the preceding table have **Read Access**. For the Time Slot object, also assign **Edit Access**.
    
    This option isn’t available to the Customer Community User Profile.
4. In the Enabled Apex Class Access section for the cloned profile, click **Edit** and add all Available Apex Classes to the Enabled Apex Classes list.
5. Save your changes.
6. Navigate to the Administration Workspace for your Experience Clud site and add the cloned profile.
    1. In Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
    2. Select **Workspaces** next to the patient’s Experience site.
    3. Click the Administration tile.
    4. Click **Members**.
    5. Under Select Profiles, select **All** or **Customers** in the Search field, and then add the cloned profile and the System Administrator profile to the Selected Profiles list.
    6. Save your changes.