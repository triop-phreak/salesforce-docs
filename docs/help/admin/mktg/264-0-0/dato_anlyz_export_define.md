---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cae1cb7b06410327b977f8431fec1c40bf48be147ddff3fa407dc877d0401051
title: Define the Data to Export
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_anlyz_export_define.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_export_define.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1922b82c061ff77370c8704399cc0c2f1fda13f4b945e83f3ad171a7a1e3d63
description: Define the source dataset by selecting the dataset, required dimensions, and measurements and date range.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Define the Data to Export

Define the source dataset by selecting the dataset, required dimensions, and measurements and date range.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9321e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9321e38 ">To create a database export:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9321e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Analyze & Act** tab, select **Database Exports**.
2. Create a database export, or edit one.
3. Enter the name of the data that you’re exporting.
4. Enter a description of the data.
5. Set the date range for the data that you’re exporting. For example, set the range for the last 90 days.
6. Choose one of these options:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Use data date</strong></td><td class="slds-cell-wrap">Take all data from the defined date range. For example, all data from the last 90 days.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Modified date:</strong></td><td class="slds-cell-wrap">Take only data that changed during the date range. If you only want the changes, use this option.</td></tr></tbody></table>
7. Select the dimensions and measurements that you’re exporting.
8. Set a filter. For example, you want to only export data from a specific campaign and not all the campaigns.
9. To move onto the next step, click **Next**.