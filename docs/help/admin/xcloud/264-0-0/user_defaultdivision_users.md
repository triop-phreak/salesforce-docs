---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69c66501efd7272ec43bd60ee4a9df215074a97b5d3ce3af5dc41c7fae472235
title: Change the Default Division for Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_defaultdivision_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_defaultdivision_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39f7b80178b4c58e1e25e1587a24b3fd97bfa737d16a519763d2a7bad45250dc
description: If you can manage user settings, you can change a user’s default division.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Change the Default Division for Users

If you can manage user settings, you can change a user’s default division.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79741e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79741e75 ">To change a user’s default division:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79741e75 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

If your organization uses divisions to segment data, a default division is assigned to all users and is applied to new accounts, leads, and appropriate custom objects .The default division doesn’t prevent users from viewing or creating records in other divisions. If, however, the new record is related to an existing record, the new record is assigned the same division as the existing record.

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Click the name, alias, or username of the user whose default division you want to change.
3. Next to the Default Division field, click **Change**.
4. Select a new default division.
5. Select an action to be applied to records the user already owns.
6. Click **Save**.

If you are changing your own default division, skip step 1 and go to your personal settings. Enter Advanced User Details in the Quick Find box, then select **Advanced User Details**.No results? Enter Personal Information in the Quick Find box, then select **Personal Information**.

#### See Also

- [How Divisions Work](https://help.salesforce.com/s/articleView?id=xcloud.admin_division_overview.htm&release=264.0.0&type=5 "Divisions can be assigned to users and other kinds of records. For example, you can create a report to show the opportunities for just the North American division to get accurate sales numbers for the North American sales team.")
- [Set Up Divisions](https://help.salesforce.com/s/articleView?id=xcloud.getting_started_with_divisions.htm&release=264.0.0&type=5 "When setting up divisions, you must create divisions and assign records to divisions to make sure that your data is categorized effectively.")
- [Create and Edit Divisions](https://help.salesforce.com/s/articleView?id=xcloud.creating_and_editing_divisions.htm&release=264.0.0&type=5 "Creating logical divisions for your organization helps you segment your records to make searching and reporting easier.")
- [Transferring Multiple Records Between Divisions](https://help.salesforce.com/s/articleView?id=xcloud.admin_divisionchange.htm&release=264.0.0&type=5 "Select groups of records to move into or between divisions.")
- [Reporting With Divisions](https://help.salesforce.com/s/articleView?id=xcloud.reports_division.htm&release=264.0.0&type=5 "If your organization uses divisions to segment data, you can customize your reports to show records within specific divisions.")