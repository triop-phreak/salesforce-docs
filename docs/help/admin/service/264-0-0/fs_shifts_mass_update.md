---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 286fb816e4bc7d1c2136086e9a85f839ad8f2465c30dc9a2a39896a44267fe3b
title: Assign Shifts and Update the Status in Bulk
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_shifts_mass_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_shifts_mass_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 908a5f6fdad17df108f14b51fa9030de52f11712c08ddfae19a8aa6d76271489
description: Save time and effort with mass updates for shifts. Quickly assign a group of shifts to service resources who are matched based on your business’ shift scheduling rules and their own shift scheduling preferences.
products:
  - Field Service
release: "264"
---
# Assign Shifts and Update the Status in Bulk

Save time and effort with mass updates for shifts. Quickly assign a group of shifts to service resources who are matched based on your business’ shift scheduling rules and their own shift scheduling preferences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47702e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47702e72 ">To mass update shifts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47702e72 ">
              <p>Field Service Standard</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View and edit on Shifts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47702e72 ">To appear in the list of service resource candidates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47702e72 ">Field Service Scheduling</td>

          </tr>
        </tbody>
      </table>

1. Open **Shifts** in the App Launcher.
2. Click **Mass Shift Update**.
3. Select whether to update the status, assign shifts, or do both.
4. Define criteria that selects the shifts to update. You can specify dates, service territories, and job profiles.
5. If you’re updating the status, specify the current status and the new status.
6. Do one of the following:
    
    1. If you’re updating the assignee and status, click **Assign and Update Status**.
    2. If you’re updating the assignee, click **Assign**.
    3. If you’re updating the status, click **Update Status**.
    
    A background process starts that looks for shifts that match the criteria and takes the appropriate action. To learn if the process is completed, open the Shift Scheduling Operation record. The record shows how many shifts were considered, how many were successfully processed, and how many failed.