---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a4b6ece5e7ec6aa3cdc5469b80d3b3b738d44e18d1a8d40a3712fd5cd128a21
title: Monitor Queue Members with Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/queues_membership_reporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.queues_membership_reporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 213ed2127087e81f8ae1174003e92241737936b13e9e98dfe2c4e3db621715fb
description: See all users, roles, public groups, and territories added to your queues. Create a custom report type before building reports on queue members.
products:
  - Service Cloud
release: "264"
---
# Monitor Queue Members with Reports

See all users, roles, public groups, and territories added to your queues. Create a custom report type before building reports on queue members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91058e59">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91058e59 ">To create and update custom report types:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91058e59 ">
                <p>Create and Customize Reports</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Manage Custom Report Types</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91058e59 ">To create, edit, and delete reports:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91058e59 ">
                <p>Create and Customize Reports</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Manage Custom Report Types</p>
              </td>

            </tr>
          </tbody>
        </table>

- **[Create a Custom Report Type for Queue Members](https://help.salesforce.com/s/articleView?id=service.queues_membership_reporting.htm&release=264.0.0&type=5)**  
    Before you can build reports on queue members, create a custom report type.
- **[Report on Queue Membership](https://help.salesforce.com/s/articleView?id=service.queues_membership_reporting.htm&release=264.0.0&type=5)**  
    Build a report on queue members. Queue members can be users, roles, public groups, territories, connections, and partner users.

## Create a Custom Report Type for Queue Members

Before you can build reports on queue members, create a custom report type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91058e193">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91058e193 ">To create and update custom report types:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91058e193 ">
                  <p>Create and Customize Reports</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Manage Custom Report Types</p>
                </td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Report Types, and then select **Report Types**.
2. Select **Group Member** as the Primary Object. Queues are a type of group.
3. Add a label and description.
4. Choose which category to store the report in.
5. Select a Deployment Status.
6. Click **Next**, and then save.
7. To customize which fields are displayed in the custom report type, in the Fields Available for Reports section, click **Edit Layout**. To add fields, click **Add fields related via lookup**, and then select any of these supported fields: Group ID, Group Name, Group Type, Included Group ID, Included Group Name, Included Group Type, User ID, User Full Name, User Active, User Type, and User Email. Click **OK**, and then click **Save**.
8. Save your work.

## Report on Queue Membership

Build a report on queue members. Queue members can be users, roles, public groups, territories, connections, and partner users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91058e363">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91058e363 ">To create and update custom report types:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91058e363 ">
                  <p>Create and Customize Reports</p>
                  <p>AND</p>
                  <p style="margin-bottom:0;">Manage Custom Report Types</p>
                </td>

              </tr>
            </tbody>
          </table>

Here’s how to configure a sample queue members report.

1. Create a new report. Select the custom report type created for queue members.
2. To see all queue members, adjust your filters so that Show Me is set to **All group member** and Created Date is set to **All Time**.
3. Under Columns, select which fields to display.
4. To see only members of queues and filter out other types of groups, add a filter for Group: Type so that the field’s value must equal Queue. There are multiple values available for Group: Type, but only Queue and Regular, for public groups, are supported.
5. Group rows to help with your analysis. For example, group by the queue’s name or ID to see which users or other included groups are members. You can also group by the member’s name or ID to see which queues they’re added to.
6. To help with your analysis, add charts for a visual overview of your data.

For queues containing all users in a specified role, the report displays the role sharing group ID in the Included Group: Group ID field. The role’s ID isn’t displayed. For more information, see [Role and Territory Sharing Groups](https://help.salesforce.com/s/articleView?id=platform.users_role_terr_sharing_groups.htm&type=5&language=en_US) in Salesforce Help.

#### See Also

- [Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)
- [Build a Report](https://help.salesforce.com/s/articleView?id=analytics.rd_reports_build.htm&type=5&language=en_US)
- [_Object Reference for the Salesforce Platform_: GroupMember](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_groupmember.htm)