---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 470652df7216da1deff7ab0096cbf27801a686e1fd0db73f45465f890aed20fb
title: Create and Edit Divisions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/creating_and_editing_divisions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.creating_and_editing_divisions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d3c2482dd401aad87666be30e61416fba7178a0d6f40be1eed57360dfff3de3
description: Creating logical divisions for your organization helps you segment your records to make searching and reporting easier.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create and Edit Divisions

Creating logical divisions for your organization helps you segment your records to make searching and reporting easier.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162293e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162293e76 ">To create or edit divisions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162293e76 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

Divisions must be enabled for the organization.

All records are initially assigned to the default “Global” division until the user defines the division. You can create up to 100 divisions, including any inactive ones.

1. From Setup, enter Manage Divisions in the Quick Find box, then select **Manage Divisions**.
2. To create a division, click **New**, or **Edit** change an existing division.
3. Enter the division name.
4. To make the division active, select the checkbox.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note You can’t deactivate a division if users or lead queues are assigned to that division.
5. Click **Save**.
6. To change the order that divisions appear in the Divisions picklist, click **Sort**. Then to use the arrow buttons to move divisions higher or lower in the list.

#### See Also

- [How Divisions Work](https://help.salesforce.com/s/articleView?id=xcloud.admin_division_overview.htm&release=264.0.0&type=5 "Divisions can be assigned to users and other kinds of records. For example, you can create a report to show the opportunities for just the North American division to get accurate sales numbers for the North American sales team.")
- [Set Up Divisions](https://help.salesforce.com/s/articleView?id=xcloud.getting_started_with_divisions.htm&release=264.0.0&type=5 "When setting up divisions, you must create divisions and assign records to divisions to make sure that your data is categorized effectively.")
- [Transferring Multiple Records Between Divisions](https://help.salesforce.com/s/articleView?id=xcloud.admin_divisionchange.htm&release=264.0.0&type=5 "Select groups of records to move into or between divisions.")
- [Change the Default Division for Users](https://help.salesforce.com/s/articleView?id=xcloud.user_defaultdivision_users.htm&release=264.0.0&type=5 "If you can manage user settings, you can change a user’s default division.")
- [Reporting With Divisions](https://help.salesforce.com/s/articleView?id=xcloud.reports_division.htm&release=264.0.0&type=5 "If your organization uses divisions to segment data, you can customize your reports to show records within specific divisions.")