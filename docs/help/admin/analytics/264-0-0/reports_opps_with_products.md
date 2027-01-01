---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00bb6efb950a2d27ff5ed24b48ed2ec95641878420237362a84a13610cc8e507
title: Opportunities with Products Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_opps_with_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_opps_with_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab371d4d548394cb83e5c92931f037c2f1bfd968a2d2211fdd8c673ddfd613fb
description: View information about the products associated with your opportunities, including product name and opportunity stage.
products:
  - Cross Cloud
release: "264"
---
# Opportunities with Products Report

View information about the products associated with your opportunities, including product name and opportunity stage.

The default settings for this report are:

Format

Matrix

Summary Fields

Total Price (sum)

Selected Columns

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15221e74">Object Information Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15221e77">Columns</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e74 ">Opportunity Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e77 ">
                <ul>
                  <li>
                    <samp class="parmname">Opportunity Name</samp>
                  </li>

                  <li>
                    <samp class="parmname">Amount</samp>
                  </li>

                  <li>
                    <samp class="parmname">Close Date</samp>
                  </li>

                  <li>
                    <samp class="parmname">Stage</samp>
                  </li>

                  <li>
                    <samp class="parmname">Age</samp>
                  </li>

                  <li>
                    <samp class="parmname">Type</samp>
                  </li>

                  <li>
                    <samp class="parmname">Probability</samp>
                  </li>

                  <li>
                    <samp class="parmname">Created Date</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e74 ">Product Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e77 ">
                <ul>
                  <li>
                    <samp class="parmname">Product Name</samp>
                  </li>

                  <li>
                    <samp class="parmname">Product Code</samp>
                  </li>

                  <li>
                    <samp class="parmname">Quantity</samp>
                  </li>

                  <li>
                    <samp class="parmname">Active Product</samp>
                  </li>

                  <li>
                    <samp class="parmname">Sales Price</samp>
                  </li>

                  <li>
                    <samp class="parmname">Product Date</samp>
                  </li>

                  <li>
                    <samp class="parmname">Product Description</samp>
                  </li>

                  <li>
                    <samp class="parmname">Total Price</samp>
                  </li>

                  <li>
                    <samp class="parmname">Product: Month</samp>
                  </li>

                  <li>
                    <samp class="parmname">List Price</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e74 ">Opportunity Owner Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e77 ">
                <ul>
                  <li>
                    <samp class="parmname">Opportunity Owner</samp>
                  </li>

                  <li>
                    <samp class="parmname">Owner Role</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e74 ">Account: General Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d15221e77 ">
                <ul>
                  <li>
                    <samp class="parmname">Account Name</samp>
                  </li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

#### See Also

- [Limit Report Results](https://help.salesforce.com/s/articleView?id=analytics.reports_limiting.htm&release=264.0.0&type=5 "Set limits to the scope of your report to avoid processing too many records. The built-in choices for limiting your results vary according to the object you’re reporting on.")
- [Opportunity Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_oppforesales.htm&release=264.0.0&type=5 "Opportunity reports provide information about your opportunities, including owners, accounts, stages, amounts, and more. The default settings show you the most commonly used information from each object, but you can customize a report to view other information, such as primary campaign source, forecast category, and synced quote.")