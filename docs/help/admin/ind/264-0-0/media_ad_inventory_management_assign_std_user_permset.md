---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 824a6f0944e9c67a345adfe6bd563c4cea07f1297ea76e79e900079b9df4012d
title: Assign Permissions to Standard Users of Advertising Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_assign_std_user_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_assign_std_user_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb904a2a08768642c406065507deff78f5103cc84813035105d0687f19e306f5
description: Assign standard users the permissions that they require to pitch, reserve, release or cancel inventory slots.
products:
  - Media
release: "264"
---
# Assign Permissions to Standard Users of Advertising Inventory Management

Assign standard users the permissions that they require to pitch, reserve, release or cancel inventory slots.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8169e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8169e60 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8169e60 ">
              <p>Manage Profiles and Permission Sets </p>
              <p>AND</p>
              <p>Assign Permission Sets </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

Users with a Media Cloud Base User PSL can access and use the Inventory Management feature, while those with a Media Cloud RunTime PSL can view and update inventory allocation. To enable users to add slots to a media plan, admins must activate the related org preference.

Here's a list of permissions that the standards users of advertising inventory management require to use the feature:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d8169e101">Role</th>
          <th class="slds-cell-wrap" scope="col" id="d8169e104">Responsibilities</th>
          <th class="slds-cell-wrap" scope="col" id="d8169e107">Permission Sets</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Role" headers="d8169e101">Account Executives</td>
          <td class="slds-cell-wrap" data-label="Responsibilities" headers="d8169e104">Propose and sell ad inventory across multiple channels to clients.</td>
          <td class="slds-cell-wrap" data-label="Permission Sets" headers="d8169e107">
            <ul>
              <li>On Salesforce Platform: Media Cloud Runtime</li>

              <li>On managed package: Media Cloud Base User</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Role" headers="d8169e101">Inventory Managers</td>
          <td class="slds-cell-wrap" data-label="Responsibilities" headers="d8169e104">Manage all inventory types, such as digital, print, in-store, and emails, ensuring
            accurate tracking of availability, reservations, bookings, and cancellations.</td>
          <td class="slds-cell-wrap" data-label="Permission Sets" headers="d8169e107">
            <ul>
              <li>On Salesforce Platform: Media Cloud Runtime</li>

              <li>On managed package: Media Cloud Base User</li>

            </ul>

          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Role" headers="d8169e101">Campaign Planners or Marketers</td>
          <td class="slds-cell-wrap" data-label="Responsibilities" headers="d8169e104">Create and plan multichannel campaigns.</td>
          <td class="slds-cell-wrap" data-label="Permission Sets" headers="d8169e107">
            <ul>
              <li>On Salesforce Platform: Media Cloud Runtime</li>

              <li>On managed package: Media Cloud Base User</li>

            </ul>

          </td>
        </tr>
      </tbody></table>

1. Assign object access and system permissions to the users by using a custom permission set. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US).
2. Assign the required permission set to users based on their roles. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).