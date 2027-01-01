---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cbf6060aafb508d35dfa202839fe02b72057e7374c0f670ef110658ab818edd
title: Opportunities with Quotes and Quote Line Items Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_opps_with_quotes_qlis.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_opps_with_quotes_qlis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed1fa6a9f0c1832d20a560770090621cfbb5cf4401e2827f94319e7a69e83dc9
description: View details about the quotes associated with opportunities, and the line items for each quote. The default settings provide the most commonly used information from each object, but you can customize the report to see any opportunity, quote, or quote line item field.
products:
  - Cross Cloud
release: "264"
---
# Opportunities with Quotes and Quote Line Items Report

View details about the quotes associated with opportunities, and the line items for each quote. The default settings provide the most commonly used information from each object, but you can customize the report to see any opportunity, quote, or quote line item field.

If your organization uses multicurrency or advanced currency management, you have additional options for customizing this report. When you select report columns, you can select the “converted” version of an amount or total column to show its value converted to a different currency. Select the currency you want to convert to under Advanced Settings when you select your report criteria.

The default settings for this report are:

Format

Summary

Summary Fields

Amount (sum)

Quote Discount (sum)

Groupings

The default report shows you results grouped first by Opportunity Name and then by Quote Name. Each quote line item is listed beneath its associated quote.

Selected Columns

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34030e101">Object Information Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34030e104">Columns</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34030e101 ">Opportunity Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d34030e104 ">
                <ul>
                  <li>
                    <samp class="parmname">Opportunity Name</samp>
                  </li>

                  <li>
                    <samp class="parmname">Amount</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34030e101 ">Quote Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d34030e104 ">
                <ul>
                  <li>
                    <samp class="parmname">Quote Name</samp>
                  </li>

                  <li>
                    <samp class="parmname">Discount</samp>
                  </li>

                  <li>
                    <samp class="parmname">Syncing</samp>
                  </li>

                  <li>
                    <samp class="parmname">Status</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d34030e101 ">Quote Line Item Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d34030e104 ">
                <ul>
                  <li>
                    <samp class="parmname">Quote Line Item: Discount</samp>
                  </li>

                  <li>
                    <samp class="parmname">Product: Product Name</samp>
                  </li>

                  <li>
                    <samp class="parmname">Line Item Number</samp>
                  </li>

                  <li>
                    <samp class="parmname">Sales Price</samp>
                  </li>

                  <li>
                    <samp class="parmname">List Price</samp>
                  </li>

                  <li>
                    <samp class="parmname">Quote Line Item: Subtotal</samp>
                  </li>

                  <li>
                    <samp class="parmname">Quote Line Item: Total Price</samp>
                  </li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

#### See Also

- [Limit Report Results](https://help.salesforce.com/s/articleView?id=analytics.reports_limiting.htm&release=264.0.0&type=5 "Set limits to the scope of your report to avoid processing too many records. The built-in choices for limiting your results vary according to the object you’re reporting on.")
- [Opportunity Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_oppforesales.htm&release=264.0.0&type=5 "Opportunity reports provide information about your opportunities, including owners, accounts, stages, amounts, and more. The default settings show you the most commonly used information from each object, but you can customize a report to view other information, such as primary campaign source, forecast category, and synced quote.")