---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0798c9be61cc37f8050af4d773413633ab8bcd1520616600d22be6c291525c7
title: View and Manage Your Permission Set Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_permissionset_licenses_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53982a6da5dbf53d20a98770996dc9809b55a4310a710624bb918a58e08bda36
description: View information about the permission set licenses that you purchased and manage user assignments.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# View and Manage Your Permission Set Licenses

View information about the permission set licenses that you purchased and manage user assignments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9235e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9235e75 ">To view permission set licenses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9235e75 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

To learn how to check your remaining licenses, watch [![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/play_btn.png)How Many Licenses Have I Used? (English Only)](https://salesforce.vidyard.com/watch/SCaWwN9J9rCi673iicuT72).

1. From Setup, in the Quick Find box, enter Company Information, and then select **Company Information**.
2. View the Permission Set Licenses related list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note When you add licenses, remove licenses, activate users, or deactivate users, it can take Salesforce up to 24 hours to refresh the license count shown on the Company Information page. If more than 24 hours have passed since you made changes and the number of licenses on the Company Information page still appears to be incorrect, contact Salesforce Customer Support.
3. Click the name of the permission set license to see more details. On this page, you can see information on available seats and the permissions included in the license.
    
    ![Detail page for a permission set license.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/permission_set_license_detail.png)
4. To view users already assigned to this permission set license, click **View Users**.
5. To assign users to the license, click **Assign Users**. You can assign multiple users at the same time.
6. Optionally, to enable this permission set license for integrations and allow Salesforce integration features to access data, click **Enable for Integrations**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note If integrations are required for feature functionality and the license isn't enabled for integrations, you receive an error when setting up the session-based permission set or executing the feature. Only enable integrations if necessary for the feature.

For information on purchasing permission set licenses, contact your Salesforce account representative.

#### See Also

- [Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&release=264.0.0&type=5 "Permission set licenses entitle users to access additional features not included in their assigned user license. Users can be assigned any number of permission set licenses.")
- [Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&release=264.0.0&type=5 "You might need to assign a permission set license to a user before you can assign certain permissions.")