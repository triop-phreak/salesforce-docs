---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb913a769ff8e35ae54dee9ec40eaece35c88efa0ff1ff22d8476aa6b64c3507
title: Create a Custom List View in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/customviews.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.customviews.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4a1eafa6ec6618f3e4fca69eebc60503c4ab08e81add14fd851424d4db55005
description: To see a specific set of contacts, documents, or other object records, create a custom list view.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create a Custom List View in Salesforce Classic

To see a specific set of contacts, documents, or other object records, create a custom list view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12317e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12317e61 ">To create custom list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12317e61 ">Read on the type of record included in the list AND Create and Customize List
              Views</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12317e61 ">To create, edit, or delete public list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12317e61 ">Manage Public List Views</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12317e61 ">To share list views with groups of users by role:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12317e61 ">View Roles and Role Hierarchy</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note These steps work in Salesforce Classic. If you see the App Launcher icon (![../images/app\_launcher\_icon.png](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/app_launcher_icon.png)) on the left side of the navigation bar at the top of your screen, you're in Lightning Experience. If not, you're in Salesforce Classic.

1. Click **Create New View** at the top of any list page or in the Views section of any tab home page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note If you don’t see **Create New View**, you don’t have the “Create and Customize List Views” permission. To request the permission, contact your Salesforce admin.
2. Enter the view name. The view name is shown in the views dropdown list.
    
    ![View Name edit screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/ui_list_view_create_name.png)
3. Enter a unique view name. The API and managed packages use this unique name.
    
    The unique name must be unused in both public and private list views. Private list views are only searchable if you have access to them.
4. Specify your filter criteria. If you want more filter fields, click **Add Filter Logic...** and then click **Add Row**. You can have up to 10 fields in your filter criteria.
    
    Usually, you filter by additional fields. For example, this image shows a list view that displays only active accounts in the org whose Billing City is equal to “San Francisco.”
    
    ![Filter criteria edit screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/ui_list_view_create_filter.png)
    
    Entering illogical filter criteria, such as someDate <= null, can cause unexpected behavior in a list view. When you use a list view in a more strict context, such as with a Visualforce standard list controller, illogical filter criteria can cause errors.
5. Select the fields you want to display on the list view.
    
    The default fields are automatically selected. From the fields that are in your page layout, you can display up to 15 different fields in your view.
    
    ![Field Display selection screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/ui_list_view_create_fields.png)
    
    When you select a long text area field, the list view displays up to 255 characters.
6. Click **Save**. The view appears in the View dropdown list so you can access it later.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_example.png)

Example

Here’s what your list view can look like when you’re done:

![Final set of list views](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/ui_list_view_create.png)

You can change the number of records displayed per page using the dropdown on the lower-left corner of the list view.

As a Salesforce admin or a user with the “Manage Public List View” permission, you can hide the list view, so only you can see it. Click **Edit** next to the list view name. Select **Visible to certain groups of users**. Choose the type of group or role from the dropdown list, select the group or role from the list, then click **Add**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note If you don’t see Roles or Roles and Internal Subordinates, you don’t have the Enforce View Roles and Role Hierarchy permission.

Enterprise, Unlimited, Performance, and Developer Edition users can give access to a public group or role, including all users below that role.

List views are visible to your Experience Cloud site users with Customer Community Plus, Partner Community, Lightning Platform Starter, and Lightning Platform Plus licenses, if the **Visible to all users** setting is enabled for views of objects in site user profiles. To make list views visible only to your Salesforce users, select **Visible to certain groups of users**. Then share the view with the All Internal Users group or a selected set of internal groups and roles.

When implementing an Experience Cloud site, create custom views that contain only relevant information for site users. Then make those views visible to site users by sharing them with the All Customer Portal Users group, or a set of site groups and roles.

When you enable digital experiences, list views shared with the Roles and Internal Subordinates sharing group are automatically shared with the Roles, Internal, and Portal Subordinates group instead. If you don’t want external users to access these list views, update your sharing settings.