---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57b7238cb2d5805c17f3771574b2b4d0369e9080d37a9420c1877f862860aa8b
title: Grant Guests Read Access to Scheduling Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_grant_guests_read_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_grant_guests_read_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72bd275b284355aeb54c704ba47b9b753a5dc9d8e9fc5c7322708c92829de4ed
description: Share the scheduling records that guests need to see available time slots and complete a booking.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Grant Guests Read Access to Scheduling Data

Share the scheduling records that guests need to see available time slots and complete a booking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13007e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13007e64 ">To set up guest scheduling flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13007e64 ">Customize Application AND Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13007e64 ">To let guests use the flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13007e64 ">Workforce Scheduling Guest User and Composable Case Management Scheduling for
              Guest Users permission sets</td>

          </tr>
        </tbody>
      </table>

Guest users have Private access by default, so guests can't see the records that scheduling needs until you share them.

1. Enable Secure Guest User Record Access. See [Give Secure Access to Unauthenticated Users with the Guest User Profile](https://help.salesforce.com/s/articleView?id=sf.networks_public_access.htm&type=5&language=en_US).
2. Create [sharing rules for guest users who schedule appointments](https://help.salesforce.com/s/articleView?id=sf.ls_guest_sharing_criteria.htm&type=5&language=en_US) that grant **Read** access to these objects: Work Type, Service Territory, Operating Hours, Service Resource, Location, Asset, and Shift.

Without these rules, guests can't see available time slots or complete a booking.