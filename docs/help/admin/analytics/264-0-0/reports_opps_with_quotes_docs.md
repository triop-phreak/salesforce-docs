---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aacdeac7453e44e01f52e95ecfc878cb1e2e39e8d17d4b6b27ab7fa5c00e33ee
title: Opportunities with Quotes and Quote PDFs Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_opps_with_quotes_docs.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_opps_with_quotes_docs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51b1b68441794fdbf1313746caac31d3b249ba5f9a04a0bd11d8a889a8485574
description: View details about the quote PDFs created for each quote associated to an opportunity. The default settings show you the most commonly used information from each object, but you can customize the report to view other information, such as who created or last modified each listed quote PDF.
products:
  - Cross Cloud
release: "264"
---
# Opportunities with Quotes and Quote PDFs Report

View details about the quote PDFs created for each quote associated to an opportunity. The default settings show you the most commonly used information from each object, but you can customize the report to view other information, such as who created or last modified each listed quote PDF.

The default settings for this report are:

Format

Summary

Grouping

The default report shows quotes and quote PDFs grouped by Opportunity Name.

Selected Columns

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51106e75">Object Information Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51106e78">Columns</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d51106e75 ">Opportunity Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d51106e78 ">
                <ul>
                  <li>
                    <samp class="parmname">Opportunity Name</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d51106e75 ">Quote Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d51106e78 ">
                <ul>
                  <li>
                    <samp class="parmname">Quote Name</samp>
                  </li>

                  <li>
                    <samp class="parmname">Syncing</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d51106e75 ">Quote PDF Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d51106e78 ">
                <ul>
                  <li>
                    <samp class="parmname">Quote PDF: Created Date</samp>
                  </li>

                  <li>
                    <samp class="parmname">Quote PDF: Name</samp>
                  </li>

                  <li>
                    <samp class="parmname">Quote PDF: Discount</samp>
                  </li>

                  <li>
                    <samp class="parmname">Quote PDF: Grand Total</samp>
                  </li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

#### See Also

- [Limit Report Results](https://help.salesforce.com/s/articleView?id=analytics.reports_limiting.htm&release=264.0.0&type=5 "Set limits to the scope of your report to avoid processing too many records. The built-in choices for limiting your results vary according to the object you’re reporting on.")
- [Opportunity Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_oppforesales.htm&release=264.0.0&type=5 "Opportunity reports provide information about your opportunities, including owners, accounts, stages, amounts, and more. The default settings show you the most commonly used information from each object, but you can customize a report to view other information, such as primary campaign source, forecast category, and synced quote.")