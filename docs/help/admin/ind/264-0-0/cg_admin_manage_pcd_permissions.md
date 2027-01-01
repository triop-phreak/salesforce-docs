---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43805dddd764e2d7aa52a4be9be98725622768e25bf7ae924662ffb52da0a0ec
title: Manage Pricing Context Definition Permissions (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_admin_manage_pcd_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_admin_manage_pcd_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f214f7d921c3741ea936dd6e784ee4adfb8c0f37c1b72e7c4e4b7aec8ab436ba
description: For the given permission sets, manually configure the object permission settings on the pricing context definition to specify the type of access that users have to the Pricing Context Definition object.
products:
  - Consumer Goods
release: "264"
---
# Manage Pricing Context Definition Permissions (Enhanced Model)

For the given permission sets, manually configure the object permission settings on the pricing context definition to specify the type of access that users have to the Pricing Context Definition object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34569e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e64 ">To update the object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Update these permission sets of the pricing context definition object:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
          <col style="width:14.285714285714285%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d34569e121">Permission Set</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="6" style="vertical-align:top;" id="d34569e124">Object Permissions</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34569e130">Create</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34569e133">Delete</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34569e136">Edit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34569e139">Read</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34569e142">Modify All Records</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34569e146">View All Records</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e121 ">CGCloud_Advanced_Pricing_Worker</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e130 ">FALSE</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e133 ">FALSE</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e136 ">FALSE</td>

            <td data-label="Modify All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e139 ">TRUE</td>

            <td data-label="View All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e142 ">FALSE</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e146 ">TRUE</td>

          </tr>
          <tr class="">
            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e121 ">CGCloud_Analytics_User</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e130 ">FALSE</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e133 ">FALSE</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e136 ">FALSE</td>

            <td data-label="Modify All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e139 ">TRUE</td>

            <td data-label="View All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e142 ">FALSE</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e146 ">TRUE</td>

          </tr>
          <tr class="">
            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e121 ">CGCloud_HQ_Sales_Manager</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e130 ">FALSE</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e133 ">FALSE</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e136 ">FALSE</td>

            <td data-label="Modify All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e139 ">TRUE</td>

            <td data-label="View All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e142 ">FALSE</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e146 ">TRUE</td>

          </tr>
          <tr class="">
            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e121 ">CGCloud_KAM</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e130 ">FALSE</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e133 ">FALSE</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e136 ">FALSE</td>

            <td data-label="Modify All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e139 ">TRUE</td>

            <td data-label="View All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e142 ">FALSE</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e146 ">TRUE</td>

          </tr>
          <tr class="">
            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e121 ">CGCloud_Master_Data_Admin</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e130 ">TRUE</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e133 ">TRUE</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e136 ">TRUE</td>

            <td data-label="Modify All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e139 ">TRUE</td>

            <td data-label="View All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e142 ">FALSE</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e146 ">TRUE</td>

          </tr>
          <tr class="">
            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e121 ">CGCloud_Sales_User</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e130 ">FALSE</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e133 ">FALSE</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e136 ">FALSE</td>

            <td data-label="Modify All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e139 ">TRUE</td>

            <td data-label="View All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e142 ">FALSE</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e146 ">TRUE</td>

          </tr>
          <tr class="">
            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e121 ">CGCloud_Supervisor</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e130 ">FALSE</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e133 ">FALSE</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e136 ">FALSE</td>

            <td data-label="Modify All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e139 ">TRUE</td>

            <td data-label="View All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e142 ">FALSE</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e146 ">TRUE</td>

          </tr>
          <tr class="">
            <td data-label="Create" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e121 ">CGCloud_Tour_Driver</td>

            <td data-label="Delete" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e130 ">FALSE</td>

            <td data-label="Edit" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e133 ">FALSE</td>

            <td data-label="Read" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e136 ">FALSE</td>

            <td data-label="Modify All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e139 ">TRUE</td>

            <td data-label="View All Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e142 ">FALSE</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34569e124 d34569e146 ">TRUE</td>

          </tr>
        </tbody>
      </table>