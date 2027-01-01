---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5391d7f9294ed303b0192d603571da522a4a0cd7a1f2ac8a4b72fc3e267cb7c
title: Create Call Center Agent and Care Coordinator Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_iam_create_call_center_agent_and_care_coordinator_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_iam_create_call_center_agent_and_care_coordinator_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f51d2e488cdb32c162705a8554fd2d4fb5673d1cff201cdfa03308821434353
description: Create profiles for call center agents and care coordinators if these profiles don't exist already. People in these roles book appointments for patients in Intelligent Appointment Management. After you create the profiles, you create user records and assign permission sets.
products:
  - Health
release: "264"
---
# Create Call Center Agent and Care Coordinator Users

Create profiles for call center agents and care coordinators if these profiles don't exist already. People in these roles book appointments for patients in Intelligent Appointment Management. After you create the profiles, you create user records and assign permission sets.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d247259e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247259e66 ">To create user profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247259e66 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d247259e66 ">To edit object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d247259e66 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. Create profiles for call center agents.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click **New Profile**.
    3. Select an existing profile that is closely related to call center agent. For example, Standard User.
    4. Enter a profile name. For example, Call Center Agent.
    5. Click **Save**.
2. Give Read access to the fields used for appointment scheduling.
    1. From the profile page, click **Object Settings**, then click **Time Slots**.
    2. Click **Edit** and then select Read access on the Maximum Appointments field.
    3. Save your changes.
    4. Based on the features you use, repeat these steps for additional objects and fields.
        
          
        | Feature | Object | Fields |
        | --- | --- | --- |
        | Multi-resource scheduling | Healthcare Practitioner Facility Appointments | Required |
        | Prerequisite check flow | Work Type Code Set Bundles | Flow Name Prerequisites Check |
3. Ensure that the profile has access to the Person Account page layout and record type.
    
    Typically, the profile you cloned includes these assignments already.
    
    1. From the profile page, click **Object Settings**, then click **Accounts**.
    2. Verify and update the record type and page layout assignments.
    3. Save your changes.
4. Repeat these steps to create a profile for care coordinators.
5. Create user records for your call center agents and care coordinators. Assign one of the profiles you created.
6. Assign permissions to the user records for call center agents and care coordinators.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Permission set licenses</td>

                <td class="slds-cell-wrap" style="vertical-align:top;"><a name="hc_iam_create_call_center_agent_and_care_coordinator_roles__ul_wkr_3fy_2dc"><!-- --></a>
                  <ul id="hc_iam_create_call_center_agent_and_care_coordinator_roles__ul_wkr_3fy_2dc">
                    <li>Data Pipelines Base User</li>

                    <li>Health Cloud Platform</li>

                    <li>OmniStudio User</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Permissions sets</td>

                <td class="slds-cell-wrap" style="vertical-align:top;"><a name="hc_iam_create_call_center_agent_and_care_coordinator_roles__ul_jrg_kfy_2dc"><!-- --></a>
                  <ul id="hc_iam_create_call_center_agent_and_care_coordinator_roles__ul_jrg_kfy_2dc">
                    <li>Data Pipelines Base User</li>

                    <li>Health Cloud Appointment Management</li>

                    <li>Health Cloud Foundation</li>

                    <li>Health Cloud Permission Set License</li>

                    <li>Health Cloud Standard</li>

                    <li>OmniStudio User</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>