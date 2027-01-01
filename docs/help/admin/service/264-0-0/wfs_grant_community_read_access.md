---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e64e16d28839fa2609ff44e490b3e0c3cf425880d6bd10fba91fd7732fc9f26
title: Grant Community Users Read Access to Scheduling Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_grant_community_read_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_grant_community_read_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: baa2a24855e6af69618f0c483052867a01c3a88a8dfba07153531513c105de23
description: Share the scheduling records that community users need to see available time slots and complete a booking.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Grant Community Users Read Access to Scheduling Data

Share the scheduling records that community users need to see available time slots and complete a booking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3994e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3994e64 ">To set up community scheduling:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3994e64 ">Customize Application AND Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3994e64 ">To let community users schedule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3994e64 ">Workforce Scheduling for Community Users permission set</td>

          </tr>
        </tbody>
      </table>

External users have Private access by default, so community users can't see the records that scheduling needs until you share them.

Create sharing rules that grant **Read** access to these objects, shared to the community user group or role: Work Type, Service Territory, Operating Hours, Service Resource, Location, Asset, and Shift.

Without these rules, community users can't see available time slots or complete a booking.