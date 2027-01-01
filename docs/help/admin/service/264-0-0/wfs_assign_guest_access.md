---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed38b8b5d03057d8ea991859bdae5228fb11f20534bd3a6c3dc17ba12e3faef3
title: Assign Guest Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_assign_guest_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_assign_guest_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 091abc84f0583feac390f864ace2e3928666d84bf4064105673f6452cb591e15
description: Assign the permission sets that let guest users read the scheduling data model and create appointments.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Assign Guest Access

Assign the permission sets that let guest users read the scheduling data model and create appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24106e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e64 ">To set up guest scheduling flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e64 ">Customize Application AND Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e64 ">To let guests use the flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24106e64 ">Workforce Scheduling Guest User and Composable Case Management Scheduling for
              Guest Users permission sets</td>

          </tr>
        </tbody>
      </table>

1. In the Experience Cloud site's guest user profile, assign the **Workforce Scheduling Guest User** permission set so guests can read the scheduling data model and create appointments.
2. Assign the **Composable Case Management Scheduling for Guest Users** permission set so guests can create the interaction records that a community booking needs.
3. Save your changes.