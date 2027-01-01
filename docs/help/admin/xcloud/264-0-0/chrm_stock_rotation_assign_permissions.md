---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93ab6b75b03ae8044d788e294531cfd1b82b3467c023461aba7860ef221cac12
title: Assign Permission Sets for Stock Rotation Incentive
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_stock_rotation_assign_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_stock_rotation_assign_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71592161aa48ac3a0f37454d27d7310e0946238b0c9e09e6c7d1c0df711be6d8
description: Give your admins and users access to Stock Rotation by assigning the appropriate permission set licenses and permission sets. With these permissions, users can access Stock Rotation features and objects such as Stock Rotation Executions, Stock Rotation Execution Line Items, and Rebate Claims.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Assign Permission Sets for Stock Rotation Incentive

Give your admins and users access to Stock Rotation by assigning the appropriate permission set licenses and permission sets. With these permissions, users can access Stock Rotation features and objects such as Stock Rotation Executions, Stock Rotation Execution Line Items, and Rebate Claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Stock Rotation enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6905e65">License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6905e68">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6905e71">Who Needs It?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d6905e65 ">StockRotationIncentivesUserAddOn</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d6905e68 ">Stock Rotation Admin User</td>

            <td data-label="Who Needs It?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6905e71 ">Stock Rotation Program Manager who create stock rotation incentive programs,
              process claims, and apply adjustments.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d6905e68 ">Stock Rotation Claim Analyst User</td>

            <td data-label="Who Needs It?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6905e71 ">Stock Rotation claim analysts who view and process stock rotation
              claims.</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d6905e65 ">StockRotationExperienceCloudAddOn</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d6905e68 ">Stock Rotation Experience Cloud User</td>

            <td data-label="Who Needs It?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6905e71 ">Partner users who use the Experience Cloud site to upload stock rotation
              incentive claims and proof of scrap documents and view claim amounts and program
              details.</td>

          </tr>
          <tr class="">
            <td data-label="License" class="slds-cell-wrap" style="vertical-align:top;" headers="d6905e65 ">ChannelRevManagementReadOnlyUserAddOn</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d6905e68 ">-</td>

            <td data-label="Who Needs It?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6905e71 "><a name="chrm_stock_rotation_assign_permissions__ul_hc3_gyz_h3c"><!-- --></a>
              <ul id="chrm_stock_rotation_assign_permissions__ul_hc3_gyz_h3c">
                <li>Stock Rotation Incentives (PLD) - StockRotation Org Perm </li>

                <li>Data Processing Engine (PLD) </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select the user you want to assign the permission set license to.
3. In the Permission Set License Assignments related list, select **Edit Assignments**.
4. Enable the Stock Rotation permission set license, and click **Save**.
5. In the Permission Set Assignments section, click **Edit Assignments**, and add the appropriate permission set, such as Stock Rotation Admin User.