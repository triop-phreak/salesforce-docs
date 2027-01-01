---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c02758246ac4bab0b92dfc48c85cb0027cfa4382e2c94836e3533f42132935f2
title: Edit the Order Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_multilocation_edit_order_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_multilocation_edit_order_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 006c1b753f55468986486507922c7765baf5326b7d3a0818e9ab3b8389b509eb
description: Improve the ordering experience by customizing the order record page with transaction line editors.
products:
  - Media
release: "264"
---
# Edit the Order Record Page

Improve the ordering experience by customizing the order record page with transaction line editors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51571e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51571e62 ">To edit a record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51571e62 ">Edit on the object for the kind of record you’re editing</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51571e93">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51571e93 ">To configure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51571e93 ">
              <p style="margin-bottom:0;">Media Cloud Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Orders**.
2. Open a quote record.
3. Click the Setup gear icon, and then select **Edit Page**.
4. Add the Order Line Items tab and component:
    
    1. Add a new tab labeled Order Line Items.
    2. From the Components list, search for Transaction Line Editor.
    3. Drag the component to the Order Line Items tab.
    4. Configure the Display Columns to include the Recipient field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note The Split action is visible only if you add the Recipient field to the Display Column.
5. Save the changes, and activate the page.