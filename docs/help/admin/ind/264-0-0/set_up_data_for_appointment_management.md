---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c15ed7ef4ae1c6fbd6d8961950c635e1a69fefd1b5cc5c3a423a09f4bf870d97
title: Get Your Org Ready for Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_data_for_appointment_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_data_for_appointment_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3907e1ee58ae48bbe9141a40fa697a4a813f53422ce727b517dd31a73b9a7ae2
description: Enable the features and assign the permissions required for provider scheduling and asset scheduling.
products:
  - Health
release: "264"
---
# Get Your Org Ready for Intelligent Appointment Management

Enable the features and assign the permissions required for provider scheduling and asset scheduling.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41554e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e66 ">To use Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e66 ">Health Cloud Foundation </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e66 ">To use Health Cloud console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e66 ">Health Cloud Standard</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e66 ">To enable Provider Search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e66 ">Data Pipelines Base User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e66 ">To use Intelligent Appointment Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e66 ">Health Cloud Appointment Management</td>

          </tr>
        </tbody>
      </table>

1. Ensure that person accounts are enabled and configured for Health Cloud.
2. Verify that the patient record layout includes the mailing address field.
    
    The mailing address field on the patient’s record is used for the driving distance filter.
3. For provider scheduling, enable Data Pipelines. See [Enable Data Pipelines for Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_prepare_to_enable_provider_search.htm&release=264.0.0&type=5 "Provider Search uses the Data Processing Engine to transform data from your provider and facility records to a searchable object. Assign the Data Pipelines Base User permission set to the Health Cloud user enabling Provider Search, and then enable Data Pipelines.").
4. For provider scheduling, enable Provider Search. See [Enable Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_enable_provider_search.htm&release=264.0.0&type=5 "Give internal users and Experience Cloud site users access to Provider Search. Follow guided setup steps that walk you through setting up facilities and practitioners, configuring Criteria-Based Search and Filter, and enabling optional features.").
5. For the objects used in Intelligent Appointment Management, set the default internal access to Public Read Only. You do this from Setup, in Sharing Settings.
    
    If appointment schedulers book providers, assign these permissions. If you already use Provider Search, the Care Provider Searchable Field, Healthcare Practitioner Facility, and Healthcare Provider objects have the required sharing settings.
    
     
    | OBJECT | DEFAULT EXTERNAL ACCESS |
    | --- | --- |
    | Care Provider Searchable Field | Public Read Only |
    | Healthcare Practitioner Facility | Public Read Only |
    | Healthcare Provider | Public Read Only |
    | Healthcare Provider NPI | Public Read Only |
    | Service Resource | Public Read Only |
    | Service Territory | Public Read Only |
    | Work Type | Public Read Only |
    
    If appointment schedulers book assets, assign these permissions.
    
     
    | OBJECT | DEFAULT EXTERNAL ACCESS |
    | --- | --- |
    | Asset | Public Read Only |
    | Service Resource | Public Read Only |
    | Service Territory | Public Read Only |
    | Work Type | Public Read Only |
    
    If schedulers use appointment availability data from an external electronic health record (EHR) system, assign these permissions.
    
     
    | OBJECT | DEFAULT EXTERNAL ACCESS |
    | --- | --- |
    | Code Set | Public Read Only |
    | Code Set Bundle | Public Read Only |
6. For provider scheduling, set up providers and facilities.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41554e394">Record</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41554e397">Purpose</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e394 ">Healthcare provider</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e397 ">Represents a facility </td>

              </tr>
              <tr class="">
                <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e394 ">Healthcare provider</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e397 ">Represents a practitioner </td>

              </tr>
              <tr class="">
                <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e394 ">Healthcare practitioner facility</td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e397 ">
                  <p>Associates a practitioner with a facility</p>
                  <p>In each healthcare practitioner facility record, enter details required for scheduling
                    systems.</p><a name="set_up_data_for_appointment_management__ul_uzj_qvd_fdc"><!-- --></a>
                  <ul id="set_up_data_for_appointment_management__ul_uzj_qvd_fdc">
                    <li>Enter operating hours. To display times in the correct timezones, Salesforce
                      Scheduler and external scheduling systems use the operating hours from healthcare
                      practitioner facility records. During appointment scheduling, Intelligent Appointment
                      Management shows time slots in the time zone of the logged-in user.</li>

                    <li>If you use Salesforce Scheduler as your back-end scheduling system, select the
                      relevant Service Territory Member.</li>

                    <li>If you use an external scheduling system, for Source System, enter your electronic
                      health record (EHR) system.</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e394 ">Care provider facility specialty </td>

                <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d41554e397 ">
                  <p>Associate a practitioner with their specialties. In a later task, you associate visit
                    types with these specialties.</p>
                  <p style="margin-bottom:0;">Create a care provider facility specialty record for each healthcare practitioner
                    facility record.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    For details, see [Set Up Data for Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_create_provider_search_data.htm&release=264.0.0&type=5 "Create records for practitioners and facilities that contain the basic information your users need in provider search results.").
7. For asset scheduling, create asset type, asset, and work type asset type records.
8. For provider scheduling, sync and verify Provider Search data. From Setup, go to **Provider Search Settings** and click **Manual Data Sync** to sync the data in the new records you created. Then review the Care Provider Searchable Field records and confirm that they show the data you expect.

Now you’re ready to enable Intelligent Appointment Management.

#### See Also

- [Set Up Person Accounts to Represent Health Cloud Members and Patients](https://help.salesforce.com/s/articleView?id=ind.admin_person_account_overview.htm&release=264.0.0&type=5 "Person accounts store information about specific people by combining certain account and contact fields into a single record. In Health Cloud, always model your patients or members as person accounts. You can’t fully use Health Cloud functionality if you don’t model your patients and members as person accounts. We also strongly recommend person accounts for providers who are their own independent entity with practicing rights at a number of locations.")
- [Set Your Internal Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&type=5&language=en_US)
- [Set Up Data for Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_create_provider_search_data.htm&release=264.0.0&type=5 "Create records for practitioners and facilities that contain the basic information your users need in provider search results.")
- [Create Call Center Agent and Care Coordinator Users](https://help.salesforce.com/s/articleView?id=ind.hc_iam_create_call_center_agent_and_care_coordinator_roles.htm&release=264.0.0&type=5 "Create profiles for call center agents and care coordinators if these profiles don't exist already. People in these roles book appointments for patients in Intelligent Appointment Management. After you create the profiles, you create user records and assign permission sets.")
- [Set Up Healthcare Providers](https://help.salesforce.com/s/articleView?id=ind.hc_provider_setup.htm&release=264.0.0&type=5 "Set up records for healthcare providers such as the practitioners (people) who take care of patients and the facilities (organizations) where patients are cared for. Practitioners include doctors, nurses, physical therapists, and other clinical staff. Facilities include hospitals, clinics, labs, and other organizations.")
- [Set Up Asset Scheduling for Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_asset.htm&release=264.0.0&type=5 "Provide schedulers a way to efficiently book rooms, equipment, and other assets exclusively or along with providers. Create the required asset records, set up your back-end scheduling system for asset scheduling, and add asset scheduling to the Intelligent Appointment Management console.")