---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52b24d25453940d579fa7c1e34da23950a3fbef3d122ef909b1bbf2cd309c9df
title: Work with Permission Set Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_sets_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_sets_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1847db28a5f97b5b18578fc45a583e067cbd93b8e43a7f9db0378302b4b4c5d
description: Create list views to help view and manage your permission sets. You can also edit permissions in multiple permission sets at the same time using list views.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Work with Permission Set Lists

Create list views to help view and manage your permission sets. You can also edit permissions in multiple permission sets at the same time using list views.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14894e88">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14894e88 ">To create, edit, and delete permission set list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14894e88 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14894e88 ">To edit multiple permission sets from the list view:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14894e88 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5 "A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.")
- [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&release=264.0.0&type=5 "Create permission sets that contain the permissions necessary for your users to complete a specific job or task.")

## Create and Edit Permission Set List Views

You can create permission set list views to view a set of permission sets with the fields that you choose.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. In the Permission Sets detail page, click **Create New View**, or select a view and click **Edit**.
3. Enter the view name.
4. Under Specify Filter Criteria, specify the conditions that the permission sets must match, such as Modify All Data equals True.
    1. To search for and select the setting you want, type a setting name, or click the lookup icon. You can add filters on permission set details and permissions.
    2. Choose a filter operator.
    3. Enter the value that you want to match.
    4. To specify another filter condition, click **Add New**. You can specify up to 25 filter condition rows. Permission sets that match all of the filter conditions are displayed.
5. Under Select Columns to Display, specify the permission set details or permissions that you want to appear as columns in the list view. You can add up to 15 columns in a single list view.
    1. From the Search dropdown list, select the type of setting you want to search for.
    2. Enter part or all of a word in the setting you want to add and click **Find**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
        
        Note If the search finds more than 500 values, no results appear. Use the preceding steps to refine your search criteria and show fewer results.
    3. To add or remove columns, select one or more column names and click the **Add** or **Remove** arrow.
    4. Use the **Top**, **Up**, **Down**, and **Bottom** arrows to arrange the columns in the sequence you want.
6. Click **Save**, or if you're cloning an existing view, rename it and click **Save As**.

## Edit Multiple Permission Sets with Permission Set List Views

You can change permissions in up to 200 permission sets directly from the list view, without accessing individual permission set pages.

Editable cells display a pencil icon (![Editable Field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/pencil.png)) when you hover over the cell, while non-editable cells display a lock icon (![Uneditable Field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/lock.png)).

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_warning.png)

Warning Use care when editing permission sets with this method. Because permission sets affect a user's access, making mass changes can have a widespread effect on users in your organization.

1. Select or create a list view that includes the permission sets and permissions you want to edit.
2. To edit multiple permission sets, select the checkbox next to each permission set you want to edit.
    
    If you select permission sets on multiple pages, Salesforce remembers which permission sets are selected.
3. Double-click the permission you want to edit.
    
    For multiple permission sets, double-click the permission in any of the selected permission sets.
4. In the dialog box that appears, enable or disable the permission.
    
    In some cases, changing a permission may also change other permissions. For example, if “Customize Application” and “View Setup and Configuration” are disabled and you enable “Customize Application,” then “View Setup and Configuration” is also enabled. In this case, the dialog box lists the affected permissions.
5. To change multiple permission sets, select **All n selected records** (where n is the number of permission sets you selected).
6. Click **Save**.

If any errors occur, an error message appears, listing each permission set in error and a description of the error. Click the permission set name to open the permission set detail page. The permission sets you've clicked appear in the error window in gray, strike-through text. To view the error console, you must have pop-up blockers disabled for the Salesforce domain.

Any changes you make are recorded in the setup audit trail.