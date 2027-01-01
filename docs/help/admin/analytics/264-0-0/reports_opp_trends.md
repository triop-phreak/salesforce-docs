---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28f4aa9b10f8abd439e51c4730956cf31f21faa5f8f4f331ff211712dffdb74f
title: Opportunity Trends Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_opp_trends.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_opp_trends.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b95474532df2fdc3fe1c76a80b68bc19b11bf0c92dc825b66dd72b0a522fa2fb
description: View information about trends shared by the opportunities in your pipeline.
products:
  - Cross Cloud
release: "264"
---
# Opportunity Trends Report

View information about trends shared by the opportunities in your pipeline.

The default settings for this report are:

Format

Matrix

Groupings

The default report shows rows grouped by Historical Stage and columns grouped by As of Date.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note The As of Date on an Opportunity Trends report is a snapshot of Opportunity data taken at 0:00 GMT on the last day of every month for the following month. This functionality cannot be adjusted. To view specific snapshot dates, consider setting up historical trending [Set Up Historical Trend Reporting](https://help.salesforce.com/s/articleView?id=xcloud.reports_historical_setup.htm&type=5&language=en_US) as an alternative to the Opportunity Trends Report.

Summary Fields

Historical Amount (sum)

Selected Columns

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38857e105">Object Information Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38857e108">Columns</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38857e105 ">Opportunity Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d38857e108 ">
                <ul>
                  <li>
                    <samp class="parmname">Opportunity Name</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38857e105 ">Opportunity Trend Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d38857e108 ">
                <ul>
                  <li>
                    <samp class="parmname">Historical Amount</samp>
                  </li>

                  <li>
                    <samp class="parmname">As of Date</samp>
                  </li>

                  <li>
                    <samp class="parmname">Historical Stage</samp>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d38857e105 ">Opportunity Owner Information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d38857e108 ">
                <ul>
                  <li>
                    <samp class="parmname">Opportunity Owner Alias</samp>
                  </li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

#### See Also

- [Limit Report Results](https://help.salesforce.com/s/articleView?id=analytics.reports_limiting.htm&release=264.0.0&type=5 "Set limits to the scope of your report to avoid processing too many records. The built-in choices for limiting your results vary according to the object you’re reporting on.")
- [Opportunity Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_oppforesales.htm&release=264.0.0&type=5 "Opportunity reports provide information about your opportunities, including owners, accounts, stages, amounts, and more. The default settings show you the most commonly used information from each object, but you can customize a report to view other information, such as primary campaign source, forecast category, and synced quote.")