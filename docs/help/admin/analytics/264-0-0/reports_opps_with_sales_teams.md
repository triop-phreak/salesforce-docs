---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d64572c7b9bd6a76b386b6b7337a95fefbef8c4dc87a594f4be895fec154f7d0
title: Opportunities with Opportunity Teams Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_opps_with_sales_teams.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_opps_with_sales_teams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10da520f8d4453317f19ac52e62c6e496b1779d68101064b398ec43fc9a62aec
description: View information about the members of your opportunity teams and their roles, organized by opportunity.
products:
  - Cross Cloud
release: "264"
---
# Opportunities with Opportunity Teams Report

View information about the members of your opportunity teams and their roles, organized by opportunity.

To be able to use this report, enable team selling.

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
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76331e63">Object Information Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76331e66">Columns</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d76331e63 ">Opportunity information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d76331e66 ">
                <ul>
                  <li>Opportunity Name</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Object Information Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d76331e63 ">Team member information</td>

              <td data-label="Columns" class="slds-cell-wrap" style="vertical-align:top;" headers="d76331e66 ">
                <ul>
                  <li>Team Member Name</li>

                  <li>Team Role</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

If your admin has created custom opportunity team fields, you can include them in this report.

#### See Also

- [Limit Report Results](https://help.salesforce.com/s/articleView?id=analytics.reports_limiting.htm&release=264.0.0&type=5 "Set limits to the scope of your report to avoid processing too many records. The built-in choices for limiting your results vary according to the object you’re reporting on.")
- [Opportunity Reports](https://help.salesforce.com/s/articleView?id=analytics.reports_oppforesales.htm&release=264.0.0&type=5 "Opportunity reports provide information about your opportunities, including owners, accounts, stages, amounts, and more. The default settings show you the most commonly used information from each object, but you can customize a report to view other information, such as primary campaign source, forecast category, and synced quote.")