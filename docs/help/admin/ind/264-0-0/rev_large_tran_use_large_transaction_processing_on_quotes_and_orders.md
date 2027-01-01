---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7db2963a5aaf68d6c1d4858e36078c3d7a6f49cb3df03d64a721f45ab044ef12
title: Use Large Transaction Processing on Quotes and Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_use_large_transaction_processing_on_quotes_and_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_use_large_transaction_processing_on_quotes_and_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecd8372c28f58da57ec7ae10dc18757e12d78b35272dd40c53e2166975ae9f74
description: Turn on Large Transaction Processing and add the Large Deal field to quote and order record pages so that users can mark transactions as large deals.
products:
  - Revenue Cloud
release: "264"
---
# Use Large Transaction Processing on Quotes and Orders

Turn on Large Transaction Processing and add the Large Deal field to quote and order record pages so that users can mark transactions as large deals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d21224e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21224e38 ">To turn on Large Transaction Processing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21224e38 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Revenue Cloud</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21224e38 ">To add the Is Large Deal field to quote and order record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21224e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Complete these tasks to set up Large Transaction Processing for quotes and orders.

## Turn On Large Transaction Processing

Enable Large Transaction Processing in Revenue Settings.

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
2. Turn on Large Transaction Processing.

## Add the Large Deal Field to Quotes and Orders

Add the Large Deal field to quote and order record pages in Lightning App Builder.

1. From the App Launcher, find and select **Quotes** or **Orders**.
2. Click a quote name or order number to open the record.
3. On the record page, from the Setup menu, select **Edit Page**.
4. In Lightning App Builder, select the **Fields** tab.
5. Search for Large Deal.
6. Drag the **Large Deal** field component to the quote or order information section on the Details tab.
7. Save and activate your page.