---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78b9b5a563614fe8b803db9c9686f919e4b9807aba516b3581122219b69d90fc
title: Set Up Salesforce Field Service App for Inventory Count
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventorycount_field_service_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_field_service_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3e96132d07bad0dd403d1b28e8983b80aaef25e9c34d66de7c3ddf1f4f06130
description: The Salesforce Field Service mobile app is an intuitive, offline-first app that helps companies manage their field service and onsite operations. Inventory auditors can easily enter product counts, scan product barcodes, and note count observations by using the app. Set up the Salesforce Field Service mobile app, and customize it based on your unique processes. To help auditors perform counts, add the Inventory Count Assessment list view to a Salesforce Field Service app configuration by using the Field Service Mobile App Builder.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Salesforce Field Service App for Inventory Count

The Salesforce Field Service mobile app is an intuitive, offline-first app that helps companies manage their field service and onsite operations. Inventory auditors can easily enter product counts, scan product barcodes, and note count observations by using the app. Set up the Salesforce Field Service mobile app, and customize it based on your unique processes. To help auditors perform counts, add the Inventory Count Assessment list view to a Salesforce Field Service app configuration by using the Field Service Mobile App Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33288e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33288e58 ">To customize the Field Service mobile app:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33288e58 ">
              <p>Access drag-and-drop content builder system permission</p>
              <p>AND</p>
              <p>Custom applications for Field Service mobile system permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application system permission</p>
            </td>
          </tr>
        </tbody>
      </table>

1. [Set up and customize the Salesforce Field Service mobile app.](https://help.salesforce.com/s/articleView?id=service.mfs_customize.htm&language=en_US)
2. [Grant users the required access to use the Salesforce Field Service mobile app.](https://help.salesforce.com/s/articleView?id=service.mfs_perms_standard.htm&language=en_US)
3. Add the Inventory Count Assessment list to a Field Service app configuration.
    1. From Setup, in the Quick Find box, enter Field Service Mobile App Builder and select it.
    2. Open an app configuration.
    3. From the Components list, drag the List View component to the mobile's menu bar.
    4. In the properties pane, for Objects, find and select **Inventory Count Assessment**.
    5. For Filters, find and select a list view for Inventory Count Assessment.
        
        The selected list view determines the records that appear in the Inventory Count Assessment tab in the mobile app. To help your users easily find inventory count assessments, create Inventory Count Assessment list views that filter records for specific locations or any other assessment detail.
    6. Enter a tab label that appears in the menu bar of the mobile app.
        
        For example, you can enter Count.
    7. Select an icon for the tab that appears in the menu bar of the mobile app.
        
        For example, you can select the serialized\_product icon.
    8. Review and publish your configuration.
    9. Select the profiles that can view your app configuration.
    10. If no conflicts exist, click **Assign**.
    11. If conflicts exist, click **Next**.
    12. Confirm that you want to override the current assignments and click **Override & Publish**.