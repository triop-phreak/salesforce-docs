---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80dd3732de648a2a4fdedd2207035a9911b0314f57ad16b5dc2d93213d1ea503
title: See the Count of Permission Set Groups a Permission Set Is Added To
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_sets_group_count.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_sets_group_count.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56dfb108b3f21be9bf670a4c975df88b66a5b430fba788c09075481d0bf02540
description: See how many permission set groups a specific permission set is included in. This count can help you to estimate the potential impact on your users before making a change to a permission set.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# See the Count of Permission Set Groups a Permission Set Is Added To

See how many permission set groups a specific permission set is included in. This count can help you to estimate the potential impact on your users before making a change to a permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15966e88">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15966e88 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15966e88 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15966e88 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15966e88 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15966e88 ">To create a permission set group:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15966e88 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Select a permission set.
3. View the count in the Permission Set Groups Added To field.

#### See Also

- [Add Permission Sets to Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_create_with_perm_sets.htm&release=264.0.0&type=5 "After you’ve created a permission set group, you can add permission sets to the group based on the needs of a particular user job role or persona.")
- [Manage Permissions in the Permission Set and Permission Set Group Access Summaries](https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&release=264.0.0&type=5 "To help you manage your users’ permissions, you can see and update all object, user, field, and custom permissions that are enabled for a permission set or permission set group in its summary page. You can also manage which permission set groups the permission set is included in and vice versa.")