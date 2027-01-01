---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f9152f79b68de6db99ca910cbea8396e68feebedd96060ebad662ad2c71fc0e
title: Manage the Recycle Bin in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/recycle_bin_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.recycle_bin_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc2ce41d7b53988dc8f08845de28756fbff4287f914b3afb35092c9116eab203
description: As an admin, you have access to your own Recycle Bin and the Salesforce org’s Recycle Bin. You can view, restore, and permanently delete records in the Org Recycle Bin and your own Recycle Bin. Use list view functionality to sort and filter to find the records you need.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage the Recycle Bin in Lightning Experience

As an admin, you have access to your own Recycle Bin and the Salesforce org’s Recycle Bin. You can view, restore, and permanently delete records in the Org Recycle Bin and your own Recycle Bin. Use list view functionality to sort and filter to find the records you need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37530e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37530e80 ">To view and restore your deleted records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37530e80 ">Read on the records in the Recycle Bin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37530e80 ">To view and restore records deleted by other users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37530e80 ">Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37530e80 ">To restore deleted public tags:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37530e80 ">Tag Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37530e80 ">To delete records in the Recycle Bin permanently:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37530e80 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

Records in the Recycle Bin don’t count against your Salesforce org’s storage usage. There isn’t a limit on the number of deleted records that the Recycle Bin can hold.

Deleted items remain in the Recycle Bin for 15 days, and during that time users can restore them. After 15 days, Salesforce schedules these items for permanent deletion from the Recycle Bin. Salesforce doesn’t guarantee the exact time that the Recycle Bin permanently deletes these items.

1. To access the Recycle Bin, from the App Launcher, find and select it, or add it to your navigation bar. Or, add the Recycle Bin tab for your org in the Lightning App Builder.
    
    ![The Recycle Bin with the Org Recycle Bin selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/222_recycle_bin_admin.png)
2. Select the Recycle Bin that you want to access (1).
    
    ![The Recycle Bin with the List Views menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/222_recycle_bin_admin_list_view.png)
3. Select the items you want to restore or permanently delete, and click **Restore** (2) or **Delete** (3).
4. To delete all items in the Org Recycle Bin permanently, click **Empty Org Recycle Bin** (4). Then confirm that you want to empty the Recycle Bin.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note You can have only one empty process running at a time. The processing time varies depending on the number of records there are in your org’s Recycle Bin. From Setup, in the Quick Find box, enter View Setup Audit Trail, and then select **View Setup Audit Trail** to check the status of completed empty processes.

#### See Also

- [Considerations for Restoring Records from the Recycle Bin](https://help.salesforce.com/s/articleView?id=xcloud.recycle_bin_considerations.htm&release=264.0.0&type=5 "Know what happens to a record’s associations when you restore it from the Recycle Bin.")