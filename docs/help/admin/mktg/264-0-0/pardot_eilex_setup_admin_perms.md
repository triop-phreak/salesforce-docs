---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1a5bedae55d7b78ba9dd5a89b54b31b85e964a0fbeae01e185d974bc9891391
title: Assign Admin Permissions for Enhanced Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_eilex_setup_admin_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_setup_admin_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0eb228ed1320550072c1ad62432ff830c1200a9aef1d560198923598b6e01f9c
description: Make sure that the person configuring enhanced email in Account Engagement has the appropriate access. You can quickly create a permission set with the necessary permissions on the Content Setup page. A Salesforce admin is best equipped to assign the permissions that are required.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Assign Admin Permissions for Enhanced Email

Make sure that the person configuring enhanced email in Account Engagement has the appropriate access. You can quickly create a permission set with the necessary permissions on the Content Setup page. A Salesforce admin is best equipped to assign the permissions that are required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>any Account Engagement Edition</span> with Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62567e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62567e72 ">To access Marketing Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62567e72 ">
              <p>View Setup and Configuration </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62567e72 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62567e72 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62567e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62567e72 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Marketing Setup, in the Quick Find Box, enter Content, and then select **Content Setup**.
2. To create the necessary permission set, click **Create Permission Set** and save.
3. From Setup, click **Manage Assignments**.
4. On the permission set page, click **Manage Assignments** again.
5. To select the admin user who configures email, click **Add Assignments**.
6. Select a user, and then click **Assign**.
7. For easy access to Salesforce Digital Experiences, add the CMS Workspaces and CMS Channels tabs to your Account Engagement Lightning App toolbar.

#### See Also

- [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US)
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)