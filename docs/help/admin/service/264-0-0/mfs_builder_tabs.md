---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d88c119170b81359c1f4252e86b607d2338d9126ef1ae274daf1ceedc1ccda88
title: Work with Tabs in the Field Service Mobile App Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_builder_tabs.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_builder_tabs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 476bab67cee78384fdc491619a9740619983166fd1558ca7c7c7edc904ade88a
description: Choose tab types and their placement, and add other customizations to create workflows optimized for your mobile app users.
products:
  - Field Service
release: "264"
---
# Work with Tabs in the Field Service Mobile App Builder

Choose tab types and their placement, and add other customizations to create workflows optimized for your mobile app users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86640e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86640e80 ">For admins to create and manage email templates and content in a builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86640e80 ">Customize application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86640e80 ">For admins to create and manage email templates and content in a builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86640e80 ">Content Builder Access </td>

          </tr>
        </tbody>
      </table>

- **[Assign a Native Field Service Page to a Tab](https://help.salesforce.com/s/articleView?id=service.mfs_builder_tabs.htm&release=264.0.0&type=5)**  
    Improve workflows for your users by creating tabs for frequently accessed information.
- **[Assign a List View Page to a Tab](https://help.salesforce.com/s/articleView?id=service.mfs_builder_tabs.htm&release=264.0.0&type=5)**  
    Create tabs containing list views so your users can easily see what’s needed to get the job done.
- **[Change the Icon for a Tab](https://help.salesforce.com/s/articleView?id=service.mfs_builder_tabs.htm&release=264.0.0&type=5)**  
    Style your tabs so users know the tabs’ function at a glance.
- **[Assign a Lightning Web Component (LWC) Page to a Tab](https://help.salesforce.com/s/articleView?id=service.mfs_builder_tabs.htm&release=264.0.0&type=5)**  
    Extend tab functionality with Lightning web components.
- **[Assign a Lightning Web Component with Attributes to a Tab](https://help.salesforce.com/s/articleView?id=service.mfs_builder_tabs.htm&release=264.0.0&type=5)**  
    Add a Lightning Web Component (LWC) that contains attributes as a tab.
- **[Reorder Tabs](https://help.salesforce.com/s/articleView?id=service.mfs_builder_tabs.htm&release=264.0.0&type=5)**  
    Change tab order to work efficiently for your users.
- **[Delete a Tab](https://help.salesforce.com/s/articleView?id=service.mfs_builder_tabs.htm&release=264.0.0&type=5)**  
    Delete tabs that aren't needed.
- **[Set Up Content Libraries](https://help.salesforce.com/s/articleView?id=service.mfs_builder_tabs.htm&release=264.0.0&type=5)**  
    To organize files related to Field Service objects, create content libraries.

## Assign a Native Field Service Page to a Tab

Improve workflows for your users by creating tabs for frequently accessed information.

1. In the Component palette, pick a page (**Content Libraries**, **Inventory**, **Notifications**, **Schedule**, or **Time Sheets**) and drag it to the canvas.
2. If you want to move the tab to a different location, drag the move icon (![Move icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/directional.png)) to the new location.
3. Select a filter to set the default list view for the tab. This filter is the list view mobile workers see when they first open on the tab. Apply up to three filters for Time Sheets to assign list views for offline priming.
4. Name the tab in the Tab Label field.
5. In the status bar, click **Save**.

## Assign a List View Page to a Tab

Create tabs containing list views so your users can easily see what’s needed to get the job done.

1. In the Component palette, drag **List View** to the canvas.
2. In the Properties pane, select which object you want to create a list from.
3. If it’s allowed for the object type, choose how to filter the list.
4. Name the tab in the Tab Label field.
5. In the status bar, click **Save**.

## Change the Icon for a Tab

Style your tabs so users know the tabs’ function at a glance.

1. To change the icon, in the canvas, click the tab whose icon you want to change.
2. Click the **X** next to the current icon, and then click **Select Icon**.
3. Choose an icon and click **Select**.
4. Click **Save**.
5. In the status bar, click **Save**.

## Assign a Lightning Web Component (LWC) Page to a Tab

Extend tab functionality with Lightning web components.

1. In the Component palette, drag **Lightning Web Component (LWC)** to the canvas.
2. Select which LWC Page for the tab to navigate to.
    
    The list is based on which global quick actions you created
3. Name the tab in the Tab Label field.
4. To change the icon, click the **X** next to the current icon, and then click **Select Icon**.
5. Choose an icon and click **Select**.
6. In the status bar, click **Save**.

## Assign a Lightning Web Component with Attributes to a Tab

Add a Lightning Web Component (LWC) that contains attributes as a tab.

1. In the Component palette, drag **LWC Attributes** to the canvas.
2. Select an LWC with attributes in the properties pane.
    
    The component and attributes must have the Experience Container Salesforce Field Service (ECSFS) target type.
3. Name the tab in the Tab Label field.
4. To change the icon, click the **X** next to the current icon, and then click **Select Icon**.
5. Choose an icon and click **Select**.
6. In the status bar, click **Save**.

#### See Also

- [Lightning Web Components Developer Guide: XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/guide/reference-configuration-tags.html)

## Reorder Tabs

Change tab order to work efficiently for your users.

1. In the canvas, hover over the tab you want to move.
2. In the menu that appears, drag the move icon (![Move icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/directional.png)) to the new location in the preview. Changing the order of the tabs can change which tabs are moved onto the More page.

## Delete a Tab

Delete tabs that aren't needed.

1. In the canvas, hover over the tab you want to delete.
2. In the menu that appears, click the delete icon (![Delete icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/delete.png)).
3. Click **Delete** to confirm.

## Set Up Content Libraries

To organize files related to Field Service objects, create content libraries.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note To use the content libraries feature on the Field Service mobile app, you must create custom content libraries. The default Asset Library folder doesn’t work with content libraries. If you try to open Asset Library on the Field Service mobile app, you receive an error message on both Android and iOS.

1. From Setup, in the Quick Find box, enter and select **Field Service Mobile App Builder**.
2. Select a configuration to add your custom Content Libraries tab to.
3. In the Component palette, drag **Content Libraries** to the canvas.
4. Name your tab with a custom tab label and, optionally, add an icon.
5. From the App Launcher, navigate to the Field Service Mobile App Builder. From the Mobile App Builder, grant access to people or public groups by navigating to **Files** | **Libraries** | **Manage Members**.
    
    In the Field Service mobile app, if a user opens a file in the Content Libraries tab while online, that same file remains available offline. Files that aren’t opened online aren’t available offline.