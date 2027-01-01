---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 913278d96824eba824608c4de44ec31cfebb1676f22839258cea76cbe7ba5494
title: Update Decision Tables for Out-of-Home and In-Store Media Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_ooh_instore_set_up_update_grid_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ooh_instore_set_up_update_grid_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4199a1d045534051c3e49fe2f0eb96a4f1b389d859148dca6cef1952bf8fd7e3
description: Update the ASM Draft Grid Rules decision tables to make the locations and Promoted SKUs tabs available for applicable line items.
products:
  - Media
release: "264"
---
# Update Decision Tables for Out-of-Home and In-Store Media Products

Update the ASM Draft Grid Rules decision tables to make the locations and Promoted SKUs tabs available for applicable line items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Media Cloud — Advanced.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d107430e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107430e63 ">To update decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107430e63 ">Rule Engine Designer</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Decision Tables, and then select **Decision Tables**.
2. Open **ASM Draft Grid Rules**.
3. Identify each row that contains `ALL` in an input column, for example Product Family, Product Classification, or Product Configuration.
4. In the ApplicableTabs output column for each identified row, add locations and promotedproducts to the existing comma-separated values.
    
    For example, change `lineitemdetails,attributes` to `lineitemdetails,attributes,locations,promotedproducts`.
5. Save your changes.
6. Repeat steps 2–5 for ASM Draft Amend Grid Rules.
7. Refresh each lookup table to apply your changes.

Open a quote or order line item that matches an updated rule. In the Line Item Configuration side panel, verify that the Screens, Stores, and Product SKUs tabs appear.