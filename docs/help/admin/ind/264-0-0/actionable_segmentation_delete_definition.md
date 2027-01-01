---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: deb4d161a497c520477a175792f518c9b4585e7faec7b48a1d954d414bbb2d85
title: Delete Actionable List Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_delete_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_delete_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa8efb819ad60b6144e64f83e4328d579c695b627a6736716f34b0e7714d98d2
description: Delete inactive actionable list definitions that you aren’t using. Before you delete a definition, make sure that it’s not used by any actionable list.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Delete Actionable List Definitions

Delete inactive actionable list definitions that you aren’t using. Before you delete a definition, make sure that it’s not used by any actionable list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2633e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2633e60 ">To delete actionable list definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2633e60 ">
              <p style="margin-bottom:0;">Actionable Segmentation</p>
            </td>

          </tr>
        </tbody>
      </table>

Ensure that you deactivate a list definition before deleting it. Deleted definitions can’t be retrieved.

1. From Setup, in the Quick Find box, enter Actionable Segmentation, and then select **Actionable Segmentation Settings**.
2. Locate the actionable list definition that you plan to delete, and click the corresponding **Dataset Name** entry.
    
    The Data Processing Engine page is launched, and the data processing engine definition that’s associated with the list definition is shown. Keep this page open.
3. Go back to the Actionable Segmentation Settings page.
4. Click the action menu of the list definition, and then select **Delete**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)
    
    Note Deleting the list definition removes the status values and default columns, but doesn’t delete the associated data processing engine definition.
5. Go to the Data Processing Engine page that was launched before deleting the actionable list definition.
6. Deactivate and then delete the data processing engine definition.