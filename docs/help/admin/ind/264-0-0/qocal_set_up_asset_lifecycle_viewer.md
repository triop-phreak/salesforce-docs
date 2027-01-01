---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdf1843e6c4e539ed2f6fb988b189d21efbb31bd9f3f29d3580c297763d08929
title: Add the Managed Asset Viewer Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_asset_lifecycle_viewer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_asset_lifecycle_viewer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5954c7822032bb31d277b629dbd0a3084381f30952a7fd83e6258840798d9cc8
description: To view a consolidated list of lifecycle-managed assets, add the Managed Asset Viewer to your account and contract record pages. The Managed Asset Viewer shows standalone and bundled assets. Users expand bundled assets to view the bundle hierarchy and edit data within the viewer or through a side panel.
products:
  - Revenue Cloud
release: "264"
---
# Add the Managed Asset Viewer Page Layouts

To view a consolidated list of lifecycle-managed assets, add the Managed Asset Viewer to your account and contract record pages. The Managed Asset Viewer shows standalone and bundled assets. Users expand bundled assets to view the bundle hierarchy and edit data within the viewer or through a side panel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45193e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45193e69 ">To add the Managed Asset Viewer component to page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45193e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The Managed Asset Viewer component shows the assets for Revenue Cloud contracts only when an application usage assignment named RevenueLifecycleManagement exists.

Users expand their asset view by selecting the asset name to turn on the side panel for more details and attributes. Users edit data within the Managed Asset Viewer or through the side panel. To go to the asset record, click **View** on the asset row action.

1. From the management settings for the Accounts or Contracts object that you want to edit, go to Page Layouts.
2. Create a page layout or modify an existing one.
3. In the Related Lists section, ensure that the Assets related list is on the page.
4. Edit the columns in the Assets related list by clicking the gear icon and selecting the fields to show as columns.
    
    The Assets related list fields determine the default fields in the Managed Assets related list.
5. Save your changes.
6. Go to Lightning Record Pages, select your page layout, and click **Edit** to open the Lightning App Builder.
7. Drag the Related Lists component and the Managed Asset Viewer component on the layout.
8. Select the checkbox to show the side panel when a user clicks a record link.
    
    The Assets related list and the Managed Assets related lists appear on the page. By default, the Managed Assets list shows the same columns that are shown in the Assets related list.
9. Configure the columns in the Managed Assets related list.
10. To change columns, click **Select** under Display Columns, select columns from the Available list, and move them to the Selected list.
    
    The Managed Asset Viewer shows your selected columns.
11. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The Asset Viewer shows only attributes active on the current date; attributes with future start dates remain hidden until they become effective.