---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a02c5283ea55c2a8de6f300102b6a3511539be02a5a5171cc1435b55e993596
title: Specify Teammates Who Can Administer Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_assign_territory_administration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_assign_territory_administration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1076fa301b7f41c0b87594e9e56eee95e44ac896a194549408100d98731c36e7
description: Designate team members who can administer specific territories and their descendants within Sales Territories.
products:
  - Sales Cloud
release: "264"
---
# Specify Teammates Who Can Administer Territories

Designate team members who can administer specific territories and their descendants within Sales Territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79665e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79665e74 ">To designate users who can administer territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79665e74 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Profiles in the Quick Find box, and then select the **Profiles**.
2. Click **Edit** next to a profile.
3. Select **Administer territory operations**.
4. Save your work.

Ask your Salesforce developer to designate team members who can administer specific territories and their descendants. Refer your developer to [TerritoryAdminAssignment](https://developer.salesforce.com/docs/atlas.en-us.254.0.object_reference.meta/object_reference/sforce_api_objects_territoryadminassignment.htm).