---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65fb2aaa3402f03f3303ee873cd720ba8efe8fd3a7d649b8b1ff602537e68182
title: Assign Permission Set Licenses and Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_permissions_sets_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_permissions_sets_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de4e7821b1e89c86501511a7e354599fdd8bead9ae4674c3a214631f83c38549
description: Enable the Maps permission set licenses on each user, and then assign the matching permission set so your users can access the Maps products you purchased.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Assign Permission Set Licenses and Permission Sets

Enable the Maps permission set licenses on each user, and then assign the matching permission set so your users can access the Maps products you purchased.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18396e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18396e80 ">To assign permission set licenses and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18396e80 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Each Maps license has a corresponding permission set. Assign the permission set that matches each license you enable for a user.

Maps Permission Set Licenses and Corresponding Permission Sets  
| Permission Set License | Corresponding Permission Set |
| --- | --- |
| Salesforce Maps | SF Maps |
| Salesforce Maps Advanced | SF Maps Advanced |
| Salesforce Maps Community Logins | SF Maps Community Logins |
| Salesforce Maps Community Named User | SF Maps Community Named User |

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select the user that you want to grant access to.
3. In **Permission Set License Assignments**, click **Edit Assignments**, select the Salesforce Maps permission set licenses that you want, and save.
4. In **Permission Set Assignments**, click **Edit Assignments**, and select the permission sets that correspond to the licenses that you selected.
5. For users who administer Maps, also select the **Maps Admin** permission set.
6. Click **Add**, and save.