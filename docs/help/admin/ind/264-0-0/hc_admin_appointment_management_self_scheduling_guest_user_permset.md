---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89c6e47d005bcddc2fb62d08f45c7291f7efc66ed5fbddbaeb8a799601a45b96
title: Create and Assign a Permission Set for Self-Scheduling Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_self_scheduling_guest_user_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_self_scheduling_guest_user_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b60b582753c3a2d34b246103ff982e5cbd35ab894e40cf5123c258f87b23b501
description: Give guest users additional system and object permissions required for scheduling appointments with Intelligent Appointment Management.
products:
  - Health
release: "264"
---
# Create and Assign a Permission Set for Self-Scheduling Guest Users

Give guest users additional system and object permissions required for scheduling appointments with Intelligent Appointment Management.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40084e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40084e66 ">To create permission sets: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40084e66 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40084e66 ">To assign a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40084e66 ">
              <p>Assign Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
2. Click **New**.
3. For Label, enter Health Cloud Foundation Guest User.
4. For License, select **Health Cloud Platform**.
5. Click **Save**.
6. Click System Permissions, click **Edit**, and then select **Access Record Alerts**, **Discovery Framework Platform User**, **Manage Health Cloud**, **Permission to access Identity Verification**, and **Service Excellence Platform User**.
7. Click **Save**.
8. From the Permission Set Overview, click **Object Settings**, and then set Read access for these objects.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Accounts</td></tr><tr class=""><td class="slds-cell-wrap">Accreditations</td></tr><tr class=""><td class="slds-cell-wrap">Activity Timings</td></tr><tr class=""><td class="slds-cell-wrap">Allergy Intolerances</td></tr><tr class=""><td class="slds-cell-wrap">Appointment Reason Engagement Channel Types</td></tr><tr class=""><td class="slds-cell-wrap">Appointment Reasons</td></tr><tr class=""><td class="slds-cell-wrap">Assets</td></tr><tr class=""><td class="slds-cell-wrap">Asset Types</td></tr><tr class=""><td class="slds-cell-wrap">Assigned Resources</td></tr><tr class=""><td class="slds-cell-wrap">Author Notes</td></tr><tr class=""><td class="slds-cell-wrap">Awards</td></tr><tr class=""><td class="slds-cell-wrap">Board Certifications</td></tr><tr class=""><td class="slds-cell-wrap">Business Licenses</td></tr><tr class=""><td class="slds-cell-wrap">Care Barriers</td></tr><tr class=""><td class="slds-cell-wrap">Care Barrier Types</td></tr><tr class=""><td class="slds-cell-wrap">Care Metric Targets</td></tr><tr class=""><td class="slds-cell-wrap">Care Observation Components</td></tr><tr class=""><td class="slds-cell-wrap">Care Observations</td></tr><tr class=""><td class="slds-cell-wrap">Care Performers</td></tr><tr class=""><td class="slds-cell-wrap">Care Program Healthcare Providers</td></tr><tr class=""><td class="slds-cell-wrap">Care Program Providers</td></tr><tr class=""><td class="slds-cell-wrap">Care Provider Adverse Actions</td></tr><tr class=""><td class="slds-cell-wrap">Care Provider Facility Specialties</td></tr><tr class=""><td class="slds-cell-wrap">Care Registered Devices</td></tr><tr class=""><td class="slds-cell-wrap">Care Services</td></tr><tr class=""><td class="slds-cell-wrap">Care Specialties</td></tr><tr class=""><td class="slds-cell-wrap">Care Specialty Taxonomies</td></tr><tr class=""><td class="slds-cell-wrap">Care Taxonomies</td></tr><tr class=""><td class="slds-cell-wrap">Cases</td></tr><tr class=""><td class="slds-cell-wrap">Clinical Alerts</td></tr><tr class=""><td class="slds-cell-wrap">Clinical Detected Issue Details</td></tr><tr class=""><td class="slds-cell-wrap">Clinical Detected Issues</td></tr><tr class=""><td class="slds-cell-wrap">Clinical Encounter Diagnoses</td></tr><tr class=""><td class="slds-cell-wrap">Clinical Encounter Facilities</td></tr><tr class=""><td class="slds-cell-wrap">Clinical Encounter Identifiers</td></tr><tr class=""><td class="slds-cell-wrap">Clinical Encounter Providers</td></tr><tr class=""><td class="slds-cell-wrap">Clinical Encounter Reasons</td></tr><tr class=""><td class="slds-cell-wrap">Clinical Encounters</td></tr><tr class=""><td class="slds-cell-wrap">Clinical Encounter Svc Requests</td></tr><tr class=""><td class="slds-cell-wrap">Clinical Service Request Details</td></tr><tr class=""><td class="slds-cell-wrap">Clinical Service Requests</td></tr><tr class=""><td class="slds-cell-wrap">Code Set Bundles</td></tr><tr class=""><td class="slds-cell-wrap">Code Sets</td></tr><tr class=""><td class="slds-cell-wrap">Contact Profiles</td></tr><tr class=""><td class="slds-cell-wrap">Contacts</td></tr><tr class=""><td class="slds-cell-wrap">Diagnostic Summaries</td></tr><tr class=""><td class="slds-cell-wrap">Diagnostic Summary Details</td></tr><tr class=""><td class="slds-cell-wrap">Engagement Channel Types</td></tr><tr class=""><td class="slds-cell-wrap">Healthcare Facilities</td></tr><tr class=""><td class="slds-cell-wrap">Healthcare Facility Networks</td></tr><tr class=""><td class="slds-cell-wrap">Healthcare Payer Networks</td></tr><tr class=""><td class="slds-cell-wrap">Healthcare Practitioner Facilities</td></tr><tr class=""><td class="slds-cell-wrap">Healthcare Practitioner Facility Appointments</td></tr><tr class=""><td class="slds-cell-wrap">Healthcare Provider NPIs</td></tr><tr class=""><td class="slds-cell-wrap">Healthcare Providers</td></tr><tr class=""><td class="slds-cell-wrap">Healthcare Provider Services</td></tr><tr class=""><td class="slds-cell-wrap">Healthcare Provider Specialties</td></tr><tr class=""><td class="slds-cell-wrap">Healthcare Provider Taxonomies</td></tr><tr class=""><td class="slds-cell-wrap">Healthcare Provider Treated Conditions</td></tr><tr class=""><td class="slds-cell-wrap">Healthcare Service Details</td></tr><tr class=""><td class="slds-cell-wrap">Health Condition Details</td></tr><tr class=""><td class="slds-cell-wrap">Health Conditions</td></tr><tr class=""><td class="slds-cell-wrap">Identifiers</td></tr><tr class=""><td class="slds-cell-wrap">Identity Documents</td></tr><tr class=""><td class="slds-cell-wrap">Locations</td></tr><tr class=""><td class="slds-cell-wrap">Medication Dispenses</td></tr><tr class=""><td class="slds-cell-wrap">Medication Requests</td></tr><tr class=""><td class="slds-cell-wrap">Medications</td></tr><tr class=""><td class="slds-cell-wrap">Medication Statement Details</td></tr><tr class=""><td class="slds-cell-wrap">Medication Statements</td></tr><tr class=""><td class="slds-cell-wrap">Medicinal Ingredients</td></tr><tr class=""><td class="slds-cell-wrap">Operating Hours</td></tr><tr class=""><td class="slds-cell-wrap">Operating Hours Holidays</td></tr><tr class=""><td class="slds-cell-wrap">Patient Health Reactions</td></tr><tr class=""><td class="slds-cell-wrap">Patient Immunizations</td></tr><tr class=""><td class="slds-cell-wrap">Patient Medical Procedure Details</td></tr><tr class=""><td class="slds-cell-wrap">Patient Medical Procedures</td></tr><tr class=""><td class="slds-cell-wrap">Patient Medication Dosages</td></tr><tr class=""><td class="slds-cell-wrap">Person Educations</td></tr><tr class=""><td class="slds-cell-wrap">Person Languages</td></tr><tr class=""><td class="slds-cell-wrap">Person Names</td></tr><tr class=""><td class="slds-cell-wrap">Problem Definitions</td></tr><tr class=""><td class="slds-cell-wrap">Received Documents</td></tr><tr class=""><td class="slds-cell-wrap">Service Appointments</td></tr><tr class=""><td class="slds-cell-wrap">Service Appointment Attendees - set Create access and Read access</td></tr><tr class=""><td class="slds-cell-wrap">Service Resources</td></tr><tr class=""><td class="slds-cell-wrap">Service Territories</td></tr><tr class=""><td class="slds-cell-wrap">Service Territory Members</td></tr><tr class=""><td class="slds-cell-wrap">Units of Measure</td></tr><tr class=""><td class="slds-cell-wrap">Work Type Asset Types</td></tr><tr class=""><td class="slds-cell-wrap">Work Type Care Specialties</td></tr><tr class=""><td class="slds-cell-wrap">Work Type Code Set Bundles</td></tr><tr class=""><td class="slds-cell-wrap">Work Types</td></tr></tbody></table>
9. Assign the custom permission set to the guest user.
    1. In Experience Builder, in General settings, under Guest User Profile, click the profile link.
    2. Click **View Users**, and then click the guest user.
    3. Assign your custom permission set to the guest user.