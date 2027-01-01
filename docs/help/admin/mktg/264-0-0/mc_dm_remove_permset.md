---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 842d16d0001ea3e1653cc1b0896b12aa3e09dd565a95bf68ae25d9b5fecffa86
title: Remove Distributed Marketing Licenses from Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_remove_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_remove_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85d4d6be9e0427891ac5db6581af7e47733e19f9856badb2ea935458297763a4
description: Make Distributed Marketing licenses available for others by removing the permission sets and the permission set licenses from existing users.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Remove Distributed Marketing Licenses from Users

Make Distributed Marketing licenses available for others by removing the permission sets and the permission set licenses from existing users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34475e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34475e38 ">To remove permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34475e38 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

When assigning licenses to users, you must only assign permission sets. Permission set licenses are added automatically. However, to make the licenses available to reassign, you must remove both the permission set and the permission set license.

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Select a user.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Remove the DMAdministrator License or the DMStandard License permission set.
5. Save your changes.
6. In the Permission Set License Assignments related list, click **Edit Assignments**.
7. Deselect the Distributed Marketing permission set licenses.
8. Save your changes.