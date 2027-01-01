---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa5d3dd0dbd4f38acebc65bf73238a2adb6d7c5477950fda3806db1955eac5ab
title: Select Default Visible Columns for Actionable Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_select_columns.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_select_columns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f04cf063bbc3abd6f7b5cf9464a8c610ee48759c834a2e9d4c422ab9a53c3810
description: The dataset associated with an actionable list definition contains records that you can use as a data source to create actionable lists. Select the fields from this dataset to be visible as default columns in the actionable list and set their display order.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Select Default Visible Columns for Actionable Lists

The dataset associated with an actionable list definition contains records that you can use as a data source to create actionable lists. Select the fields from this dataset to be visible as default columns in the actionable list and set their display order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6799e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6799e60 ">To select default visible columns for actionable lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6799e60 ">
              <p style="margin-bottom:0;">Actionable Segmentation</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Actionable Segmentation, and then select **Actionable Segmentation Settings**.
    
    Actionable Segmentation
    
    AND
    
    Query for Datapipelines User
2. Locate the actionable list definition, and click the corresponding **Visible Columns** entry.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_important.png)
    
    Important
    
    - The Available Fields list contains fields from the anchor object associated with the actionable list definition.
    - ID field of the primary object must be selected as a default visible column.
3. Use the right and left arrows to add or remove fields.
4. Use the up and down arrows to change the order in which these fields appear in actionable lists.
5. Save your changes.