---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2817b4f8c89108a997c84c01374d3c0d7b4990a6ed50b6ef1de23d766f729b2c
title: Single-Use Promotion Code (SUPC) Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_reports_supc_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_reports_supc_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6449189fcbe8a7be8381c20c718271ac76ccd9812cb8d7a1d5c30355dd9f482b
description: Troubleshoot issues and view information on promotion codes, such as status, ID, and redemption status in Point of Sale.
products:
  - Commerce
release: "264"
---
# Single-Use Promotion Code (SUPC) Report

Troubleshoot issues and view information on promotion codes, such as status, ID, and redemption status in Point of Sale.

## Accessing Report

The report can be accessed in Point of Sale by going to **Store Management > Reporting and Analytics > Promotion Code Lookup**.

## Managing Report

Users can manually enter promotion codes or upload them using a CSV file. For each promotion code entered, the report shows its code, status, name, ID, order ID, redemption date and time, and store ID.

There's a limit of 100 promotion codes per manual entry or CSV upload. Exceeding this limit can result in errors if retrieving report results.

This is a table of the available columns in the report:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121690e58">Column</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d121690e61">Description </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e58 ">Single-Use Promo Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e61 ">Unique identifier of SUPC </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e58 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e61 ">
              <p>Status of the SUPC:</p>
              <ul>
                <li>"Not Found" if not present in the system, either because the code entered is incorrect,
                  or it hasn't been created yet.</li>

                <li>"Redeemed" if used in a completed transaction</li>

                <li>"Valid" if expired or inactive</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e58 ">Promo Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e61 ">Title of the promotion associated with the SUPC </td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e58 ">Promo ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e61 ">ID of the promotion associated with the SUPC. Users can copy this ID to search for and
              retrieve detailed information about the associated promotion.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e58 ">Order ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e61 ">Displays the order ID where the SUPC was redeemed. An empty field indicates the SUPC
              hasn't been redeemed.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e58 ">Redeemed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e61 ">Displays the date and time the SUPC was redeemed. An empty field indicates the SUPC
              hasn't been redeemed.</td>

          </tr>
          <tr class="">
            <td data-label="Column" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e58 ">Store ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d121690e61 ">Displays the store ID where the SUPC was redeemed. An empty field indicates the SUPC
              hasn't been redeemed.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Note: The lookup report returns the status of the single-use code irrespective of the status of the promotion. A code can be “valid” but not applied in the POS if the associate's promotion isn't active.