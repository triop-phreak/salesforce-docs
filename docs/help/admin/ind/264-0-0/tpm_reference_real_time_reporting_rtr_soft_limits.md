---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e23a3eb35edf22d258fa068cca890af71174711a834e2a0a116bd240d3f10c3
title: Soft Limits of Real-Time Reporting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_real_time_reporting_rtr_soft_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_real_time_reporting_rtr_soft_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0486138c3db6f1ee655cf7a26859a0045e5d35c9059efbd97473a1a001a22562
description: Find the soft limits for real-time reporting elements, such as scorecard columns and rows, FlatList size, report time frame, and export size.
products:
  - Consumer Goods
release: "264"
---
# Soft Limits of Real-Time Reporting

Find the soft limits for real-time reporting elements, such as scorecard columns and rows, FlatList size, report time frame, and export size.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Real-time reporting (RTR) gives you a live view of the effect of your promotion planning for the selected customer and period. This live view helps you create a more satisfying account plan for a brand or against overall targets.

As changes are immediately reflected in the report, you can act instantly and adapt promotion planning right away.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d79370e69">Dimension</th>
            <th class="slds-cell-wrap" scope="col" id="d79370e72">Description</th>
            <th class="slds-cell-wrap" scope="col" id="d79370e75">Soft Limit per org </th>
            <th class="slds-cell-wrap" scope="col" id="d79370e78">Comments</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">Scorecard - Columns</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum number of columns that can be configured in a scorecard.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">25</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">Scorecard – Rows</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum number of rows that can be configured in a scorecard.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">50</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">Scorecard – KPIs</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum number of cells that can be configured in one scorecard.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">100</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">It’s columns times rows—for example, a maximum of 25 columns and 4 rows.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">Scorecards on one page</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum number of scorecards that can be configured in an app page.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">4</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">FlatLists - Columns</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum number of columns that can be configured in a FlatList.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">100</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">FlatLists - Rows</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum number of rows that can be shown in a FlatList at runtime.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">10,000</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">UI Mapping - Components</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum number of components (FlatLists, Scorecards, and Charts) in the UI.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">20</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">Minimum time frame of a report</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The minimum number of weeks or months that you can select as the time frame of a real-time
                report.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">
              <p>1</p>
            </td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">Maximum time frame of a report</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum number of weeks or months that you can select as the time frame of a real-time
                report.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">24 months</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">Promotion templates</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum number of promotion templates that you can select in the promotion template
                filter.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">20</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">Customers </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum number of customers that you can select in a real-time report.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">50</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">Column dimensions</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum number of dimensions that can be configured for columns in a FlatList
                report.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">1</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">Columns can show only one dimension—either time or KPI.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">Result size of a report</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum size of the data that's transported to the web browser for one report at a
                time.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">3 MB</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">
              <p>This is the compressed size (uncompressed size is typically 10 times larger).</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">Size of Excel Export</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum size of an Excel document that can be exported from a report.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">50 MB</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">Number of raw data per report</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">
              <p>The maximum result of the raw data, such as, number of writeback rows, for running one
                report.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">2,000,000 </td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">
              <p>For example, 100 promotions with 2 tactics, 10 Products, and 100 KPIs create 200,000
                records within one year and 400,000 records within two years.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Dimension" headers="d79370e69">Data points in raw data</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d79370e72">The maximum number of data points in raw data that can't exceed for running one
              report.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d79370e75">20,000,000</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d79370e78">
              <p>A data point is a KPI value by promotion, tactic, product, KPI, and week or month. For
                example, 100 promotions, 2 tactics, 10 products, 100 KPIs, and 5 weeks create 1,000,000 data
                points.</p>
            </td>
          </tr>
        </tbody></table>