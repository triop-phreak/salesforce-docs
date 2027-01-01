---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b74a358834cd63446ef78717b2db01e1b25315cefaff0752ff16c60ce5b092b4
title: Intelligence Reports Versus Data Views
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_differences_data_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_differences_data_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: badcf77e32c65cbdddd1cabe556928fd5224c658420f20bdb9c56a43550d0d32
description: When using Intelligence Reports and Data Views, you might encounter discrepancies because the logic behind the reports and structure is different. Review the differences so that you can better understand your results.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Intelligence Reports Versus Data Views

When using Intelligence Reports and Data Views, you might encounter discrepancies because the logic behind the reports and structure is different. Review the differences so that you can better understand your results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports and Intelligence Reports Advanced.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Intelligence Reports Versus Data Views">
        <caption>Intelligence Reports Versus Data Views</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46251e59">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46251e61">Intelligence Reports </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46251e64">Data Views</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d46251e59 ">Date range</td>

            <td data-label="Intelligence Reports" class="slds-cell-wrap" style="vertical-align:top;" headers="d46251e61 ">The last date is included in Intelligence Reports dashboards. For example, for the
              date range January 1–January 31, January 31 is included. </td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d46251e64 ">The last date of the date range might not be included, depending on the query. For
              example, EventDate &lt; 1/31 compared to EventDate &lt;= 1/31. </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d46251e59 ">Filtering</td>

            <td data-label="Intelligence Reports" class="slds-cell-wrap" style="vertical-align:top;" headers="d46251e61 ">
              <p>Test Sends are filtered out of Email OOB dashboards. </p>
              <p style="margin-bottom:0;">Suppress from Send Reports are
                filtered out of all dashboards, pivot tables, and reports.</p>
            </td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d46251e64 ">Deleted contacts are filtered out of Data Views.</td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d46251e59 ">Time zone</td>

            <td data-label="Intelligence Reports" class="slds-cell-wrap" style="vertical-align:top;" headers="d46251e61 ">The parent business unit’s time zone is used. </td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d46251e64 ">The system time zone (Central Standard Timezone) is used. </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d46251e59 ">Historical data </td>

            <td data-label="Intelligence Reports" class="slds-cell-wrap" style="vertical-align:top;" headers="d46251e61 ">Kept up to 2 years.</td>

            <td data-label="Data Views" class="slds-cell-wrap" style="vertical-align:top;" headers="d46251e64 ">Only the past 6 months is kept. </td>

          </tr>
        </tbody>
      </table>