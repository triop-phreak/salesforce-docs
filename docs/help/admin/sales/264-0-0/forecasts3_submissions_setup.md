---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e09aec58434fb01275a67f4b0381b81bf7dd651261bfd539ceff78378527133
title: Allow Point-in-Time Pipeline Forecast Submissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_submissions_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_submissions_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1f95dd9d90e08c3e75a1ce3aef8382a1738f67527f2bba586aaf47dea2e971c
description: Forecast submissions are sales reps’ or managers’ best estimates of the revenue or quantities they expect to close during the forecast period. As management levels within the sales organization review forecast rollups, they compare the current forecast against the submitted forecast numbers and quota.
products:
  - Sales Cloud
release: "264"
---
# Allow Point-in-Time Pipeline Forecast Submissions

Forecast submissions are sales reps’ or managers’ best estimates of the revenue or quantities they expect to close during the forecast period. As management levels within the sales organization review forecast rollups, they compare the current forecast against the submitted forecast numbers and quota.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22049e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22049e73 ">To enable forecast submissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22049e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When enabled, forecast submissions are available on active forecast types that don't include product families or other forecast groups.

1. From Setup, in the Quick Find box, enter Forecasts Settings, and then select **Forecasts Settings**.
2. Turn on Forecast Submissions.
3. Save your changes.