---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e666ae57a40b4539e1b45200b501eb7dc9f37c5b7b3d8bf69410d1bcdccc2b1
title: Create Sell Sheets (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_sale_sheets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_sale_sheets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffdfbc35159d0eaccdd3917386d4d95636b152ff72922aa8b17d4fde8a42fdcc
description: Sell sheet records contain groups of attachments to be used for sales folders. For example, a sales folder for regional celebrations contains all attachments and articles related to the special events spread across the year as sell sheets. For example, one sell sheet for Halloween with the attachment links for different Halloween videos, one sell sheet with the attachment links for different Christmas pictures, and another sell sheet with attachment links for 4th July celebration videos.
products:
  - Consumer Goods
release: "264"
---
# Create Sell Sheets (Enhanced Model)

Sell sheet records contain groups of attachments to be used for sales folders. For example, a sales folder for regional celebrations contains all attachments and articles related to the special events spread across the year as sell sheets. For example, one sell sheet for Halloween with the attachment links for different Halloween videos, one sell sheet with the attachment links for different Christmas pictures, and another sell sheet with attachment links for 4th July celebration videos.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16643e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16643e64 ">To create a sell sheet:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16643e64 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Sell Sheets**, and then click **New**.
2. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16643e120">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16643e123">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d16643e120 d16643e123 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16643e120 ">Sell Sheet Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16643e123 ">Name of the sale sheet.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16643e120 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16643e123 ">Indicates whether the sales folder template is active.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16643e120 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16643e123 ">The sales organization to which the sales folder template belongs. It is editable
                  only during creation. Once saved, the value of this field cannot be changed.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d16643e120 d16643e123 ">Description</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d16643e120 ">Description Language 1]/2/3/4</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16643e123 ">A description of the sales folder template in up to four languages, with the first
                  language being mandatory.</td>

              </tr>
            </tbody>
          </table>
3. Enter a brief note.
4. Save your changes.