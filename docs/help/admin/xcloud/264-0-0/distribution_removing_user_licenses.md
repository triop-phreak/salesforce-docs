---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64ae31da19cb493fb6ebb90b29600f8eeffc9f9cfca70211bb7f5f6c43c93498
title: Remove Licenses for Installed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/distribution_removing_user_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.distribution_removing_user_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a96492ee13ae87b8f65435ea11afca1e4b1e8af4ccdbd84786ad683633fb4e8c
description: If an individual or group at your company no longer needs access to a package, you can remove their licenses so they’re available for others to use.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Remove Licenses for Installed Packages

If an individual or group at your company no longer needs access to a package, you can remove their licenses so they’re available for others to use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18695e78">User
            Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18695e78 ">To manage licenses for an installed package:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18695e78 ">Manage Package Licenses</td>

        </tr>
      </tbody>
    </table>

1. From Setup, enter Installed Packages in the Quick Find box, then select **Installed Packages**.
2. Click **Manage Licenses** next to the package name.
3. Click **Remove Multiple Users**.
4. To show a filtered list of items, select a predefined list from the View dropdown list, or click **Create New View** to define your own custom views.
5. Click a letter to filter the users with a last name that corresponds with that letter or click **All** to display all users who match the criteria of the current view.
6. Select users.
    - To select individual users, use the checkboxes. Selected users appear in the Selected for Removal list. When the list includes all users for which you want to remove licenses, click **Remove**.
    - To select all users in the current view, click **Remove All Users**, then click **OK**.

#### See Also

- [Manage Licenses for Installed Packages](https://help.salesforce.com/s/articleView?id=xcloud.distribution_managing_licenses.htm&release=264.0.0&type=5 "When you install a licensed managed package from AppExchange, you purchase a certain number of licenses from the provider. You can assign each license to a user within your org. If you assign all available licenses, but want to grant licenses to additional users, you can reassign a license, or purchase more. To get more licenses, contact the provider of the managed package.")