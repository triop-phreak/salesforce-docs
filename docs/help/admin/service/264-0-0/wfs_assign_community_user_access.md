---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ec6d39cbf1330129de66188ffdfc97b2327ded5c72468ec5c69c5972313c856
title: Assign Community User Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_assign_community_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_assign_community_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ecb7351ddfa08ccb032dd44591970f06ae9cf0516feeecee530d20583763e6d
description: Confirm external licenses and assign the permission set that lets community users read the scheduling data model and book their own appointments.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Assign Community User Access

Confirm external licenses and assign the permission set that lets community users read the scheduling data model and book their own appointments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31447e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31447e64 ">To set up community scheduling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31447e64 ">Customize Application AND Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31447e64 ">To let community users schedule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31447e64 ">Workforce Scheduling for Community Users permission set</td>

          </tr>
        </tbody>
      </table>

1. Confirm each user has an external license, either **Customer Community** or **Partner Community**.
2. Assign the **Workforce Scheduling for Community Users** permission set so community users can read the scheduling data model and book their own appointments.
3. Save your changes.