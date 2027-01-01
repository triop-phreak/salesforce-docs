---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be3dd3d4848c8809a1d77b69795ea77dd4c7ab2bc0f2a5f24d9b3618744e8611
title: Find Shift Candidates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_shifts_get_candidates.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_shifts_get_candidates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb2a09b40fc6fa84025df3ea923937a6ed1fe5b2fb127fd0e86831297b60c03b
description: Find the right service resources for a specific shift using the Shift Get Candidates action. With this action, you can assign the best available resources according to your scheduling rules and objectives.
products:
  - Field Service
release: "264"
---
# Find Shift Candidates

Find the right service resources for a specific shift using the Shift Get Candidates action. With this action, you can assign the best available resources according to your scheduling rules and objectives.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105671e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105671e72 ">To assign shifts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105671e72 ">
              <p>Field Service Standard</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View and edit on shifts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105671e72 ">To appear in the list of service resource candidates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105671e72 ">Field Service Scheduling</td>

          </tr>
        </tbody>
      </table>

1. Open **Shifts** in the App Launcher.
2. Select a listview other than Recently Viewed.
3. Set the Display As icon to **Schedule**.
4. Hover over the shift you’d like to assign, and select **Get Candidates**.
    
    The list of service resource candidates is generated based on your scheduling rules defined in Setup. For example, the list can include service resources matching the skills required for the shift, based on the associated job profile. The list is sorted so the service resources most closely matching your scheduling service objectives appear at the top. You can define these objectives in Setup, for example, service resource preferences or balancing nonstandard shift assignments.
5. Select the service resource to assign, then save your changes.
    
    The selected service resource is associated with the shift via the service resource lookup field. Make sure the shift status is Confirmed so that the scheduling and optimization engine considers the shift time period when interpreting the service resource’s availability for assigning service appointments.

#### See Also

- [Prepare Your Org for Shift Scheduling](https://help.salesforce.com/s/articleView?id=service.fs_shifts_prepare_scheduling.htm&release=264.0.0&type=5 "Add rules, objectives, and constraints that help shift managers assign the right service resources to shifts. You can account for a service resource’s preferred hours with scheduling preferences. After you define your shift scheduling objectives, you can use the Get Candidates Shift action (not to be confused with the Get Candidates action for assigning service appointments to service resources) and Mass Shift Update actions to assign shifts to service resources.")