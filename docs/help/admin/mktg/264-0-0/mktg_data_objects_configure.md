---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57702329674df6b6f3d55404a731b583c35d360960a132d4861ca01a54255a22
title: Configure Marketing Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_data_objects_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_data_objects_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d458057b1b07e60dcb01d9ebfa69b7a663f62c88b6f1d42204af7140fc07466
description: Complete some basic setup steps so that your users can work with marketing objects. Individual users can also configure their accounts so that the Data Management tab appears earlier in the list of Marketing tabs.
products:
  - Marketing
release: "264"
---
# Configure Marketing Objects

Complete some basic setup steps so that your users can work with marketing objects. Individual users can also configure their accounts so that the Data Management tab appears earlier in the list of Marketing tabs.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

## Add Marketing Object Permissions to Permission Sets

Before users can view, create, or delete marketing objects, configure the appropriate permissions. You can add the necessary permissions to the Marketing Cloud Admin, Marketing Cloud Manager, or any other permission set you use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d85331e74">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85331e74 ">To modify user permissions:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85331e74 ">Manage Users</td>

            </tr>
          </tbody>
        </table>

1. From Setup, enter Permission Sets in the Quick Find box, and then select **Permission Sets**.
2. From the list of permission sets, select the permission set to add marketing object access to. For example, to modify permissions for marketing admins, select **Marketing Cloud Admin**.
3. Click **View Summary**.
4. In the Permission Set Information section, on the User Permissions tab, click **Add**.
5. On the Add User Permissions window, select the permissions to add to the permission set. Select one of these options:
    - **ViewAllMarketingObjectRecords**: Users with this permission can view records from any marketing object.
    - **ManageMarketingObjects**: Users with this permission can view records from any marketing object, and can create and delete marketing objects.
6. Click **Add**.

## Show the Data Management Tab for Marketing Users

Add the Data Management tab to the default set of tabs for marketing users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d85331e192">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85331e192 ">To modify tab settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85331e192 ">Manage Profiles and Permission Sets</td>

            </tr>
          </tbody>
        </table>

1. From Setup, enter Profiles in the Quick Find box, and then select **Profiles**.
2. From the list of profiles, select **Marketing User**.
3. Click **Edit**.
4. In the Tab Settings section, for Data Management, select **Default On**.
5. Save your changes.

## Configure Marketing Tabs

If you don’t see the Data Management tab when you log in to Marketing Cloud Next, add it and rearrange the tab list.

1. In the tab bar, click the pencil icon (![A pencil, which indicates that you can edit an item or property.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_content_edit_pencil_icon.png)).
2. On the Edit Marketing App Navigation Items window, click **Add More Items**.
3. On the Add Items window, next to Data Management, click the plus icon (![A plus sign within a circle, which indicates that you can add an item to a selection.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/plus_sign_button.png)).
4. Save your changes.
5. Optionally, reorganize the list of navigation items to move the Data Management tab higher in the list.