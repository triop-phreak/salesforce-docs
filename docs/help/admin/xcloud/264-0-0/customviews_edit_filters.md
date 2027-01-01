---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a96473fcdcc5b13e134326e3b34e3d9acd2102061c4941f6d770b55a55b6c22
title: Edit List View Filters in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/customviews_edit_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.customviews_edit_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8874e5233412edbbf7999ff74e44277a3da12b3189cb75bbdce6a7ecc7e09ca
description: To change a list view’s filters, edit the list.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Edit List View Filters in Salesforce Classic

To change a list view’s filters, edit the list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17151e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17151e55 ">To edit list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17151e55 ">Read on the type of record included in the list AND Create and Customize List
              Views</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17151e55 ">To create, edit, or delete public list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17151e55 ">Read on the type of record included in the list AND Create and Customize List Views
              AND Manage Public List Views</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note These steps work in Salesforce Classic. If you see the App Launcher icon (![../images/app\_launcher\_icon.png](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/app_launcher_icon.png)) on the left side of the navigation bar at the top of your screen, you're in Lightning Experience. If not, you're in Salesforce Classic.

1. Click **Edit** next to the list view name.
    
    If you see Clone instead of Edit, you don’t have permission to edit this list view. Clone the list view and save it under a different name, and then edit the cloned list view.
2. In Specify Filter Criteria, change your Filter By Owner selection, if desired. Add or change the Field, Operator, or Value selections in Filter By Additional Fields.
3. To apply your edited filters to the list view, click **Save**.

All users with access to the list view see the results of your saved changes.