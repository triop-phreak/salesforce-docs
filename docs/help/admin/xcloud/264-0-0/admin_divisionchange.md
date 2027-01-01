---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d544d56c4363c582d3b9cbe2fc7a9492948732edd13e00e6c8d4a866942d193
title: Transferring Multiple Records Between Divisions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_divisionchange.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_divisionchange.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72c4844399841c9e0675b2f1c71ee409f2d52ab2b4f018b34e173e3f45766c77
description: Select groups of records to move into or between divisions.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Transferring Multiple Records Between Divisions

Select groups of records to move into or between divisions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57057e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57057e76 ">To mass transfer records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57057e76 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

To reassign the divisions for multiple records at one time, transfer groups of accounts, leads, or users between divisions.

1. From Setup, enter Mass Division Transfer in the Quick Find box, then select **Mass Division Transfer**.
2. Select the type of record you want to transferred, then click **Next**. When you change the division assigned to an account, related records such as contacts and opportunities are assigned to the same division. When you change the division assigned to a custom object, other custom objects belonging to it are also transferred to the new division.
3. Select search conditions that records must match and click **Next**.
4. Select the division you want to transfer the records to.
5. If you’re transferring user records, you can select Change the division... to also transfer the users’ records to the new division.
6. Click **Transfer**. You’ll receive an email notification when the transfer is complete. If 5,000 or more records are being transferred, the request will be placed in a queue for processing.

#### See Also

- [How Divisions Work](https://help.salesforce.com/s/articleView?id=xcloud.admin_division_overview.htm&release=264.0.0&type=5 "Divisions can be assigned to users and other kinds of records. For example, you can create a report to show the opportunities for just the North American division to get accurate sales numbers for the North American sales team.")
- [Set Up Divisions](https://help.salesforce.com/s/articleView?id=xcloud.getting_started_with_divisions.htm&release=264.0.0&type=5 "When setting up divisions, you must create divisions and assign records to divisions to make sure that your data is categorized effectively.")
- [Create and Edit Divisions](https://help.salesforce.com/s/articleView?id=xcloud.creating_and_editing_divisions.htm&release=264.0.0&type=5 "Creating logical divisions for your organization helps you segment your records to make searching and reporting easier.")
- [Change the Default Division for Users](https://help.salesforce.com/s/articleView?id=xcloud.user_defaultdivision_users.htm&release=264.0.0&type=5 "If you can manage user settings, you can change a user’s default division.")
- [Reporting With Divisions](https://help.salesforce.com/s/articleView?id=xcloud.reports_division.htm&release=264.0.0&type=5 "If your organization uses divisions to segment data, you can customize your reports to show records within specific divisions.")