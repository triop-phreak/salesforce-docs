---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31bb0120c5dfa675ae889d21dd3f518afe66111be461b69b0d035a00d24c1f1b
title: Assign Licenses for Installed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/distribution_assigning_user_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.distribution_assigning_user_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbd4e4ddcb07b7951ce5942d32cf8994f12855078b113856151e3edfda6c78f6
description: To give users access to a package that you installed, assign licenses in Setup. If you purchased a site license or if the managed package isn't licensed, Salesforce assigns licenses to all your users and you can’t manage licenses. Your users can use the package as long as they have the appropriate permissions.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Assign Licenses for Installed Packages

To give users access to a package that you installed, assign licenses in Setup. If you purchased a site license or if the managed package isn't licensed, Salesforce assigns licenses to all your users and you can’t manage licenses. Your users can use the package as long as they have the appropriate permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113560e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113560e80 ">To manage licenses for installed packages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113560e80 ">Manage Package Licenses</td>

          </tr>
        </tbody>
      </table>

To assign licenses to specific users:

1. From Setup, enter Installed Packages in the Quick Find box, then select **Installed Packages** to find the installed package that has available licenses.
2. Click the **Manage Licenses** link next to the package name.
3. Click **Add Users**.
4. Choose a view from the dropdown list, or click **Create New View** to build a new custom view.
5. Select a letter to filter the users with a last name that corresponds with that letter, or click **All** to display all users who match the criteria of the current view.
6. Select users.
    1. To select individual users, use the checkboxes. Selected users are listed in the Selected list. When the list includes all users to which you want to assign licenses, click **Add**.
    2. To select all users for the current view, click **Add All Users** then click **OK**.
7. (Optional) Certain managed packages created by Salesforce require external access to data within your org. To allow an installed managed package to connect with external data, click **Enable for Platform Integrations**. Alternatively, to revoke access between an installed managed package and external data, click **Disable for Platform Integrations**. Enable this functionality only upon request from a Salesforce-owned managed package.

#### See Also

- [Manage Licenses for Installed Packages](https://help.salesforce.com/s/articleView?id=xcloud.distribution_managing_licenses.htm&release=264.0.0&type=5 "When you install a licensed managed package from AppExchange, you purchase a certain number of licenses from the provider. You can assign each license to a user within your org. If you assign all available licenses, but want to grant licenses to additional users, you can reassign a license, or purchase more. To get more licenses, contact the provider of the managed package.")