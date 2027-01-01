---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f22fdbaa247000613ef5e50ce336c50ca5e67b6199581d46898261c2783134c8
title: Report on Permission Assignments by User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_uapa_report_user_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_uapa_report_user_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0cd65c9845356e82244e2d40f72eb8f68c74595b1dc99aab2a2ce229d99341d
description: Create a report of which users are assigned a given permission using the User Access and Permissions Assistant app.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Report on Permission Assignments by User

Create a report of which users are assigned a given permission using the User Access and Permissions Assistant app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Starter</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52536e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52536e56 ">To use the User Access and Permissions Assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52536e56 ">API Enabled AND Assign Permission Sets AND Customize Application AND Manage Custom
              Permissions AND Manage Profiles and Permission Sets AND Manage Session Permission Set
              Activations AND View Roles and Role Hierarchy AND View Setup and Configuration</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52536e87">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52536e87 ">To access the User Access and Permissions Assistant:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52536e87 ">User Access &amp; Permissions Assistant Access</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note This topic is about the User Access and Permissions Assistant app. For information on downloading this app from AppExchange and installing it, see [Install the User Access and Permissions Assistant](https://help.salesforce.com/s/articleView?id=platform.perm_install_uapa.htm&release=264.0.0&type=5 "To use the User Access and Permissions Assistant, enable the Tooling API. Then download the app from AppExchange, and assign the packaged permission set that comes with the app.") in Salesforce Help.

1. In the User Access and Permissions Assistant, select **Report**.
2. Select the permission to report on. These permission types are available.
    1. User Permissions
3. Optionally, filter on the user attributes to narrow your report results.
4. Click **Run Report**. The report returns a maximum of 5,000 rows.
5. To export as a CSV file, click **Export Report**. The currently displayed rows are exported, up to a maximum of 100 rows.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note To add additional filters, you must reload the page and reselect the permission to report on.

#### See Also

- [Install the User Access and Permissions Assistant](https://help.salesforce.com/s/articleView?id=platform.perm_install_uapa.htm&release=264.0.0&type=5 "To use the User Access and Permissions Assistant, enable the Tooling API. Then download the app from AppExchange, and assign the packaged permission set that comes with the app.")