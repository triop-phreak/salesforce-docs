---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eaceff583cae063f833d9dd0b313a4fc476b95a885e744a49517a5eb716e3590
title: Opportunity Field History Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_opp_field_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_opp_field_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b6be90120f5065ee80a194d6059849f48e0a09681adc35380d5f47a35da5412
description: View information about the change history of key opportunity fields, including old and new values and the dates edits were made.
products:
  - Cross Cloud
release: "264"
---
# Opportunity Field History Report

View information about the change history of key opportunity fields, including old and new values and the dates edits were made.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note You must enable and set up field history tracking and select fields in order to use the Field History Tracking report.

The default settings for this report are:

Format

Tabular

Selected Columns

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16338e63">Object Information Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16338e66">Columns</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16338e63 ">History Data</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d16338e66 ">
                <ul>
                  <li>
                    <samp class="parmname">Edit Date</samp>
                  </li>

                  <li>
                    <samp class="parmname">New Value</samp>
                  </li>

                  <li>
                    <samp class="parmname">Edited By</samp>
                  </li>

                  <li>
                    <samp class="parmname">Field/Event</samp>
                  </li>

                  <li>
                    <samp class="parmname">Old Value</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16338e63 ">Opportunity Fields</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d16338e66 ">
                <ul>
                  <li>
                    <samp class="parmname">Opportunity Name</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d16338e63 ">Opportunity Owner Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d16338e66 ">
                <ul>
                  <li>
                    <samp class="parmname">Opportunity Owner</samp>
                  </li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

#### See Also

- [Limit Report Results](https://help.salesforce.com/s/articleView?id=analytics.reports_limiting.htm&release=264.0.0&type=5 "Set limits to the scope of your report to avoid processing too many records. The built-in choices for limiting your results vary according to the object you’re reporting on.")
- [Opportunity Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_oppforesales.htm&release=264.0.0&type=5 "Opportunity reports provide information about your opportunities, including owners, accounts, stages, amounts, and more. The default settings show you the most commonly used information from each object, but you can customize a report to view other information, such as primary campaign source, forecast category, and synced quote.")