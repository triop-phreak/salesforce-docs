---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b875f45117d5c57b08d516366018dfeb60ee93f4065f53e90dd8f4e5355d8fbf
title: Create User Provisioning for Connected Apps Custom Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/connected_app_user_provisioning_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.connected_app_user_provisioning_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f511381c4b218a5580ee113beeeeac578b8b9df2a0b82eb34252c5c01a2cd01
description: Salesforce orgs with user provisioning for connected apps can run reports that show provisioning accounts, requests, and other information using custom report types.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create User Provisioning for Connected Apps Custom Reports

Salesforce orgs with user provisioning for connected apps can run reports that show provisioning accounts, requests, and other information using custom report types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and
              Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Connected Apps can be created in: <strong>Group</strong>, <strong>Essentials</strong>,
                <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">Connected Apps can be installed in: All editions</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25640e97">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25640e97 ">To create or update custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25640e97 ">Manage Custom Report Types</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25640e97 ">To delete custom report types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25640e97 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. Make sure you’re familiar with custom report types and the general steps for creating and maintaining them.
2. Create custom report types relating these objects and configuring them as necessary. Make all fields available for reporting. Add each report to the User Provisioning report type category. Provide a clear name and description for each report type so users who create reports can understand which one to use for their needs.
    
     
    | Primary Object | Description |
    | --- | --- |
    | User Provisioning Accounts | Contains information that links a Salesforce user account with an account in a third-party system, such as G Suite, for users of connected apps with Salesforce user provisioning enabled. |
    | User Provisioning Logs | Contains messages generated during the process of provisioning users for third-party applications. |
    | User Provisioning Mock Targets | Contains user data for testing before committing the data to a third-party system for user provisioning. |
    | User Provisioning Requests | Contains information about individual provisioning requests for each user. |

#### See Also

- [User Provisioning for Connected Apps](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_user_provisioning.htm&release=264.0.0&type=5 "You can use a connected app to link your users with a third-party app. User provisioning for a connected app simplifies account creation and links your Salesforce users’ accounts to their third-party accounts. After the accounts are linked, you can configure the App Launcher to display the connected app as a tile. With a single click, users get instant access to the third-party app.")
- [_Create a Custom Report Type_](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)