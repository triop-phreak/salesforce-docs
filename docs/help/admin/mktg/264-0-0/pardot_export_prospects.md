---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d787441aab234b8a0f61abaa4c02dd3461eb042aa510d4d0659b326d62cece3
title: Export Prospects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_export_prospects.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_export_prospects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cac58789a7ca31097cff31f38d11b7b3273c153020943215ea8cbcd6c803e22
description: Export prospects in CSV format to perform a bulk update, fix sync errors, or use prospect data for external reporting.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Export Prospects

Export prospects in CSV format to perform a bulk update, fix sync errors, or use prospect data for external reporting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88910e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88910e38 ">To export prospects: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88910e38 ">
              <span>Account Engagement Administrator,
                Marketing, or Sales Manager role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Prospects page.
2. Click **Tools**, then select **CSV Export**.
3. Name the export.
4. Choose the export type.
5. Click **Export**.

Exports with fewer than 100 rows are available instantly. To download your export file for large data sets, navigate to **Admin** (**Account Engagement Settings** in the Lightning app), and then **Exports**.

A slash character (/) is prepended to any field that begins with special characters.