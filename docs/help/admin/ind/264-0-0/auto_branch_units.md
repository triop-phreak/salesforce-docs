---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbce4c0faf02f0c230b0ced0758e019fad1888aaab3b3ed404713bc01011f0fc
title: Create Branch Units and Branch Unit Business Members in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_branch_units.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_branch_units.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 070c1134ffbdb708faf885dffe5b0fced2cca30937ac8cd75b9bcbb319fbb605
description: Branch Unit records store information about a specific branch office, location, or organizational unit. Branch Unit Business Member records link a branch unit with a user. For example, you can create branch units to represent the different departments or divisions of a dealer account, and associate the dealer users operating from a specific branch as business members to the branch unit.
products:
  - Automotive
release: "264"
---
# Create Branch Units and Branch Unit Business Members in Automotive Cloud

Branch Unit records store information about a specific branch office, location, or organizational unit. Branch Unit Business Member records link a branch unit with a user. For example, you can create branch units to represent the different departments or divisions of a dealer account, and associate the dealer users operating from a specific branch as business members to the branch unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98993e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98993e63 ">To create branch units and branch unit business members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98993e63 ">Automotive Foundation User permission set</td>

          </tr>
        </tbody>
      </table>

1. To create branch units, follow these steps:
    1. From the App Launcher, find and select **Branch Units**.
    2. Click **New**.
    3. Enter a name for the branch unit.
    4. Search for and select an account.
    5. Select **Active**.
    6. For Type, select **Physical**, **Virtual**, or **Physical and Virtual**.
    7. Enter a branch code, if applicable.
    8. If the branch unit is operational during specific days and time slots, search for and select an Operating Hours record.
    9. Select a parent branch record, if applicable.
    10. Select a Service Territory record, if applicable.
    11. Click **Save**.
2. To associate users with branch units, follow these steps:
    1. On the Related tab of a Branch Unit record, click **New** on the Branch Unit Business Member related list.
    2. For Business Unit Member, select **User**. Then search for and select a user.
    3. Select **Active**.
    4. Click **Save**.